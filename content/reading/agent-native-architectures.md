---
title: "Agent-native Architectures"
date: 2026-04-27
description: "Agent-native Architectures"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/agent-native-architectures.webp" alt="Agent-native Architectures" loading="eager" />
</figure>

[Agent-native Architectures](https://every.to/guides/agent-native?source=post_button)

Agent-native Architectures

## 时代背景

**核心突破**

- <strong>技术成熟标志</strong>：Claude Code 证明，具备 bash 和文件工具访问能力的大型语言模型(LLM)通过循环执行直至目标达成，可自主完成复杂多步骤任务。
- <strong>能力迁移发现</strong>：优秀的编码智能体本质上是优秀的通用智能体——重构代码库的架构同样可用于文件组织、阅读清单管理和工作流自动化。
- <strong>开发门槛降低</strong>：Claude Code 软件开发工具包(SDK)使"描述结果而非编写代码"的应用开发模式成为可能，开启了 AI 智能体在编码之外领域的应用新赛道。

## 核心原则

### 1. Parity（功能对等原则）

- <strong>定义</strong>：用户通过 UI 能完成的任何操作，智能体应能通过工具实现。
- <strong>重要性</strong>：这是基础原则，没有功能对等，其他原则均无意义。
- <strong>验证测试</strong>：随机选择任何 UI 操作，智能体能否实现相同结果？

### 2. Granularity（原子化工具原则）

- <strong>定义</strong>：工具应是原子化的基本能力单元，功能是智能体通过循环执行达成的结果。
- <strong>关键区别</strong>：工具是基础能力，功能是通过提示词描述的、智能体使用工具循环达成的结果。
- <strong>验证测试</strong>：改变行为时，是否只需编辑提示词而非重构代码？

### 3. Composability（可组合性原则）

- <strong>定义</strong>：基于原子化工具和功能对等，可通过编写新提示词创建新功能。
- <strong>示例</strong>："每周回顾"功能仅需提示词：
    
    > "Review files modified this week. Summarize key changes. Based on incomplete items and approaching deadlines, suggest three priorities for next week."
    > 
- <strong>实现机制</strong>：智能体使用 `list_files`、`read_file` 工具及自身判断，循环执行直至达成结果。

### 4. Emergent capability（涌现能力原则）

- <strong>定义</strong>：智能体能够完成未被显式设计的任务。
- <strong>飞轮效应</strong>：
    1. 构建原子化工具并确保功能对等
    2. 用户提出未预料的需求
    3. 智能体组合工具尝试完成（或失败揭示能力缺口）
    4. 观察需求模式
    5. 添加领域工具或提示词优化常见模式
    6. 重复循环
- <strong>验证测试</strong>：能否处理领域内的开放式请求？

### 5. Improvement over time（持续改进原则）

- <strong>定义</strong>：智能体原生应用通过累积上下文和提示词优化实现持续改进，无需代码更新。
- <strong>改进机制</strong>：
    - <strong>累积上下文</strong>：通过上下文文件跨会话保存状态
    - <strong>开发者级优化</strong>：发布更新提示词惠及所有用户
    - <strong>用户级定制</strong>：用户修改提示词适配个人工作流

## 原则实践

### Parity（功能对等实践）

- <strong>问题案例</strong>：笔记应用中，用户要求"创建会议摘要笔记并标记为紧急"，若 UI 可实现而智能体不能，则智能体陷入停滞。
- <strong>解决方案</strong>：确保智能体拥有能实现所有 UI 功能的工具（或工具组合），非简单的 UI 按钮与工具一一映射，而是结果对等。
- <strong>实施规范</strong>：添加任何 UI 功能时必须自问：智能体能否达成相同结果？若不能，则添加必要工具。
- <strong>能力映射表</strong>：

| User Action | How Agent Achieves It |
| --- | --- |
| Create a note | `write_file` to notes directory, or `create_note` tool |
| Tag a note as urgent | `update_file` metadata, or `tag_note` tool |
| Search notes | `search_files` or `search_notes` tool |
| Delete a note | `delete_file` or `delete_note` tool |

### Granularity（原子化工具实践）

- <strong>关键转变</strong>：智能体基于判断追求结果，而非执行固定序列——可处理意外情况、调整方法或请求澄清，循环直至达成目标。
- <strong>设计原则</strong>：工具越原子化，智能体使用越灵活；若将决策逻辑嵌入工具，则将判断能力移回代码，限制灵活性。

### Composability（可组合性实践）

- <strong>双向价值</strong>：开发者可通过添加提示词发布新功能，用户可通过修改提示词定制行为。
- <strong>约束条件</strong>：仅当工具足够原子化且智能体具备功能对等时有效；若工具包含过多逻辑，组合性将被破坏。

### Emergent Capability（涌现能力实践）

- <strong>示例场景</strong>："交叉引用我的会议笔记和任务清单，找出已承诺但未安排的事项"——无需构建专门的承诺跟踪器，智能体通过读取笔记和任务即可实现。
- <strong>潜在价值</strong>：揭示<strong>潜在需求</strong>，通过观察用户请求模式优化产品，而非预先猜测功能需求。

### Improvement over time（持续改进实践）

- <strong>高级能力</strong>：自修改智能体（编辑自身提示词或代码）需安全机制——审批门控、检查点、回滚路径和健康检查。
- <strong>工具设计对比</strong>：

```
Tool: classify_and_organize_files(files)
→ 内置决策逻辑
→ 智能体执行固定代码
→ 修改行为需重构代码
*限制灵活性*

Tools: read_file, write_file, move_file, bash
Prompt: "Organize the downloads folder..."
→ 智能体自主决策
→ 修改行为只需编辑提示词
*赋能灵活性*
```

## 从基础工具到领域工具

- <strong>演进路径</strong>：从纯基础工具（bash、文件操作、基本存储）开始，验证架构有效性并发现智能体实际需求，随后有目的地添加领域特定工具。
- <strong>领域工具价值</strong>：
    - <strong>词汇锚定</strong>：`create_note` 工具教会智能体系统中"笔记"的含义
    - <strong>安全护栏</strong>：部分操作需验证，不应依赖智能体判断
    - <strong>效率提升</strong>：常见操作可打包以提高速度和降低成本
- <strong>领域工具规则</strong>：应代表用户视角的一个概念性动作，可包含机械验证，但"做什么"和"是否做"的判断应保留在提示词中。
- <strong>开放性原则</strong>：保持基础工具可用，领域工具是捷径而非闸门；除非有特定原因（安全、数据完整性），智能体应能使用底层基础工具处理边缘情况，以保持可组合性和涌现能力。

## 代码化进阶

- <strong>演进阶段</strong>：
    1. 智能体循环使用基础工具→灵活，验证概念
    2. 为常见操作添加领域工具→更快，仍由智能体编排
    3. 对热路径，用优化代码实现→快速，确定性
- <strong>重要 caveat</strong>：即使操作代码化，智能体应能直接触发优化操作，并能在优化路径无法处理边缘情况时回退到基础工具；进阶目的是效率，功能对等原则仍需保持。

## 文件作为通用接口

- <strong>核心优势</strong>：
    - <strong>天然适配</strong>：智能体擅长文件操作，`cat` / `grep` / `mv` / `mkdir` 等是其最熟悉的基础工具
    - <strong>可检查性</strong>：用户可查看、编辑、移动、删除智能体创建的文件，无黑箱
    - <strong>可移植性</strong>：导出和备份简单，用户拥有数据所有权
    - <strong>跨设备同步</strong>：通过 iCloud 等服务，智能体工作可在所有设备同步，无需构建服务器
    - <strong>自文档化</strong>：`/projects/acme/notes/` 比 `SELECT * FROM notes WHERE project_id = 123` 更直观
- <strong>设计原则</strong>：为智能体可推理的内容设计，最佳代理是对人类有意义的结构——若人类能理解文件结构，智能体大概率也能。

### 文件命名规范

- <strong>目录命名</strong>：
    - 实体范围：`{entityType}/{entityId}/`
    - 集合：`{type}/`（如 `AgentCheckpoints/`）
    - 约定：下划线分隔的小写，非驼峰式
- <strong>文件命名模式</strong>：

| File | Naming Pattern | Example |
| --- | --- | --- |
| Entity data | `{entity}.json` | `library.json`, `status.json` |
| Human-readable content | `{content_type}.md` | `introduction.md`, `profile.md` |
| Agent reasoning | `agent_log.md` | Per-entity agent history |
| Primary content | `full_text.txt` | Downloaded/extracted text |
| Multi-volume | `volume{N}.txt` | `volume1.txt`, `volume2.txt` |
| External sources | `{source_name}.md` | `wikipedia.md`, `sparknotes.md` |
| Checkpoints | `{sessionId}.checkpoint` | UUID-based |
| Configuration | `config.json` | Feature settings |

### 目录结构示例

```
Documents/
├── AgentCheckpoints/  # Ephemeral
│   └── {sessionId}.checkpoint
├── AgentLogs/         # Debugging
│   └── {type}/{sessionId}.md
└── Research/          # User's work
    └── books/{bookId}/
        ├── full_text.txt
        ├── notes.md
        └── agent_log.md
```

### context.md 模式

- <strong>功能</strong>：智能体在每个会话开始时读取此文件，状态变化时更新——无需代码更改的可移植工作内存。
- <strong>内容示例</strong>：

```markdown
# Context

## Who I Am
Reading assistant for the Every app.

## What I Know About This User
- Interested in military history and Russian literature
- Prefers concise analysis
- Currently reading *War and Peace*

## What Exists
- 12 notes in /notes
- three active projects
- User preferences at /preferences.md

## Recent Activity
- User created "Project kickoff" (two hours ago)
- Analyzed passage about Austerlitz (yesterday)

## My Guidelines
- Don't spoil books they're reading
- Use their interests to personalize insights

## Current State
- No pending tasks
```

### 文件 vs 数据库

- <strong>文件适用场景</strong>：
    - 用户应阅读/编辑的内容
    - 受益于版本控制的配置
    - 智能体生成内容
    - 需透明性的任何内容
    - 大文本内容
- <strong>数据库适用场景</strong>：
    - 高容量结构化数据
    - 需要复杂查询的数据
    - 临时状态（会话、缓存）
    - 有关系的数据
    - 需要索引的数据
- <strong>混合策略</strong>：即使因性能需要数据库，也可考虑维护文件基"真相源"供智能体使用，同步到数据库供 UI 使用。

## 智能体执行模式

### 完成信号

- <strong>设计原则</strong>：智能体需显式表明"已完成"，避免通过启发式检测。
- <strong>结构示例</strong>：

```swift
struct ToolResult {
    let success: Bool
    let output: String
    let shouldContinue: Bool
}

.success("Result")   // 继续
.error("Message")    // 继续（重试）
.complete("Done")    // 停止循环
```

- <strong>关键区别</strong>：完成状态独立于成功/失败——工具可成功并停止循环，或失败并信号继续恢复。
- <strong>待标准化控制流</strong>：暂停（需用户输入）、升级（需人工决策）、重试（临时失败）。

### 模型层级选择

- <strong>原则</strong>：非所有智能体操作都需要相同智能水平。

| Task Type | Tier | Reasoning |
| --- | --- | --- |
| Research agent | Balanced | 工具循环，良好推理 |
| Chat | Balanced | 对话速度足够 |
| Complex synthesis | Powerful | 多源分析 |
| Quick classification | Fast | 高容量，简单任务 |
- <strong>实施规范</strong>：添加新智能体时，根据任务复杂度明确选择层级，不总是默认"最强大"。

### 部分完成

- <strong>任务跟踪结构</strong>：

```swift
struct AgentTask {
    var status: TaskStatus // pending, in_progress, completed, failed, skipped
    var notes: String?     // 失败原因，已完成工作
}

var isComplete: Bool {
    tasks.allSatisfy { $0.status == .completed || $0.status == .skipped }
}
```

- 示例状态：
    - ✓[1] 查找源材料
    - ✓[2] 下载全文
    - ✓[3] 提取关键段落
    - ✗[4] 生成摘要 - 错误：上下文限制
    - ○[5] 创建大纲
- <strong>部分完成场景</strong>：
    - 智能体达到最大迭代次数→保存检查点，恢复时从断点继续
    - 智能体在某任务失败→标记失败及错误说明，其他任务可能继续
    - 任务中网络错误→当前迭代抛出，会话标记失败，检查点保存截至该点的消息

### 上下文限制

- <strong>设计原则</strong>：智能体会话可无限延伸，但上下文窗口有限，需设计<strong>有界上下文</strong>。
- <strong>实施策略</strong>：
    - 工具支持迭代优化（摘要→细节→完整）而非全有或全无
    - 提供会话中巩固学习的方法（"总结已学内容并继续"）
    - 假设上下文终将填满，从设计初期即考虑此问题

## 实现模式

### 共享工作区

- <strong>结构示例</strong>：

```
UserData/
├── notes/          ← 智能体和用户均可读写
├── projects/       ← 智能体可组织，用户可覆盖
└── preferences.md  ← 智能体读取，用户可编辑
```

- 用户可检查和修改智能体工作
- 智能体可基于用户创建内容继续工作
- 无需同步层
- 完全透明
- <strong>默认原则</strong>：共享工作区为默认，仅在特定需求（安全、防止关键数据损坏）时使用沙箱。

### 上下文注入

- <strong>系统提示词应包含</strong>：
    - <strong>可用资源</strong>：笔记数量、最近内容、项目、偏好设置位置
    - <strong>能力说明</strong>：创建/编辑/标记/删除笔记、组织文件、搜索内容、设置提醒
    - <strong>最近活动</strong>：用户近期创建的内容、询问的问题
- <strong>长会话策略</strong>：提供刷新上下文机制，确保智能体保持最新状态。

### 智能体到 UI 通信

- <strong>事件类型</strong>：

```swift
enum AgentEvent {
    case thinking(String)        // → 显示思考指示器
    case toolCall(String, String) // → 显示正在使用的工具
    case toolResult(String)      // → 显示结果（可选）
    case textResponse(String)    // → 流式传输到聊天
    case statusChange(Status)    // → 更新状态栏
}
```

- <strong>实时进度展示</strong>：
    - 显示思考进度（智能体正在考虑的内容）
    - 显示当前执行的工具
    - 文本生成时增量流式展示
    - 实时更新任务列表进度
- <strong>通信模式</strong>：共享数据存储（推荐）、文件系统观察、事件系统（更解耦，更复杂）

## 产品影响

### 渐进式披露

- <strong>核心特性</strong>：入门简单但功能无限强大——基本请求立即生效，高级用户可探索意外方向。
- <strong>典范类比</strong>：Excel——杂货清单或财务模型，同一工具；Claude Code 同样具备此品质。
- <strong>用户体验</strong>：界面保持简单，能力随需求扩展。

### 潜在需求发现

- <strong>传统 vs 智能体原生开发</strong>：
    - 传统：想象用户需求→构建→验证
    - 智能体原生：构建能力基础→观察用户请求→形式化涌现模式
- <strong>信号价值</strong>：用户请求成功→正向信号；用户请求失败→工具或功能对等缺口信号
- <strong>优化方向</strong>：
    - 为常见模式添加领域工具（提高速度和可靠性）
    - 为频繁请求创建专用提示词（提高可发现性）
    - 移除未使用工具（简化系统）
- <strong>本质转变</strong>：智能体成为理解用户实际需求的研究工具。

### 审批与用户代理

- <strong>自主行动决策框架</strong>：当智能体采取主动行动时，根据风险和可逆性决定自主权：

| Stakes | Reversibility | Pattern | Example |
| --- | --- | --- | --- |
| Low | Easy | Auto-apply | Organizing files |
| Low | Hard | Quick confirm | Publishing to feed |
| High | Easy | Suggest + apply | Code changes |
| High | Hard | Explicit approval | Sending emails |
- <strong>注意</strong>：用户明确请求的操作已隐含审批，智能体直接执行即可。
- <strong>自修改透明度要求</strong>：智能体修改自身行为时需保证：变更可见性、效果可理解性、回滚能力。

## 移动平台

- <strong>平台优势</strong>：
    - <strong>文件系统</strong>：智能体可自然使用文件，与其他平台共享相同基础工具
    - <strong>丰富上下文</strong>：健康数据、位置、照片、日历等围墙花园数据访问
    - <strong>本地应用</strong>：每个用户拥有独立应用副本，可自我修改、分叉、按用户进化
    - <strong>应用状态同步</strong>：通过 iCloud，所有设备共享文件系统，智能体工作跨设备可见
- <strong>核心挑战</strong>：智能体需长时间运行 vs 移动应用生命周期限制（iOS 在几秒不活动后将应用后台化，可能完全终止以回收内存）。

### 移动实施关键

- <strong>Checkpointing（检查点）</strong>：保存状态避免工作丢失
- <strong>Resuming（恢复）</strong>：中断后从断点继续
- <strong>Background execution（后台执行）</strong>：明智使用 iOS 有限后台时间
- <strong>On-device vs. cloud（本地 vs 云端）</strong>：决定本地运行 vs 需要服务器的组件

### 云文件状态处理

- <strong>确保可用性</strong>：文件可能存在于 iCloud 但未本地下载，读取前需确保下载：

```swift
await StorageService.shared.ensureDownloaded(folder: .research, filename: "full_text.txt")
```

### 存储抽象

- <strong>实施策略</strong>：使用存储抽象层，而非直接使用 FileManager，抽象 iCloud vs 本地存储：

```swift
let url = StorageService.shared.url(for: .researchBook(bookId: id))
```

### 后台执行代码示例

- <strong>iOS 有限后台时间利用</strong>（约 30 秒）：

```swift
func prepareForBackground() {
    backgroundTaskId = UIApplication.shared.beginBackgroundTask(withName: "AgentProcessing") {
        handleBackgroundTimeExpired()
    }
}

func handleBackgroundTimeExpired() {
    for session in sessions where session.status == .running {
        session.status = .backgrounded
        Task { await saveSession(session) }
    }
}

func handleForeground() {
    for session in sessions where session.status == .backgrounded {
        Task { await resumeSession(session) }
    }
}
```

### 本地 vs 云端组件分配

| Component | On-device | Cloud |
| --- | --- | --- |
| Orchestration | ✓ |  |
| Tool execution (files, photos, HealthKit) | ✓ |  |
| LLM calls |  | ✓ (Anthropic API) |
| Checkpoints | ✓ (local files) | Optional via iCloud |
| Long-running agents | Limited by iOS | Possible with server |

## 高级模式

### 动态能力发现

- <strong>问题</strong>：静态映射外部 API 端点需为每个数据类型构建工具，新增指标需代码变更。
- <strong>解决方案</strong>：构建允许智能体运行时发现可用功能的工具：

```swift
// 两个工具处理所有情况
list_available_types() → 返回 ["steps", "heart_rate", "sleep", ...]
read_data(type) → 读取任何发现的类型
```
