// Run locally with Node.js and the GitHub CLI: node scripts/refresh-contributions.mjs
// Only public, merged PRs authored outside this account count. No write API is used.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = file => readFileSync(new URL(file, root), 'utf8')
const write = (file, data) => writeFileSync(new URL(file, root), data)
const { username: user } = JSON.parse(read('profile.json'))
const query = `author:${user} is:pr is:merged is:public -user:${user}`
const pages = JSON.parse(execFileSync('gh', [
  'api', '--paginate', '--slurp', '-X', 'GET', 'search/issues', '-f', 'q=' + query,
  '-f', 'per_page=100', '-f', 'sort=created', '-f', 'order=asc'
], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }))

const prs = pages.flatMap(p => p.items.map(item => ({
  url: item.html_url, author: item.user.login, merged: item.pull_request?.merged_at
})))
if (!prs.length || pages.some(p => p.incomplete_results || p.total_count !== prs.length) ||
    new Set(prs.map(pr => pr.url)).size !== prs.length) {
  throw Error('Incomplete or duplicate results. Keeping the existing snapshot.')
}

const counts = new Map()
for (const { url, author, merged } of prs) {
  const match = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/\d+$/.exec(url)
  if (!match || match[1].toLowerCase() === user.toLowerCase() || author !== user || !merged) {
    throw Error('Unexpected PR in public upstream results')
  }
  const repo = match[1] + '/' + match[2]
  counts.set(repo, (counts.get(repo) ?? 0) + 1)
}

const now = new Date()
const day = now.toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' })
const repos = [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
const snapshot = {
  user, scope: 'upstream', visibility: 'public', query, total_merged: prs.length,
  last_merged: prs.map(pr => pr.merged).sort().at(-1).slice(0, 7),
  complete: true, repo_count: repos.length,
  repos: repos.map(([repo, prs]) => ({ repo, prs })),
  generated_at: day
}

const all = 'https://github.com/search?q=' + encodeURIComponent(query) + '&type=pullrequests'
const weknora = 'https://github.com/Tencent/WeKnora/pulls?q=' + encodeURIComponent('is:pr is:merged author:' + user)
const summary = `${repos.length} 个开源项目合并了我提交的 [**${prs.length} 个 PR**](${all})，其中 [**腾讯 WeKnora**](${weknora}) 合并了 **${counts.get('Tencent/WeKnora') ?? 0} 个**。<sub>截至 ${day}</sub>`
const md = read('README.md')
const block = /<!-- CONTRIB:BEGIN -->[\s\S]*?<!-- CONTRIB:END -->/g
if (md.match(block)?.length !== 1) throw Error('Expected exactly one contribution block')
write('README.md', md.replace(block, '<!-- CONTRIB:BEGIN -->\n' + summary + '\n<!-- CONTRIB:END -->'))
write('assets/contrib.json', JSON.stringify(snapshot, null, 2) + '\n')
console.log(summary)
