---
title: "Deep Agents：AI智能体的上下文管理与压缩技术深度解析"
date: 2026-02-06
description: "Mason Daugherty on Twitter / X"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/deep-agents-context-management-compression.webp" alt="Deep Agents：AI智能体的上下文管理与压缩技术深度解析" loading="eager" />
</figure>

[Mason Daugherty on Twitter / X](https://x.com/masondrxy/status/2016548078346736014)

---

## 🔍 背景与核心挑战（引言）

随着AI智能体可处理任务长度的增加，有效上下文管理成为防止LLM有限内存约束的关键。LangChain的开源Deep Agents SDK提供了构建具备规划、生成子智能体及文件系统操作能力的智能体路径，专门针对超出模型上下文窗口的复杂、长时间运行任务，实现了多种上下文压缩功能。

<strong>上下文压缩定义</strong>：在保留完成任务相关细节的同时，减少智能体工作内存中的信息量，包括总结先前交互、过滤过时信息及策略性保留/丢弃内容。

**核心痛点：Context Rot (上下文腐烂)**

研究表明，给予LLM更多上下文往往会导致性能下降而非提升。Chroma Research的研究显示，随着输入长度增加，模型准确率持续下降。这被称为"Context Rot"（上下文腐烂），与百万级token窗口的营销宣传形成反差。

在Agent系统中，这个问题会随着多步任务、工具输出和文件内容的积累而加剧，导致关键指令被淹没，决策漂移。

---

## 💻 核心功能与文件系统集成（基础架构）

Deep Agents实现了文件系统接口，允许智能体执行以下操作：

- <strong>文件操作</strong>：列出 (`ls`)、读取 (`read_file`)、写入 (`write_file`)、编辑 (`edit_file`)
- <strong>高级功能</strong>：搜索 (`grep`)、模式匹配 (`glob`)、文件执行
- <strong>核心作用</strong>：智能体可按需搜索和检索已卸载的内容，解决上下文窗口限制问题。这允许智能体在不通过 bloated 上下文的情况下，跨多个步骤增量构建知识。

---

## 🔧 三大压缩技术与触发机制（核心技术）

Deep Agents实现三种主要压缩技术，在不同条件下触发：

| 压缩技术 | 触发条件 | 操作方式 |
| --- | --- | --- |
| <strong>1. 工具响应卸载</strong> | 工具响应超过20,000 tokens时 | 将大型工具响应（如读取大文件或API返回）卸载到文件系统，代之以文件路径引用和前10行预览。智能体可按需重新读取或搜索内容。 |
| <strong>2. 工具调用参数卸载</strong> | 上下文大小超过模型可用窗口的85%时 | 将旧的写入/编辑参数从工具调用中卸载到文件系统，保留文件指针。因为文件内容已持久化在磁盘，历史记录中的全量内容是冗余的。 |
| <strong>3. 对话历史总结</strong> | 上下文大小超过阈值且无更多可卸载内容时 | 生成结构化总结替代完整对话历史，同时将原始对话写入文件系统作为规范记录。 |

<strong>阈值管理</strong>：基于模型上下文窗口大小的阈值分数触发压缩步骤（使用LangChain的token阈值访问功能）。

---

## 📝 总结压缩的双轨制实现（技术细节）

当卸载无法释放足够空间时，Deep Agents采用双轨制总结方法：

### (一) 上下文内总结 (In-context Summary)

LLM生成对话的结构化总结，包含关键字段以提升压缩后性能：

- <strong>Session Intent (会话意图)</strong>：明确用户的原始目标
- <strong>Artifacts Created (已创建工件)</strong>：跟踪已生成的文件或结果
- <strong>Next Steps (后续步骤)</strong>：规划接下来的行动
- <strong>作用</strong>：替代智能体工作内存中的完整对话历史。

### (二) 文件系统保存 (Filesystem Preservation)

- 完整原始对话消息写入文件系统作为规范记录。
- 智能体可通过 `read_file` 工具获取先前卸载的消息。

<strong>核心价值</strong>：既通过总结维持智能体对目标和进度的认知，又通过文件系统保留恢复特定细节的能力。

---

## 📊 评估方法与验证策略（测试与优化）

### (一) 基准测试与压力测试

- <strong>挑战</strong>：真实世界任务中的上下文压缩触发具有随机性，难以隔离影响。
- <strong>解决方案</strong>：在基准数据集上更积极地触发压缩功能（如在上下文窗口的 <strong>10-20%</strong> 而非默认 <strong>85%</strong> 时触发），以产生更多压缩事件，便于比较不同配置。

### (二) 目标评估集设计

Deep Agents SDK包含针对性评估，专注于隔离和验证单个上下文管理机制：

| 评估类型 | 测试目标 | 实现方式 |
| --- | --- | --- |
| <strong>目标保留测试</strong> | 验证总结是否保留智能体目标 | 任务中途触发总结，检查智能体是否继续任务，而非请求不必要的澄清或错误宣布完成。 |
| <strong>信息恢复测试</strong> | 验证智能体能否恢复已总结的信息 | 早期嵌入"关键事实"（Needle），触发总结后要求智能体通过文件系统搜索回忆该事实。 |

<strong>评估价值</strong>：不替代完整基准测试，但显著减少迭代时间，使故障可归因于特定压缩机制。

---

## 💡 上下文压缩策略优化建议（实践指南）

评估和优化上下文压缩策略的关键建议：

1.  <strong>从真实世界基准开始</strong>，然后压力测试单个功能。

2.  <strong>建立基准性能</strong>：首先在代表性任务上运行测试。

3.  <strong>积极触发压缩</strong>：人工将触发阈值降至 10-20% 上下文，以放大单个功能的信号。

4.  <strong>测试可恢复性</strong>：关键信息必须保持可访问性。

- 包含目标测试验证智能体压缩后能否继续朝着原始目标前进。
- 验证能否恢复所需的特定细节（如"大海捞针"场景）。

5.  <strong>监控目标漂移</strong>：

- <strong>最隐蔽的故障模式</strong>：总结后智能体失去用户意图。
- <strong>表现形式</strong>：总结后立即请求澄清或错误宣布任务完成。
- <strong>检测方法</strong>：在样本数据集上强制频繁总结以暴露此类故障。

---

## 📌 补充细节与技术栈

- <strong>可视化证据</strong>：Claude Sonnet 4.5在terminal-bench-2上的令牌使用时间线显示，约第20轮总结事件导致令牌数量显著下降（绿色线），第40轮大型文件写入工具调用被逐出上下文导致小幅减少（橙色线）。
- <strong>开源性质</strong>：Deep Agents harness的所有功能均开源，鼓励用户测试不同压缩策略。
- <strong>技术依赖</strong>：
    - <strong>LangGraph</strong>：底层图执行和状态管理。
    - <strong>LangChain</strong>：工具和模型集成。
    - <strong>LangSmith</strong>：可观测性、评估和部署。
- <strong>安全模型</strong>：遵循 "Trust the LLM" 模型，但在工具/沙箱级别实施边界控制，而非依赖模型自律。

---

<strong>扩展阅读</strong>：

- [LangChain Blog: Context Management for Deep Agents](https://blog.langchain.com/context-management-for-deepagents/)
- [GitHub: langchain-ai/deepagents](https://github.com/langchain-ai/deepagents)
