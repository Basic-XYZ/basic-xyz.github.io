---
title: "Hermes Kanban：Agent 多任务调度与结构化交接"
date: 2026-05-05
description: "Kanban tutorial | Hermes Agent"
tags:
  - "Agent 与工程"
  - "Agent"
  - "Hermes"
  - "Kanban"
  - "多Agent协作"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/hermes-kanban-multi-agent-scheduling.webp" alt="Hermes Kanban：Agent 多任务调度与结构化交接" loading="eager" />
</figure>

[Kanban tutorial | Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban-tutorial)

## 一句话结论

Hermes Kanban 的价值不在于“把任务卡片可视化”，而在于把 Agent 工作流里的**依赖、运行尝试、失败原因、重试历史、结构化交接**变成可查询的执行状态。

它更像一个 Agent 任务操作台，而不是普通个人待办工具。

## 核心机制

Hermes 的看板同时服务三类使用者：

- 人类通过 dashboard 或 CLI 查看、创建、解除阻塞、过滤任务。
- dispatcher 负责认领 ready 任务、生成 worker、检测崩溃和触发重试。
- worker 通过 `kanban_*` 工具读写任务状态，而不是直接看 dashboard。

所有入口都落到同一个 per-board SQLite 数据库，因此 UI、CLI 和 worker 工具看到的是同一份事实。

## 看板列不是重点，执行状态才是重点

教程里的默认列包括：

- `Triage`：原始想法，等待 specifier 补全规格。
- `Todo`：任务已创建，但还在等依赖或尚未分配。
- `Ready`：已分配，等待 dispatcher 认领。
- `In progress`：worker 正在执行。
- `Blocked`：需要人工输入，或断路器停止继续重试。
- `Done`：已完成。

这些列和普通 Kanban 很像，但 Hermes 的关键差别是：任务状态不是靠人拖卡片维护，而是由 worker、dispatcher 和依赖引擎共同推进。

## 四类典型场景

### 1. 单人开发的依赖链

一个功能可以拆成“设计 schema -> 实现 API -> 编写测试”。后置任务通过 `parent` 依赖等待上游完成。只有父任务完成后，下游任务才从 `todo` 自动提升到 `ready`。

更重要的是，上游 worker 完成时会写入 `summary` 和 `metadata`。下游 worker 读取任务时，不需要重新翻长文档，而是直接拿到上游交接信息。

### 2. 多 worker 并行清队列

翻译、转录、文案这类独立任务可以按 assignee 分配给不同 worker。dashboard 可按 tenant 或 assignee 过滤，人类看到的是队列进度，dispatcher 负责持续派发。

这个场景适合“同类任务很多、任务之间依赖少”的批量处理。

### 3. 多角色流水线和重试

PM 写规格，工程师实现，reviewer 审查。若实现被驳回，worker 可以 `kanban_block` 写明阻塞原因。人工解除阻塞后，同一个任务会开启新的 run。

Hermes 的重点是每次尝试都是 `task_runs` 里的独立记录。第二次执行的 worker 能看到第一次为什么失败，而不是从头猜。

### 4. 断路器与崩溃恢复

真实 worker 会遇到缺凭证、OOM、网络错误。Hermes 有两层保护：

- 连续失败超过阈值后进入 `blocked`，避免无限重试。
- worker 进程消失时释放认领，把任务重新放回 `ready`，由后续 worker 接手。

这让看板不仅能表达“做没做完”，还可以表达“为什么没做完、试过几次、下一次应该避开什么”。

## 真正值得借鉴的设计

### 1. `summary + metadata` 是交接通道

普通看板的交接经常散落在评论、PR、日志和聊天记录里。Hermes 要求 worker 完成任务时写结构化摘要：

- 做了什么
- 改了哪些文件
- 跑了哪些测试
- 有哪些关键决策
- 下游应该注意什么

这和当前 vault 的 `log.md`、项目 sessions、会议纪要是同一类思想：重要的不是记录越多越好，而是让下一个执行者能快速接手。

### 2. “运行尝试”比“最新状态”更重要

Hermes 把 retry history 当作一等公民。一次 blocked、一次 crashed、一次 completed 都不会被覆盖。

这对 Agent 协作尤其重要，因为失败原因本身就是上下文资产。它能减少下一个 Agent 重复踩同一个坑。

### 3. 看板适合执行态，不适合知识态

知识库里的 MOC、wikilink、README 解决的是“概念如何连接”。看板解决的是“任务如何推进”。二者不应该互相替代。看板只适合承接“需要推进、分派、阻塞、验收”的任务流
