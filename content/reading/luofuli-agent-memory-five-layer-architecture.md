---
title: "罗福莉访谈：Agent 记忆系统的五层架构与后训练逻辑"
date: 2026-05-01
description: "对罗福莉的3.5小时访谈：AI范式已然巨变！OpenClaw、智能体框架、Agent范式很吃Post-train、卡的分配比例、巨变下的组织哔哩哔哩bilibili"
tags:
  - "Agent 与工程"
  - "Agent"
  - "memory"
  - "post-training"
  - "skill"
  - "自学习"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/luofuli-agent-memory-five-layer-architecture.webp" alt="罗福莉访谈：Agent 记忆系统的五层架构与后训练逻辑" loading="eager" />
</figure>

[对罗福莉的3.5小时访谈：AI范式已然巨变！OpenClaw、智能体框架、Agent范式很吃Post-train、卡的分配比例、巨变下的组织_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1iVoVBgERD/?vd_source=cbf468d8b1b794493387108b17553f1e)

[艾略特 on Twitter / X](https://x.com/elliotchen100/status/2048931934043255177)

<aside>
📌 本文基于罗福莉在张小珺访谈中关于 memory 的讨论，提取了五个核心判断。这些观点与 OpenClaw 与 Hermes：两种 Agent 工程哲学的分野|OpenClaw vs Hermes]] 中的记忆系统设计形成互补。

</aside>

## 核心判断

### 1. Memory 是分层分级的，不是一坨日志

<strong>关键洞察</strong>：真正的 memory 系统必须区分不同层次和类型，而不是把所有交互一股脑存进向量库。

> "它会有更持久的 memory 体系。这个很持久的 memory 体系体现在，它对 memory 有分层和分级。我在使用 Claude Code 的时候，完全没有这样的感受。"
> 

<strong>分层维度</strong>：

- <strong>长期 vs 短期</strong>：有些信息必须每轮注入，有些需要时再调出
- <strong>人 vs 任务 vs 角色</strong>：区分不同类型的信息主体
- <strong>可写 vs 只读</strong>：权限控制

<strong>EverMind 的四层架构</strong>：

| 层级 | 类型 | 说明 | 特点 |
| --- | --- | --- | --- |
| L1 | Episodic（情景记忆） | 每次交互的事实记录，带上下文和环境 | 体量最大，写入最快，单条价值最低 |
| L2 | Preference（偏好） | 用户的口味、决策风格、在意什么 | 画像层，是倾向而非事实 |
| L3 | Agent Memory | Agent 掌握的执行手册、元能力 | 体量最小，写入最慢，价值最高 |
| L4 | Multimodal（多模态） | 声音、图像、视频、地理位置 | 框架支持仍滞后，但不可或缺 |

<strong>与 Hermes 的对比</strong>：Hermes 的记忆拆分为 `MEMORY.md`（环境/经验）、`USER.md`（用户偏好）、`session_search`（会话检索）和 `MemoryProvider`（外部记忆），也体现了分层思想，但更偏向工程实现而非认知模型。

---

### 2. Memory 是静态信息，Skill 是动态信息

<strong>关键洞察</strong>：必须把事实记忆和行为脚本切开，否则会互相污染。

> "它送给模型的静态信息，比如 Memory 是静态信息... Skill Fold，这个东西在训练过程中是变化的。"
> 

<strong>区分标准</strong>：

- <strong>Memory（静态）</strong>：事实、上下文，每次都要塞进去的（你叫什么、昨天说过什么、偏好）
- <strong>Skill（动态）</strong>：行为脚本，Agent 在使用过程中不断重写的执行手册（遇到这种用户先反问、API 输出要先清洗）

<strong>为什么必须切开</strong>：

- 写入策略不同
- 更新策略不同
- 权重不同
- 混在一起会导致模型被混乱信号带歪

<strong>EverMind 的 Agent Memory 子结构</strong>：

- `agent knows skills`：对应 Skill Fold，是 procedural memory，是 SOP
- `agent learns how to learn`：记住"在你这套环境里哪种解法奏效"
- `self-evolve`：主动改写自己的 skill 库

<strong>核心观点</strong>：Agent memory 不只是文本记忆，而是 <strong>procedural memory</strong>——是 Agent 自己积累出来的"这件事我以前是怎么干的"。

> 你跟一个老员工合作两年和跟一个新员工合作两年，差距在哪？不在他记得多少事实，而在他知道在你这边"事情应该怎么做"。
> 

---

### 3. Skill 是预训练抓不到的另类阿尔法

<strong>关键洞察</strong>：Skill 的真正价值在于它来自预训练数据无法覆盖的领域。

> "Skills 提供了一种交互的方式，让人去主动贡献数据，贡献让模型执行任务成功率更高的方式。这些信息通常是大量企业内部自己去沉淀和积累的...但这不可能在预训练数据里出现。"
> 

<strong>边界划分</strong>：

- <strong>预训练数据</strong>：公网上能抓到的所有东西
- <strong>Skill（另类阿尔法）</strong>：
    - 企业内部的执行规范
    - 团队内部的行业经验
    - 只在饭桌上才会传授的知识
    - 只在出过一次事故之后才被写下来的规矩

<strong>产品判断</strong>：你的 memory 产品到底在采集什么？

- 如果是预训练已能搞定的东西 → 只是 chatbot 的续航功能
- 如果是另类阿尔法 → 真有价值的资产

<strong>检验标准</strong>：每一条进入系统的 memory，都要问自己——这是不是属于公网上抓不到的另类阿尔法？如果是，值得保留、加密、回流给后训练；如果不是，可能只是噪音。

---

### 4. Memory 是后训练的主要数据源

<strong>关键洞察</strong>：Memory 不是推理时的功能，而是后训练阶段的供血系统。

> "Agent 范式很吃 Post-train。我们在 Post-train 上要投入的算力，可能跟 Pre-train 是相当的。"
> 

>

> "预训练跟后训练一个比例，这是今年可能发生的很大变化。顶尖的团队应该都是 1:1 了。"
> 

<strong>逻辑链条</strong>：

1. Post-train 算力与 Pre-train 相当（1:1）

2. Post-train（特别是 Agent 上的 RL）需要 <strong>dense 的、可复用的、带有真实环境反馈的交互轨迹</strong>

3. 这种数据公网上没有，只能从用户实际交互中获取

4. Memory 写得好不好，决定了下一代模型练得准不准

<strong>自学习的真正含义</strong>：

```
memory 记录真实交互 → 喂给后训练 → 模型变强 → 修改 memory 写入策略 → 再喂下一轮
```

这是一个 <strong>闭环</strong>，不是模型自己跟自己 self-play。

<strong>Memory 在闭环中的位置</strong>：是数据层，是模型的食物供应链。

---

### 5. 随身设备 + 持续记忆 = 下一站

<strong>关键洞察</strong>：有持续 memory 的 Agent 比智商更高但每次冷启动的 Agent 更厉害。

> "我要是真的能带一个非常好的设备，一整天跟着我，我所有说的话，见过的人，它都知道。它的进化速度应该比我快。因为它依赖的算力更多。它会很快替代我。"
> 

>

> "而且，它不会今天记得，明天不记得，它非常稳定。"
> 

<strong>对当下产品的隐性反驳</strong>：

- 今天的 ChatGPT、Claude、99% 的 Agent 产品，记忆都是"今天记得，明天不记得"
- 每次对话基本从零开始，靠 system prompt 和 RAG 凑合
- 这种 memory 不可能撑起"比你进化更快"的 Agent

<strong>需要的支撑</strong>：一套真正持续、真正稳定、真正分层的 memory 系统。

---

## 与现有框架的关联

### 与 OpenClaw/Hermes 的对比

| 维度 | 罗福莉的观点 | OpenClaw | Hermes |
| --- | --- | --- | --- |
| 记忆分层 | 必须分层分级，四层架构 | 记忆作为可替换插件 | 内置记忆 + Provider + 会话搜索 |
| Memory vs Skill | 必须切开，否则互相污染 | Skill 人工定义 | Agent 自动提取和更新 Skill |
| 数据来源 | 另类阿尔法（公网上没有） | 偏安全沙箱，标准化 | 偏灵活实验，快速试验 |
| 终局形态 | 随身设备 + 持续记忆 | 团队协作、合规场景 | 个人增强、研究探索 |

### Hermes 的优势与罗福莉观点的契合

Hermes 的设计更接近罗福莉描述的理想状态：

- ✅ 记忆分层（MEMORY.md / USER.md / session_search / MemoryProvider）
- ✅ Skill 自动提取和更新
- ✅ 经验资产化（任务执行 → 经验识别 → Skill 沉淀 → 后续复用）

但仍有差距：

- ❌ 缺乏 post-training 数据回流机制
- ❌ 缺乏 procedural memory 的显式支持
- ❌ 缺乏多模态记忆能力

---

## 三个关键问题

1. <strong>你的 memory 是不是分层分级的？</strong> 还是只是一个向量库加余弦相似度？

2. <strong>你写下来的东西，最终是写给推理用的，还是写给训练用的？</strong> 前者是功能，后者是资产。

3. <strong>你 Post-train 阶段那 1:1 的算力，吃的是什么数据？</strong> 是真实场景里来的，还是合成的？

---

## 进一步阅读

- 📄 <strong>原始访谈解读</strong>：《罗福莉访谈里那几句关于》 memory 的话，被几乎所有人忽略了]]
- 📄 <strong>框架对比</strong>：OpenClaw 与 Hermes：两种 Agent 工程哲学的分野]]
- 🏷️ 相关标签：#Agent #memory #post-training #skill #自学习
