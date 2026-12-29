---
title: Agent 踩坑录
draft: true
date: 2026-12-24
description: 面向 Codex、Claude Code 与 Antigravity 的 Agent 工程落地、Skill 设计、评测验证与真实排障复盘。
cssclasses:
  - section-index
---

<section class="ed-section-banner is-teal">
  <div class="ed-banner-kicker">AGENT FIELD NOTES · ENGINEERING &amp; EVALS</div>
  <p class="ed-banner-lead">聚焦 <code>Codex</code>、<code>Claude Code</code> 与 <code>Antigravity</code> 在真实工程交付中的一手踩坑记录：只写经过生产或仓库实测验证的架构取舍、Skill 设计规范、验证闭环与故障现场复盘，不搬运概念二手稿。</p>
  <div class="ed-banner-meta-row">
    <span class="ed-chip">Codex</span>
    <span class="ed-chip">Claude Code</span>
    <span class="ed-chip">Antigravity</span>
    <span class="ed-chip">Skill Architecture</span>
    <span class="ed-chip">Evals &amp; Guardrails</span>
  </div>
</section>

## 首批整理方向

<div class="ed-topic-grid">
  <div class="ed-topic-card">
    <div class="ed-topic-head">
      <span class="ed-topic-num">TRACK 01</span>
      <span class="ed-status-tag">整理中</span>
    </div>
    <h3>Skill 架构与触发边界</h3>
    <p>如何把隐性经验写进克制、可发现、不互相打架的 Skill；避免冗长指令稀释执行稳定性，并实现跨 Agent 工具链复用。</p>
  </div>
  <div class="ed-topic-card">
    <div class="ed-topic-head">
      <span class="ed-topic-num">TRACK 02</span>
      <span class="ed-status-tag">整理中</span>
    </div>
    <h3>多 Agent 编排与验证闭环</h3>
    <p>派单边界、只读隔离、独立验证与上下文交接的工程权衡——什么时候该切分并发，什么时候单会话深挖更稳。</p>
  </div>
  <div class="ed-topic-card">
    <div class="ed-topic-head">
      <span class="ed-topic-num">TRACK 03</span>
      <span class="ed-status-tag">整理中</span>
    </div>
    <h3>真实排障与工具链现场</h3>
    <p>沙箱权限、浏览器自动化、长会话失焦、缓存脏状态等高频暗坑的定位路径，以及可复现的最小诊断手段。</p>
  </div>
  <div class="ed-topic-card">
    <div class="ed-topic-head">
      <span class="ed-topic-num">TRACK 04</span>
      <span class="ed-status-tag">整理中</span>
    </div>
    <h3>纠偏固化与自动化守卫</h3>
    <p>把人工反复提醒的“软规则”升级为类型约束、测试守卫与前置检查脚本，让同一类失误不再二次发生。</p>
  </div>
</div>

<div class="ed-empty-note">
  <strong>当前进度：</strong>本栏目首批案例正在从真实工程现场整理脱敏，成稿后将按主题逐篇公开归档。
</div>
