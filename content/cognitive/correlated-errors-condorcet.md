---
title: 换了不同模型盲审，为什么还是可能一起漏掉同一个坑？
date: 2026-12-24
aliases:
  - notes/correlated-errors-condorcet
tags:
  - 认知拓展
  - 共因失效
  - 孔多塞陪审团定理
  - 多模型评审
description: 区分「换评审主体」与「切断共因相关性」，拆解多方交叉验证中的相关误差天花板与反孔多塞效应。
---

<figure class="editorial-hero">
  <div class="editorial-hero-media">
    <img src="../assets/correlated-errors/hero-correlated-blindspot.webp" alt="三束来自不同棱镜角度的探照光照在同一张建筑蓝图玻璃板上，却都绕过了底层阴影里的同一道朱砂色暗裂纹" loading="eager" />
  </div>
  <figcaption>
    <span class="ed-fig-tag">Editorial Plate 01</span>
    <span>三束来自不同方向的探照光看似彼此独立，却在共享同一层折射结构时，一致绕过了底层阴影中的那道朱砂色裂纹。</span>
  </figcaption>
</figure>

先看一个很熟悉的画面。

A 模型写完一段实现，你让 B 模型做只读盲审，把仓库里的 `AGENTS.md`、风险清单、Skill 规范和源码一并交过去。B 模型逐条核对后给出“无阻断项、建议放行”，加上你自己跑过一轮离线对比，两边结论完全吻合，你顺手准备合并或推进下一步。

这时候心里往往会有一种很踏实的感觉：两个不同模型背靠背看过，都说没问题，出错概率应该已经压得很低了吧？

<div class="editorial-lead">
  <div class="ed-lead-eyebrow">核心判断 · Core Thesis</div>
  <p>不一定。换了不同的评审主体，只切断了“互相抄作业”，并没有切断“一起看漏同一处”的共因误差。</p>
</div>

---

## 机制拆解：两根决定多方评审成败的承重柱

工程与决策理论里，大家潜意识依赖的是**孔多塞陪审团定理（Condorcet Jury Theorem）**：面对一个二元判断（放行/拦截、正确/错误），只要每位评审单次判断正确的概率 $p > 0.5$，且**彼此错误统计独立**，随着评审人数增加，多数投票的整体准确率会趋近于 100%（**已核实事实**，经典理论结论）。

问题恰恰出在这两条极容易被跳过的暗含前提上：

### 1. 共因失效（Common-Mode Failure）：误差一旦正相关，堆人数很快撞上天花板

软件可靠性史上有一个非常著名的实证反击。1986 年，John Knight 和 Nancy Leveson 测试了当时航天和核电界笃信的“N 版本独立编程（N-version programming）”——假设由不同程序员按同一份规范各自写代码，再用多数投票表决输出，就能把故障率降到接近零。他们找来两所大学的程序员，严格按同一份精确规格独立写出 **27 个版本**的程序，再拿 **100 万组测试用例**去跑。结果单个程序本身可靠性都很高，但**多个版本在同一批输入上同时出错的频率，远远高于“错误相互独立”时的统计预测**（**已核实事实**）。

原因并不神秘：程序员虽然彼此隔离，却共享了同一份规格说明书里的模糊地带和同一类边界思维盲区。后来 Krishna Ladha（1992）在理论上进一步补全了孔多塞定理在**相关投票**下的边界：评审之间的平均相关性越高，增加人数带来的增益就衰减得越快；一旦共因相关性跨过阈值，继续加人几乎不再拉高准确率上限，只会制造“全票通过”的虚假安全感（**已核实事实**）。

放到今天的多模型交叉评审里（**机制推论**），两个不同厂商的模型至少在三层共享错误源：
- **共享规格与清单**：如果 `AGENTS.md` 或风险清单本身漏写了某个隐蔽边界（比如真机特定弱网态、非预期回调乱序），所有严格按清单审的模型都会“完美通过”。
- **共享观测模态**：全都在做静态文本/代码阅读，没有谁真正去跑一遍异常运行时状态。
- **共享预训练先验**：即便分属不同厂商，主流大模型对常见工程范式、常规文档结构的盲点高度重叠。

<figure class="editorial-figure editorial-diagram">
  <div class="ed-fig-header">
    <span class="ed-fig-kicker">Figure A · 机制对照</span>
    <span class="ed-fig-title">多模型评审的三层共因源 vs 正交观测通道</span>
  </div>
  <div class="ed-arch-grid">
    <div class="ed-arch-col is-correlated">
      <div class="ed-arch-col-head">
        <span class="ed-arch-col-title">同源轨道 · 堆评审主体</span>
        <span class="ed-arch-badge is-red">高相关 ρ ↑</span>
      </div>
      <div class="ed-arch-stack">
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">L1</span>共享规格与审查清单</div>
          <div class="ed-node-desc">同看一份 <code>AGENTS.md</code> / 需求文档 / 风险清单，清单未覆盖的边界集体失明</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">L2</span>共享静态读码模态</div>
          <div class="ed-node-desc">全部停留在文本与代码静态阅读，无真实运行态反馈</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">L3</span>共享预训练先验</div>
          <div class="ed-node-desc">跨厂商模型对主流范式与常见假设的盲点高度重叠</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-reviewers">
          <span class="ed-reviewer-pill">模型 A</span>
          <span class="ed-reviewer-pill">模型 B</span>
          <span class="ed-reviewer-pill">模型 C</span>
        </div>
      </div>
      <div class="ed-arch-outcome is-red">结果：全票通过同一盲区，只放大“虚假安全感”</div>
    </div>
    <div class="ed-arch-col is-orthogonal">
      <div class="ed-arch-col-head">
        <span class="ed-arch-col-title">正交通道 · 换观测维度</span>
        <span class="ed-arch-badge is-teal">切断共因 ρ ↓</span>
      </div>
      <div class="ed-arch-stack">
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">O1</span>脱离原清单重新发问</div>
          <div class="ed-node-desc">不沿用既定验收项，从业务不变量与反向失败路径切入</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">O2</span>运行时对抗回放 / 故障注入</div>
          <div class="ed-node-desc">用乱序回调、弱网重试、边界金额直接撞击真实系统状态</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-node">
          <div class="ed-node-label"><span class="ed-node-num">O3</span>外部真实样本交叉核验</div>
          <div class="ed-node-desc">引入独立于原生成链路的生产日志、线上边界或物理测量</div>
        </div>
        <div class="ed-arch-arrow" aria-hidden="true">
          <svg width="20" height="18" viewBox="0 0 20 18"><line x1="10" y1="0" x2="10" y2="12" stroke="currentColor" stroke-width="1.5"/><path d="M5 10 L10 16 L15 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="ed-arch-reviewers">
          <span class="ed-reviewer-pill is-teal">对抗回放</span>
          <span class="ed-reviewer-pill is-teal">故障注入</span>
          <span class="ed-reviewer-pill is-teal">真实样本</span>
        </div>
      </div>
      <div class="ed-arch-outcome is-teal">结果：真正穿透共享盲区，捕获静态评审漏掉的隐蔽缺陷</div>
    </div>
  </div>
  <figcaption><strong>结构对照：</strong>换掉评审模型本身只改变“答题人”，改变观测模态与输入源头才真正切断共因相关性。</figcaption>
</figure>

### 2. 真正的翻转边界：当个体正确率 $p < 0.5$，独立多数决反而比单人更差

更反直觉的是第二根柱子。即便你把相关性 $\rho$ 降到了 0（几位评审真正彼此独立），只要在某一类**新型或反直觉缺陷**上，每个评审单次抓出来的概率低于 50%（$p < 0.5$），简单多数投票就会触发**反孔多塞效应**：

- 单个模型正确率 35%，有 35% 的机会拦住；
- 5 个完全独立的模型做简单多数投票（≥3 票拦截），拦住的概率不会维持在 35%，也不会上升，而是掉到约 **23.5%**；
- 独立投票人数越多，错误结论越稳定地锁死在多数派里，整体准确率向 0% 塌陷（**已核实事实**，二项分布直接推论）。

<figure class="editorial-figure editorial-diagram">
  <div class="ed-fig-header">
    <span class="ed-fig-kicker">Figure B · 双边界定量曲线</span>
    <span class="ed-fig-title">孔多塞陪审团定理：相关性天花板与反孔多塞塌陷</span>
  </div>
  <div class="ed-chart-legend" aria-label="曲线图例">
    <span class="ed-legend-item"><span class="ed-legend-swatch is-teal"></span><i>p</i> = 0.70，独立投票（<i>ρ</i> = 0）</span>
    <span class="ed-legend-item"><span class="ed-legend-swatch is-dashed"></span><i>p</i> = 0.70，正相关共因（<i>ρ</i> = 0.30）</span>
    <span class="ed-legend-item"><span class="ed-legend-swatch is-red"></span><i>p</i> = 0.35，独立多数决（反孔多塞）</span>
  </div>
  <div class="ed-chart-wrap">
    <svg class="ed-condorcet-svg" viewBox="0 0 680 392" role="img" aria-label="孔多塞陪审团定理双边界曲线图：展示评审人数 N 从 1 增至 11 时，p=0.70 独立曲线攀升至 92.2%，p=0.70 高相关虚线停滞在 75.8%，而 p=0.35 独立多数决从 35.0% 塌陷至 28.2%、23.5% 并持续跌向 14.9%">
      <g class="svg-grid-group">
        <line class="svg-grid" x1="64" y1="36" x2="520" y2="36" />
        <line class="svg-grid" x1="64" y1="95.2" x2="520" y2="95.2" />
        <line class="svg-grid" x1="64" y1="154.4" x2="520" y2="154.4" />
        <line class="svg-grid" x1="64" y1="213.6" x2="520" y2="213.6" />
        <line class="svg-grid" x1="64" y1="272.8" x2="520" y2="272.8" />
        <line class="svg-threshold" x1="64" y1="184" x2="520" y2="184" />
      </g>
      <polygon class="svg-area-teal" points="84,124.8 170,99.9 256,84.3 342,73.3 428,65.2 514,59.2 514,107.6 428,108.5 342,109.7 256,111.7 170,115.4 84,124.8" />
      <polygon class="svg-area-red" points="84,228.4 170,248.6 256,262.4 342,272.8 428,281.2 514,288.0 514,332 84,332" />
      <line class="svg-axis" x1="64" y1="30" x2="64" y2="332" />
      <line class="svg-axis" x1="64" y1="332" x2="520" y2="332" />
      <text class="svg-tick" x="54" y="40" text-anchor="end">100%</text>
      <text class="svg-tick" x="54" y="99.2" text-anchor="end">80%</text>
      <text class="svg-tick" x="54" y="158.4" text-anchor="end">60%</text>
      <text class="svg-tick" x="54" y="188" text-anchor="end">50%</text>
      <text class="svg-tick" x="54" y="217.6" text-anchor="end">40%</text>
      <text class="svg-tick" x="54" y="276.8" text-anchor="end">20%</text>
      <text class="svg-tick" x="54" y="336" text-anchor="end">0%</text>
      <text class="svg-tick" x="84" y="352" text-anchor="middle">N=1</text>
      <text class="svg-tick" x="170" y="352" text-anchor="middle">N=3</text>
      <text class="svg-tick" x="256" y="352" text-anchor="middle">N=5</text>
      <text class="svg-tick" x="342" y="352" text-anchor="middle">N=7</text>
      <text class="svg-tick" x="428" y="352" text-anchor="middle">N=9</text>
      <text class="svg-tick" x="514" y="352" text-anchor="middle">N=11</text>
      <text class="svg-axis-label" x="292" y="378" text-anchor="middle">参与多数投票的评审人数 N（奇数防平票）</text>
      <polyline class="svg-curve-teal" points="84,124.8 170,99.9 256,84.3 342,73.3 428,65.2 514,59.2" />
      <polyline class="svg-curve-corr" points="84,124.8 170,115.4 256,111.7 342,109.7 428,108.5 514,107.6" />
      <polyline class="svg-curve-red" points="84,228.4 170,248.6 256,262.4 342,272.8 428,281.2 514,288.0" />
      <circle class="svg-dot-teal" cx="84" cy="124.8" r="4.2" />
      <circle class="svg-dot-teal" cx="170" cy="99.9" r="4.2" />
      <circle class="svg-dot-teal" cx="256" cy="84.3" r="4.2" />
      <circle class="svg-dot-teal" cx="342" cy="73.3" r="4.2" />
      <circle class="svg-dot-teal" cx="428" cy="65.2" r="4.2" />
      <circle class="svg-dot-teal" cx="514" cy="59.2" r="4.5" />
      <circle class="svg-dot-corr" cx="170" cy="115.4" r="3.8" />
      <circle class="svg-dot-corr" cx="256" cy="111.7" r="3.8" />
      <circle class="svg-dot-corr" cx="342" cy="109.7" r="3.8" />
      <circle class="svg-dot-corr" cx="428" cy="108.5" r="3.8" />
      <circle class="svg-dot-corr" cx="514" cy="107.6" r="4.2" />
      <circle class="svg-dot-red" cx="84" cy="228.4" r="4.2" />
      <circle class="svg-dot-red" cx="170" cy="248.6" r="4.2" />
      <circle class="svg-dot-red" cx="256" cy="262.4" r="4.8" />
      <circle class="svg-dot-red" cx="342" cy="272.8" r="4.2" />
      <circle class="svg-dot-red" cx="428" cy="281.2" r="4.2" />
      <circle class="svg-dot-red" cx="514" cy="288.0" r="4.5" />
      <text class="svg-annot-teal" x="84" y="111" text-anchor="middle">70.0%</text>
      <text class="svg-annot-teal" x="170" y="86" text-anchor="middle">78.4%</text>
      <text class="svg-annot-teal" x="256" y="70" text-anchor="middle">83.7%</text>
      <text class="svg-annot-red" x="84" y="216" text-anchor="middle">35.0%</text>
      <text class="svg-annot-red" x="170" y="268" text-anchor="middle">28.2%</text>
      <text class="svg-annot-red" x="256" y="282" text-anchor="middle">23.5%</text>
      <rect class="svg-callout-box" x="296" y="198" width="214" height="44" rx="6" />
      <text class="svg-annot-red" x="306" y="216">反孔多塞效应（p &lt; 0.5）</text>
      <text class="svg-annot-muted" x="306" y="233">人越多，错误越稳固锁死在多数派</text>
      <text class="svg-annot-teal" x="528" y="55">92.2%</text>
      <text class="svg-annot-muted" x="528" y="71">独立增益 → 100%</text>
      <text class="svg-annot-corr" x="528" y="106">75.8%</text>
      <text class="svg-annot-muted" x="528" y="122">共因上限停滞</text>
      <text class="svg-annot-muted" x="528" y="188">50% 翻转临界</text>
      <text class="svg-annot-red" x="528" y="285">14.9%</text>
      <text class="svg-annot-muted" x="528" y="301">一路向 0% 塌陷</text>
    </svg>
  </div>
  <figcaption><strong>数值说明：</strong>独立曲线按精确二项分布计算；正相关虚线按均值 <i>p</i> = 0.70、成对相关系数 <i>ρ</i> = 0.30 的 Beta-Binomial 相关投票模型计算。当 <i>p</i> = 0.35 时，<i>N</i> = 1、3、5 的多数决准确率分别为 <strong>35.0% → 28.2% → 23.5%</strong>。</figcaption>
</figure>

也就是说：**多方交叉验证从来不是“无条件变安全”的放大器，它是一个方向由 $p$ 决定、上限由相关性 $\rho$ 锁死的杠杆。**

---

## 直觉理解：三名专家看同一张有划痕的底片

换个零代码的画面：三位彼此不认识、互不沟通的放射科主任，背靠背看**同一台镜头沾了灰的 CT 机**拍出来的片子。哪怕请来十位专家，大家依然会高度一致地把灰尘阴影看成同一处结论。

<figure class="editorial-figure">
  <div class="ed-fig-header">
    <span class="ed-fig-kicker">Editorial Plate 02 · 直觉隐喻</span>
    <span class="ed-fig-title">同源底片上的三人合议 vs 正交维度的独立穿透</span>
  </div>
  <div class="ed-art-frame">
    <img src="../assets/correlated-errors/metaphor-ct-film.webp" alt="左右对比版画插图：左侧三位独立观察者拿着放大镜共同盯着同一张沾着朱砂色灰尘阴影的灯箱底片；右侧一束松石青色正交光束通过显微镜与检测仪表从独立维度切入样本照出真实内部结构" loading="lazy" />
  </div>
  <figcaption><strong>左：</strong>流程上互不交流，却共享同一张带灰尘伪影的底片，只放大了错误的“一致感”。<strong>右：</strong>换用正交观测仪器切入另一个物理维度，才能直接穿透伪影看见真实结构。</figcaption>
</figure>

“背靠背不沟通”解决的是**流程隔离**（防止后看的人被先看的人带偏），但解决不了**观测通道同源**。真正能打破错觉的，不是请第四位主任继续盯这张片子，而是换一种完全不同的检查手段——比如做一次抽血化验或换一台超声仪。

<div class="editorial-boundary-note">
  <strong>类比边界：</strong>医疗里“机器误差”和“人脑判读误差”的物理边界比较清晰；而在 AI 工程和商业分析里，模型或分析员的认知惯性本身也会形成共因，所以光换一份数据有时还不够，还得把<strong>评审的提问框架和检验方式</strong>一起换掉。
</div>

---

## 反例与失效边界：什么时候“同通道加人”依然划算？

这条机制不是说“异构模型复审没用”，它在以下两种边界下结论会变化：

<div class="editorial-compare">
  <div class="editorial-compare-card">
    <span class="ed-compare-tag">Boundary 01 · 低相关 + 高单点准确率</span>
    <h3 class="ed-compare-title">主要风险是偶发随机失误（<i>p</i> ≫ 0.5）</h3>
    <p>比如大改代码后漏改一处调用方、文档里落下一个字段、单模型上下文变长后的注意力漂移。这类错误相关性低、单个强模型识别率远高于 50%，加第二家模型盲审确实性价比很高。</p>
  </div>
  <div class="editorial-compare-card is-accent-red">
    <span class="ed-compare-tag">Boundary 02 · 决策规则改为 OR 门</span>
    <h3 class="ed-compare-title">把“多数决”改成了“一票否决”</h3>
    <p>如果你宁可多查几次误报，也不愿放过一个隐患，规定“只要任意一个通道报警就停下来人工查”，这时召回率随通道增加而上升——但前提依然是新增通道能覆盖不同错误类型，否则共享盲区照样全部静默放行。</p>
  </div>
</div>

---

## 下次立刻能用的一个检查动作

<figure class="editorial-figure">
  <div class="ed-fig-header">
    <span class="ed-fig-kicker">Editorial Plate 03 · 行动锚点</span>
    <span class="ed-fig-title">用一根正交探针，横向截断三条平行盲区轨道</span>
  </div>
  <div class="ed-art-frame">
    <img src="../assets/correlated-errors/action-orthogonal-probe.webp" alt="三条平行的炭黑色铁轨与清单网格延伸进迷雾，一枚松石青与朱砂配色的精密几何罗盘正交探针以九十度垂直切入，定出清晰交点" loading="lazy" />
  </div>
  <figcaption>多加一条平行轨道，只是在迷雾里多铺一段同源路径；真正改变胜率的，是把预算换成垂直切入网格的正交探针。</figcaption>
</figure>

下次准备开启第二轮评审、交叉验证或加请复核方之前，先停 10 秒做一次**共因体检**，只问一句：

<div class="editorial-checklist">
  <div class="ed-check-header">
    <span class="ed-check-badge">10 秒共因体检 · Common-Mode Check</span>
    <span class="ed-check-meta">开启第二道把关前的唯一必答项</span>
  </div>
  <div class="ed-check-question">
    “我准备加的这道把关，跟上一道是不是共享了这三样里的至少两样：① 同一份规格/审查清单；② 同一批样例数据；③ 同一种观测方式（比如都在静态读代码/看报表）？”
  </div>
  <div class="ed-check-branches">
    <div class="ed-check-branch is-action">
      <span class="ed-branch-label">若三占其二 → 立刻切换正交通道</span>
      <p>别再加第三个同类评审，把这份预算和时间换成一个<strong>正交通道</strong>——脱离原清单、直接拿真实异常输入、线上边界样本或反向归因去撞一次系统。</p>
    </div>
    <div class="ed-check-branch">
      <span class="ed-branch-label">项目回溯自检 → 验证工作假设</span>
      <p>如果想进一步核实真实项目里是否存在共因盲区（<strong>工作假设</strong>）：回顾最近一次“评审全通过但上线/真机仍出问题”的事故，看看漏掉的根因是不是压根不在当时那份清单的覆盖范围内。</p>
    </div>
  </div>
</div>

---

### 参考来源

1. **[N 版本独立编程在共享规格下仍出现显著相关失效]** Knight, J. C., & Leveson, N. G. (1986). *An Experimental Evaluation of the Assumption of Independence in Multiversion Programming*. IEEE Transactions on Software Engineering, SE-12(1), 96–109.（27 个独立版本、100 万测试用例实验结果与统计独立假设证伪，支持程度：直接支持）
2. **[存在投票相关性时孔多塞定理的准确率上限与条件]** Ladha, K. K. (1992). *The Condorcet Jury Theorem, Free Speech, and Correlated Votes*. American Journal of Political Science, 36(3), 617–634.（相关投票下的群体正确率泛化与平均相关度阈值，支持程度：直接支持）
3. **[经典多数决定理的独立性与 $p > 0.5$ 双前提]** Marquis de Condorcet (1785). *Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix*.（陪审团定理原典，支持程度：直接支持）

---

## 迁移思考题

<div class="editorial-quiz">
  <div class="editorial-quiz-item">
    <div class="ed-quiz-head">
      <span class="ed-quiz-num">01</span>
      <span class="ed-quiz-type">概念辨析</span>
    </div>
    <p class="ed-quiz-prompt">用 AI 写完一个支付回调模块后，下面 4 种二次把关里，哪一种最能打破共因失效，而不是只在“同一条错误轨道上叠加人数”？</p>
    <ul class="ed-quiz-options">
      <li><span class="ed-opt-key">A.</span>换两家不同厂商的旗舰模型，把同一份需求文档、审查清单和源码喂给它们，要求三票全通过才合并。</li>
      <li><span class="ed-opt-key">B.</span>同一个模型调高温度做 5 次独立盲审投票，少数服从多数。</li>
      <li><span class="ed-opt-key">C.</span>保留 1 次代码评审，把第二道资源投到脱离原需求文档的「运行时对抗回放」——用历史真实异常回调（重复投递、乱序到达、金额小数边界、超时重试）压测服务并核对账务不变量。</li>
      <li><span class="ed-opt-key">D.</span>让第二个模型先看第一个模型的审查意见，再逐条复核补充。</li>
    </ul>
  </div>
  <div class="editorial-quiz-item">
    <div class="ed-quiz-head">
      <span class="ed-quiz-num">02</span>
      <span class="ed-quiz-type">换域迁移</span>
    </div>
    <p class="ed-quiz-prompt">一家基金准备收购某连锁餐饮品牌，投委会请了 3 家互不沟通的顶级咨询公司做背靠背尽调，3 家拿到的都是标的公司整理的同一套「加盟商样板店名单 + 总部 ERP 汇总报表」，最终一致给出“单店模型健康”的结论。为什么“3 家背靠背一致看好”并不等于风险已大幅压低？如果预算只够补 1 项动作，该补什么？</p>
  </div>
  <div class="editorial-quiz-item">
    <div class="ed-quiz-head">
      <span class="ed-quiz-num">03</span>
      <span class="ed-quiz-type">边界翻转</span>
    </div>
    <p class="ed-quiz-prompt">内容安全团队用 5 个几乎彼此独立的模型做简单多数投票（≥3 票判违规才拦截）来审核新型伪装违规内容，但每个模型单独识别出违规的概率都只有 35%。相比只用 1 个模型，5 模型多数投票的拦截率会上升、不变还是显著下降？为什么？</p>
  </div>
</div>
