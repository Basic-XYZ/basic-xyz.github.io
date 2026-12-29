---
title: "AI写作的\"可检测性\"困境"
date: 2026-03-13
description: "The Science of Why AI Still Can't Write Like You"
tags:
  - "AI 产业观察"
---

<figure class="reading-cover-hero">
  <img src="../assets/reading/covers/ai-writing-detectability-dilemma.webp" alt="AI写作的&quot;可检测性&quot;困境" loading="eager" />
</figure>

[The Science of Why AI Still Can't Write Like You](https://every.to/p/the-science-of-why-ai-still-can-t-write-like-you)

尽管OpenAI模型已具备Ph.D.级知识，Anthropic的Opus 4.5模型宣称"基本解决了编码问题"，但AI写作仍存在明显的"AI痕迹"：如过度使用"这不是一个想法，而是一项突破"、“深入探讨(Delve)”、无连接词的三点式列表等。其核心原因在于：

- <strong>训练机制</strong>：LLM在海量文本上训练后，通过后训练(Post-training) 变得"友好安全"，最终呈现出通用礼貌性(generic politeness) 的语言风格
- <strong>本质局限</strong>：Ted Chiang的"模糊JPEG"理论依然适用——AI只是近似人类洞察，无法真正达到人类表达的精准度

## 🔍 Spiral的使命与研究背景

作为Every的AI协写工具，Spiral旨在让AI输出反映用户个人写作风格，而非基础模型的通用风格。为此，团队深入研究自然语言处理(NLP)、语言法证学和文体学(stylometry)，发现了关于写作风格的关键科学洞见。

## 📚 文体学研究的关键发现

### (一) 潜意识决策定义写作风格

- <strong>历史案例</strong>：1960年代，文体学家通过"upon"一词的使用模式，确定了Alexander Hamilton在《联邦党人文集》中的作者身份
- <strong>现代研究</strong>：康奈尔大学2024年研究表明，移除功能词(stop words)（如冠词"a/the"、代词"I/she"）会显著降低作者识别准确率
- <strong>核心结论</strong>：功能词和词序是个人风格最独特的标记，这些潜意识决策在作者专注于内容表达时自然呈现

### (二) 人类写作的高度变异性

- <strong>LLM模仿能力</strong>：Bucknell大学2024年研究显示，少量写作样本可使AI风格保真度提升23倍
- <strong>检测突破口</strong>：人类写作的语言多样性(perplexity score) 平均是AI的2倍，这种变异性差异使AI文本仍可被识别

### (三) 写作风格的时间演变特性

- <strong>模型时间滞后</strong>：弗吉尼亚理工大学研究发现，GPT-2和GPT-3的语言风格每年滞后通用词汇约15%，两年后达28%
- <strong>AI对语言的反作用</strong>：ChatGPT出现后，学术论文中"强调(underscore)"、“突出(highlight)”、"展示(showcase)"等"AI术语"使用激增，其中"深入探讨(delve)"使用量在2022-2024年间增长2000%

## 🚀 Spiral的技术突破与应用

基于上述研究，Spiral在风格模仿方面实现了以下改进：

| 改进方向 | 旧方法 | 新方法 |
| --- | --- | --- |
| <strong>风格提取</strong> | 生成数百条用户写作描述 | 聚焦关键文本标识符和典型短语 |
| <strong>风格更新</strong> | 静态样本分析 | 连接博客、 newsletter和社交媒体，追踪风格演变 |
| <strong>多场景适配</strong> | 通用风格生成 | 支持Twitter账号接入，生成 engagement加权的风格指南 |

## 🔮 未来展望与局限性

- <strong>发展趋势</strong>：随着基础模型和风格迁移技术的进步，AI将更精准地模仿个人风格
- <strong>根本局限</strong>：AI文本始终存在"非人类创作"的本质差距，尽管检测难度会不断增加
- <strong>伦理考量</strong>：读者对AI辅助写作的接受度仍需探索，透明度可能成为未来重要标准

## 📝 补充细节

- <strong>文体学历史</strong>：该领域已有超过一个世纪的研究传统，曾通过分析功能词解决莎士比亚著作权争议
- <strong>Spiral最新功能</strong>：团队空间功能支持跨团队共享风格，实现统一品牌声音；网站/RSS链接导入功能可批量学习用户风格
