---
title: "Claude Code 进阶教程：Skills, Subagents 与 MCP 详解"
date: 2026-01-22
description: "Claude Code 进阶教程：详解 Skills、Subagents 与 MCP 高级用法 • Eyad"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/claude-code-skills-subagents-mcp-guide.webp" alt="Claude Code 进阶教程：Skills, Subagents 与 MCP 详解" loading="eager" />
</figure>

[Claude Code 进阶教程：详解 Skills、Subagents 与 MCP 高级用法 • Eyad](https://fisherdaddy.com/posts/claude-code-advanced-tutorial-skills-subagents-mcp/)

> <strong>核心主题</strong>: 打造生产级 AI 开发环境
> 

> <strong>关键词</strong>: `Claude Code`, `Skills`, `Subagents`, `MCP`, `Context Management`
> 

## 💡 一句话核心

如果说基础的 AI 编程是“你问它答”，那么进阶的 Claude Code 则是<strong>构建一个拥有“长期记忆（Skills）”、“分身术（Subagents）”和“外部手脚（MCP）”的超级工程师</strong>。它通过<strong>隔离上下文</strong>和<strong>标准化接口</strong>，解决了复杂项目中的“脑雾”问题。

---

## 🚀 三大核心武器

### 1. Skills（技能）：可插拔的肌肉记忆

<strong>小白解释</strong>：就像给 Claude 发了一本员工手册。你不需要每次都告诉它“我们要遵守 Conventional Commits 规范”，只要把规则写进手册，它需要时会自动翻阅。

- <strong>本质</strong>：Markdown 文件，定义特定工作流。
- <strong>黑科技“渐进式披露”</strong>：
- Claude 启动时只读技能的“目录”（名称和描述，约 100 tokens）。
- 只有当任务需要时，才会加载完整的“正文”。
- <strong>好处</strong>：你可以有 100 个技能，却不会挤爆它的脑子（上下文窗口）。
- <strong>应用场景</strong>：
- 代码审查标准 (Code Review Guidelines)
- Git 提交规范
- API 文档格式
- <strong>配置位置</strong>：`~/.claude/skills/`

### 2. Subagents（子智能体）：保持清醒的分身

<strong>小白解释</strong>：主厨（主智能体）不再亲自切菜洗碗，而是指挥专门的帮厨（子智能体）去干脏活累活。帮厨干完只汇报结果“菜切好了”，主厨的脑子就不会被“切菜的细节”填满。

- <strong>核心痛点解决</strong>：<strong>上下文退化 (Context Degradation)</strong>。随着对话变长，AI 会变笨。Subagent 在独立的 200K 窗口工作，防止主上下文被污染。
- <strong>工作流示意图</strong>：
- <strong>内置类型</strong>：
- `Explore`：只读模式，快速翻阅代码库。
- `Plan`：规划模式，做架构决策。
- `General-purpose`：通用干活模式。
- <strong>通信模式</strong>：主智能体委托 -> 子智能体执行 -> 返回摘要。

### 3. MCP Connectors（模型上下文协议）：连接真实世界

<strong>小白解释</strong>：给 Claude 装上了“USB 接口”。以前它只能看代码，现在它可以直接连上 GitHub 看 Issue，连上 Slack 看讨论，连上数据库查数据。

- <strong>功能</strong>：标准化外部工具接口，无需逐个集成。
- <strong>神级工作流</strong>：
- 不需要切换 5 个标签页（Jira -> Figma -> Slack -> IDE -> GitHub）。
- Claude 可以直接：读取 Linear 工单 -> 查 Slack 讨论 -> 改代码 -> 提 PR。
- <strong>常用集成</strong>：GitHub, Slack, PostgreSQL, Linear/Jira。

---

## ⚔️ Claude Code vs Cursor

为什么在这个教程中推荐 Claude Code 而不是 Cursor？

- <strong>上下文真实性</strong>：
- <strong>Claude Code</strong>：提供<strong>实打实且明确</strong>的 200K Token 上下文。
- <strong>Cursor</strong>：为了性能和成本，内部可能会进行“静默截断”（Silent Truncation），实际可用上下文往往低于理论上限。
- <strong>适用场景</strong>：
- 处理大型、高耦合项目（需要理解 Auth、API、DB 之间复杂关系）时，Claude Code 的**完整上下文**优势巨大。

---

## 🛠 行动指南

1.  <strong>定义 Skills</strong>：把你的团队规范整理成 Markdown，放入 `~/.claude/skills/`。

2.  <strong>善用 Subagents</strong>：遇到复杂任务，不要在一个对话流里死磕，让 Claude 分解任务。

3.  <strong>连接 MCP</strong>：至少把 GitHub 和本地数据库连上，体验“全知全能”的感觉。
