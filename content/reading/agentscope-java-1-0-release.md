---
title: "AgentScope Java 1.0 发布"
date: 2025-12-12
description: "chat → workflow → agentic >"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/agentscope-java-1-0-release.webp" alt="AgentScope Java 1.0 发布" loading="eager" />
</figure>

# 1. ReAct 范式

> chat → workflow → agentic
> 

**实时介入**

> 防止调用链错误
> 

**高效工具调用**

> 工具数量爆炸，调用tool准确性降低。
> 

对tool进行归组，实现更灵活的选择

**Meta Planner**

> Plan/Act 避免Agent 边想边做，导致发散
> 

planner组件，任务开始的以后，先主动制定规划，Agent遵循Plan执行任务

**Structured Output**

> 结构化输出  【json】
> 

gennerate_reponse工具，引导Agent自主决定在合适的时机生成结构化数据

# 2. 工具的安全执行

Runtime 组件 （python  java 都支持）

**上下文工程**

知识库 —> Rag  【行业数据】

短期记忆 —> 长期记忆  【客户数据】

**RAG**

- 内置embedding + 百炼知识库

**Memory**

- 短期记忆：AutoContextMemory 组件 实现Agent上下文智能管理(压缩-卸载)
- 长期记忆：提供长期记忆框架ReMe，支持在用户、任务与智能体之间提取、复用与共享记忆

# 3. 强大的生态

<strong>AgentScope Studio</strong> 

**AgentScope Java RoadMap**

- 上下文工程 【2025.12】
- 实时全模态  【2026.1】
- <strong>后训练【自我成长和迭代】</strong> 【2026.3】

# AgentRun   - 部署的灵活性

### 开发Agent的挑战和难点

1. 高性能安全性执行构建难度大
2. 模型和工具服务稳定性差
3. 效果评估和持续优化困难
4. 企业数据安全和合规
5. 规模化落地成本高、门槛高

**优势**

1. serverless基础设施：
    1. 零运维、极致弹性、按量付费
    2. 支持缩0能力
2. 企业级Runtime 与安全隔离：
    1. 高性能、高安全、开箱即用
    2. sandbox运行时
    3. 模型运行时
3. 开源开放、无框架锁定
4. 全链路可观测

# AgentScope的可观测性

> 怎么用起来？ 怎么用的省？ 怎么用的好？
> 
1. 性能问题，推理慢，服务器超时，到底慢在哪里，cpu 内存占用大，性能瓶颈在哪里
2. token消耗在哪里，部署的多GPU值不值，成本如何压缩
3. 回答的不好，如何提升，模型输出的内容是否准确？是否合规？

**AgentScope Studio**

开源、轻量、易部署、框架无关的可视化开发平台

<strong>持续关注：</strong>评估、微调、可优化

# RocketMQ

- AI领域新范式
- LiteTopic实现session管理
- 构建高可靠的A2A通信通道

**AI业务新特性**

- 更长的响应时长
- 更复杂的交互
- 更昂贵的计算资源
- 更精细化的事件驱动

**MQ新特性**

- 轻量化通信模型
    - 长时的session  Ai工作流  a2a交互

**LiteTopic**

> 无需创建，所以不存在难管理的问题
> 
- 每个liteTopic只存在于一个 broker里。  【解决了 哪台用户发出，哪台用户接收】
- 实现会话管理
    - 低延迟
    - 时序性
    - 单会话隔离
    - 上下文压缩

---

## 延伸附记：总结

AgentScope 是阿里巴巴开源的智能体开发框架，截至 2025 年 12 月，其 Java 版本（AgentScope Java 1.0）已正式发布。这为 Java 生态系统带来了企业级、开发者友好的智能体应用开发能力——考虑到 Java 在金融、政府和电商领域的广泛应用，这一点尤为重要[[1]](https://www.alibabacloud.com/blog/agentscope-java-v1-0-has-been-released-allowing-java-developers-to-easily-build-enterprise-level-agentic-applications_602736)[[2]](https://zhuanlan.zhihu.com/p/1981761064375956628)[[3]](https://nacos.io/blog/nacos-gvr7dx_awbbpb_ghgh5gf3bfnh1unp/)。

### <strong>核心特性和架构</strong>

- <strong>以开发者为中心 & 生产就绪</strong>
    
    AgentScope 覆盖智能体的全生命周期：开发、部署和优化。它旨在让智能体开发更简单、更稳定，并为实际业务应用做好准备，而不仅仅是原型开发[[1]](https://www.alibabacloud.com/blog/agentscope-java-v1-0-has-been-released-allowing-java-developers-to-easily-build-enterprise-level-agentic-applications_602736)[[3]](https://nacos.io/blog/nacos-gvr7dx_awbbpb_ghgh5gf3bfnh1unp/)。
    
- <strong>ReAct（推理-行动）范式</strong>
    
    该框架采用 ReAct 模型，智能体可以自主规划和执行任务，根据需要动态调用工具。这种范式在自主性（适用于复杂、不断演化的 AI 任务）和可控性（保证生产环境的可靠性）之间实现了良好平衡[[4]](https://github.com/agentscope-ai/agentscope-java)[[2]](https://zhuanlan.zhihu.com/p/1981761064375956628)[[5]](https://www.alibabacloud.com/blog/602686)。
    
- <strong>企业级集成</strong>
    
    AgentScope Java 专为轻松集成到现有企业技术栈而设计，提供安全的工具执行沙箱、强大的上下文工程和高性能。这有助于确保业务的生产稳定性和安全性[[2]]([https://zhuanlan.zhihu](https://zhuanlan.zhihu/). com/p/1981761064375956628)[[3]](https://nacos.io/blog/nacos-gvr7dx_awbbpb_ghgh5gf3bfnh1unp/)。
    
- <strong>内置工具和模块化设计</strong>
    
    框架包含以下特性：
    
    - <strong>PlanNotebook</strong>：结构化的多步骤工作流规划
    - <strong>结构化输出</strong>：将智能体/模型输出类型安全地序列化为 Java POJO
    - <strong>长期记忆</strong>：支持语义搜索的持久化存储，适用于多租户部署
    - <strong>工具管理</strong>：基于分组的工具集动态激活和停用；运行时控制的元工具
    - <strong>人机协同钩子</strong>：实时干预智能体执行，用于调试、纠错或指导[[4]](https://github.com/agentscope-ai/agentscope-java)[[5]](https://www.alibabacloud.com/blog/602686)。
- <strong>完整的生态系统支持</strong>
    
    集成了可视化调试、A/B 测试、评估和强化学习工具，支持智能体应用的完整开发和持续优化周期[[1]](https://www.alibabacloud.com/blog/agentscope-java-v1-0-has-been-released-allowing-java-developers-to-easily-build-enterprise-level-agentic-applications_602736)[[2]](https://zhuanlan.zhihu.com/p/1981761064375956628)[[3]](https://nacos.io/blog/nacos-gvr7dx_awbbpb_ghgh5gf3bfnh1unp/)。
    

### <strong>使用示例</strong>

您可以通过添加 Maven 依赖项并创建 `ReActAgent` 来构建一个简单的智能体。例如：

XML

```java
<dependency>
  <groupId>io.agentscope</groupId>
  <artifactId>agentscope-core</artifactId>
  <version>1.0.0</version> <!-- 使用最新版本 -->
</dependency>
```

示例代码：

Java

```java
ReActAgent agent = ReActAgent.builder()
  .name("Assistant")
  .model(DashScopeChatModel.builder()
    .apiKey(System.getenv("DASHSCOPE_API_KEY"))
    .modelName("qwen3-max")
    .build())
  .build();

Msg response = agent.call(
  Msg.builder()
    .role(MsgRole.USER)
    .content(TextBlock.builder().text("你好，请介绍一下你自己。").build())
    .build()
).block();

System.out.println(response.getTextContent());
```

这展示了使用阿里巴巴自有模型（如通过 DashScope API 的 Qwen）进行智能体调用，对智能体的推理或行动有清晰的抽象和控制[[5]](https://www.alibabacloud.com/blog/602686)。

### <strong>集成与社区</strong>

- <strong>开源 & 文档</strong>
    
    源代码、示例、文档和活跃的 GitHub issues 可在 [agentscope-ai/agentscope-java](https://github.com/agentscope-ai/agentscope-java) 获取[[4]](https://github.com/agentscope-ai/agentscope-java)[[6]](https://agentscope.io/)。
    
- <strong>与阿里巴巴生态系统即插即用</strong>
    
    支持阿里云、Spring AI Alibaba，以及与工作流、RAG（检索增强生成）、多模型编排和全栈运行时场景的集成[[7]](https://deepwiki.com/agentscope-ai/agentscope-runtime-java/3.2-spring-ai-alibaba-agents)[[8]](https://www.cnblogs.com/alisystemsoftware/p/19158698)。
    

### <strong>实际应用和定位</strong>

AgentScope Java 被定位为继阿里巴巴 ModelScope（专注于模型服务/训练）之后的生产就绪智能体层，因此适用于需要自主、多模态和协作智能体系统的复杂业务用例。它支持高代码（Java/Python）和低代码/无代码方法，满足不同开发者需求[[9]](https://developer.aliyun.com/article/1646479)[[5]](https://www.alibabacloud.com/blog/602686)。

### <strong>主要优势</strong>

- 为企业级 Java 开发者提供强大、可扩展的智能体架构
- 实时干预/控制和调试能力
- 全生命周期支持：设计、部署、评估、优化
- 轻松与现有企业系统和阿里云产品集成

### <strong>相关资源</strong>

- [GitHub 仓库 – agentscope-ai/agentscope-java[4]](https://github.com/agentscope-ai/agentscope-java)
- [官方文档[6]](https://agentscope.io/)
- [阿里云公告[1]](https://www.alibabacloud.com/blog/agentscope-java-v1-0-has-been-released-allowing-java-developers-to-easily-build-enterprise-level-agentic-applications_602736)

---

**总结：**

AgentScope Java 现在是使用大语言模型和全面工具编排构建自主智能体的领先框架，同时具备 Java 企业所熟悉的稳定性和集成能力[[1]](https://www.alibabacloud.com/blog/agentscope-java-v1-0-has-been-released-allowing-java-developers-to-easily-build-enterprise-level-agentic-applications_602736)[[4]](https://github.com/agentscope-ai/agentscope-java)[[2]](https://zhuanlan.zhihu.com/p/1981761064375956628)[[3]](https://nacos.io/blog/nacos-gvr7dx_awbbpb_ghgh5gf3bfnh1unp/)[[5]](https://www.alibabacloud.com/blog/602686)。
