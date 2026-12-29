---
title: "InfiAgent 思想框架（Agent for Conversion）"
date: 2026-01-14
description: "InfiAgent 不是一个“库”，而是一套 可控 Agent 决策架构思想 关键词：FSM / Policy Layer / Memory Discipline / Non-Annoying Agent >"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/infiagent-agent-for-conversion.webp" alt="InfiAgent 思想框架（Agent for Conversion）" loading="eager" />
</figure>

> InfiAgent 不是一个“库”，而是一套 可控 Agent 决策架构思想
关键词：FSM / Policy Layer / Memory Discipline / Non-Annoying Agent
> 

---

## 1. InfiAgent 的核心问题定义

> 如何让 Agent：
> 
- 有目标
- 可控
- 不骚扰
- 可持续优化

尤其适合：

- 客服
- 转化
- 销售
- 引导型对话

---

## 2. InfiAgent 的核心结构（非常重要）

```
UserInput
  ↓
Session Memory（短期）
  ↓
User Memory（长期）
  ↓
Policy Layer（代码）
  ↓
LLM（语言生成）
```

👉 <strong>Agent 的“脑子”不全在 LLM 里</strong>

---

## 3. 三层分工（不要混）

### 3.1 LLM：语言能力

- 不负责策略
- 不负责记忆
- 只负责：
    - 说话自然
    - 理由合理
    - 情绪得体

---

### 3.2 Policy Layer（核心创新）

- 真正的“决策系统”
- 决定：
    - 现在能不能要联系方式
    - 要不要冷却
    - 要不要放弃转化

📌 用 <strong>代码</strong>，不是 prompt。

---

### 3.3 FSM（有限状态机）

典型状态：

```
cold → warm → pitch → close → stop
```

每个状态都有：

- 可用动作
- 最大尝试次数
- 冷却规则

---

## 4. InfiAgent 的记忆哲学（与 Agent-Native 不同）

### 4.1 短期记忆（Session）

- 当前对话上下文
- 决定“下一句话”

### 4.2 长期记忆（User）

- <strong>不存内容</strong>
- 只存：
    - 结果
    - 偏好
    - 风险

📌 长期记忆 <strong>不直接进 prompt</strong>

---

## 5. 记忆的真正结合点（精华）

> 长期记忆不告诉 LLM“发生过什么”
> 
> 
> <strong>而是限制 LLM“还能做什么”</strong>
> 

例子：

```python
if ever_declined_contact:
    allowed_actions = ["provide_value"]
```

LLM 不知道“为什么不能问”

只知道“现在不能问”

---

## 6. InfiAgent vs Agent-Native（对照）

| 维度 | Agent-Native | InfiAgent |
| --- | --- | --- |
| 关注点 | 软件范式 | 决策控制 |
| 风险 | Agent 失控 | 转化骚扰 |
| 控制方式 | 工具 + 目标 | FSM + Policy |
| 适合场景 | 通用 Agent | 转化 / 客服 |

👉 <strong>InfiAgent 是 Agent-Native 的“落地控制层”</strong>

---

## 7. 对你当前产品的直接结论

你现在这个 <strong>“不解决问题，只做转化” 的客服</strong>：

- ❌ 不适合纯 Agent-Native 放飞
- ✅ 非常适合 <strong>InfiAgent + Agent-Native 工具思想</strong>

一句话：

> Agent-Native 决定“能做什么”
InfiAgent 决定“什么时候该做 / 不该做”
>
