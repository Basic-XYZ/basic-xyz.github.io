---
title: "AI Agent架构深度解析：为什么Harness而非模型是核心竞争力"
date: 2026-03-18
description: "在AI Agent技术讨论中，一个关键判断逐渐清晰：模型已不再是唯一核心竞争力。随着技术发展，团队注意力正从模型本身转向Harness——这个决定AI产品实际能力的关键架构。YC社区的经典隐喻精准概括这一转变：“The model is…"
tags:
  - "Agent 与工程"
---


[mp.weixin.qq.com](https://mp.weixin.qq.com/s/mNg-fB0DOGIwtTSy43uyVQ)

![image](../assets/reading/inline/why-harness-not-model-is-core-moat-01.webp)

### <strong>🏗️ AI Agent架构的范式转变（背景）</strong>

在AI Agent技术讨论中，一个关键判断逐渐清晰：<strong>模型已不再是唯一核心竞争力</strong>。随着技术发展，团队注意力正从模型本身转向<strong>Harness</strong>——这个决定AI产品实际能力的关键架构。YC社区的经典隐喻精准概括这一转变：<strong>“The model is the engine. The harness is the car. Nobody buys an engine.”</strong>（模型是引擎，Harness是整辆车，没有人会只买一个引擎）。

### <strong>🔍 AI Agent的三层架构（核心结构）</strong>

一个完整的Agent系统可拆解为清晰的三层结构：

| 层级 | 定义 | 核心功能 | 类比 |
| --- | --- | --- | --- |
| <strong>Model</strong> | 模型本身（如GPT、Claude、Gemini） | 根据文本预测下一个token，提供基础推理能力 | <strong>CPU/引擎</strong> |
| <strong>Agent Loop</strong> | 多步推理循环 | 实现"观察环境→模型思考→选择行动→执行工具→获得结果→继续思考"的闭环 | <strong>程序逻辑</strong> |
| <strong>Harness</strong> | 运行和调度系统 | 管理任务、上下文、工具和循环，确保系统稳定运行 | <strong>操作系统/整辆车</strong> |

### <strong>💡 模型的本质：仅作为推理组件（底层能力）</strong>

语言模型本质上只执行单一功能：<strong>根据已有文本预测接下来最可能出现的token</strong>，其结构可简化为"输入→模型→输出"。模型本身不具备：

- 任务目标认知能力
- 任务完成度判断能力
- 工具调用决策能力
- 系统持续运行意识

<strong>结论</strong>：模型只是<strong>推理组件</strong>，不具备完整的"任务执行能力"。

### <strong>🔄 Agent Loop：多步推理的实现（中层逻辑）</strong>

复杂任务（如调研、规划）需要多步骤完成，这催生了**Agent Loop**（智能体循环）结构，典型流程包括：

1. 观察环境（Observe the Environment）
2. 模型思考（Process data, generate internal plans）
3. 选择行动（Choose Action）
4. 执行工具（Execute Tools）
5. 获得结果（Get Results）
6. 继续思考（Continue Thinking）

<strong>技术实现</strong>：以ReAct方法为例，核心逻辑为：

```python
while not finished:
    observation = environment()
    thought = model(observation)
    action = choose(thought)
    result = run_tool(action)
    update_state(result)
```

![image](../assets/reading/inline/why-harness-not-model-is-core-moat-02.webp)

### <strong>🚀 Harness：让模型真正工作的"操作系统"（上层架构）</strong>

Harness源自软件工程中的<strong>Test Harness</strong>概念，在AI Agent中定义为<strong>让模型真正"工作"的运行系统</strong>，包含五大核心能力：

### <strong>(一) 任务管理</strong>

- 核心功能：记住任务目标、已完成步骤、下一步计划
- 关键价值：防止Agent在执行过程中偏离目标
- Agent 在执行任务时，需要一直记住自己在做什么。例如：当前任务目标、已完成步骤、下一步计划。如果没有任务状态管理，Agent 很容易在中途偏离目。

### <strong>(二) 上下文管理</strong>

- 核心功能：筛选和压缩信息（删除无关对话、提取关键结论、合并重复信息）
- 关键价值：解决上下文膨胀导致的"幻觉"（hallucination）、信息污染和任务丢失问题
- 模型能看到的信息，完全由系统决定。如果一个任务运行几十步，上下文就会变得非常庞大。这时系统必须做一件事情：<strong>不断筛选和压缩信息。</strong>例如：删除无关对话、提取关键结论、合并重复信息。如果上下文管理不好，很容易出现：hallucination（幻觉）、信息污染、任务丢失。

### <strong>(三) 工具系统</strong>

- 核心功能：注册外部工具（搜索、代码运行、API调用等），通过prompt让模型感知可用工具
- 关键价值：扩展模型能力边界，实现真实世界交互
- 模型本身不会执行任何真实操作。例如：搜索网页、运行代码、调用 API。这些能力全部来自工具系统。Harness 会把工具注册到系统里，然后通过 prompt 让模型知道：<strong>哪些工具可以使用。</strong>

### <strong>(四) 循环控制</strong>

- 核心功能：管理Agent Loop的最大步骤数、token使用量、超时限制
- 关键价值：避免无限循环，优化资源消耗
- Harness 会负责运行 Agent Loop，并且控制：最大步骤数、token 使用、超时限制。否则 Agent 可能会进入无限循环。

### <strong>(五) 结果验证</strong>

- 核心功能：自检（self-check）、重新生成（rerun）、评估模型（evaluator）
- 关键价值：显著提升任务成功率，增强系统稳定性
- 为了提高稳定性，很多系统会加入一层自动评估，例如：自检（self-check）、重新生成（rerun）、评估模型（evaluator）。这些机制能显著提高任务成功率。

### <strong>📊 模型与Harness的关系：潜力与释放（核心洞察）</strong>

同一个模型在不同Harness架构下表现差异显著，实验表明仅改变<strong>Agent执行结构</strong>（模型不变），任务成功率可提升<strong>数十个百分点</strong>。这揭示：

- <strong>模型 = 潜力</strong>（理论上限）
- <strong>Harness = 潜力释放方式</strong>（实际表现）

优化焦点正从模型本身转向Harness设计，包括：

- prompt结构优化
- memory机制设计
- tool orchestration（工具编排）
- loop策略调整

<strong>Harness 的结构需要根据模型特性进行调整</strong>。
例如：prompt 结构不同、tool 使用策略不同、context 压缩方式不同。
这也是为什么同一个 Agent 框架，在不同模型下效果会差很多。

### <strong>🔧 AI Agent的工程挑战（实践难点）</strong>

真正的技术难点不在于模型选择，而在于系统工程问题：

| 工程难点 | 具体挑战 |
| --- | --- |
| <strong>Context管理</strong> | 任务运行多步后上下文膨胀，需持续过滤压缩 |
| <strong>long-running task</strong> | 长时间任务（几十分钟以上）的状态维护 |
| <strong>状态追踪</strong> | 记录每步产生的信息，防止"忘记任务目标" |
| <strong>失败恢复</strong> | 工具调用失败时的自动重试与策略调整 |
| <strong>prompt结构</strong> | 组织方式直接影响模型推理路径 |

这些问题本质上都不是 AI 算法问题。它们属于<strong>系统工程问题</strong>。也正因为如此，Agent 系统往往更像一个复杂的软件系统，而不是简单的模型调用。

### <strong>🔄 竞争焦点转移：从模型到系统设计（行业趋势）</strong>

随着模型能力趋同，其正逐渐成为基础设施，产品差异越来越取决于<strong>系统设计</strong>。未来竞争优势将来自：

- 更稳定的agent loop
- 更高效的context filtering（上下文过滤）
- 更合理的工具orchestration（工具编排）
- 更可靠的memory system（记忆系统）

主流Agent框架（如LangChain、AutoGPT）的核心目标正是构建更成熟的**Agent Harness**。

### <strong>📝 补充细节</strong>

- <strong>model-aware harness</strong>：针对不同模型特性定制Harness结构（如prompt策略、工具使用方式），因为模型行为模式差异显著（如推理能力强vs工具调用稳定）
- <strong>Harness的本质</strong>：不仅是技术架构，更是将模型潜力转化为实际产品能力的关键桥梁，决定了AI Agent的落地效果

模型提供推理能力。

Agent Loop 让推理可以连续进行。

Harness 负责让整个系统稳定运行。

所以当人们说 <strong>AI Agent 的关键不是模型，而是 Harness</strong> 时，其实是在强调一件事：模型只是动力来源。真正决定产品能力的，是整个系统设计。

就像那句话说的：

**模型是引擎。而用户买的，从来都是整辆车。**

![image](../assets/reading/inline/why-harness-not-model-is-core-moat-03.webp)
