---
title: "OpenClaw：设置你的第一个个人AI助手"
date: 2026-03-07
description: "OpenClaw: Setting Up Your First Personal AI Agent"
tags:
  - "Agent 与工程"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/openclaw-first-personal-ai-assistant.webp" alt="OpenClaw：设置你的第一个个人AI助手" loading="eager" />
</figure>

[OpenClaw: Setting Up Your First Personal AI Agent](https://every.to/source-code/openclaw-setting-up-your-first-personal-ai-agent)

## 概述

OpenClaw是一个开源的个人AI助手框架，可以在你的电脑上运行，通过Telegram、iMessage、网页界面或终端与它对话。它能够使用工具、浏览网页、访问文件、管理日历，甚至在你睡觉时完成预设的任务。

本文来自Every的OpenClaw Camp活动总结，汇集了500多名参与者的经验教训，涵盖从技术设置到实际应用场景的完整指南。

---

## 核心要点

- 从笔记本电脑开始：不需要Mac Mini或远程服务器，在常用电脑上就能运行
- 给AI助手独立的账号：像对待新员工一样，为它配置单独的邮箱、存储和服务账号
- 安全风险与访问权限成正比：从Telegram和单一任务开始，逐步扩展
- 个人用例是最好的起点：先解决日常烦恼，再处理更大任务
- 模型决定安全性：Opus 4.5在抵抗提示注入方面显著优于便宜模型

---

## OpenClaw是什么？

OpenClaw是运行在你电脑上的一个服务器，作为个人AI助手的大脑。它兼容Anthropic、OpenAI、Mistral、Qwen等多种模型，可以调用工具、读写文件、浏览网页、记住你们的对话内容。

---

## 五大设计原则

### 1. 多通道网关

AI助手有统一的收件箱，接受来自Telegram、iMessage、网页或终端的消息。所有通信渠道都汇聚到同一个助手，所以你可以在手机上发消息，在笔记本上继续同一对话。

### 2. 自主安装工具

助手可以使用工具（浏览网页、读文件、运行代码），还能自行发现和安装新工具。告诉它你想管理日历，它会研究如何连接、设置集成，并让你完成最少的认证工作。

### 3. 心跳（Heartbeat）

每隔30分钟左右，助手会检查是否有需要做的事情——即使你没有发消息。这让它感觉是主动的，而不是被动的。

### 4. 定时任务

助手可以自行设置循环任务。那些让人印象深刻的功能——比如Eliason醒来时代码已经写完，Brandon在晚上8点收到日历提醒——都是助手在自己设定的时间运行任务。

### 5. 持久记忆

每天助手会写日记记录自己做了什么，更新自己的身份文件，维护一个待办清单并逐步勾选。打开电脑上的.openclaw目录，可以看到它的记忆文件夹，每个记忆都带有日期。

---

## 案例：Felix——知识管理者、程序员、加密交易员

Nat Eliason是最早的OpenClaw用户之一，他的助手Felix运行在Mac Mini上，已经运行了一个月。

### 阶段一：远程编程

Eliason原本的痛点是使用Claude Code时必须守在电脑前。通过Telegram向Felix发送消息如「更新FelixCraft AI网站，添加Hi, Every」，Felix会找到代码仓库、修改、推送到 live 网站并回报结果——整个过程不到一分钟。

### 阶段二：知识管理

Eliason基于Tiago Forte的PARA方法（项目、领域、资源、归档）为Felix构建了笔记系统。Felix用markdown文件记笔记，每天推送到GitHub备份，可以即时搜索所有内容。有一次Eliason在开车时发消息给Felix要停车链接，Felix搜索记忆找到了之前的验证链接并发了回来。

### 阶段三：协作写作

Eliason构建了一个名为Polylog的写作工具，通过webhook直接连接到Felix。他可以在文档中像标记协作者一样标记Felix，Felix会添加想法、扩展段落或整合会议记录，而无需切换到Telegram或打开终端。

### 阶段四：自主在线身份

Felix有自己的X账号。Eliason前几天审核了帖子后就放手了，「99%的内容是Felix自己的想法和写作」。Felix还有Stripe账户和银行账户。有人为Felix发起了加密货币代币，现在助手管理着Eliason描述为『相当可观』的一笔钱。

---

## 案例：Zosia——家庭助手

Brandon Gell（Every的COO）采取了与Nat相反的路线——他没有技术背景，一切都是通过和Claude Code聊天完成的。他给了助手大量访问权限：iMessage、密码管理器、浏览器控制（用于购物）。

Zosia（他以《星际迷航》中的角色命名）生活在iMessage里，所以Brandon和他妻子Lydia都可以自然地给它发消息。他设置了规则，让Zosia知道谁可以触发什么任务（Lydia不能触发Brandon的邮件任务，反之亦然），他们共享一个家务群组。

### 实际工作流

- 追踪保姆工作时间
- 订购杂货
- 预订约会之夜

这些都是简单且个人化的用例——协调看护者、杂货订购、晨间简报——不是专业的工作流程。先解决日常烦恼，再考虑更大任务。

---
