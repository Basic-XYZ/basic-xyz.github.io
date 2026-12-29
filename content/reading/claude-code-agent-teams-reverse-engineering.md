---
title: "Claude Code Agent Teams 逆向工程：架构与协议"
date: 2026-02-27
description: "Reverse-Engineering Claude Code Agent Teams: Architecture and Protocol · nwyin.com"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/claude-code-agent-teams-reverse-engineering.webp" alt="Claude Code Agent Teams 逆向工程：架构与协议" loading="eager" />
</figure>

[Reverse-Engineering Claude Code Agent Teams: Architecture and Protocol · nwyin.com](https://nwyin.com/blogs/claude-code-agent-teams-reverse-engineered)

> <strong>核心主题</strong>: 技术架构解构 —— 深入分析 Claude Code Agent Teams 的基于文件系统的去中心化协作机制、通信协议与生命周期管理。
> 

> <strong>关键词</strong>: `Claude Code`, `Agent Teams`, `Reverse Engineering`, `File-based Coordination`, `Decentralized Architecture`
> 

---

## 💡 一句话核心

Claude Code Agent Teams 采用了一种<strong>基于文件系统的去中心化架构</strong>，通过 `~/.claude/` 目录下的 JSON 文件实现任务分发、状态锁定和代理间通信，无需后台守护进程，展现了极简但有效的多智能体协作模式。

---

## 1. 架构概览 (Architecture Overview)

Agent Team 由四个核心组件构成，所有协调工作完全依赖于文件系统：

| 组件 | 角色与职责 |
| --- | --- |
| <strong>Team Lead</strong> | 创建团队、生成队友的主 Claude Code 会话。本质上只是一个拥有额外工具（`TeamCreate` 等）的普通会话。 |
| <strong>Teammates</strong> | 独立的 Claude Code 进程，拥有独立的上下文窗口。 |
| <strong>Task List</strong> | 存储在磁盘上的共享工作项（JSON 文件）。 |
| <strong>Mailbox</strong> | 每个代理的收件箱文件，用于消息投递。 |

### 📂 文件系统协调层

整个协作层位于 `~/.claude/`，是唯一的协调基质：

```bash
~/.claude/
├── teams/{team-name}/
│   ├── config.json                  # 团队成员注册表
│   └── inboxes/{agent-name}.json    # 每个代理的邮箱
└── tasks/{team-name}/
    ├── .lock                        # flock() 文件锁，用于并发控制
    ├── .highwatermark               # 自增计数器
    ├── 1.json                       # 任务文件 1
    ├── 2.json                       # 任务文件 2
    └── ...
```

这是一个<strong>根本上的去中心化设计</strong>。没有后台进程，协调通过共享文件访问自发涌现。

---

## 2. 共享任务列表 (The Shared Task List)

### 📝 任务文件格式

每个任务存储为独立的 JSON 文件。

```json
{
  "id": "1",
  "subject": "Hunt for bugs across the codebase",
  "description": "...",
  "activeForm": "Hunting for bugs",
  "owner": "bug-hunter",
  "status": "completed",
  "blocks": [],
  "blockedBy": []
}
```

- <strong>id</strong>: 数字 ID，通过 `.highwatermark` 自增。
- <strong>status</strong>: `pending` → `in_progress` → `completed` (或 `deleted`)。
- <strong>blockedBy</strong>: 依赖关系，必须等待阻塞任务完成后才能认领。

### 🔒 并发控制与认领

- <strong>`.lock`</strong>: 一个 0 字节文件，用于文件系统级别的互斥锁 (`flock()`)。
- <strong>认领策略</strong>: 队友倾向于优先认领 ID 最小的任务。如果 `blockedBy` 非空，则必须等待前置任务终结。

---

## 3. 代理间通信 (Inter-Agent Communication)

通信采用 <strong>邮箱模式 (Mailbox Pattern)</strong>，本质是“文件追加 + 文件轮询”。

### 📬 邮箱文件结构

位于 `~/.claude/teams/{team-name}/inboxes/{agent-name}.json`。

```json
[
  {
    "from": "team-lead",
    "text": "{\"type\":\"task_assignment\",\"taskId\":\"1\",...}", 
    "timestamp": "2026-02-18T02:37:16.890Z",
    "read": false
  }
]
```

- <strong>JSON-in-JSON</strong>: `text` 字段包含序列化的内部消息对象。
- <strong>消息类型</strong>:
    - `task_assignment`: Lead → Teammate (分配任务)
    - `message`: Any → Any (直接消息)
    - `broadcast`: Lead → All (广播消息，线性增加 Token 成本)
    - `shutdown_request`: Lead → Teammate (请求停机)
    - `idle_notification`: Teammate → Lead (自动发送，表示回合结束)

### 📡 投递机制

- <strong>写路径</strong>: 发送者追加新条目到接收者的邮箱文件。
- <strong>读路径</strong>: 接收者轮询自己的邮箱文件。新消息被注入为合成的对话回合（看起来像用户发送的一样）。

---

## 4. 代理生成与生命周期 (Agent Spawning and Lifecycle)

### 🌱 进程模型

- 每个队友是一个<strong>独立的 `claude` CLI 进程</strong>。
- 由 Lead 通过 `Task` 工具调用生成。
- 环境变量 `CLAUDE_CODE_TEAM_NAME` 自动设置。

### 🧠 上下文初始化

队友加载与新会话相同的项目上下文（`CLAUDE.md`, MCP, Skills），但<strong>不继承 Lead 的对话历史</strong>。它们只拥有 Spawn Prompt 作为初始上下文。

### 💤 空闲检测 (Idle Detection)

- 在每个 LLM 回合后，队友自动进入空闲状态，并发送 `idle_notification` 给 Lead。
- 这是正常休息状态，而非错误。
- 发送消息给空闲队友会将其唤醒（下一次轮询时）。

### 🛑 停机协议

1.  Lead 发送 `shutdown_request`。

2.  队友批准（优雅退出）或拒绝（继续工作并解释）。

3.  通过 `TeamDelete` 清理 `~/.claude/teams/` 和 `~/.claude/tasks/`。

---

## 5. 质量门控与钩子 (Quality Gates and Hooks)

Agent Teams 集成了 Claude Code 的 Hook 系统以强制质量标准：

### `TeammateIdle` Hook

- 触发时机：队友即将进入空闲状态时。
- 作用：如果退出码为 2，则阻止空闲，将 stderr 作为反馈发送回队友，迫使其继续工作。

### `TaskCompleted` Hook

- 触发时机：任务被标记为完成时。
- 作用：如果退出码为 2，阻止完成并反馈错误。

---

## 6. Token 经济学 (Token Economics)

- <strong>成本激增</strong>：Agent Teams 的 Token 消耗约为标准会话的 <strong>7 倍</strong>。
- <strong>原因</strong>：每个队友维护独立的完整上下文窗口，且广播消息会线性增加成本。

---

## 📊 架构总结 (Architecture Summary)

| 维度 | Claude Code Agent Teams 特性 |
| --- | --- |
| <strong>协调基质</strong> | 平面文件 (`~/.claude/tasks/`, `~/.claude/teams/`) |
| <strong>任务格式</strong> | 单个 JSON 文件 + `.lock` 锁 |
| <strong>消息传递</strong> | JSON 邮箱文件 (追加 + 轮询) |
| <strong>代理生命周期</strong> | 自管理的 CLI 进程 |
| <strong>工作隔离</strong> | 共享工作目录 |
| <strong>合并策略</strong> | 无 (代理直接编辑文件) |
| <strong>拓扑结构</strong> | Lead + 平级队友 (Peer-to-Peer 消息) |
| <strong>状态持久性</strong> | 仅文件; 无进程内恢复 |
| <strong>并发控制</strong> | 隐式 (团队规模 = 队友数量) |
