---
title: "Agent / Eval / Memory 技术雷达与判断卡"
date: 2026-01-22
description: "📌 30 秒判断卡｜Agent / Eval / Memory"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/agent-eval-memory-tech-radar.webp" alt="Agent / Eval / Memory 技术雷达与判断卡" loading="eager" />
</figure>

📌 <strong>30 秒判断卡｜Agent / Eval / Memory</strong>

用于快速判断新 AI 资讯 / 框架 / 论文是否值得投入时间。

- ✅ 五个判断问题🙋‍♀️（心中过一遍）
    
    1. <strong>这个 Agent 的“边界”是什么？</strong>
    
    - 有没有明确：它能做什么 / 不能做什么？还是一句模糊的 "自主完成复杂任务"？
    
    2. <strong>做错了，我能不能知道它为什么错？</strong>
    
    - 有没有区分：决策错 / 工具错 / 记忆错？是否支持复现同类错误？
    
    3. <strong>Eval 是系统的一部分，还是事后跑分？</strong>
    
    - 是否在设计时就考虑如何评估 agent 行为？还是只展示 demo 成功率？
    
    4. <strong>Memory 是被治理的，还是随手存的？</strong>
    
    - 有没有写入规则、过期策略、访问控制？还是全部进向量库靠相似度召回？
    
    5. <strong>如果这个东西失败，代价谁承担？</strong>
    
    - 是否考虑了失控成本、回滚机制、人工介入点？还是默认“模型会越来越聪明”？
- 🟢 快速结论规则
    - <strong>≥3 个问题回答清晰</strong> → 值得继续深入研究。
    - <strong>≤2 个问题模糊</strong> → 概念先行，谨慎投入时间。
    - <strong>最终标准</strong>: 不是“看起来强不强”，而是 <strong>出了问题，你是否 Still In Control</strong>。

---

> <strong>核心判断</strong>: Agent 的问题从来不是“会不会做”，而是“做错时你是否知道、是否能阻止、是否能复现”。
> 

## 1. 技术雷达：Agent / Eval / Memory

### 🤖 Agent (系统形态)

- <strong>优先 Adopt</strong>: Tool-using Agent、Planner / Executor 解耦
- <strong>谨慎 Trial</strong>: Multi-agent (角色分工型)、Event-driven Agent
- <strong>暂缓 Hold</strong>: Fully Autonomous Agent、自组织协商式 Agent
- <strong>核心</strong>: 关注点不在智能上限，而在 <strong>可控性、可解释性、可评估性</strong>。

### ⚖️ Eval (评估范式)

- <strong>理念</strong>: Agent Eval ≠ Benchmark 跑分。
- <strong>核心关注</strong>:
- Task 是否完成
- 失败模式是什么 (决策错 / 工具错 / 状态漂移)
- <strong>趋势</strong>: Eval 会逐步前移，成为 <strong>系统设计的一部分</strong>，而不是上线前检查。

### 🧠 Memory (最大风险源)

- <strong>安全区</strong>: 短期 working memory
- <strong>试验区</strong>: episodic memory (必须有写入与过期策略)
- <strong>高风险</strong>: 自动长期语义记忆 (错误会被永久放大)
- <strong>核心</strong>: Memory 不是“存多少”，而是：<strong>什么时候写、谁能读、何时忘</strong>。

### 🏗 隐式结构 (执行优先级)

1.  <strong>先约束 Agent</strong>

2.  <strong>再设计 Eval</strong>

3.  <strong>最后引入 Memory</strong>

注：能力 ↑ → Eval 难度 ↑↑ → Memory 成为系统不稳定主因。

Created by AI as Me | 认知工具：长期挂在 AI 资讯页顶部使用
