<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img src="./assets/hero-light.svg" width="100%" alt="澍 · icearia0219 · Open to work">
</picture>
</p>

我在找 **AI Agent 工程师** 的工作，主要做 Agent Runtime、工具调用和 RAG。常用 Go、Python 和 TypeScript。

[邮件联系](mailto:1749504068@qq.com) · [个人博客](https://icearia0219.github.io/) · [QuoteFlow 演示](https://github.com/icearia0219/QuoteFlow-Desktop/blob/main/docs/QuoteFlow-demo-0.34.mp4)

## 开源贡献

<!-- CONTRIB:BEGIN -->
6 个开源项目合并了我提交的 [**28 个 PR**](https://github.com/search?q=author%3Aicearia0219%20is%3Apr%20is%3Amerged%20is%3Apublic%20-user%3Aicearia0219&type=pullrequests)，其中 [**腾讯 WeKnora**](https://github.com/Tencent/WeKnora/pulls?q=is%3Apr%20is%3Amerged%20author%3Aicearia0219) 合并了 **23 个**。<sub>截至 2026-12-22</sub>
<!-- CONTRIB:END -->

**Runtime**　[Folio #264](https://github.com/helsome/folio/pull/264)<br>Pi Agent 重启后，旧进程的退出事件会中断新请求。我在回调入口校验进程身份，补了 8 个回归用例。

**工具调用**　[WeKnora #4975](https://github.com/Tencent/WeKnora/pull/4975) / [#5478](https://github.com/Tencent/WeKnora/pull/5478)<br>MCP 调用把 ID `9007199254740993` 的末位从 3 改成了 2。我修复了参数解析和整数转换中的精度损失。

**RAG**　[haiku.rag #590](https://github.com/ggozad/haiku.rag/pull/590)<br>统一 LanceDB 查询与建索引时的距离度量，用余弦和 L2 排序不同的样本验证建索引前后的 Top-K 一致。

<details>
<summary>更多合并记录与协作</summary>

- [WeKnora #5666](https://github.com/Tencent/WeKnora/pull/5666) · 检索命中图片的 OCR 文字或描述时，把对应图片链接一起交给模型。
- [Agno #10637](https://github.com/agno-agi/agno/pull/10637) · 区分 Python 工具返回的 `None` 和不存在的变量。
- [BeeAI Framework #1705](https://github.com/i-am-bee/beeai-framework/pull/1705) · 避免等待人工确认时阻塞异步事件循环。
- [LangChain Deep Agents #6958](https://github.com/langchain-ai/deepagents/pull/6958) · 参与超时校验与提示词设计。该 PR 由他人发起，我是共同作者，未计入上方统计。

</details>

## 代表项目

**[QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) · 智能报价桌面应用**

客户说“纸袋改成 300 个，盒子先不要了”。Agent 提取改动，Go 按阶梯价把总额从 2,440 元重算为 720 元。销售能对照原话查看[两版报价的差异](https://github.com/icearia0219/QuoteFlow-Desktop/blob/main/docs/Demo-0.34.md)，确认后再发送。

[下载 Windows 版](https://github.com/icearia0219/QuoteFlow-Desktop/releases/latest) · [137 条用例评测](https://github.com/icearia0219/QuoteFlow-Desktop/blob/main/docs/eval-delta-v10.json)

**[dsh-memory-spaces](https://github.com/icearia0219/dsh-memory-spaces) · 跨会话记忆**

我为 DeepSeek Harness 开发了一个社区插件。用户可以分别指定哪些会话提供记忆、哪些会话使用记忆，发送前能[预览本轮引用](https://github.com/icearia0219/dsh-memory-spaces/blob/main/README.zh.md#截图)。来源与版本保存在本地 SQLite 中。

**[AiNativeCrm](https://icearia0219.github.io/case-study.html) · 销售跟进助手**

Agent 通过 WeKnora 检索产品资料，给销售提供带出处的跟进建议。我参与了任务执行和审批恢复，用 PostgreSQL 保存进度。人工批准后任务继续执行，重复提交也只生成一条跟进记录。
