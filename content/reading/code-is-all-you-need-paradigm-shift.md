---
title: "核心范式转变：code is all you need"
date: 2026-02-05
description: "新范式：代码就是一切｜Anthropic 为什么从“专用 Agent”转向 Skills"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/code-is-all-you-need-paradigm-shift.webp" alt="核心范式转变：code is all you need" loading="eager" />
</figure>

[新范式：代码就是一切｜Anthropic 为什么从“专用 Agent”转向 Skills](https://claudecn.com/blog/claude-skills-new-paradigm-code-is-all-you-need/)

---

## 核心沉淀

Anthropic于2026年1月22日发布的《Building Agents with Skills: Equipping agents for specialized work》提出了颠覆性观点：代码正在成为Agent做数字工作的统一接口。其核心内涵包括：

- <strong>接口统一化</strong>：通过代码执行环境与文件系统，通用Agent可完成过去需定制Agent才能实现的功能
- <strong>能力缺口明确化</strong>：Agent的核心瓶颈不是推理能力，而是领域经验（流程、模板、检查清单、风险边界、验收口径）
- <strong>经验资产化</strong>：Skills将经验沉淀为可版本化、可复用、可审计的文件资产，并通过渐进式披露控制上下文成本

## 💻 "代码就是一切"的工程化解读

传统Agent任务处理模式（如生成财务报告）依赖大量工具说明和上下文输入，结果不稳定。而新范式将任务拆解为确定的执行面：

1. 调API拉取数据并落盘到文件系统

2. 通过脚本清洗与统计数据

3. 利用模板生成报告骨架

4. 模型负责综合判断与叙事表达

<strong>核心成果</strong>：脚手架收敛为Bash + 文件系统 + 一组可复用脚本，Agent能力取决于"用代码完成任务的能力"，而非按领域重造。

## 🧠 通用Agent的核心痛点：经验缺失而非智商不足

文章用"报税选择数学天才还是资深会计"的比喻揭示：Agent的主要问题不在智力，而在经验。具体表现为三类问题：

| 问题类型 | 具体表现 |
| --- | --- |
| <strong>背景缺失</strong> | 组织约定、历史决策、合规红线等隐性知识模型默认未知 |
| <strong>复用困难</strong> | 同类任务反复执行时输出漂移，质量需人工监控 |
| <strong>不会自我固化</strong> | 经验未沉淀为资产，重复踩坑 |

## 📦 Skills的本体：SOP的文件资产化

Anthropic对Skills的工程化定义：一组打包领域专业知识与程序化流程的文件组织方式。其关键价值在于赋予经验以下工程属性：

- <strong>版本化</strong>：支持Git review、回滚和追责
- <strong>可共享</strong>：可存储于仓库、共享盘和团队目录
- <strong>可审计</strong>：流程与边界显性化，避免散落在对话中

## 🔍 渐进式披露：控制上下文成本的核心机制

渐进式披露（Progressive Disclosure）是Skills成为平台能力的关键，实现按需加载而非一次性全量注入上下文。Anthropic将其设计为三层结构：

| 层级 | 内容 | 成本 | 用途 |
| --- | --- | --- | --- |
| <strong>元信息(metadata)</strong> | name/description | ~50 tokens | 技能匹配与发现 |
| <strong>入口(SKILL.md)</strong> | 流程、边界、验收标准 | ~500 tokens | 技能激活后加载 |
| <strong>附录(references/)</strong> | 详细资料与脚本 | 单文件2000+ tokens | 按需读取执行 |

工作流程：`用户请求` → `发现（加载元信息）` → `命中` → `激活（加载SKILL.md）` → `按需读取附录/运行脚本` → `输出`

<strong>description的关键作用</strong>：路由规则而非简单简介

有效description应包含：

- <strong>真实触发词</strong>：团队成员实际使用的关键词
- <strong>具体产出</strong>：明确报告、表格、代码改动等可交付成果

## 🛠️ 脚本即工具：确定性工作的工程化解决方案

将重复任务脚本化的工程收益：

- <strong>确定性更强</strong>：关键逻辑可测试，失败模式可分类
- <strong>更容易演进</strong>：支持迭代、review和边界条件补充
- <strong>上下文更干净</strong>：仅返回执行结果（stdout/生成文件），脚本本体不进入上下文

<strong>核心思想</strong>：模型作为"编排者"，脚本作为"操作工"，将稳定性问题转化为工程问题

## 🤝 Agent组件分工：Skill、MCP与Subagents

清晰的组件分工是系统可控的基础：

| 组件 | 核心功能 | 定位 |
| --- | --- | --- |
| <strong>Skills</strong> | 怎么做（流程、模板、检查点、验收方式） | 方法杠杆 |
| <strong>MCP</strong> | 连到哪里（外部工具与数据源连接） | 连接杠杆 |
| <strong>Subagents</strong> | 怎么分工（并行探索、审计、排障、隔离上下文） | 组织杠杆 |

### 分层架构：

```mermaid
flowchart TB 
  subgraph L1[Agent Loop] 
    P[Plan / Reason] 
  end 
  subgraph L2[Agent Runtime] 
    X[Code + Filesystem] 
  end 
  subgraph L3[MCP Servers] 
    T[External Tools + Data] 
  end 
  subgraph L4[Skills Library] 
    K[SKILL.md + references/ + scripts/] 
  end 
  P --> X 
  X <--> T 
  P <--> K 
```

### 组件应用边界：

| 组件 | 解决问题 | 产物形式 | 典型误用 |
| --- | --- | --- | --- |
| <strong>Prompt</strong> | 本次任务指挥 | 任务描述 | 塞入全套SOP常驻上下文 |
| <strong>Projects</strong> | 长期背景沉淀 | 项目级文档/链接 | 承载流程与执行规范 |
| <strong>Skills</strong> | 稳定做法固化 | 目录+SKILL.md+脚本 | 写成百科或超长手册 |
| <strong>MCP</strong> | 外部系统接入 | 连接配置与接口 | 在MCP里编写业务流程 |
| <strong>Subagents</strong> | 任务分工协作 | 子任务/子上下文 | 过度拆分导致效率下降 |

## 🌐 Skills开放标准化的战略意义

Anthropic推进Skills标准化（agentskills.io）的核心动机：

- <strong>可移植性</strong>：避免技能被锁定在特定平台或工具栈
- <strong>可共享性</strong>：社区经验资产跨团队复用，提升Agent"职业素养"
- <strong>深远影响</strong>：将经验从"人脑"→“文件资产”→"生态资产"的转化，推动Agent能力的群体性跃升

## 🚀 团队落地实践指南：从1到20个Skill的演进路径

### 第一步：精准选题（两个核心信号）

- <strong>高频性</strong>：每周或每个项目都需执行的任务
- <strong>可验收性</strong>：输出结果可客观检查，非依赖主观判断
- <strong>试点场景</strong>：PR review、故障排障、状态周报、竞品分析、投标材料套版

### 第二步：精简入口文件（SKILL.md三件事）

1. <strong>流程</strong>：按顺序执行的步骤

2. <strong>边界</strong>：需前置询问的信息、不应执行的情况

3. <strong>验收</strong>：可验证的完成标准

细节内容放入references/目录，实现按需加载

### 第三步：确定性工作脚本化

优先脚本化以下任务：

- 结构校验（Markdown/JSON schema/字段完整性）
- 批量信息抽取与表格生成
- 报告/PPT固定套版

模型专注处理"不确定性"任务：拆解、取舍、叙事组织、判断决策

### 第四步：规模化后的治理（第20个Skill起）

基础治理措施：

- 每个Skill明确owner
- description清晰标注触发场景，避免重叠
- 定期盘点：合并重复、删除废弃、补齐验收标准

**可量化验收指标**

- <strong>一致性</strong>：同类任务输出的结构/格式/口径漂移率
- <strong>返工率</strong>：需人工补齐的项（字段缺失/格式错误/步骤遗漏）数量
- <strong>首轮命中率</strong>：首次产出即可交付/审核的比例
- <strong>执行确定性</strong>：脚本化步骤失败的可分类/可重试/可回归程度
