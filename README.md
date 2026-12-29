# 松涧泠

`icearia0219@github:~$ whoami`

**AI Agent Engineer · Runtime · Tool Calling · RAG**

我在找 AI Agent 工程师机会，主要做 Agent Runtime、工具调用和 RAG。常用 Go、Python 和 TypeScript。

[邮件联系](mailto:1749504068@qq.com) · [个人博客](https://icearia0219.github.io/) · [QuoteFlow · 48 秒实录](https://icearia0219.github.io/quoteflow/)

## `$ ls ~/projects`

**[QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop#readme) · 智能报价与销售跟单 CRM**  
Agent 合并客户分段发送的询价，Go 按阶梯价重新核算；工作台保留旧稿，并在发送前让销售对比报价版本。提供 [Windows 下载](https://github.com/icearia0219/QuoteFlow-Desktop/releases/latest) 和 [137 条用例评测](https://github.com/icearia0219/QuoteFlow-Desktop/blob/main/docs/eval-delta-v10.json)。

**[dsh-memory-spaces](https://github.com/icearia0219/dsh-memory-spaces) · DeepSeek Harness 跨会话记忆**  
我开发的社区插件。用户可分别选择记忆来源与使用会话，发送前预览本轮引用；来源和版本保存在本地 SQLite。

**[AiNativeCrm](https://icearia0219.github.io/case-study.html) · 销售跟进助手**  
Agent 通过 WeKnora 检索产品资料并给出带出处的跟进建议；人工审批后可恢复任务，重复提交只创建一条跟进记录。

## `$ git log --merged`

6 个开源项目合并了我的 28 个 PR，其中 [腾讯 WeKnora 合并 23 个](https://github.com/Tencent/WeKnora/pulls?q=is%3Apr%20is%3Amerged%20author%3Aicearia0219)。

<details>
<summary>查看贡献案例</summary>

- **Runtime** · [Folio #264](https://github.com/helsome/folio/pull/264)：校验进程身份，避免旧进程退出事件中断新请求，并补充 8 个回归用例。
- **工具调用** · [WeKnora #4975](https://github.com/Tencent/WeKnora/pull/4975) / [#5478](https://github.com/Tencent/WeKnora/pull/5478)：修复 MCP 参数解析与整数转换中的精度损失。
- **RAG** · [haiku.rag #590](https://github.com/ggozad/haiku.rag/pull/590)：统一 LanceDB 查询与建索引时的距离度量，并验证 Top-K 一致性。
- [WeKnora #5666](https://github.com/Tencent/WeKnora/pull/5666) · 检索到图片相关 OCR 或描述时，将图片链接一并交给模型。
- [Agno #10637](https://github.com/agno-agi/agno/pull/10637) · 区分 Python 工具返回的 `None` 与不存在的变量。
- [BeeAI Framework #1705](https://github.com/i-am-bee/beeai-framework/pull/1705) · 避免等待人工确认时阻塞异步事件循环。
- [LangChain Deep Agents #6958](https://github.com/langchain-ai/deepagents/pull/6958) · 参与超时校验与提示词设计；该 PR 由他人发起，我是共同作者，未计入上方统计。

</details>

## `$ cat ~/.config/stack`

Go · Python · TypeScript · Agent Runtime · MCP · RAG

## `$ contact`

[1749504068@qq.com](mailto:1749504068@qq.com)