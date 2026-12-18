---
title: "浅谈 Ora：一个模型如何兼顾推理与实时控制？"
permalink: /blog/ora/
date: 2026-12-19 00:52:00 +0800
excerpt: "从一次 167 毫秒的控制循环出发，拆解 Ora 如何用动作 Token、混合注意力和投机解码，把语言推理与机器人控制放进同一个自回归模型。"
cover: "/images/ora/architecture.svg"
categories:
  - Embodied-AI
  - Robotics
tags:
  - Ora
  - ROMA
  - VLA
  - Gated-DeltaNet
  - Action-Tokenizer
  - Reinforcement-Learning
  - Speculative-Decoding
math: true
read_time: true
---

自从 Astra 大人从天而降，“投降派”越来越多，π-1 的推出也没能打破这个僵局。最近，Amazon Frontier AI & Robotics（Amazon FAR）、UC Berkeley 和 CMU 等团队提出了 **Realtime Omni Action Model（ROMA）**，尝试把 VLM 直接训练成能生成动作的模型。今天就来聊聊他们的 Ora。

先把 Ora 和机器人基础模型常见的三条技术路线放在一起，看看它想解决什么问题。

| 技术路线 | 代表工作 | 优势 | 局限 |
| :-- | :-- | :-- | :-- |
| VLA | π₀.₅、GR00T | 高频精细控制 | VLM 的语义泛化能力难以充分迁移到动作上 |
| World Action Model | DreamZero 等 | 视觉动力学先验 | 推理成本高，实时控制难度大 |
| Robot-use Agent | RUA、Code as Policies | 复杂推理与任务泛化 | 工具调用有延迟，精细控制困难 |
| **ROMA** | **Ora** | **统一推理与高频动作生成** | 对训练规模和推理系统要求高 |

> 机器人看到积木时，可能需要先想清楚该拿哪一块。可一旦夹爪开始靠近积木，控制指令就得跟上。**如果推理和动作都由同一个自回归模型生成，时间够用吗？**

## 1. Ora 的一次控制循环

传统双系统通常由 System 2 负责低频推理和任务规划，System 1 负责高频动作执行。Ora 把两者放进同一个自回归模型，用生成的第一个 Token 决定接下来做什么。

<figure>
  <a href="/images/ora/architecture.svg" target="_blank" rel="noopener"><img src="/images/ora/architecture.svg" width="1500" height="805" alt="Ora 根据首个 Token 进入推理、动作生成或任务结束分支，动作编解码器负责在连续轨迹与离散 Token 之间转换"></a>
  <figcaption>图 1　Ora 的控制循环（a）与动作编解码器（b）。下方两幅图展示 μ-law 变换（c）和有限标量量化（d）。</figcaption>
</figure>

### 1.1 第一个 Token 决定下一步

Ora 基于 Qwen3.5-9B，每隔约 **167 ms** 更新一次观测。每轮新增输入约 1,000 个 Token，模型会结合以下信息做决策。

- **视觉观测**来自三个相机视角的 RGB 图像。
- **本体状态**包含 20 个维度，经 μ-law 变换后离散到 256 个区间。
- **语言输入**包括新的用户指令和中途纠正信息。
- **交互历史**提供此前保留下来的任务上下文。

根据首个生成的 Token，模型会进入三个分支之一。

- 生成 `<think>` 时，进行语言推理和视觉定位，再把结果写回上下文。
- 生成 **Action Token** 时，继续生成完整的动作块。
- 生成 `<|robot_task_done|>` 时，结束任务。

### 1.2 每秒推理 6 次，如何执行 30 步动作？

关键在于一次生成一个**动作块（action chunk）**。图 1 中，每个动作块包含 5 个连续控制步，每步有 20 个维度。动作编码器把它压缩成 5 个离散 Token，每个 Token 有 4,096 种取值。执行时，冻结的解码器再将这些 Token 还原为连续动作。

$$
\frac{5\ \text{steps}}{30\ \text{steps/s}}
\approx 0.167\ \text{s}
$$

这样，机器人可以按 30 Hz 执行动作，模型按约 6 Hz 刷新观测。一次生成的动作块刚好覆盖两次观测之间的时间。

这里还有个细节。机械臂保持静止时，即使很小的量化误差也可能造成漂移。μ-law 在接近零的区域分配更高的量化精度，同时保留大幅运动的表达范围。论文报告，闲置机械臂的漂移降至原来的约 $1/4.5$。

## 2. 百万 Token 的交互历史怎么存？

受上下文学习（in-context learning）的启发，Ora 希望在长时程操作中尽量保留历史信息。问题是，每轮都要处理三路图像，如果把每个控制步的观测和动作都留在 KV Cache 里，缓存会持续增长。

Ora 利用 Qwen3.5 的混合注意力架构，让两类网络层以不同方式保留历史。

| 层类型 | 层数 | 如何利用历史 |
| :-- | --: | :-- |
| Gated DeltaNet | 24 | 将历史信息持续写入固定大小的递归状态 |
| Full Attention | 8 | 通过 KV Cache 显式读取保留的历史 Token |

<figure>
  <a href="/images/ora/hybrid-attention.svg" target="_blank" rel="noopener"><img src="/images/ora/hybrid-attention.svg" width="1500" height="805" loading="lazy" alt="每组三层 Gated DeltaNet 后接一层全注意力，底部对比两类层如何处理指令、常规控制轮次和推理帧"></a>
  <figcaption>图 2　混合注意力中的两种记忆。常规控制轮次可以从 KV Cache 移除，但它已经参与了递归状态的更新。</figcaption>
</figure>

### 2.1 从线性注意力到固定大小的状态

先插一段，给不太熟悉 Gated DeltaNet 的朋友讲讲它的直觉。

为了看清矩阵乘法的顺序，先看不带 softmax 的简化形式。把每个 Token 的查询、键和值按行堆起来，可以写成

$$
O=(QK^\top)V=Q(K^\top V).
$$

如果把键和值看成列向量，令 $S=V^\top K$，那么对于一个查询 $q$，读取结果就是 $o=S q$。这样写的好处是，每来一对新的键和值，只需要更新一次状态矩阵。

$$
S_t=S_{t-1}+v_t k_t^\top
$$

假设键和值的维度都是 $d$，只比较单个头保存历史所需的元素数量，就能看出区别。

| 历史 Token 数 | 全注意力的 K 和 V | 线性注意力的状态矩阵 |
| --: | --: | --: |
| 10 | $2\times 10\times d$ | $d\times d$ |
| 100 | $2\times 100\times d$ | $d\times d$ |
| 10,000 | $2\times 10{,}000\times d$ | $d\times d$ |
| 1,000,000 | $2\times 10^6\times d$ | $d\times d$ |

### 2.2 Gated DeltaNet 如何更新记忆？

直接累加有一个问题，过时的信息也会一直留在状态里。先引入一个由当前输入动态预测的遗忘门 $\alpha_t\in(0,1)$，控制旧状态保留多少。

$$
S_t=\alpha_t S_{t-1}+v_t k_t^\top
$$

再来看 DeltaNet 的思路。把状态矩阵看作一块可以在线更新的**关联记忆（associative memory）**。收到新的键值对 $(k_t,v_t)$ 后，先用旧状态预测这个键对应的值，再看预测差了多少。

$$
\begin{aligned}
\hat v_t &= S_{t-1} k_t,\\
\delta_t &= v_t-\hat v_t.
\end{aligned}
$$

如果预测已经很准，就没必要把整个值再写一遍。用预测误差修正状态，更新式为

$$
S_t=S_{t-1}+\beta_t(v_t-S_{t-1}k_t)k_t^\top.
$$

其中 $\beta_t\in(0,1)$ 是动态预测的写入强度，可以把它理解为在线学习率。这也是它和测试时训练（test-time training）在直觉上相似的地方。

把遗忘门和误差修正放在一起，完整过程可以概括为**衰减、预测、计算误差、写入、读取**五步。

$$
\begin{aligned}
\bar S_{t-1} &= \alpha_t S_{t-1},\\
\hat v_t &= \bar S_{t-1} k_t,\\
\delta_t &= v_t-\hat v_t,\\
S_t &= \bar S_{t-1}+\beta_t\delta_t k_t^\top,\\
o_t &= S_t q_t.
\end{aligned}
$$

### 2.3 哪些 Token 要留在 KV Cache 里？

回到 Ora。Gated DeltaNet 层已经把每轮输入写进了递归状态，全注意力层还需要决定哪些信息值得保留，供后续推理直接读取。

- **长期保留**原始任务指令、用户中途的纠正、所有推理轮次，以及触发推理的视觉观测。
- **短期保留**常规控制阶段的 RGB 观测和动作 Token，随后将它们从 KV Cache 中移除。

举个例子，用户中途说“换成右边那块”，这句话之后还会影响目标选择。夹爪靠近积木时连续几帧相似的画面，则没必要一直占着全注意力的缓存。

## 3. Ora 是怎么训练的？

### 3.1 Stage 0 · 训练动作编解码器

先用重建损失训练基于 Transformer 的编码器和解码器，让它们学会把连续动作压缩为离散 Token，再从 Token 重建动作块。训练完成后冻结这套 Action Tokenizer，后续阶段沿用同一套动作表示。

### 3.2 Stage 1 · Robot Mid-training

这一阶段使用约 **13,000 小时**的机器人经验，组织成约 **80.8 万份**训练文档。

| 数据来源 | 占机器人数据时长的比例 |
| :-- | --: |
| 真实双臂遥操作，覆盖近 2,000 种任务 | 96% |
| 仿真遥操作 | 3% |
| 合成数据 | 1% |

训练时还混入通用视觉语言数据，以缓解模型对原有 VLM 能力的遗忘。下表按训练数据类型列出配比，与上表按机器人操作时长统计的口径不同。

| 数据类型 | 占比 | 训练目标 |
| :-- | --: | :-- |
| Plain CoT | 44% | 任务推理与执行 |
| Steering | 21% | 响应用户中途纠正 |
| Video QA | 12% | 时序理解 |
| VQA | 10% | 视觉语义理解 |
| Reflection | 7% | 失败反思 |
| QA + DAgger | 3% | 纠错与恢复 |
| Resume | 2% | 中断后继续执行 |

整个中期训练使用标准的下一 Token 预测（Next Token Prediction），其中 $m_i$ 表示当前位置是否参与监督。

$$
\mathcal L_{\mathrm{NTP}}
= -\sum_i m_i\log p_\theta(x_i\mid x_{<i})
$$

各模块在中期训练和后续强化学习中的更新方式如下。

| 模块 | Mid-training | RL |
| :-- | :-- | :-- |
| Vision Encoder | 训练 | 冻结 |
| Qwen Language Backbone | 训练 | 训练 |
| Action Token Embedding | 训练 | 随策略优化 |
| LM Head | 训练 | 随策略优化 |
| Action Codec | 冻结 | 冻结 |
| 独立 Action Expert | 无 | 无 |

#### Action History Masking：让模型重新看向当前画面

长上下文模型很容易学到一条捷径。只看前几步动作，就能猜出下一步大概要做什么。

$$
p(a_t\mid a_{t-1},a_{t-2})
$$

如果夹爪已经抓空了，这种预测仍可能让机械臂按原轨迹抬起。Ora 在训练时随机将约 10% 的动作轮次替换为 `<|action_mask|>`，每次连续遮住 2–6 个控制步，让模型更多地依赖当前视觉反馈和任务上下文。

#### Agentic DAgger：让大模型教机器人纠错

Ora 用更强的前沿 VLM 监控执行过程，并在失败后提供语言纠正。具体的恢复动作仍由 Ora 自己生成。

<figure>
  <a href="/images/ora/agentic-dagger.png" target="_blank" rel="noopener"><img src="/images/ora/agentic-dagger.png" width="3750" height="1555" loading="lazy" alt="教师 VLM 识别抓空，提示夹爪向右调整，Ora 重新对准积木并完成抓取，恢复轨迹随后被重新标注"></a>
  <figcaption>图 3　Agentic DAgger。教师指出夹爪应向右移动，Ora 自己完成对准、抓取和抬起，恢复轨迹再用于训练。</figcaption>
</figure>

### 3.3 Stage 2 · On-policy Reinforcement Learning

相比需要额外处理动作似然的扩散动作头，离散动作 Token 可以直接从自回归模型中获得逐 Token 的对数概率。这样一来，Ora 就可以复用语言模型的强化学习方法，联合优化推理和动作生成。

这一阶段在仿真中进行，奖励只取决于任务最终是否成功。

$$
R(\tau)=
\begin{cases}
1, & \text{任务成功}\\
0, & \text{任务失败}
\end{cases}
$$

<figure>
  <a href="/images/ora/on-policy-rl.png" target="_blank" rel="noopener"><img src="/images/ora/on-policy-rl.png" width="3750" height="1590" loading="lazy" alt="并行采样 16 条轨迹，通过终局奖励计算组内相对优势，再联合更新推理和动作 Token"></a>
  <figcaption>图 4　一次 Dr. GRPO 更新。示例中 16 条轨迹有 4 条成功，组内平均奖励为 0.25，成功与失败轨迹的优势分别为 +0.75 和 −0.25。</figcaption>
</figure>

同一条轨迹里的推理 Token 和动作 Token 共享这个优势值，观测只提供上下文。主要训练设置如下。

| 训练设置 | 取值 |
| :-- | :-- |
| 算法与初始化 | Dr. GRPO，从中期训练后的 Ora 开始 |
| 训练任务 | 104 个，其中 ABC 29 个、Tabletop Reasoning 75 个 |
| 每组轨迹数 | 16 |
| 更新次数 | 200 |
| 裁剪系数 | 0.2 |
| 优势标准差归一化 | 不使用 |
| 优化器与学习率 | Adam，$2\times 10^{-6}$ |
| 视觉编码器 | 冻结 |
| 奖励 | 二值终局奖励 |
| 强化学习与采样框架 | Miles / SGLang |

## 4. 实时控制：投机解码如何节省时间？

回到开头的 167 ms。一次动作块包含 5 个 Token，如果主模型每次只生成一个，就得反复串行解码。Ora 使用 **DFlash2** 作为草稿模型（drafter），配合 TensorRT-LLM 加速推理。

下面用一组示例 Token 走一遍这个过程。

### 4.1 Ora 生成第一个 Token

将当前图像、语言指令、本体状态和交互历史组成上下文 $C=[I_t,L,S_t,H_t]$。Ora 完成预填充（prefill），假设生成的第一个动作 Token 是 $z_1=3918$。

同时，从主模型的 8 个中间层提取隐藏状态。这些特征已经包含当前视觉信息、语言指令、机器人状态和任务上下文。

$$
H_{\mathrm{target}}=[h^{l_1},h^{l_2},\ldots,h^{l_8}]
$$

### 4.2 DFlash2 并行起草后续 Token

DFlash2 利用块扩散（block diffusion）并行生成候选 Token。假设它一次预测接下来的 4 个位置。

$$
[\hat z_2,\hat z_3,\hat z_4,\hat z_5]
=[256,1702,999,417]
$$

加上 Ora 生成的首个 Token，就有了完整的候选序列 **[3918, 256, 1702, 999, 417]**。

### 4.3 Ora 并行验证，按顺序接受

由于候选 Token 已经给定，主模型可以在一次带因果掩码的前向计算中，同时得到多个位置的条件概率。以贪心解码为例，逐个位置比较草稿和主模型的预测。

| 位置 | 已给定的前缀 | DFlash2 | Ora | 处理 |
| :--: | :-- | --: | --: | :-- |
| $z_2$ | 3918 | 256 | 256 | 接受 |
| $z_3$ | 3918, 256 | 1702 | 1702 | 接受 |
| $z_4$ | 3918, 256, 1702 | **999** | **3255** | 修正 |
| $z_5$ | 3918, 256, 1702, 999 | 417 | 417 | 丢弃 |

这一轮最终保留的序列为

$$
[3918,256,1702,\underbrace{3255}_{\text{Ora 修正}}]
$$

**最后一个 Token 明明猜对了，为什么还要丢弃？** 因为主模型验证 417 时，看到的前缀仍以 999 结尾。第四个 Token 被改成 3255 后，第五个位置的条件上下文已经变了，需要重新预测。

这就是投机解码节省时间的地方。主模型可以一次检查多个位置，只要草稿开头连续猜对几个 Token，就能少做几次串行解码。TensorRT-LLM 则进一步加速模型计算和验证过程。

---

看完官网的 Demo，我还是觉得很惊艳。最让我感兴趣的是，Ora 把“什么时候需要停下来想一想”也交给了模型。如果这种范式真能在复杂场景里稳定工作，传统 VLA 还能活多久呢？各位怎么看？
