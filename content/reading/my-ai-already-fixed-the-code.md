---
title: "My AI Had Already Fixed the Code Before I Saw It"
date: 2026-01-28
description: "My AI Had Already Fixed the Code Before I Saw It"
tags:
  - "AI 产业观察"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/my-ai-already-fixed-the-code.webp" alt="My AI Had Already Fixed the Code Before I Saw It" loading="eager" />
</figure>

[My AI Had Already Fixed the Code Before I Saw It](https://every.to/source-code/my-ai-had-already-fixed-the-code-before-i-saw-it-f4a29a07-ea95-409f-bcb2-487a970bed4a)

> <strong>核心主题</strong>: 复利式工程（Compounding Engineering）——构建自改进开发系统，让每次迭代沉淀为长期能力。
> 

> <strong>关键词</strong>: `Compounding Engineering`, `Claude Code`, `Code Review`, `System Memory`, `Multi-Agent`
> 

## 💡 一句话核心

复利式工程是“构建自改进开发系统，使每次迭代都能让下一次迭代更快、更安全、更优质”。

---

## 🔍 核心概念定义（引言）

复利式工程由 Cora 总经理 Kieran Klaassen 提出，强调通过系统记忆把每次代码审查、错误修复沉淀为永久知识。

- <strong>传统 AI 工程</strong>：短期效率提升，“提示-编码-交付”的线性流程，每次从零开始。
- <strong>复利式工程</strong>：长期能力积累，通过记忆机制使“今日工作让明日工作指数级简化”。

## 🚀 关键案例：Claude Code 的自主学习（实证）

作者在 GitHub 中发现 Claude Code 自动应用了三个月前的评审反馈：

- 调整变量命名以匹配 PR #234 模式
- 根据 PR #219 反馈移除冗余测试
- 参考 PR #241 添加错误处理

<strong>核心价值</strong>：AI 像“敏锐的新团队成员”一样自主学习用户偏好，无需显式指令。

## 🛠️ 复利工程的实践应用（Cora 案例）

在 Cora（AI 邮件助手）开发中，复利工程已落地为五大应用场景：

- <strong>生产错误转化</strong>：AI 代理自动调查崩溃、从日志复现问题、生成解决方案与预防测试 → 单次故障转化为永久修复。
- <strong>架构决策提取</strong>：记录设计讨论并由 Claude 文档化决策依据 → 形成新成员可直接继承的标准。
- <strong>多角色审查代理</strong>：创建“Kieran 审查者”“Rails 专家审查者”等 → 实现多维度并行代码质量控制。
- <strong>视觉文档自动化</strong>：检测界面变化、跨尺寸/主题捕获前后截图、生成文档 → 消除 30 分钟手动任务，确保变更可追溯。
- <strong>并行反馈解决</strong>：为每条审查意见分配专用代理并行处理 → 将小时级迭代压缩至分钟级。

## 📈 实施效果（量化指标）

- 功能交付周期：从平均 1 周以上缩短至 1-3 天
- 生产前缺陷捕获率：显著提升（未给出具体数值）
- PR 审查周期：从数天缩短至数小时

## 📋 复利工程实施框架（五步法）

### Step 1: 通过工作教学

- <strong>核心文件</strong>：
    - `CLAUDE.md`：记录编码偏好（如“优先使用卫语句而非嵌套 if”）
    - `llms.txt`：存储高层架构决策与系统级规则
- <strong>实践要点</strong>：保持简洁与动态更新，把个人偏好转化为系统自动应用的知识。

### Step 2: 将失败转化为升级

- <strong>关键动作</strong>：不仅修复问题，还要添加测试用例、更新监控规则、构建持续验证评估。
- <strong>案例</strong>：用户未收到每日 Brief 邮件 → 开发交付失效检测测试 → 更新监控规则 → 建立持续验证管道。

### Step 3: 并行编排

- <strong>三车道工作流</strong>：
    - 左车道（规划）：Claude 分析需求并生成详细实现计划
    - 中车道（执行）：另一 Claude 实例负责编码、测试和功能实现
    - 右车道（审查）：第三 Claude 根据 CLAUDE.md 进行质量检查
- <strong>优势</strong>：突破人力限制，以低成本实现多 Agent 并行工作。

### Step 4: 保持上下文精简且专属

- <strong>原则</strong>：10 条具体规则胜过 100 条通用规则，应反映代码库特性与团队经验。
- <strong>维护</strong>：定期修剪过时规则，使上下文成为“个人软件哲学的映射”。

### Step 5: 信任流程，验证输出

- <strong>心态转变</strong>：从微观管理转向系统构建，通过测试、评估和抽查验证结果。
- <strong>迭代机制</strong>：出现错误时，教导系统原因而非仅修正结果，实现持续改进。

## 💡 补充细节

- <strong>技术基础</strong>：依赖 Claude 的 chain-of-thought 能力与提示工程，通过 `CLAUDE.md` 实现上下文注入。
- <strong>开源计划</strong>：作者团队计划开源提示测试框架，帮助其他团队构建复利工程工作流。
- <strong>工具生态</strong>：提及 Monologue（语音转文本工具）、Spiral（写作工具）等 Every 公司产品作为复利工程理念的延伸。
