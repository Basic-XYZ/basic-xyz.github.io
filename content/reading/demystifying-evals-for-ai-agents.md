---
title: "Demystifying Evals for AI Agents"
date: 2026-01-14
description: "Demystifying evals for AI agents"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/demystifying-evals-for-ai-agents.webp" alt="Demystifying Evals for AI Agents" loading="eager" />
</figure>

[Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

🔖 原文书签

- Anthropic Engineering Blog
- 标题：Demystifying Evals for AI Agents
- 作者：Anthropic 工程团队

---

## ⭐ 一、文章背景与核心主旨

Anthropic 在这篇文章中深入解析了 <strong>如何构建、设计与运行用于 AI 代理（AI agents）的自动化评估系统（evals）</strong>。随着代理系统从简单的对话模型演进成具备多轮交互、工具调用、环境状态改变等复杂行为的智能体，传统的单轮问答评估方法已无法全面衡量其表现，因此需要新的评估架构、方法与思路。作者总结了许多实战经验与最佳实践，旨在帮助团队在产品开发过程中构建高质量、可持续、能推动改进的评估体系。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

## ⭐ 二、评估（Eval）是什么（基本定义）

文章首先明确了一个 <strong>“评估 eval” 的结构化定义</strong>，并介绍评估系统的各个组成部分：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

### 1) Eval（评估）

对 AI 系统进行测试的流程：给出输入 → 让代理执行 → 使用计分逻辑对输出和行为打分，衡量其成功程度。文章强调这里讨论的是 <strong>自动化评估</strong>，可在开发阶段反复运行，而不依赖真实用户环境。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 2) 评估的核心组件

| 组件 | 解释 |
| --- | --- |
| <strong>任务（Task）</strong> | 单个测试用例，包含输入与定义好的成功条件 |
| <strong>试验（Trial）</strong> | 在同一个任务上进行的一次实际运行，因为模型的输出是随机的 |
| <strong>计分器（Grader）</strong> | 进行得分计算的逻辑，可能有多种类型 |
| <strong>对话轨迹（Transcript）</strong> | 记录整个试验的全部行为：模型输出、调用的工具、环境变更等 |
| <strong>结果状态（Outcome）</strong> | 最终执行结束后的环境状态，而不仅是表面输出 |
| <strong>评估工具链/框架（Evaluation Harness）</strong> | 负责运行任务、记录行为、执行打分汇总的系统 |
| <strong>代理工具链（Agent Harness）</strong> | 将模型与执行工具结合，使其能作为 agent 行动 |
| <strong>评估套件（Evaluation Suite）</strong> | 一组有共同目标的一系列任务集合，用来衡量某些能力 |

---

## ⭐ 三、为什么要构建评估（Why build evals）

文章从工程实践角度解释了 <strong>没有 evals 会带来的风险</strong> 以及评估的价值：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

### 主要原因包括：

1. <strong>避免“飞盲”（Flying blind）</strong>
    
    没有自动化评估，团队只能靠用户反馈或手动测试去发觉问题，效率低且往往是被动修复。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))
    
2. <strong>清晰定义“成功标准”</strong>
    
    开发早期，团队内部对“成功”有不同理解，评估迫使所有人统一衡量标准。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))
    
3. <strong>快速迭代与防止回归</strong>
    
    有评估后可以在模型升级或策略变更时自动跑测试，找回归或意外副作用。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))
    
4. <strong>与产品、研究协作</strong>
    
    评估套件让产品需求和研究目标都有了明确、可衡量的指标，促进跨团队协作。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))
    
5. <strong>节省人工测试成本，提高可重复性</strong>
    
    自动化评估能够在 CI/CD 中快速运行，并在大量任务上检验性能，而不是依赖零散手动测试。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))
    

---

## ⭐ 四、不同 Agent 类型的评估策略（How to evaluate）

文章分别讨论了多个不同类别的 Agent 以及适合它们的评估方法，同时解释了各种 grader 类型的用途与取舍。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

### ✔ 1) Grader 类型详解

评估通常会组合多个 grader，文章概括了三类主要 grader：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

| Grader 类型 | 常见方法 | 优点 | 缺点 |
| --- | --- | --- | --- |
| <strong>代码型 Grader</strong> | 字符串匹配、二元测试、静态分析、检验 outcome | 快、可复制、易调试 | 对于开放式输出缺乏灵活性 |
| <strong>模型型 Grader</strong> | LLM 打分、规则评分、pairwise 比较、多评审 | 灵活、可理解模糊输出 | 随机性高，需要与人工校准 |
| <strong>人工 Grader</strong> | 专家评审、采样标注 | Gold 标准结果 | 成本高、耗时 |

评估设计时可按任务需求组合 grader，例如对可确定 outcome 的任务优先用代码型 grader，而对主观或开放式输出的任务则用 LLM 型 grader。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

### ✔ 2) 能力评估 vs 回归评估（Capability vs Regression）

- <strong>能力评估（Capability）</strong>：检验 Agent 是否具备做某件事的能力；通常 pass 率不会太高，目标是帮助团队提升。
- <strong>回归评估（Regression）</strong>：确保系统没有退步；目标是高通过率（接近 100%），用于持续检查改动是否破坏已有行为。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

随着产品成熟，能力评估中难度较低的部分会逐步转为回归评估，成为持续的质量保障。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

## ⭐ 五、针对不同类型 Agent 的评估方法

文章进一步按 Agent 类型提供具体评估策略指导：

---

### ✔ 1) 编码 Agent

- 这种 Agent 输出代码，可以用<strong>确定性测试（unit tests、集成测试等）</strong> 来评估代码质量与 correctness。
- 通常用 pass/fail 测试直接判断代码是否通过，配合 LLM grader 做质量判定。
    
    实现上通常依赖于稳定测试环境，而不是只检查表面输出。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))
    

---

### ✔ 2) 会话／对话 Agent（Conversational Agents）

- 对话 Agent 的特点是维护状态、使用工具、进行多轮交互。
- 评估时要同时考虑 <strong>任务完成（state/outcome）</strong> 和 <strong>交互过程质量（tone、情感、合理性）</strong>。
- XBench/τ2-Bench 这类基准通过让一个模型模拟用户，本体代理应对真实交互场景来测试，如预约机票等任务。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

示例 eval 配置包含多个 grader 子集：

```yaml
graders:
  - type: llm_rubric …  # 会话质量打分
  - type: state_check … # 检查状态是否达到期望 e.g., tickets/resolved
  - type: tool_calls … # 确认调用了必需的工具
  - type: transcript … # 限制对话长度等指标
metrics:
  - n_turns, n_tool_calls, latency, …
```

这种方式不仅看出口答案，还考察整体行为。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

### ✔ 3) 研究 Agent（Research Agents）

研究型 Agent 的任务是获取、整理、分析信息。评估难点在于研究结果本身常常是开放式和主观的：

- 可结合多个 grader：
    - Groundedness 检查引用是否真实可靠
    - 覆盖度检查是否涵盖关键要素
    - 来源质量检查是否查阅权威信息
- 对于客观量化问题（如”某公司营收是多少“），可用 exact match；开放式回答则依赖模型评分并定期与人工校准。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

### ✔ 4) 计算机操作 Agent（Computer Use Agents）

这类 Agent 操作 GUI、浏览器、文件系统等：

- 评估需要在真实或沙盒环境中运行；
- 同时检查结果状态（比如订单是否真正下单）以及界面导航是否正确；
- 评估过程包括 DOM/截图检查、环境状态检查、后端状态确认等。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))

---

## ⭐ 六、处理非确定性（Non-Determinism）与指标设计

Agent 输出具有随机性，因此文章引入了两个重要指标：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

### pass@k

- 衡量在 <strong>k 次尝试中至少有一次成功的概率</strong>。
- 随着 k 增大，这个值趋近 1。
- 适合那些多人方案只要有一个成功即可的场景。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

### pass^k

- 衡量 <strong>所有 k 次尝试都必须成功的概率</strong>。
- 随着 k 增大，这个值迅速下降。
- 适合强调一致性、稳定性的场景，用户期望每次都可靠。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

这两个指标让评估更细化，不只是简单的通过/失败。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

## ⭐ 七、从零开始构建高质量评估的路线图

文章提出了一套“从无到有”的实战建议，让评估真正能支撑开发过程：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 0：尽早开始

- 不用等到拥有成百上千个任务再开始；
- <strong>20–50 个从真实失败中提取的任务已经足够</strong>。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 1：从已有手工测试开始

- 把日常开发中手动检查的内容转为自动化 eval；
- 用户报告的失败也可转换为任务。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 2：写出无歧义的任务和参考解

- 如果两个专家不会因为任务描述产生冲突，那么任务才是高质量的；
- 为每个任务准备一种可通过所有 grader 的 <strong>reference solution</strong>，确保 graders 本身没有问题。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 3：建立均衡的问题集

- 同时测试“应该做的”和“不应该做的”行为；
- 避免样本分布不均衡导致优化偏向某一边。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 4：构建稳定环境与评估框架

- 让每次试验独立、干净、稳定；
- 避免基础设施问题影响结果，确保评估结果真实反映性能。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

### 📍 Step 5：精心设计 Graders

- 不是检查路径（如调用顺序）而是检查结果与行为；
- 给复杂任务设计 <strong>部分得分</strong>（Partial Credit），而不是只有 0/1；
- 对于 LLM grader 要与人工标注对齐，避免误判与 hallucination。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

## ⭐ 八、评估与其他质量保证手段的集成

文章强调评估只是体系的一部分，与其他方法结合时才能形成全面质量保障效果：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

| 方法 | 优点 | 作用 |
| --- | --- | --- |
| 自动化评估 | 可重复、快速、可在 CI 运行 | 找 regressions、覆盖大量场景 |
| 生产监控 | 真实用户数据 | 捕捉真实世界失败 |
| A/B 测试 | 真实对比 | 验证大改动效果 |
| 用户反馈 | 真实体验 | 辅助定位难测行为 |
| 人工复审 | Gold 标准 | 校准模型评分 |

文章用“<strong>瑞士奶酪模型</strong>”说明：每层方法各有盲区，但组合起来能大大降低风险。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---

## ⭐ 九、结论与总结观点

总体来说，作者提出的核心观点包括：([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

- <strong>没有评估就无法稳定发展 Agent 产品</strong>；
- <strong>高质量评估需要明确目标、无歧义任务、合适 graders、多样问题集和稳定环境</strong>；
- <strong>评估既能发现失败，也能驱动研发和战略决策</strong>；
- <strong>评估体系应与生产监控和用户反馈结合，而不是孤立存在</strong>；
- <strong>评估是一项持续迭代的工程，而非一次性任务</strong>。([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents?utm_source=chatgpt.com))

---
