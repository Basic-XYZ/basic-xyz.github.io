---
title: "从 Prompt 到 Context，再到 Harness：AI 工程为什么正在从“写提示词”走向“设计运行系统”"
date: 2026-04-18
description: "AI 工程的重心，正在从“怎么跟模型说清楚”，逐渐转向“怎么把模型放进一个稳定、可控、可恢复的系统里，让它真正把事情做完”。"
tags:
  - "Agent 与工程"
  - "入门指南"
---


Harness Engineering。

AI 工程的重心，正在从“怎么跟模型说清楚”，逐渐转向“怎么把模型放进一个稳定、可控、可恢复的系统里，让它真正把事情做完”。

所以今天我想分享 4 个问题：

1. Harness Engineering 到底是什么。
2. 为什么会从 Prompt Engineering 走到 Context Engineering，再走到 Harness Engineering。
3. 我们今天大概处在哪个阶段。
4. 对公司里的技术团队来说，我们是知道这个概念就够了，还是已经应该开始投入这件事。

![image](../assets/reading/inline/prompt-to-context-to-harness-evolution-01.webp)

# 第一部分：整体概念（3 分钟）

先讲一个最容易记住的类比。

如果把模型看成引擎，那么 Harness 更像整辆车，或者更像操作系统。

模型本身提供的是推理能力，但它并不天然等于一个能稳定工作的 Agent。

一个真正可运行的 Agent 系统，至少有三层：

- 最底层是 Model，也就是模型本身。
- 中间层是 Agent Loop，也就是观察、思考、行动、拿反馈、再继续的循环。
- 最上面是 Harness，也就是把任务、上下文、工具、状态、验证和控制机制组织起来的运行系统。

所以我更愿意把 Harness 理解成：

**它不是一个功能点，而是一整套让模型持续做对事情的运行时设计。**

也正因为如此，Harness 解决的问题，不是“模型会不会回答”，而是：

- 它会不会跑偏。
- 它能不能稳定跑很长的任务。
- 它调用工具会不会乱。
- 它出错之后能不能恢复。
- 我们能不能知道它到底是怎么做出这个结果的。

这一层一旦缺失，大家就会遇到一个很熟悉的情况：

Demo 很惊艳，但一上线就开始循环、失忆、跑偏、误调用工具。

所以，从工程角度看，Harness 其实是在补“模型和生产系统之间”的那一大段鸿沟。

# 第二部分：为什么会从 Prompt 走到 Context，再走到 Harness（4 分钟）

## 2.1 Prompt Engineering 在解决什么

最早一波 AI 工程，重点基本都在 Prompt Engineering。

本质上是在研究三件事：

- 怎么把任务描述清楚。
- 怎么约束输出。
- 怎么激发模型已经具备的能力。

这在单轮任务里是非常有效的。

比如总结、分类、改写、抽取，很多事情写好 prompt 就能明显提升效果。

但一旦任务开始变复杂，问题就来了。

比如你让模型去完成一个多步骤任务，它不仅要理解你的要求，还要：

- 知道当前正在做哪一步。
- 知道还缺哪些信息。
- 调工具去拿数据。
- 处理历史上下文。
- 判断自己是不是做对了。

这时候你会发现，问题已经不是“一句话 prompt 怎么写”了。

## 2.2 Context Engineering 在解决什么

于是工程重心往前走了一步，进入 Context Engineering。

这个阶段关注的是：

**在当前这一轮推理里，到底让模型看到哪些信息。**

包括：

- 系统指令
- 历史对话
- 检索结果
- 工具说明
- 用户目标
- 外部记忆

也就是说，Context Engineering 不再只关心 prompt 这一个文本块，而是关心“当前时刻进入上下文窗口的整套信息组合”。

这个阶段的贡献非常大，因为它让大家意识到：

AI 效果变差，很多时候不是模型不够强，而是喂给它的信息太乱、太多、太旧，或者不在正确时机出现。

但视频里也提了一个很关键的提醒：

**成熟的 Context Engineering 关注的已经不只是检索，而是整条执行链路。**

也正因为这样，它天然会继续往下走，走到 Harness。

## 2.3 Harness Engineering 为什么会出现

因为到了真实 Agent 场景里，大家面对的问题已经变成：

- 上下文越来越长，怎么压缩。
- 任务执行几十步以后，怎么不丢状态。
- 工具调用失败了，怎么回退。
- Agent 开始乱跑了，怎么拦住。
- 结果出来了，怎么验证不是“看起来对”。

这些问题，本质上都不是“写 prompt”的问题，也不完全是“给什么信息”的问题。

它们是**运行系统设计**的问题。

所以 Prompt、Context、Harness 这三者并不是相互替代关系，而是逐层升级：

- Prompt 在优化表达。
- Context 在优化输入环境。
- Harness 在优化执行系统。

[这里建议放图：Prompt / Context / Harness 三层对比图]

# 第三部分：Harness 具体包含什么（4 分钟）

我把视频和之前的资料综合下来，觉得可以把 Harness 拆成 5 个最值得讲的部分。

## 3.1 Environment

第一层是环境。

Agent 不是只在聊天框里思考，它需要一个可以工作的地方。

比如浏览器、终端、文件系统、数据库、代码仓库。

没有环境，它只能回答；有了环境，它才可能执行。

## 3.2 Tool

第二层是工具。

重点不是把 100 个工具堆给模型，而是把能力做成清晰、低歧义、容易选用的接口。

一个不好的工具系统，会让模型频繁选错、传错参数、重复调用。

一个好的工具系统，实际上是在替模型分担复杂度。

## 3.3 Control

第三层是控制。

比如最大步数、超时、权限、重试、速率限制、异常中断。

这一层非常像传统系统里的治理与保护机制。

没有这层，Agent 很容易进入无限循环或者做出高风险动作。

## 3.4 Memory

第四层是记忆。

这也是我觉得很多团队最容易低估的一层。

长流程任务里，不能指望模型自己一直记住所有状态。

所以必须把目标、进度、关键中间结果、checkpoint 外部化。

视频里还特别提到一个早期误区，就是把所有规则和背景都塞到一个巨大的 `AGENTS.md` 里。

结果不是更稳定，而是更容易爆上下文，让 Agent 更糊涂。

## 3.5 Evaluation

第五层是验证。

这层在生产环境里特别关键。

而且视频有一个我觉得很值得拿出来讲的判断：

**Evaluator 不是只看代码，而是带环境的验证。**

什么意思？

就是你不能只检查“输出文本像不像对”，你要检查：

- 页面是不是被真的操作了。
- 结果是不是在真实环境里成立。
- 流程有没有完成闭环。

这一点，对所有想做生产级 Agent 的团队都非常关键。

# 第四部分：我们今天大概处在哪个阶段（2 分钟）

如果让我做一个很粗的判断，我会说：

现在大多数团队已经不再停留在 Prompt Engineering 阶段了，至少已经意识到 Context 很重要。

但真正成熟地进入 Harness 阶段的团队还不多。

很多团队现在其实处在一个“半过渡态”：

- 已经开始做 RAG、做知识库、做工具调用。
- 也知道光调 prompt 不够。
- 但还没有把运行环境、状态管理、验证机制、恢复能力做成完整系统。

所以我们其实处在一个挺关键的时间点：

**行业共识已经开始从模型能力，转向系统设计能力。**

但大多数团队的工程实践，还在从 Context 走向 Harness 的路上。

# 第五部分：我们是了解它就够了，还是要真正做它（3 分钟）

我的结论是分场景的。

如果你们做的只是轻量问答、内容生成、单轮辅助，那理解 Harness 这个概念就够了。

因为这类系统的主要矛盾还没有走到 runtime 这一层。

但如果你们做的是：

- 多步任务执行
- 业务流程自动化
- 编码 Agent
- 研究 Agent
- 浏览器/终端/数据分析 Agent
- 需要长时间运行和结果可验证的系统

那就不能只是“知道这个词”。

你们迟早会开始做 Harness，只是时间早晚的问题。

因为一旦系统进入真实生产环境，真正卡住团队的往往不是模型本身，而是：

- 工具接口设计得好不好
- 状态有没有外部化
- 规则是不是系统强制执行
- 结果有没有 eval
- 环境是不是隔离可控

所以从企业视角看，更值得投入的，不一定只是“追最新模型”，而是把现有模型放进更好的系统里，把它的潜力稳定释放出来。

# 结尾（1 分钟）

最后我想把今天的内容收成一句话：

如果说 Prompt Engineering 解决的是“怎么把话说对”，Context Engineering 解决的是“怎么把信息给对”，那么 Harness Engineering 解决的就是“怎么把整个系统搭对”。

而这件事的意义在于，**AI 工程正在从“提示词优化问题”，变成“运行时系统设计问题”。**

所以我觉得 Harness 不是一个只需要知道的新概念，而是所有想把 Agent 做进真实业务里的团队，接下来都要面对的一层工程能力。

**下一阶段的 AI 工程竞争，越来越不是谁更会写 prompt，而是谁更会设计系统。**

# 可选 Q&A 预备答案

## Q1：Harness 会不会只是 Agent 圈子里的新包装词？

我的看法是，不完全是。

它当然有概念包装的一面，但它对应的问题是真实存在的：长流程、状态、控制、验证、恢复、环境治理，这些都不是旧词能完整覆盖的。

## Q2：是不是模型越强，Harness 就越不重要？

恰恰相反。

模型越强，能做的任务越复杂，系统层面的稳定性问题就越突出，所以 Harness 会更重要。

## Q3：我们应该从哪里开始做？

可以先做 4 件小事：

1. 梳理现有 Agent 任务链路里最容易失控的点。
2. 给关键步骤增加状态记录和 checkpoint。
3. 把关键规则从 prompt 挪到系统约束里。
4. 增加最基础的 evaluator 和回归验证。

# 参考资料

- 视频：[https://www.bilibili.com/video/BV1Zk9FBwELs/](https://www.bilibili.com/video/BV1Zk9FBwELs/)
- 既有笔记 1：
- 既有笔记 2：
- 既有笔记 3：
- Context Engineering 笔记：
- OpenAI：[https://openai.com/index/harness-engineering/](https://openai.com/index/harness-engineering/)
- LangChain：[https://blog.langchain.com/improving-deep-agents-with-harness-engineering/](https://blog.langchain.com/improving-deep-agents-with-harness-engineering/)

---

## 延伸附记：Harness Engineering：生产级 AI Agent Runtime 的架构与设计原则

创建时间: 2026年3月18日 18:46

[mp.weixin.qq.com](https://mp.weixin.qq.com/s/adQSYnS_vMjXr0DKILWIMA)

![image.png](Harness%20Engineering%EF%BC%9A%E7%94%9F%E4%BA%A7%E7%BA%A7%20AI%20Agent%20Runtime%20%E7%9A%84%E6%9E%B6%E6%9E%84%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%8E%9F%E5%88%99/image.png)

### <strong>🚀 引言：AI Agent 的稳定性挑战</strong>

很多团队首次开发 AI Agent 时会经历共同阶段：Demo 表现惊艳，但上线后问题频发——无限循环、任务偏离目标、工具调用混乱、"失忆"等。多数人第一反应认为是<strong>模型不够强</strong>，但实际工程实践表明：<strong>大多数问题不在模型，而在系统</strong>，更准确地说，在 <strong>Harness</strong>。

若将 AI Agent 比作汽车：模型是<strong>引擎</strong>，Agent Loop 是<strong>传动系统</strong>，而 <strong>Harness 是整辆车的结构</strong>，是决定系统稳定性的关键。

### <strong>🔍 Harness Engineering 的定位</strong>

在 AI Agent 系统中，工程重心分为三个层次：

- <strong>Model Engineering</strong>：负责模型能力（推理、规划、生成）
- <strong>Agent Design</strong>：负责任务策略（任务分解、工具选择、执行流程）
- <strong>Harness Engineering</strong>：负责构建运行系统，确保 Agent 稳定执行长流程任务
    
    <strong>核心区别</strong>：Prompt Engineering 解决模型如何思考，Harness Engineering 解决系统如何运行。
    

### <strong>🔄 最小 Harness 的局限</strong>

简化的 Agent 系统可抽象为 <strong>Agent Loop</strong> 循环，伪代码如下：

```python
while not finished:
    observation = environment()
    thought = model(observation)
    action = choose(thought)
    result = run_tool(action)
    update_state(result)
```

此结构在 Demo 中可完成基础任务（搜索、信息整理、API 调用），但进入真实环境后会面临五大工程问题：

| 问题类型 | 具体表现 |
| --- | --- |
| <strong>上下文膨胀</strong> | 执行步骤增多导致信息堆积，模型推理成本上升、易混乱 |
| <strong>工具调用稳定性</strong> | 参数错误、工具选择错误、重复执行 |
| <strong>任务漂移</strong> | 长流程中逐渐偏离初始目标，执行无关操作 |
| <strong>状态丢失</strong> | 上下文截断导致历史信息和任务状态消失 |
| <strong>结果可靠性</strong> | 缺乏验证机制，单次推理错误导致整个任务失败 |
|  |  |

![image.png](Harness%20Engineering%EF%BC%9A%E7%94%9F%E4%BA%A7%E7%BA%A7%20AI%20Agent%20Runtime%20%E7%9A%84%E6%9E%B6%E6%9E%84%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%8E%9F%E5%88%99/image%201.png)

### <strong>🏗️ 生产级 Harness 的核心架构（小型操作系统类比）</strong>

完整的 Harness 架构类似小型操作系统，包含五大核心模块，共同构成 <strong>Agent Runtime System</strong>：

![image.png](Harness%20Engineering%EF%BC%9A%E7%94%9F%E4%BA%A7%E7%BA%A7%20AI%20Agent%20Runtime%20%E7%9A%84%E6%9E%B6%E6%9E%84%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%8E%9F%E5%88%99/image%202.png)

### <strong>1. Environment（环境）</strong>

- <strong>功能</strong>：为 AI 提供可工作的受控环境，解决与真实世界交互问题。
- <strong>具体实现</strong>：文件系统访问、命令行终端、数据库操作、代码仓库接口等。
- <strong>示例</strong>：AI 编程 Agent 的环境包括本地代码仓库、测试执行环境。

### <strong>2. Tool（工具系统）</strong>

- <strong>功能</strong>：封装复杂系统能力为简单接口，让 AI 能够行动。
- <strong>设计原则</strong>：接口简单（如 `read_file`、`run_test`、`call_API`）、能力强，通过抽象化降低模型调用难度。
- <strong>核心作用</strong>：决定 Agent 任务范围，工具质量直接影响系统能力上限。

### <strong>3. Control（控制层）</strong>

- <strong>功能</strong>：管理执行流程，防止系统失控，相当于"安全护栏"。
- <strong>关键机制</strong>：
    - 限制最大执行步数
    - 控制任务超时时间
    - 管理工具调用频率（Rate Limiting）
    - 异常处理（中断任务、重试步骤、回滚状态）

### <strong>4. Memory（记忆系统）</strong>

- <strong>功能</strong>：解决模型长期记忆问题，分离短期推理与长期状态管理。
- <strong>实现方式</strong>：
    - <strong>短期记忆</strong>：依赖模型上下文，存储当前推理所需信息
    - <strong>长期记忆</strong>：外部存储（数据库/文件系统）记录任务目标、历史步骤、关键决策
- <strong>作用</strong>：支持长流程任务稳定执行，避免上下文截断导致的状态丢失。

### <strong>5. Evaluation（自动化检查）</strong>

- <strong>功能</strong>：自动验证结果质量，防止错误传播。
- <strong>实践方式</strong>：
    - 代码生成后自动运行单元测试
    - 数据处理结果规则校验
    - 多模型交叉评审
- <strong>核心价值</strong>：构建持续运行的质量控制机制。

### <strong>🎯 Harness Engineering 的工程设计原则</strong>

[图片](https://get-notes.umiwi.com/morphling%2Fvoicenotes%2Fprod%2Fc0e555bf070df69b488104a80c2643ed?Expires=1776422019&OSSAccessKeyId=LTAI5t7toTp72R3TvdXf9QdK&Signature=m9as4a31jc%2FX2%2Fzkd4%2BBENR0bMY%3D&x-oss-process=image%2Fresize%2Cm_lfit%2Cw_720%2Ch_3240)

### <strong>原则一：尽量减少模型记住的内容</strong>

- <strong>核心策略</strong>：剥离系统状态，存储在外部（数据库/文件系统），仅在必要时将相关信息注入上下文。
- <strong>目标</strong>：让模型专注于推理，而非记忆，避免上下文膨胀导致的推理混乱。

### <strong>原则二：把规则写进系统，而不是 Prompt</strong>

- <strong>问题</strong>：依赖 Prompt 规则不可靠，模型可能不遵守。
- <strong>解决方案</strong>：关键行为规则通过代码实现（如自动运行测试、权限控制），系统强制执行规则。

### <strong>原则三：工具接口必须保持简单</strong>

- <strong>设计策略</strong>：
    - 避免复杂 API 调用，拆分为小粒度工具
    - 每个工具仅完成单一明确任务
- <strong>效果</strong>：降低模型调用错误率，提升工具使用稳定性。

### <strong>原则四：任务状态必须持久化</strong>

- <strong>实现方式</strong>：记录任务进度、历史步骤、中间结果，支持任务恢复与回放。
- <strong>作用</strong>：防止系统重启或上下文截断导致的状态丢失，支持长流程任务断点续跑。

### <strong>原则五：系统必须具备可观测性</strong>

- <strong>关键措施</strong>：记录完整执行轨迹（模型推理、工具调用、状态变化）。
- <strong>价值</strong>：支持调试、优化系统，理解 Agent 决策过程，建立系统"黑匣子"。

### <strong>💡 核心结论</strong>

- <strong>模型与 Harness 的关系</strong>：模型决定能力上限，Harness 决定稳定性。
- <strong>工程重心转移</strong>：AI 系统复杂度从业务逻辑（传统软件）转向 Harness 层（工具设计、流程管理、状态控制等）。
- <strong>Harness Engineering</strong>：正成为软件工程新分支，是生产级 AI Agent 稳定运行的基石。

---

## 延伸附记：AI Agent架构深度解析：为什么Harness而非模型是核心竞争力

创建时间: 2026年3月18日 18:51

[mp.weixin.qq.com](https://mp.weixin.qq.com/s/mNg-fB0DOGIwtTSy43uyVQ)

![image.png](AI%20Agent%E6%9E%B6%E6%9E%84%E6%B7%B1%E5%BA%A6%E8%A7%A3%E6%9E%90%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88Harness%E8%80%8C%E9%9D%9E%E6%A8%A1%E5%9E%8B%E6%98%AF%E6%A0%B8%E5%BF%83%E7%AB%9E%E4%BA%89%E5%8A%9B/image.png)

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

![image.png](AI%20Agent%E6%9E%B6%E6%9E%84%E6%B7%B1%E5%BA%A6%E8%A7%A3%E6%9E%90%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88Harness%E8%80%8C%E9%9D%9E%E6%A8%A1%E5%9E%8B%E6%98%AF%E6%A0%B8%E5%BF%83%E7%AB%9E%E4%BA%89%E5%8A%9B/image%201.png)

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

![image.png](AI%20Agent%E6%9E%B6%E6%9E%84%E6%B7%B1%E5%BA%A6%E8%A7%A3%E6%9E%90%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88Harness%E8%80%8C%E9%9D%9E%E6%A8%A1%E5%9E%8B%E6%98%AF%E6%A0%B8%E5%BF%83%E7%AB%9E%E4%BA%89%E5%8A%9B/image%202.png)

---

## 延伸附记：2026年AI工程核心趋势：Harness工程引领系统为王时代

创建时间: 2026年3月18日 19:12

[mp.weixin.qq.com](https://mp.weixin.qq.com/s/uJVAlKlfJ0FC7ErSjwbZag)

![image.png](2026%E5%B9%B4AI%E5%B7%A5%E7%A8%8B%E6%A0%B8%E5%BF%83%E8%B6%8B%E5%8A%BF%EF%BC%9AHarness%E5%B7%A5%E7%A8%8B%E5%BC%95%E9%A2%86%E7%B3%BB%E7%BB%9F%E4%B8%BA%E7%8E%8B%E6%97%B6%E4%BB%A3/image.png)

### <strong>🚀 AI工程三年进化：从被动沟通到主动设计</strong>

2023-2026年，AI工程经历了从**Prompt工程**到**Harness工程**的范式转变，核心竞争力从模型本身转向系统设计：

| 阶段 | 时间范围 | 核心特征 | 本质 | 技术重点 |
| --- | --- | --- | --- | --- |
| <strong>Prompt工程</strong> | 2023-2024 | 优化单次输入输出，琢磨如何"喊话AI" | <strong>被动沟通</strong>：求AI办事 | 输入优化、属性操作 |
| <strong>上下文工程</strong> | 2025 | 通过RAG、记忆管理供给信息 | <strong>喂AI吃饭</strong>：控制信息输入 | RAG调度、知识库管理 |
| <strong>Harness工程</strong> | 2026 | 设计完整工作环境，实现自主稳定任务执行 | <strong>主动设计</strong>：驾驭AI干活 | 系统架构、规则引擎、闭环反馈 |

<strong>核心类比</strong>：模型是CPU，上下文窗口是RAM，Harness是<strong>操作系统</strong>，Agent是应用程序。优秀的操作系统能让相同硬件发挥更大潜力。

![image.png](2026%E5%B9%B4AI%E5%B7%A5%E7%A8%8B%E6%A0%B8%E5%BF%83%E8%B6%8B%E5%8A%BF%EF%BC%9AHarness%E5%B7%A5%E7%A8%8B%E5%BC%95%E9%A2%86%E7%B3%BB%E7%BB%9F%E4%B8%BA%E7%8E%8B%E6%97%B6%E4%BB%A3/image%201.png)

### <strong>🔑 Harness工程五大核心能力</strong>

![image.png](2026%E5%B9%B4AI%E5%B7%A5%E7%A8%8B%E6%A0%B8%E5%BF%83%E8%B6%8B%E5%8A%BF%EF%BC%9AHarness%E5%B7%A5%E7%A8%8B%E5%BC%95%E9%A2%86%E7%B3%BB%E7%BB%9F%E4%B8%BA%E7%8E%8B%E6%97%B6%E4%BB%A3/image%202.png)

### <strong>1. 精准信息装配：地图式精准投喂</strong>

- <strong>核心逻辑</strong>：给AI"地图"而非"百科全书"，解决上下文窗口资源稀缺问题
- <strong>技术实现</strong>：
    - 核心指令浓缩为**100行以内精简目录**
    - 详细知识存入<strong>外部结构化知识库</strong>，通过语义检索调取
    - <strong>渐进式注入</strong>替代一次性投喂，避免信息过载

### <strong>2. 统一工具接口+沙盒化环境：控权与隔离</strong>

- <strong>核心目标</strong>：让AI"会干活，不闯祸"，实现安全可控的工具调用
- <strong>关键措施</strong>：
    - <strong>统一工具接口</strong>：标准化调用格式，明确能力边界
    - <strong>沙盒隔离</strong>：独立容器运行，仅开放"最小必要权限"
    - <strong>前置安全拦截</strong>：中间件监控违规操作，实时终止风险行为

### <strong>3. 刚性流程约束：代码规则代替口头提醒</strong>

- <strong>核心价值</strong>：将业务规范转化为可执行硬约束，确保输出合规性
- <strong>实施方式</strong>：
    - 明确硬性边界（如"业务层禁止直接调用数据层"）
    - <strong>自动化强制执行</strong>：通过Lint工具、CI/CD门禁实时检查
    - 只定"红线"不定"细节"，平衡规范与创新空间

### <strong>4. 外部化记忆+状态追踪：解决失忆与跑偏</strong>

- <strong>核心突破</strong>：突破模型短期记忆限制，支持长流程任务
- <strong>技术组合</strong>：
    - <strong>外部化持久记忆</strong>：向量库/数据库存储任务全生命周期信息
    - <strong>实时任务状态机</strong>：标记"待执行/执行中/已完成/异常"状态
    - <strong>Checkpoint断点续跑</strong>：中断后快速恢复，避免重复劳动

### <strong>5. 可观测性+闭环反馈：自我检查与优化</strong>

- <strong>核心机制</strong>：构建"执行-校验-纠错-优化"自动化闭环
- <strong>实现路径</strong>：
    - <strong>全链路可观测</strong>：记录决策过程、调用记录、报错信息
    - <strong>自我反思机制</strong>：自动运行测试用例，校验输出质量
    - <strong>多智能体评审</strong>：引入专门评审Agent交叉验证结果

### <strong>📊 实证案例：Harness工程的实际效益</strong>

| 案例 | 核心措施 | 关键成果 |
| --- | --- | --- |
| <strong>OpenAI 3人团队</strong> | 结构化知识库+刚性架构约束+自动化垃圾回收 | 5个月产出100万行代码产品，开发效率提升10倍 |
| <strong>LangChain优化实验</strong> | 固定GPT-5.2-Codex模型，仅优化Harness系统 | 准确率从52.8%→66.5%（+13.7%），排名从30名外→TOP5 |

### <strong>🌐 2026年AI工程核心趋势</strong>

1. <strong>模型基建化</strong>：大模型逐渐成为通用基础设施，能力差异缩小
2. <strong>Harness定胜负</strong>：系统设计能力成为核心竞争壁垒
3. <strong>Model-aware Harness</strong>：为不同模型定制专属驾驭系统
4. <strong>人才转型</strong>：AI从业者从"代码编写者"转向"系统架构师/流程设计师"

### <strong>💡 关键洞察</strong>

- <strong>范式转移</strong>：AI竞争已从"模型之争"变为"系统之争"，Harness是释放模型潜力的"超级车身"
- <strong>性价比策略</strong>：对企业而言，优化Harness榨干现有模型潜力，比追逐最新模型更具确定性
- <strong>安全底线</strong>：沙盒隔离、刚性约束、最小权限原则是AI规模化落地的必备前提
- <strong>效率密码</strong>：外部记忆+状态追踪解决了长流程任务的连续性问题，使复杂项目成为可能

---

## 延伸附记：<strong>面向 AI 智能体的高效上下文工程：核心策略与实践</strong>

创建时间: 2025年10月21日 17:12

[Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

[启发思考](%E9%9D%A2%E5%90%91%20AI%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%9A%84%E9%AB%98%E6%95%88%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B%EF%BC%9A%E6%A0%B8%E5%BF%83%E7%AD%96%E7%95%A5%E4%B8%8E%E5%AE%9E%E8%B7%B5/%E5%90%AF%E5%8F%91%E6%80%9D%E8%80%83%20293d9a2d27798093b4bad0265aa9df52.md)

# 面向AI智能体的高效上下文工程：核心策略与实践

## 一、上下文工程的定义与定位

### 1. 核心概念

上下文指大语言模型（LLM）采样时包含的token集合，上下文工程是在LLM固有约束下，优化这些token的效用以持续实现预期结果的策略集合，需综合考虑LLM在任意时刻的整体状态及该状态可能产生的行为。

### 2. 与提示工程的区别与演进

| 维度 | 提示工程（Prompt Engineering） | 上下文工程（Context Engineering） |
| --- | --- | --- |
| 核心焦点 | 优化LLM指令的编写与组织（如系统提示词），聚焦“如何写有效提示” | 管理LLM推理过程中所有token的筛选与维护，涵盖系统指令、工具、外部数据、消息历史等全量信息 |
| 适用场景 | 单轮分类、文本生成等简单任务，LLM应用早期的核心工程手段 | 多轮推理、长周期任务的智能体开发，需动态管理上下文状态 |
| 工作模式 | 离散的“一次性提示设计” | 迭代的“持续上下文筛选”，每次推理前均需决策传入的信息 |

## 二、上下文工程的重要性：为何必须重视

### 1. LLM的“注意力预算”约束

LLM基于Transformer架构，token间呈n² pairwise关系，随着上下文长度增加，模型捕捉这种关系的能力被稀释，存在“上下文衰减”现象——上下文token量越多，模型准确召回信息的能力越弱。且LLM训练数据中短序列更常见，对长序列上下文依赖的处理经验不足，进一步加剧了长上下文的性能损耗。

### 2. 上下文是“有限资源”

与人类有限的工作记忆类似，LLM的“注意力预算”有限，每新增一个token都会消耗预算。若不筛选上下文，无关信息会导致“上下文污染”，降低模型对关键信息的关注度，因此必须通过工程手段实现“高信号token的精准筛选”。

## 三、有效上下文的构成要素与设计策略

### 1. 系统提示词：清晰、适度、结构化

- <strong>“黄金高度”原则</strong>：避免两种极端——既不硬编码复杂脆弱的逻辑（增加维护成本），也不提供模糊的高层指导（缺乏具体行为信号），需在“具体指导性”与“灵活适应性”间平衡。
- <strong>结构化组织</strong>：用XML标签（如`<background_information>`）或Markdown标题（如`## Tool guidance`）划分提示词模块，提升模型对信息的理解效率（模型能力提升后，格式重要性略有下降）。
- <strong>最小信息原则</strong>：以“能完整定义预期行为”为标准，优先用最优模型测试最小化提示词，再根据测试中发现的失效场景补充指令与示例。

### 2. 工具设计：高效、简洁、低歧义

- <strong>核心要求</strong>：工具需具备“自包含性”（功能独立）、“鲁棒性”（抗错误）、“用途明确性”（避免功能重叠），输入参数需清晰无歧义，贴合模型优势。
- <strong>避坑要点</strong>：杜绝“功能臃肿的工具集”——若人类工程师无法明确某场景该用哪类工具，LLM更难决策；精简工具集还能提升长交互中上下文的维护与筛选效率。

### 3. 示例（少样本提示）：典型、多样、去冗余

- <strong>拒绝“边缘案例堆砌”</strong>：无需枚举所有规则，而是筛选“多样化的典型示例”，因为示例对LLM而言是“胜过千言万语的直观信号”，能更高效传递预期行为。

## 四、上下文检索与智能体搜索策略

### 1. 两种核心检索模式

| 模式 | 原理 | 优势 | 劣势 | 适用场景 |
| --- | --- | --- | --- | --- |
| 预推理检索（传统） | 推理前通过嵌入技术预处理所有相关数据，提前加载到上下文 | 速度快，减少 runtime 耗时 | 索引易过时，难处理动态数据 | 数据静态、对响应速度要求高的场景 |
| 即时检索（Just-in-Time） | 智能体维护轻量标识符（文件路径、链接等）， runtime 用工具动态加载数据 | 数据实时性高，避免冗余token | 探索过程耗时，需工具引导 | 复杂数据分析（如Claude Code处理大型数据库）、动态数据场景 |

### 2. 混合检索策略（推荐）

结合两种模式的优势：部分核心数据（如静态配置文件）提前加载以保证速度，动态数据通过工具（如glob、grep）即时检索。例如Claude Code将CLAUDE.md提前入上下文，同时用工具实时探索文件系统，规避索引过时问题。

### 3. 智能体自主探索的价值

- <strong>渐进式信息披露</strong>：智能体通过交互逐步发现关键上下文（如文件名暗示用途、时间戳反映相关性），分层构建理解，仅保留必要信息在工作记忆中，避免信息过载。
- <strong>元数据辅助决策</strong>：文件目录结构、命名规范等元数据能为智能体提供“何时用、如何用信息”的信号，类似人类依赖文件系统、书签管理信息的逻辑。

## 五、长周期任务的上下文工程技术

针对“token量超上下文窗口”的长任务（如大型代码迁移、多小时研究项目），需突破窗口限制，核心技术包括：

### 1. 压缩（Compaction）

- <strong>原理</strong>：当对话接近上下文窗口上限时，总结对话内容，用总结结果启动新的上下文窗口，同时保留关键信息（如架构决策、未解决bug），丢弃冗余内容（如历史工具调用原始结果）。
- <strong>实践要点</strong>：先确保“召回率”（捕捉所有相关信息），再优化“精确率”（剔除多余内容）；轻量级压缩可优先清理工具结果（如Claude开发者平台已支持该功能）。

### 2. 结构化笔记（Agentic Memory）

- <strong>原理</strong>：智能体将关键信息（进度、目标、依赖）定期写入上下文窗口外的持久化笔记（[如NOTES.md](http://xn--notes-gv5i.md/)、待办列表），后续推理时再将笔记拉回上下文。
- <strong>案例</strong>：Claude玩《精灵宝可梦》时，通过笔记跟踪“1234步训练中皮卡丘升级8级”“已探索区域地图”“战斗策略”，实现跨会话的长周期任务连贯性。

### 3. 子智能体架构（Multi-Agent）

- <strong>原理</strong>：主智能体负责全局规划与结果合成，专业子智能体处理细分任务（如技术检索、深度分析），子智能体可使用大量token探索，但仅向主智能体返回1000-2000token的浓缩结果。
- <strong>优势</strong>：隔离子任务的详细上下文，避免主智能体被冗余信息干扰，在复杂研究任务中性能显著优于单智能体。

### 4. 技术选择依据

- 压缩：适用于需保持对话连贯性的多轮交互；
- 结构化笔记：适用于有明确里程碑的迭代式任务；
- 子智能体架构：适用于需并行探索的复杂分析任务。

## 六、结论与未来趋势

1. <strong>核心原则不变</strong>：无论技术如何演进，上下文工程的核心始终是“筛选最小化的高信号token集合，最大化预期结果概率”。
2. <strong>智能体自主性提升</strong>：随着模型能力增强，智能体对人类工程的依赖减少，设计趋势将向“让智能模型自主决策”倾斜，但“上下文作为有限资源”的定位不会改变。
3. <strong>实践建议</strong>：从“最简单可行方案”入手（如先实现工具结果清理、基础压缩），结合具体任务迭代优化，可借助Claude开发者平台的内存工具与上下文管理指南快速落地。
