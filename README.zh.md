<div align="center">

# Awesome Code as X

**把程序当作中间表示的 coding agent。** </br>

<p align="center">
  <img src="assets/awesome-code-as-x.png" alt="Awesome Code as X" width="100%" style="border-radius: 15px; box-shadow: 0 4px 24px rgba(0,0,0,.1); margin: 5px 0;">
</p>

[在线浏览](https://kkakkkka.github.io/awesome-code-as-x/?lang=zh) | [博客](https://huggingface.co/blog/kkakkkka/from-coding-agents-to-physical-agents) | [SourceMind](assets/sourcemind.jpg) | [公众号文章](https://mp.weixin.qq.com/s/MuOz0KmmQa5CxzjY7WEEvA)

</div>

## Overview
- 🎯 [目标](#目标)
- 📚 [定义](#定义)
- 🦾 [Code as Policy](#code-as-policy)
    - [机器人使用智能体 RUA](#机器人使用智能体-rua)
- 🧠 [Code as Memory](#code-as-memory)
- 🗺️ [Code as World](#code-as-world)
- ⚙️ [Code as Engine](#code-as-engine)
- 🎨 [Code as Creator](#code-as-creator)
- 📊 [Benchmark](#benchmark)
    - [策略程序](#策略程序)
    - [世界程序](#世界程序)
    - [编辑程序](#编辑程序)
    - [机器人评测基础设施](#机器人评测基础设施)
- 📚 [综述与经验](#综述与经验)
- 🛠️ [Projects](#projects)
    - [智能体记忆工具](#智能体记忆工具)
    - [评测报告](#评测报告)
    - [仿真策略程序](#仿真策略程序)
    - [真机策略程序](#真机策略程序)
    - [规划后调用 VLA](#规划后调用-vla)
    - [从视频反演世界程序](#从视频反演世界程序)
    - [编写 RL 训练栈](#编写-rl-训练栈)
    - [视觉程序](#视觉程序)
    - [场景程序](#场景程序)
- 🔗 [相关资源](#相关资源)

## 目标
我们关注智能体如何把代码用作可执行的中间表示。按代码的作用，论文分为五类，分别讨论如何控制机器人、积累经验、构建世界、模拟世界演化和创作视觉内容。我们也收录评测这些能力的基准。尚无论文的系统、评测和案例收在 Projects。

有新论文和项目会继续加。欢迎补充。

## 定义

- [Code as Policy](#def-policy-program)
- [Code as Memory](#def-memory)
- [Code as World](#def-world-program)
- [Code as Engine](#def-programmable-world-model)
- [Code as Creator](#def-edit-graph)
- [Benchmark](#def-benchmark)
- [Project](#def-project)

<a id="def-policy-program"></a>
**Code as Policy.** 代码决定机器人下一步做什么。智能体可以编写控制程序，也可以通过机器人接口调用技能、下发位姿指令。名称源自 Code as Policies。

- [⭐️] **Code as Policies**: Language Model Programs for Embodied Control. [![arXiv](https://img.shields.io/badge/arXiv-2209.07753-b31b1b.svg)](https://arxiv.org/abs/2209.07753) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-policies.github.io)

<a id="def-memory"></a>
**Code as Memory.** 代码决定智能体保留哪些经验，以及以后如何利用它们。智能体可以把成功的操作流程写成可调用的技能，也可以修改存储和检索观测记录的函数。

<a id="def-world-program"></a>
**Code as World.** 代码描述仿真器或渲染器载入的场景，包括物体、几何、关节和材质。例如，程序可以根据文字搭建柜子，也可以从视频中重建柜门和铰链。

- [⭐️] **SceneCode**: Executable World Programs for Editable Indoor Scenes with Articulated Objects. [![arXiv](https://img.shields.io/badge/arXiv-2605.19587-b31b1b.svg)](https://arxiv.org/abs/2605.19587) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scene-code.github.io/)

Physical Coding 来自 Self-Evolving Coding Agents: From Digital Programs to Physical-World Intelligence，也用 Code as World 表示机器人任务状态：对象、关系、约束、观测和进度谓词。这个用法和下面按可执行场景程序归类的 World Program 不同；参见 [Physical Coding / HexaAnything](#code-as-policy)。 [![arXiv](https://img.shields.io/badge/arXiv-2609.35432-b31b1b.svg)](https://arxiv.org/abs/2609.35432) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/PhysicalCoding)

<a id="def-programmable-world-model"></a>
**Code as Engine.** 在可编程世界模型（Programmable World Models）中，代码根据当前状态和动作计算下一状态。例如，推一下柜门后，它会转动多远、何时因碰撞停下，都由程序计算。渲染器可据此生成画面。

- [⭐️] **Code World Model**: Coding Agent as World Brain. [![arXiv](https://img.shields.io/badge/arXiv-2608.25927-b31b1b.svg)](https://arxiv.org/abs/2608.25927) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://buaacyw.github.io/cwm/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/buaacyw/code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/NTU-yiwen/awm-minimax-h3-new1344-lora-checkpoints)

<a id="def-edit-graph"></a>
**Code as Creator.** 智能体编写程序来创作或修改图像、视频、图表和设计稿。程序可以是由工具调用组成的编辑图（Edit Graph）、SVG 绘图代码或视频时间线补丁。智能体可以修改其中一步，重新执行并检查结果。

- [⭐️] **VisProg**, Visual Programming: Compositional Visual Reasoning Without Training. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://prior.allenai.org/projects/visprog)

<a id="def-benchmark"></a>
**Benchmark.** 这类 benchmark 测的是 coding agent 能不能写出、跑通、改好一份程序。RLE-Bench 是策略这一侧：机器人学习、训练栈和控制。PhysCodeGym 是世界这一侧：把视频重建成可执行的 Blender 程序，并检查物理是否成立。

- [⭐️] **RLE-Bench**: A Qualifying Exam for Coding Agents as Robot Learning Engineers. [![arXiv](https://img.shields.io/badge/arXiv-2609.34210-b31b1b.svg)](https://arxiv.org/abs/2609.34210) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rle-bench.github.io/)

- [⭐️] **PhysCodeGym**: Benchmarking Coding Agents for Physically Verifiable 4D Reconstruction. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShaoShuai0605/PhysCodeGym) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/ShaoShuai0605/PhysCodeGym)

<a id="def-project"></a>
**Project.** 这里收 X、小红书、只有网页的系统和案例合集，主产物不是论文。agent 可能写机器人程序、世界程序、RL 训练栈，或一层很薄的控制接口。

- [⭐️] **Awesome Astra Embodied AI**: GPT-6 Astra 的具身 / 机器人工作流和 demo。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI)

## Code as Policy

- [⭐️] **Code as Policies**: Language Model Programs for Embodied Control. [![arXiv](https://img.shields.io/badge/arXiv-2209.07753-b31b1b.svg)](https://arxiv.org/abs/2209.07753) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-policies.github.io)

- [⭐️] **CaP-X**: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2603.22435-b31b1b.svg)](https://arxiv.org/abs/2603.22435) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://capgym.github.io)

- [⭐️] **RATs**, Playful Agentic Robot Learning. [![arXiv](https://img.shields.io/badge/arXiv-2606.19419-b31b1b.svg)](https://arxiv.org/abs/2606.19419) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://Playful-RATs.github.io/)

- [⭐️] **Show-Harness**: Just a VLM Agent Can Play Robots. [![arXiv](https://img.shields.io/badge/arXiv-2609.10522-b31b1b.svg)](https://arxiv.org/abs/2609.10522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/Show-Harness/)

- **RACaP**, Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning：离线进化 typed Policy API，运行时由 ReAct loop 调用冻结 API。 [![arXiv](https://img.shields.io/badge/arXiv-2609.29394-b31b1b.svg)](https://arxiv.org/abs/2609.29394)

- **RoboDawn**, Transferring the Intelligence of VLMs to Robotic Control：给 VLM 一层很薄的离散命令接口，把 `move`、`rotate`、`gripper` 等命令落到运动规划里。 [![arXiv](https://img.shields.io/badge/arXiv-2609.22966-b31b1b.svg)](https://arxiv.org/abs/2609.22966) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodawn.top/)

- **GPT-Policy**, In-Context Robot Learning with VLM Agents：把上下文编译给 VLM agent，再经受约束的控制器发出机器人工具命令。 [![arXiv](https://img.shields.io/badge/arXiv-2609.19138-b31b1b.svg)](https://arxiv.org/abs/2609.19138) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cheng-haha.github.io/GPT-Policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cheng-haha/GPT-Policy-Eval)

- **RoboDojo GPT-6 Astra evaluation**, An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond：把 VLM policy 放进固定 RoboProbe harness，跑 42 个仿真任务、2100 次试验；报告平均分 28.97、平均成功率 22.48%，真机测试因安全原因中止。 [![arXiv](https://img.shields.io/badge/arXiv-2609.24170-b31b1b.svg)](https://arxiv.org/abs/2609.24170) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodojo-benchmark.com/report/gpt-6-astra-eval)

- **SafeHarness**, Coding Agents with an Obstacle-Aware Harness for Safe Robot Manipulation：在路径规划和接触执行中加入障碍感知，减少生成的机器人控制程序发生碰撞的风险。 [![arXiv](https://img.shields.io/badge/arXiv-2609.20822-b31b1b.svg)](https://arxiv.org/abs/2609.20822)

- **WetRobo**, A Reproducible Robot Kit for Coding Agents in Biological Laboratories：让 agent 编写并执行实验室流程，同时调用感知、规划和仿真工具。 [![arXiv](https://img.shields.io/badge/arXiv-2609.18435-b31b1b.svg)](https://arxiv.org/abs/2609.18435)

- **AGP**, Agent as Policy for Robotic Manipulation：运行时写程序、执行程序，并根据物理反馈修改策略。 [![arXiv](https://img.shields.io/badge/arXiv-2609.12541-b31b1b.svg)](https://arxiv.org/abs/2609.12541) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agent-as-policy-2026/agent-as-policy)

- **PhysCaP**, Grounding Code-as-Policy Agent with Physics-Informed Exploration：通过主动交互估计隐藏的物理属性，为机器人操作提供依据。 [![arXiv](https://img.shields.io/badge/arXiv-2608.21031-b31b1b.svg)](https://arxiv.org/abs/2608.21031) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physcap.github.io/)

- **Agentic Push-T**, Revisiting the "Push-T" Robot Manipulation Task with Agentic Robotics：让 coding agent 在没有 demonstrations 的情况下为 Push-T 写操作算法。 [![arXiv](https://img.shields.io/badge/arXiv-2608.18227-b31b1b.svg)](https://arxiv.org/abs/2608.18227)

- **GaP**, A Graph-as-Policy Multi-Agent Self-Learning Harness for Variational Automation Tasks：把 policy 表示成有向的感知-规划-控制图，并在仿真里反复改。 [![arXiv](https://img.shields.io/badge/arXiv-2607.05369-b31b1b.svg)](https://arxiv.org/abs/2607.05369)

- **ASPIRE**: Agentic /Skills Discovery for Robotics。根据执行轨迹编写和修复控制程序，把通过验证的修复积累成可复用的技能库。 [![arXiv](https://img.shields.io/badge/arXiv-2607.00272-b31b1b.svg)](https://arxiv.org/abs/2607.00272) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/ASPIRE)

- **ENPIRE**: Agentic Robot Policy Self-Improvement in the Real World。重置场景、执行策略、检查结果，再根据真机反馈修改策略或训练代码。 [![arXiv](https://img.shields.io/badge/arXiv-2606.19980-b31b1b.svg)](https://arxiv.org/abs/2606.19980) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/gear/enpire/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/ENPIRE)

- **Physical Coding / HexaAnything**, Self-Evolving Coding Agents: From Digital Programs to Physical-World Intelligence：用 Code as World 表示符号任务状态，用 Code as Policy 表示执行过程；HexaAnything 经 Harness 路由感知、规划、控制和 VLA / WAM 工具，检查执行结果，并把通过检查的轨迹存成记忆或训练数据。 [![arXiv](https://img.shields.io/badge/arXiv-2609.35432-b31b1b.svg)](https://arxiv.org/abs/2609.35432) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/PhysicalCoding)

- **Harness VLA**: 用记忆和视觉反馈，把冻结的 VLA 调用和解析运动原语拼在一起。 [![arXiv](https://img.shields.io/badge/arXiv-2607.08448-b31b1b.svg)](https://arxiv.org/abs/2607.08448) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harnessvla.github.io/)

- **Recursive Harness Distillation**：Astra 把解题经验写成 playbook，再根据 Luna 的执行反馈改它，让更便宜的 agent 去指挥冻结的 VLA。 [![arXiv](https://img.shields.io/badge/arXiv-2609.33378-b31b1b.svg)](https://arxiv.org/abs/2609.33378) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://seungyeon.me/RHD/)

- **RoboICL**：冻结的 GPT-6 Astra 靠示范上下文和有界交互记忆控制机器人，不针对机器人微调，也不用学习好的 VLA。 [![arXiv](https://img.shields.io/badge/arXiv-2609.34261-b31b1b.svg)](https://arxiv.org/abs/2609.34261) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mosi-ai.github.io/RoboICL-GPT6-Astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Mosi-AI/RoboICL)

- **SimEX**：coding agent 在仿真里长出感知和动作原语工具箱，再按每条指令写一份新的 code-as-policies 脚本。五次真机试验同时改工具箱和仿真器。 [![arXiv](https://img.shields.io/badge/arXiv-2609.38982-b31b1b.svg)](https://arxiv.org/abs/2609.38982) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-simex.github.io/)

- **OpenRUA**：coding agent 在终端里直接用原生 ROS 2，把传感器读数当文件读写，再按执行反馈改操作程序。 [![arXiv](https://img.shields.io/badge/arXiv-2610.02459-b31b1b.svg)](https://arxiv.org/abs/2610.02459)

- **URAI**, Make Code as Policy Great Again：编程 agent 写并修改可复用的机器人工具，执行 agent 在两次完整局部运动之间挑选工具。 [![arXiv](https://img.shields.io/badge/arXiv-2609.39018-b31b1b.svg)](https://arxiv.org/abs/2609.39018)

- **EmbodiedSWE**：coding agent 解长程灵巧任务，再把成功的程序扩成仿真演示，用来训策略。 [![arXiv](https://img.shields.io/badge/arXiv-2609.27308-b31b1b.svg)](https://arxiv.org/abs/2609.27308)

- **SpatialClaw**：VLM 在持久 Python kernel 里一轮轮写代码，几何工具和中间视觉反馈混在一起。 [![arXiv](https://img.shields.io/badge/arXiv-2606.13673-b31b1b.svg)](https://arxiv.org/abs/2606.13673)

- **EmbodiedRSI**：挑有信息量的试验去检验相互竞争的假设，并改可执行代码、技能和记忆，底层机器人模型保持冻结。 [![arXiv](https://img.shields.io/badge/arXiv-2610.10498-b31b1b.svg)](https://arxiv.org/abs/2610.10498)

- **Recova**：coding agent 在数字孪生里找出恢复技能，部署时再用进度检查去调用任务策略和恢复策略。 [![arXiv](https://img.shields.io/badge/arXiv-2610.01178-b31b1b.svg)](https://arxiv.org/abs/2610.01178)

- **PyRUA-Lean**：在持久 Python cell 里组合机器人原语和冻结的 VLA 调用，带本地检查和重试。 [![arXiv](https://img.shields.io/badge/arXiv-2610.01939-b31b1b.svg)](https://arxiv.org/abs/2610.01939)

- **DynaHarness**：把运行时命令落到控制上，监控执行，回归检查通过之后才改可复用的机器人程序。 [![arXiv](https://img.shields.io/badge/arXiv-2609.40306-b31b1b.svg)](https://arxiv.org/abs/2609.40306)

- **HarnessPAI**：用固定任务程序串起感知和动作原语，回合之间改这段代码，留下通过检查的修复技能。 [![arXiv](https://img.shields.io/badge/arXiv-2609.29166-b31b1b.svg)](https://arxiv.org/abs/2609.29166)

- **Eureka**：LLM 根据环境源码和任务描述写 reward 代码，再按 RL 回报改。 [![arXiv](https://img.shields.io/badge/arXiv-2310.12931-b31b1b.svg)](https://arxiv.org/abs/2310.12931)

- **Code-as-Monitor**：生成视觉监控代码，检查时空约束，违规发生前也能触发。 [![arXiv](https://img.shields.io/badge/arXiv-2412.04455-b31b1b.svg)](https://arxiv.org/abs/2412.04455)

- **ReKep**：把语言和 RGB-D 写成 3D 关键点上的 Python 约束函数，再从这些函数解末端动作。 [![arXiv](https://img.shields.io/badge/arXiv-2409.01652-b31b1b.svg)](https://arxiv.org/abs/2409.01652)

- **COAP**，Embodied Turing Machines：改进写成对有状态机器人代码的 diff。共享库写好、测过、改过之后冻结再回放。在 RoboDojo 的 42 个双臂任务上报告成功率 70.24%。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12369-b31b1b.svg)](https://arxiv.org/abs/2610.12369)

- **AgenticGenTAMP**：coding agent 为每个任务与运动规划环境合成一份程序，冻结后再在留出的实例上跑。 [![arXiv](https://img.shields.io/badge/arXiv-2609.30233-b31b1b.svg)](https://arxiv.org/abs/2609.30233) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tomsilver/robocode)

- **PhysEvo**：模型权重冻结，用 RoboDojo 和真机 AgileX PiPER 上的物理试验改机器人行为。 [![arXiv](https://img.shields.io/badge/arXiv-2610.08995-b31b1b.svg)](https://arxiv.org/abs/2610.08995)

- **VLCP**, Vision Language Control Policy: Closed-Loop Code Replanning for Robot Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2608.16978-b31b1b.svg)](https://arxiv.org/abs/2608.16978)

- **RHO**, Your Coding Agent is Secretly a Roboticist. [![arXiv](https://img.shields.io/badge/arXiv-2606.16458-b31b1b.svg)](https://arxiv.org/abs/2606.16458)

- **ALRM**, Agentic LLM for Robotic Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2601.19510-b31b1b.svg)](https://arxiv.org/abs/2601.19510) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tiiuae.github.io/ALRM)

- **Act-Observe-Rewrite**, Multimodal Coding Agents as In-Context Policy Learners for Robot Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2603.04466-b31b1b.svg)](https://arxiv.org/abs/2603.04466)

- **HyCodePolicy**, Hybrid Language Controllers for Multimodal Monitoring and Decision in Embodied Agents. [![arXiv](https://img.shields.io/badge/arXiv-2508.02629-b31b1b.svg)](https://arxiv.org/abs/2508.02629)

- **ModuLoop**, Low-Level Code Generation using Modular Synthesizer and Closed-Loop Debugger for Robotic Control. [![arXiv](https://img.shields.io/badge/arXiv-2606.03047-b31b1b.svg)](https://arxiv.org/abs/2606.03047)

- **NeSyRo**, Towards Reliable Code-as-Policies: A Neuro-Symbolic Framework for Embodied Task Planning. [![arXiv](https://img.shields.io/badge/arXiv-2510.21302-b31b1b.svg)](https://arxiv.org/abs/2510.21302)

- **RoboPro**, Robotic Programmer: Video Instructed Policy Code Generation for Robotic Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2501.04268-b31b1b.svg)](https://arxiv.org/abs/2501.04268) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://video2code.github.io/RoboPro-website/)

- **ProgPrompt**: Generating Situated Robot Task Plans using Large Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2209.11302-b31b1b.svg)](https://arxiv.org/abs/2209.11302) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://progprompt.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/progprompt-vh)

- **VoxPoser**: Composable 3D Value Maps for Robotic Manipulation with Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2307.05973-b31b1b.svg)](https://arxiv.org/abs/2307.05973) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://voxposer.github.io)

- **Instruct2Act**: Mapping Multi-modality Instructions to Robotic Actions with Large Language Model. [![arXiv](https://img.shields.io/badge/arXiv-2305.11176-b31b1b.svg)](https://arxiv.org/abs/2305.11176)

- **Language to Rewards** for Robotic Skill Synthesis. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://language-to-reward.github.io/)

- **Demo2Code**: From Summarizing Demonstrations to Synthesizing Code via Extended Chain-of-Thought. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/portal-cornell/demo2code)

- **Voyager**: An Open-Ended Embodied Agent with Large Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2305.16291-b31b1b.svg)](https://arxiv.org/abs/2305.16291)

- **AdaHVLA**：分开的 agent 分析证据、修改代码 harness，并判断行为，留下假设和观察结果的图。 [![arXiv](https://img.shields.io/badge/arXiv-2609.29204-b31b1b.svg)](https://arxiv.org/abs/2609.29204)

- **RegenHarness**：对任务模板、路由和恢复规则提出带版本的修改，回归检查通过才留下。 [![arXiv](https://img.shields.io/badge/arXiv-2609.27612-b31b1b.svg)](https://arxiv.org/abs/2609.27612)

- **Zetta**：底层策略冻结，从失败诊断和留出集晋升里长出运行时 critic、恢复手册和工具。 [![arXiv](https://img.shields.io/badge/arXiv-2608.16590-b31b1b.svg)](https://arxiv.org/abs/2608.16590) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://air-embodied-brain.github.io/zetta/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/air-embodied-brain/Zetta-Embodiment)

- **SHAPER**：模型权重冻结，用目标环境的 rollout 演化可复用技能和包在外面的 context-code harness。 [![arXiv](https://img.shields.io/badge/arXiv-2608.11350-b31b1b.svg)](https://arxiv.org/abs/2608.11350)

- **VASO**：对照时序规约和模型检验的反例，修改具身技能契约。 [![arXiv](https://img.shields.io/badge/arXiv-2606.05395-b31b1b.svg)](https://arxiv.org/abs/2606.05395) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://languagegroundedriskdetection.github.io/ProjectPage/vaso-webpage)

- **Code-as-Symbolic-Planner**：从多模态任务上下文写出可执行的符号规划代码，再复用这些规划抽象。 [![arXiv](https://img.shields.io/badge/arXiv-2503.01700-b31b1b.svg)](https://arxiv.org/abs/2503.01700) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yongchao98.github.io/Code-Symbol-Planner)

- **Agentic Skill Discovery**：语言模型写任务和 reward 代码，RL 训练技能，视觉检查决定能不能进持久技能库。 [![arXiv](https://img.shields.io/badge/arXiv-2405.15019-b31b1b.svg)](https://arxiv.org/abs/2405.15019) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-skill-discovery.github.io)

- **RAX**：coding agent 在线探索机器人任务，记下成功的前提、动作和效果，再编译出不依赖 agent 也能跑的 Python 控制器。 [![arXiv](https://img.shields.io/badge/arXiv-2610.22496-b31b1b.svg)](https://arxiv.org/abs/2610.22496) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robot-agent-exploration.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robot-agent-exploration/rax)

- **ASENA**：把 coding agent 接到机器人感知、受监督执行和持久经验上。学出来的导航策略可以作为工具调用。模型权重固定，重复任务会变好。 [![arXiv](https://img.shields.io/badge/arXiv-2609.39207-b31b1b.svg)](https://arxiv.org/abs/2609.39207) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/gear/asena/)

- **EmbodiedEvo**：把 Playground 场景里的交互反馈写成可复用的代码 Skill 和诊断 Lesson，冻结后交给新的 agent 解没见过的场景，不更新模型权重。RoboDojo-Sim 上作者报告平均分 44.48，成功率 37.82%。 [![arXiv](https://img.shields.io/badge/arXiv-2610.18867-b31b1b.svg)](https://arxiv.org/abs/2610.18867) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/embodiedevo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Einsia/EmbodiedEvo)

- **Kinex**：把 coding agent 接到机器人和仿真器的 harness，分设备、工具和技能三层。agent 通过可执行工具访问已经配置好的设备。 [![arXiv](https://img.shields.io/badge/arXiv-2612.12448-b31b1b.svg)](https://arxiv.org/abs/2612.12448) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stacx-lab.github.io/kinex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/stacx-lab/kinex)

- **BT-Agent**：机载语言模型做任务决策，行为树技能检查局部执行条件并返回结构化失败反馈。论文报告了四足真机运行，以及 161 个文本任务的评测，其中 39 个在 Habitat 里跑。 [![arXiv](https://img.shields.io/badge/arXiv-2610.13862-b31b1b.svg)](https://arxiv.org/abs/2610.13862) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://goldengait.github.io/bt-agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fabiohuebel/bt-agent)

- **robot-use**：coding agent 给双臂 SO-101 写短 Python 程序，带 MCP 工具，执行前可以先在 MuJoCo 里预览。程序检查点会看相机，一段流程要在不同摆放上重复跑过，才收成技能。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tensortron/robot-use)

- **CarryOn**：包在冻结 VLA 外面的双环 harness。它保留用户和场景记忆，用几何约束挡住动作，再根据反思修改恢复技能。 [![arXiv](https://img.shields.io/badge/arXiv-2610.21453-b31b1b.svg)](https://arxiv.org/abs/2610.21453) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vincent2311.github.io/Projects/CarryOn/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JIA-Lab-research/CarryOn)

- **ChunkAct**：把机器人工具原语收成可复用的动作块，块执行失败时把控制交还 agent。动作块可以在线触发，也可以从 agent 记忆离线编译。 [![arXiv](https://img.shields.io/badge/arXiv-2610.18874-b31b1b.svg)](https://arxiv.org/abs/2610.18874)

- **RoboHarness**：把通用 LLM 接到视觉几何工具上，用点击、跟踪关键点和空间约束做操作，不训练机器人策略。 [![arXiv](https://img.shields.io/badge/arXiv-2610.14018-b31b1b.svg)](https://arxiv.org/abs/2610.14018) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboharness-lab.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BinceQu/RoboHarness)

- **CoEvolve**：把多机器人协作写成盖在固定运动技能上的可执行代码。验证器检查每一次状态转移，被拒绝的行为从最近一次通过的检查点改起。 [![arXiv](https://img.shields.io/badge/arXiv-2610.23288-b31b1b.svg)](https://arxiv.org/abs/2610.23288)

- **SenseNova-RoboRSI**：共享运行时根据执行轨迹修改 harness，模型权重保持不动。RoboDojo 上报告平均分 60.08、成功率 54.17%，GPT-6 Astra 基线平均分是 28.97。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenSenseNova/SenseNova-RoboRSI)

- **MOTIO**，Agentic Skill Engineering for Reality-Grounded Humanoid Loco-Manipulation：将人类动作视频、度量资产和已有机器人技能转为分阶段的可执行程序，再根据物理执行、多帧反馈与人工审核修改目标和接触逻辑。 [![arXiv](https://img.shields.io/badge/arXiv-2610.33446-b31b1b.svg)](https://arxiv.org/abs/2610.33446) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://iiiiqiiii.github.io/motio/)

- **METATRON**，A Promptable Whole-Body Execution Layer for Humanoids：coding agent 编写并修改有状态技能程序，向冻结的全身策略提供定时身体目标与速度指令，无需针对每个任务重新训练策略。 [![arXiv](https://img.shields.io/badge/arXiv-2610.38027-b31b1b.svg)](https://arxiv.org/abs/2610.38027) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/par/projects/metatron/)

- **Spotter**：并行 VLM 监督器只在确认失败后介入，组合可执行运动原语完成修复，验证后将控制权交回冻结的具身策略。 [![arXiv](https://img.shields.io/badge/arXiv-2609.36808-b31b1b.svg)](https://arxiv.org/abs/2609.36808) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zqc3117.github.io/Spotter/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zqc3117/Spotter)

- **Self-Building Labs**：agent 构建实验室数字孪生，将执行反馈指导的探索提炼为带传感条件和恢复分支的可复用 Python 技能，再组合成实验工作流。 [![arXiv](https://img.shields.io/badge/arXiv-2610.23826-b31b1b.svg)](https://arxiv.org/abs/2610.23826) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://self-building-labs.github.io/)

- **Recursia**，Learning to Compose：根据执行轨迹修订共享工具、技能、契约、交接与验证组成的可执行栈，再将它冻结，用于新任务中的技能组合。 [![arXiv](https://img.shields.io/badge/arXiv-2610.24464-b31b1b.svg)](https://arxiv.org/abs/2610.24464) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cocacola-lab.github.io/Recursia-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cocacola-lab/Recursia)

- **Skill-RSI**，Compile Once, Run Cheap：coding agent 离线在仿真中编写、测试和修复 Python 操作技能，在隐藏布局资格测试前冻结候选文件，通过测试的文件原样部署，无需前沿模型持续控制。 [![arXiv](https://img.shields.io/badge/arXiv-2610.25114-b31b1b.svg)](https://arxiv.org/abs/2610.25114) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Orillusion/embodied-skill-rsi)

- **InstAgent**：用可执行行为树表示异构机器人协作，根据反馈修订，并检查能力绑定与交接。 [![arXiv](https://img.shields.io/badge/arXiv-2610.23098-b31b1b.svg)](https://arxiv.org/abs/2610.23098) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://instagent01.github.io/)

- **AdaRSI**：先编写和修复工具与 harness 代码，再从保存状态重试；对修复后仍不可靠的 VLA 子步骤选择性微调。 [![arXiv](https://img.shields.io/badge/arXiv-2610.20474-b31b1b.svg)](https://arxiv.org/abs/2610.20474)

- **HexaShell**：acting agent 通过轻量 CLI 控制机器人，optimizer 将失败轨迹转成带测试的可复用工具程序，把经验保留在代码里。 [![arXiv](https://img.shields.io/badge/arXiv-2610.23479-b31b1b.svg)](https://arxiv.org/abs/2610.23479) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/HexaShell)

- **Fly-by-Code**：编写空中操作程序及独立诊断程序，通过改变视角或测试物理假设获取证据，再修改任务程序。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12549-b31b1b.svg)](https://arxiv.org/abs/2610.12549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fly-by-code.github.io/)

- **RAPID**，Robot Agentic Programming from Demonstrations：从单个视觉示范推断任务规范、动作原语和交互测试环境，再验证并修改以物体关系为中心的程序。 [![arXiv](https://img.shields.io/badge/arXiv-2609.30249-b31b1b.svg)](https://arxiv.org/abs/2609.30249) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yuyaoliu.me/projects/rapid/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nature21/RAPID)

- **AgenticRoboRL**：在固定 harness 中通过 SFT 和多轮 RL 训练规划器，支持调用 VLA 工具和生成 Python 控制代码，执行器保持不变。 [![arXiv](https://img.shields.io/badge/arXiv-2610.28589-b31b1b.svg)](https://arxiv.org/abs/2610.28589) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xinxinliu-ai.github.io/AgenticRoboRL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xinxinliu-ai/AgenticRoboRL)

- **SERA**：保持 VLA 不变，根据 rollout 反馈修订规划指引、判定标准和受支持的可执行 harness 规则，在留出评测前冻结选定配置。 [![arXiv](https://img.shields.io/badge/arXiv-2610.29560-b31b1b.svg)](https://arxiv.org/abs/2610.29560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stevenkkxs.github.io/sera-webpage/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/StevenKKXS/SERA)

- **Scale and Selection**：optimizer coding agent 修改带视觉接口的机器人 harness，通过更大的 rollout 批次和 incumbent-candidate 配对筛选检验泛化。 [![arXiv](https://img.shields.io/badge/arXiv-2609.39304-b31b1b.svg)](https://arxiv.org/abs/2609.39304)

- **HARBOR**：coding agent 通过持久产物、可执行验收门槛和并行试验，完成仿真任务、奖励代码和策略训练配置的开发。 [![arXiv](https://img.shields.io/badge/arXiv-2606.08610-b31b1b.svg)](https://arxiv.org/abs/2606.08610) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://supersglzc.github.io/harbor-rl/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/supersglzc/harbor-rl)

- **RoboArchitect**：诊断 rollout 失败，修改冻结策略外围的控制代码与持久记忆，再在留出场景和任务上评测 harness。 [![arXiv](https://img.shields.io/badge/arXiv-2610.42141-b31b1b.svg)](https://arxiv.org/abs/2610.42141) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboarchitect-ai.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboarchitect-ai/RoboArchitect)

- **TinyAstral**：coding agent 通过配对检查修改冻结 teacher 的工具、反馈、记忆与恢复 harness，再将其推理和工具使用蒸馏到经过训练的小型规划器，运行同一冻结 harness。 [![arXiv](https://img.shields.io/badge/arXiv-2610.41216-b31b1b.svg)](https://arxiv.org/abs/2610.41216) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://garfield-kh.github.io/TinyAstral/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Garfield-kh/TinyAstral)

- **CaPtain**：用合成数据 SFT 和多轮 RL 训练小型 VLM，生成调用感知、几何与带保护运动 API 的 Python 程序；特权 critic 只提供训练反馈，不参与部署。 [![arXiv](https://img.shields.io/badge/arXiv-2610.40799-b31b1b.svg)](https://arxiv.org/abs/2610.40799) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://waltstephen.github.io/captain/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/waltstephen/CaPtain)

- **Auriga**：通过直接工具调用或生成多步 Python 程序控制双臂，运动前预览轨迹，并根据容差与抓取反馈修复执行。 [![arXiv](https://img.shields.io/badge/arXiv-2611.01112-b31b1b.svg)](https://arxiv.org/abs/2611.01112) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://auriga.stelledge.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lose4578/Auriga)

- **uni-robot-agent**：为开放权重 agent 提供跨环境共享的机器人工具接口与执行反馈，支持直接工具控制，或与兼容动作模型混合执行。 [![arXiv](https://img.shields.io/badge/arXiv-2611.01560-b31b1b.svg)](https://arxiv.org/abs/2611.01560) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Open-RUA/uni-robot-agent)

- **TAMPAgent**：编写沙箱 Python 脚本构建计算图，将感知和运动工具绑定到信念空间任务与运动约束，认证下一步动作后观察并重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2611.03584-b31b1b.svg)](https://arxiv.org/abs/2611.03584) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umishra.me/TAMPAgent/)

- **REA**：推理 agent 离线编写和选择能力，轻量运行时在冻结代码程序、学习策略和工具控制器之间路由执行，只在执行边界调用较慢的模型。 [![arXiv](https://img.shields.io/badge/arXiv-2610.42053-b31b1b.svg)](https://arxiv.org/abs/2610.42053) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mikeeeeeeeeeeeeee.github.io/REA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/InfRec-Cardinal/REA)

- **VISTA**：meta coding agent 在仿真中主动探查失败，修复可执行技能和决策逻辑，用图保留冻结的 harness 版本、评测证据与修订谱系。 [![arXiv](https://img.shields.io/badge/arXiv-2610.35051-b31b1b.svg)](https://arxiv.org/abs/2610.35051) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agenticei.github.io/VISTA-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AgenticEI/VISTA)

- **RoboDoctor**：冻结的多模态 agent 诊断策略动作块，放行有界前缀，或通过落地的末端执行器与关节工具纠正执行，再验证效果并记录复用条件。 [![arXiv](https://img.shields.io/badge/arXiv-2610.35604-b31b1b.svg)](https://arxiv.org/abs/2610.35604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodoctor-rsi.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/THUSI-Lab/RoboDoctor)

- **The Trinity**：通用 agent harness 生成可验证训练世界，通过版本化函数接口修订可复用能力模块，将任务路由到兼容的可执行 harness，主干模型保持冻结。演示也包含机器人使用。 [![arXiv](https://img.shields.io/badge/arXiv-2610.36077-b31b1b.svg)](https://arxiv.org/abs/2610.36077) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://trinity-rsi.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/InfRec-Cardinal/The-Trinity)

- **HALO**，Perceptive Humanoid Motion from Simulation：VLM 通过固定技能工具接口编写并修订有序计划，根据视觉反馈检查完成情况、重试或插入步骤，由学习到的动作生成与跟踪模块执行各个子任务。 [![arXiv](https://img.shields.io/badge/arXiv-2611.06908-b31b1b.svg)](https://arxiv.org/abs/2611.06908) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://apple-aiml-research.github.io/ml-halo/)

- **MetaAct**：从执行反馈中提炼带类型的动作规则，编译为确定性的动作检查程序，再通过轨迹回放验证。 [![arXiv](https://img.shields.io/badge/arXiv-2611.20655-b31b1b.svg)](https://arxiv.org/abs/2611.20655) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BaiCubed/MetaAct)

- **Tripwire (TRIP)**：每次调用策略时，agent 都编写一个有状态的 Python 监控程序，满足条件时中断执行并说明原因，将控制权交还给 agent。 [![arXiv](https://img.shields.io/badge/arXiv-2611.27182-b31b1b.svg)](https://arxiv.org/abs/2611.27182)

- **MARGIN**：根据最慢一次成功执行还剩多少预算，优先修复接近超限的控制程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.32093-b31b1b.svg)](https://arxiv.org/abs/2611.32093)

- **SEEK**：同时保留可执行的操作流程和实测动作效果，根据当前场景决定每一步动作。 [![arXiv](https://img.shields.io/badge/arXiv-2611.33915-b31b1b.svg)](https://arxiv.org/abs/2611.33915) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zeyangguan.github.io/SEEK-Agentic-Robot-Manipulation/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation)

- **Code as Tactile Supervisor (CaTS)**：从一次 RGB-D 示范中提取操作阶段和接触关系，为各阶段生成触觉监控程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.38632-b31b1b.svg)](https://arxiv.org/abs/2611.38632) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://iairplane.github.io/tactile_agent_page/)

- **Pixel Code Policy**：coding agent 根据示范编写程序，提取 RGB 图像特征，将特征映射到动作并跟踪任务状态。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40331-b31b1b.svg)](https://arxiv.org/abs/2611.40331) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jianghanxiao.github.io/pixel-code-policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Jianghanxiao/PixelCodePolicy)

- **CaAP**：agent 指定执行期间的观测时机，假设失效时暂停策略，保留场景与程序状态供后续恢复。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40563-b31b1b.svg)](https://arxiv.org/abs/2611.40563) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://hollow2003.github.io/CaAP-ProjectPage/)

- **ORCAs**：coding agent 利用指令和仿真器特权状态构建可复用的任务与运动规划器，用于生成示范。 [![arXiv](https://img.shields.io/badge/arXiv-2612.00846-b31b1b.svg)](https://arxiv.org/abs/2612.00846)

- **SCAR**：为技能登记带类型的接口和状态谓词，切换阶段前检查上一阶段的完成凭据和当前状态是否满足执行条件。 [![arXiv](https://img.shields.io/badge/arXiv-2612.01225-b31b1b.svg)](https://arxiv.org/abs/2612.01225)

- **Code as DAgger**：agent 分析策略执行轨迹，编写可复用的恢复程序，在后续执行中提供纠正动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10332-b31b1b.svg)](https://arxiv.org/abs/2612.10332) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://shunkaizhou.github.io/code-as-dagger/)

- **R²SI**：跨任务修订共享 Python 工具、指令和执行配置，推理模型与策略模型的权重保持冻结。 [![arXiv](https://img.shields.io/badge/arXiv-2612.11024-b31b1b.svg)](https://arxiv.org/abs/2612.11024) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/manifoldai-research/R2SI)

- **PyRUA-Coder 1.0**：用可执行代码组合末端控制指令和高层函数调用，通过逐行注释保留推理上下文。 [![arXiv](https://img.shields.io/badge/arXiv-2612.17172-b31b1b.svg)](https://arxiv.org/abs/2612.17172) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dagroup-pku.github.io/PyRUA-Lean/coder/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Coder)

- **ReCaP**：监控程序跟踪已编译的策略，仅在扰动威胁执行时调用恢复 agent，处理后继续运行原策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.17848-b31b1b.svg)](https://arxiv.org/abs/2612.17848)

- **AGenCode**：coding agent 编写闭环控制器，在训练实例上运行并根据执行反馈修改脚本，再用于未见实例。 [![arXiv](https://img.shields.io/badge/arXiv-2612.20951-b31b1b.svg)](https://arxiv.org/abs/2612.20951) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agencodeweb.github.io/)

- **Auto-Insert**：用固定阶段顺序、经标定的视觉到运动映射和分阶段力噪声检查约束插入操作程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22108-b31b1b.svg)](https://arxiv.org/abs/2612.22108) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/dexmal/Auto-Insert)

- **RehearseBot**：agent 根据观测重建物理仿真沙箱，在执行前按任务规范排练并修复操作程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.24939-b31b1b.svg)](https://arxiv.org/abs/2612.24939)

- **Explicit Intelligence**：用嵌套状态图组织可读的任务程序，通过修改参数或代码将技能迁移到新场景。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26639-b31b1b.svg)](https://arxiv.org/abs/2612.26639)

- **LOGIC**：针对不同几何假设生成参数化控制程序，根据执行轨迹调参并筛选程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30258-b31b1b.svg)](https://arxiv.org/abs/2612.30258)

- **VSAP**：离线 agent 构建数字孪生、选择视觉参考，将运动限制和阶段逻辑编译为视觉伺服任务规范。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36946-b31b1b.svg)](https://arxiv.org/abs/2612.36946) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vsap-robot.github.io)

- **MAESTRO**：VLM 调用感知、规划和控制工具编写机器人程序，根据视觉与执行反馈检查结果并重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2511.00917-b31b1b.svg)](https://arxiv.org/abs/2511.00917) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://maestro-robot.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/penn-pal-lab/maestro)

- **Skill2Real**：通过仿真与真机共用的 API 学习可执行技能。 [![arXiv](https://img.shields.io/badge/arXiv-2610.02788-b31b1b.svg)](https://arxiv.org/abs/2610.02788)

- **RoboRSI**：将任务拆分为有明确接口的技能，定位出错分支并只修改该分支。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12424-b31b1b.svg)](https://arxiv.org/abs/2610.12424) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.noematrix.ai/blog/2-roborsi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nssmd/RoboRSI)

- **Flip Anything**：coding agent 根据物理仿真反馈，将抓取、交接和推动组合为能响应物体状态的双臂翻转程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.11941-b31b1b.svg)](https://arxiv.org/abs/2611.11941) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://berkeleyautomation.github.io/flipanything/)

- **ACE-CaP-0**：按需请求示范，并通过仿真试验探索和测试可复用的机器人代码策略。 [![arXiv](https://img.shields.io/badge/arXiv-2611.16872-b31b1b.svg)](https://arxiv.org/abs/2611.16872) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://acerobotics2025.github.io/ACE-CaP/)

- **ACAP**：为机器人的不同控制组分配常驻 coding agent，异步执行独立动作，协调相互依赖的动作。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31205-b31b1b.svg)](https://arxiv.org/abs/2611.31205) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://projects.zxhezexin.com/acap)

- **RESET**：从一次示范重建接触操作任务，固定成功判据，根据各节点的失败证据修改任务图与技能代码。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31894-b31b1b.svg)](https://arxiv.org/abs/2611.31894) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zainzh.github.io/RESET/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZainZh/RESET)

- **Skeptic**：用深度与本体感知记录动作效果，在修订技能程序时区分实测结果与推测的失败原因。 [![arXiv](https://img.shields.io/badge/arXiv-2611.33560-b31b1b.svg)](https://arxiv.org/abs/2611.33560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wenfangsun.cn/Skeptic/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lmsdss/Skeptic)

- **RegHarness**：重置场景后回放已通过的程序步骤，新步骤通过两重检查才会保留，再根据失败日志跨轮修改执行框架。 [![arXiv](https://img.shields.io/badge/arXiv-2611.33739-b31b1b.svg)](https://arxiv.org/abs/2611.33739)

- **DemoFoundry**：coding agent 重建任务几何并编写交互程序生成示范，配合由代理画面和真实视频配对训练的渲染器。 [![arXiv](https://img.shields.io/badge/arXiv-2611.34671-b31b1b.svg)](https://arxiv.org/abs/2611.34671) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robbinw.github.io/DemoFoundry-Web) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RobbinW/DemoFoundry)

- **RoboEvo²**：coding agent 针对策略失败搜索纯代码或混合解决方案，将验证过的纠正行为转为下一轮策略的训练样本。 [![arXiv](https://img.shields.io/badge/arXiv-2611.34675-b31b1b.svg)](https://arxiv.org/abs/2611.34675) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaiknower.github.io/RoboEvo2/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kaiknower/RoboEvo2)

- **Structuring Robotic Harnesses Through Adversarial and Collaborative Play**：第二个 agent 检查现有策略，提出有挑战性的环境变化或相关任务，供原 agent 改进策略代码。 [![arXiv](https://img.shields.io/badge/arXiv-2611.37676-b31b1b.svg)](https://arxiv.org/abs/2611.37676) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rally-robot.github.io/)

- **LabApprentice**：实验室 agent 在模型权重固定时跨实验积累可执行工具、技能说明与实测记录。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40568-b31b1b.svg)](https://arxiv.org/abs/2611.40568)

- **Harness²**：coding agent 在仿真中构建分阶段操作框架，为 VLM 编写可调用的视觉运动技能。 [![arXiv](https://img.shields.io/badge/arXiv-2611.41846-b31b1b.svg)](https://arxiv.org/abs/2611.41846) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://galaxygeneralrobotics.github.io/Harness-2/)

- **TouchMem**：将接触信号编码为供代码生成使用的紧凑特征，再检索过往操作经验以复用技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.01109-b31b1b.svg)](https://arxiv.org/abs/2612.01109) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://flyingc2004.github.io/TouchMem/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FVL-Repo/TouchMem)

- **KnowinAgent-for-RoboDojo**：agent 在练习中修订指令和 Python 辅助函数，再跨轮检查并去除特定场景假设。 [![arXiv](https://img.shields.io/badge/arXiv-2612.01893-b31b1b.svg)](https://arxiv.org/abs/2612.01893) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Robo-Harness/KnowinAgent-for-RoboDojo)

- **GigaEvo-Robotics**：结合执行反馈与质量多样性搜索，演化用于长时程移动操作的可执行规划程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02290-b31b1b.svg)](https://arxiv.org/abs/2612.02290) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gigaevo-robotics.github.io/)

- **ToaSt**：触觉解释器把传感器图像转换为物理状态，供生成的机器人程序查询并据此选择执行分支。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10533-b31b1b.svg)](https://arxiv.org/abs/2612.10533) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaewony-agilab.github.io/ToaSt/)

- **Robota-RSI**：coding agent 根据执行反馈修订框架指令与可执行工具，底层模型保持冻结。 [![arXiv](https://img.shields.io/badge/arXiv-2612.13193-b31b1b.svg)](https://arxiv.org/abs/2612.13193) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robota-ai.github.io/robota-rsi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robota-ai/robota)

- **PACE**：为 coding agent 提供可执行工具，用来划分操作阶段、依次检验不同解释，并通过成对试验验证修改。 [![arXiv](https://img.shields.io/badge/arXiv-2612.14682-b31b1b.svg)](https://arxiv.org/abs/2612.14682)

- **DemoEvo**：coding agent 在多种仿真布局中修改机器人程序，先使用真值位姿，再改用 RGB-D 观测。 [![arXiv](https://img.shields.io/badge/arXiv-2612.19550-b31b1b.svg)](https://arxiv.org/abs/2612.19550) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xinchen-stars.github.io/demoevo-website/)

- **RTGR**：只针对失败片段请求人工引导，将实测机器人运动转成可复用的技能代码。 [![arXiv](https://img.shields.io/badge/arXiv-2612.20904-b31b1b.svg)](https://arxiv.org/abs/2612.20904) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rtgr-robot.github.io/)

- **AGCCD**：追踪仿真失败与机械设计或控制决策的关系，联合修改夹爪和控制代码。 [![arXiv](https://img.shields.io/badge/arXiv-2612.23116-b31b1b.svg)](https://arxiv.org/abs/2612.23116) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-design.github.io/)

- **SCALPEL**：定位导致失败的动作，只修补对应函数，并明确补丁适用的物理条件。 [![arXiv](https://img.shields.io/badge/arXiv-2612.23648-b31b1b.svg)](https://arxiv.org/abs/2612.23648)

- **Fast Monitor, Slow Agent**：训练能识别操作阶段的监控器，判断何时暂停代码策略并交由 agent 复查。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26338-b31b1b.svg)](https://arxiv.org/abs/2612.26338)

- **Act, Observe, Evolve**：回放实测动作以检查可变形物体模型，从相同仿真状态出发测试和修订可执行操作技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28265-b31b1b.svg)](https://arxiv.org/abs/2612.28265) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tsingqingyun.github.io/AOE-Act-Observe-Evolve/)

- **GrimoDex**：结合不同灵巧手的物理特性和触觉反馈，修订适配各类手型的代码策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28344-b31b1b.svg)](https://arxiv.org/abs/2612.28344) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://oscarhuangwind.github.io/GrimoDex/)

- **Native-RUA**：通过后训练让开放权重 VLM 根据 RGB 图像与机器人状态编写可执行的 Python 子任务。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28879-b31b1b.svg)](https://arxiv.org/abs/2612.28879) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wzdthu.github.io/NativeRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WZDTHU/NativeRUA)

- **EdgeRunner**：先用程序探索候选子任务，再决定将强化学习预算用于哪些环节。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29497-b31b1b.svg)](https://arxiv.org/abs/2612.29497) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaraxxus-me.github.io/EdgeRunner/)

- **InterHarness**：agent 编写全身运动程序，将运动学参考、经物理仿真检验的抓取与可执行检查组合起来生成机器人数据。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29980-b31b1b.svg)](https://arxiv.org/abs/2612.29980) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhuyf456.github.io/InterHarness/)

- **ManiCycle**：coding agent 编写任务与复位程序，收集验证过的示范，再训练策略并更新权重。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30834-b31b1b.svg)](https://arxiv.org/abs/2612.30834) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manicycle.github.io/)

- **CodeMotion**：coding agent 拆分任务、调用人体运动模型，再编写程序，在全身跟踪器上组合运动和接触动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.32134-b31b1b.svg)](https://arxiv.org/abs/2612.32134)

- **PRIME**：训练 agent 编写 Python 程序，从 RGB-D 观测中测量、计算轨迹并执行动作，训练环境由另一名 coding agent 编写。 [![arXiv](https://img.shields.io/badge/arXiv-2612.33800-b31b1b.svg)](https://arxiv.org/abs/2612.33800) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umass-embodied-agi.github.io/PRIME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/UMass-Embodied-AGI/PRIME)

- **A Cross-Embodiment Agent for Humanoid Loco-Manipulation**：根据机载观测直接发出指令或编写响应传感器反馈的程序，用于双足与轮式机器人。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35138-b31b1b.svg)](https://arxiv.org/abs/2612.35138)

- **SIMON**：编写可编辑的全身运动程序，对照运动学参考与实测跟踪结果诊断失败并修订动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35514-b31b1b.svg)](https://arxiv.org/abs/2612.35514) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://simon-agentic-humanoid.github.io/)

- **LongRua-Mech**：将单轮任务中编写的 Python 程序与运行时观测和操作进度检查结合起来。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36158-b31b1b.svg)](https://arxiv.org/abs/2612.36158) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LongShine-AI-Research/LongRua-Mech)

- **EmbodyAgent**：将教师模型成功执行时的解释和控制程序蒸馏到 VLM，再用在线强化学习改进学生模型。 [![arXiv](https://img.shields.io/badge/arXiv-2611.26196-b31b1b.svg)](https://arxiv.org/abs/2611.26196)

- **NavRSI**：设计 agent 分析失败轨迹，为冻结的导航模型修改工具和执行框架。只有设计端能看到仿真器的特权诊断信息。 [![arXiv](https://img.shields.io/badge/arXiv-2611.27499-b31b1b.svg)](https://arxiv.org/abs/2611.27499)

- **COHERE**：执行与复位规划器共用一个机器人 agent，将场景复位也用于练习可复用技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.27471-b31b1b.svg)](https://arxiv.org/abs/2612.27471) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://hydrofoooil.github.io/COHERE/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysicalRSI/COHERE)

- **HERON-WorldRUA-Preview**：用代码维护机器人、场景和手中物体的几何状态，运动前根据这些状态预检候选轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29099-b31b1b.svg)](https://arxiv.org/abs/2612.29099)

- **WBC-Agent**：技能程序为指定身体部位设定目标，实时全身控制器协调其余关节。 [![arXiv](https://img.shields.io/badge/arXiv-2612.32725-b31b1b.svg)](https://arxiv.org/abs/2612.32725)

- **HuGo**：大模型为固定的全身策略编写闭环控制代码，根据试运行的测量结果修改代码。 [![arXiv](https://img.shields.io/badge/arXiv-2609.30594-b31b1b.svg)](https://arxiv.org/abs/2609.30594)

- **AgentHOI**：智能体把学到的行为组合成根据状态调整动作的程序，在仿真中测试并保存成功的例程。 [![arXiv](https://img.shields.io/badge/arXiv-2612.07435-b31b1b.svg)](https://arxiv.org/abs/2612.07435)

- **ReSkill**：智能体在以物体为中心的任务图中定位失败节点，通过整项任务的配对试验验证技能修改。 [![arXiv](https://img.shields.io/badge/arXiv-2611.10510-b31b1b.svg)](https://arxiv.org/abs/2611.10510)

- **HoloAgent-0**：系统把指令转为可执行技能图，调度共享资源，并在执行中按需追问或重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2606.23565-b31b1b.svg)](https://arxiv.org/abs/2606.23565)

- **AgentChord**：规划器把恢复分支预先编入任务图，监测器发现异常即可触发对应分支。 [![arXiv](https://img.shields.io/badge/arXiv-2605.11951-b31b1b.svg)](https://arxiv.org/abs/2605.11951) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://edem-ai.github.io/AgentChord/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EDEM-AI/AgentChord)

- **TENET**：系统依据带类型的执行契约选择机器人程序版本，并在必要时回退到已验证的版本。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29296-b31b1b.svg)](https://arxiv.org/abs/2612.29296)

- **BennuFork**：多个编程智能体从同一控制器出发尝试不同修复方案，通过交错进行的配对试验决定保留哪些改动。 [![arXiv](https://img.shields.io/badge/arXiv-2612.07080-b31b1b.svg)](https://arxiv.org/abs/2612.07080) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodion.github.io/BennuFork/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Embodion/BennuFork)

- **ManipISA**：操作指令集明确定义每条动作指令的语义，让上层规划器和底层执行器共用同一接口。 [![arXiv](https://img.shields.io/badge/arXiv-2612.05002-b31b1b.svg)](https://arxiv.org/abs/2612.05002) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Harbara-Ai/ManipISA)

- **LEAP**：智能体用 Lean 4 描述可行动作，区分硬约束和用户偏好，并在执行前验证选定的运动。 [![arXiv](https://img.shields.io/badge/arXiv-2611.36564-b31b1b.svg)](https://arxiv.org/abs/2611.36564) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WeichenFan/LEAP)

- **VLAs Execute, Code Recovers**：恢复程序根据成功轨迹估计技能所需的三维空间，在两次调用固定的 VLA 之间清理障碍。 [![arXiv](https://img.shields.io/badge/arXiv-2611.32245-b31b1b.svg)](https://arxiv.org/abs/2611.32245)

- **Encore**：编程智能体从示范中学习，调用固定接口编写策略，通过试运行迭代后冻结策略参加评测。 [![arXiv](https://img.shields.io/badge/arXiv-2609.37359-b31b1b.svg)](https://arxiv.org/abs/2609.37359) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yifank.github.io/encore/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YIFANK/encore)

- **PyRUA-Dex**：多个编程智能体并行探索双手操作技能，将成功尝试整合为一个程序，再用随机布局改进程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.33144-b31b1b.svg)](https://arxiv.org/abs/2611.33144) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vme0522.github.io/PyRUA-Dex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DAGroup-PKU/PyRUA-Lean/tree/dex)

- **RPG**：智能体在仿真中练习任务，根据失败记录编写和改进可复用的符号技能，再部署到真机。 [![arXiv](https://img.shields.io/badge/arXiv-2610.02204-b31b1b.svg)](https://arxiv.org/abs/2610.02204) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rpg-robot.github.io/)

- **Robot Design-and-Use Agent**：智能体同时搜索机器人形态和可执行控制策略，通过仿真比较任务成功率、扭矩和部件成本。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30328-b31b1b.svg)](https://arxiv.org/abs/2612.30328) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rdu-agent.github.io/)

- **CoGrow**：规划程序编排技能，系统根据失败环节调整计划，并对相应控制器做针对性训练。 [![arXiv](https://img.shields.io/badge/arXiv-2612.18192-b31b1b.svg)](https://arxiv.org/abs/2612.18192) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PKU-VaLuE-Lab/CoGrow)

- **DexRUA-Zero**：智能体在仿真物体上探索，把关键接触状态的转换写成程序，部署时调用这些程序完成灵巧操作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10606-b31b1b.svg)](https://arxiv.org/abs/2612.10606)

- **CARIO**：编程智能体查询场景几何和机器人姿态，根据执行反馈选择下一步调用的工具或运行的 Python 程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10357-b31b1b.svg)](https://arxiv.org/abs/2612.10357) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.dstarai.com/cario/)

- **Agentic Data Curation**：编程智能体编写示范生成程序，用生成的数据训练策略，再追查失败原因并修改生成程序或训练方案。 [![arXiv](https://img.shields.io/badge/arXiv-2612.06252-b31b1b.svg)](https://arxiv.org/abs/2612.06252) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yolandaxzhu.com/agentic-data-curation/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YolandaXZhu/agentic-data-curation)

- **ReSOAR**：规划器用明确的启动和停止条件连接自然语言步骤。后台控制器可在高优先级事件发生时中断执行。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02952-b31b1b.svg)](https://arxiv.org/abs/2612.02952)

- **Demo2Skill**：智能体根据示范重建仿真场景，在其中验证技能程序，再将程序适配到不同形状的物体上。 [![arXiv](https://img.shields.io/badge/arXiv-2611.39453-b31b1b.svg)](https://arxiv.org/abs/2611.39453) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://orangerangeangenge.github.io/Demo2Skill/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OrangeRangeAngeNge/Demo2Skill)

- **BeyondContact**：接触程序为每个接触点指定功能和优先级，全身优化器把交互迁移到新身体和物体上，再检查接触能否实现预期功能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.08389-b31b1b.svg)](https://arxiv.org/abs/2612.08389) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://daydreamer-f.github.io/BeyondContact/)

- **ReEnact**：编程智能体根据人类视频编写任务规约，编译器结合物理检查合成并修复全身动作，再渲染示范。 [![arXiv](https://img.shields.io/badge/arXiv-2612.01632-b31b1b.svg)](https://arxiv.org/abs/2612.01632)

- **InterEvolve**：智能体根据试运行结果和已验证的程序库修改分阶段奖励程序，由数值优化器调整常数，再让控制器重试。 [![arXiv](https://img.shields.io/badge/arXiv-2610.02196-b31b1b.svg)](https://arxiv.org/abs/2610.02196) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sirui-xu.github.io/InterEvolve)

- **Physical Agentic AI**：规划器为每个阶段选择机器人和带类型的技能，独立控制器在执行前核对能力、状态和流程约束。 [![arXiv](https://img.shields.io/badge/arXiv-2608.22657-b31b1b.svg)](https://arxiv.org/abs/2608.22657)

- **Neurosymbolic Embodied Agents**：智能体根据观测确定谓词和对应实例，再用 PDDL 状态转移规则约束计划生成，只允许选择满足前提的动作。 [![arXiv](https://img.shields.io/badge/arXiv-2608.16794-b31b1b.svg)](https://arxiv.org/abs/2608.16794)

- **ResetBot**：编程智能体生成并测试仿真重置程序，在人形机器人训练中同时恢复物理状态、执行器目标和控制器历史。 [![arXiv](https://img.shields.io/badge/arXiv-2612.31359-b31b1b.svg)](https://arxiv.org/abs/2612.31359)

- **Dataset as Policy**：编程智能体根据手与物体接触的变化切分灵巧操作示范，将动作片段改编为新任务的程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.14378-b31b1b.svg)](https://arxiv.org/abs/2612.14378) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jingliangli.com/DaP/)

- **Agentic-Teacher**：智能体诊断反复出现的错误，编写从失败状态接管的闭环策略，为 VLA 训练收集纠错轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2611.17394-b31b1b.svg)](https://arxiv.org/abs/2611.17394)

- **HIGenNTO**：编程智能体将交互任务编译为提示、约束和场景程序，指导人形机器人生成动作。 [![arXiv](https://img.shields.io/badge/arXiv-2609.22611-b31b1b.svg)](https://arxiv.org/abs/2609.22611)

- **LinkAgent 1.0**：对话智能体将后续指令分配给正在执行的任务，任务智能体结合视觉反馈和目标检查修改分层执行图。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22771-b31b1b.svg)](https://arxiv.org/abs/2612.22771)

- **EviPilot**：常驻 Python 工作区让模型组合工具、计算工具返回值，并在多轮交互中复用中间结果。 [![arXiv](https://img.shields.io/badge/arXiv-2612.05163-b31b1b.svg)](https://arxiv.org/abs/2612.05163) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xpeng-robotics.github.io/EviPilot/)

- **BISON**：系统从示范中归纳高层符号策略，再配合从示范中学到的神经控制器执行底层动作。 [![arXiv](https://img.shields.io/badge/arXiv-2605.15975-b31b1b.svg)](https://arxiv.org/abs/2605.15975)

- **Cybo-Waiter**：视觉语言模型把指令编译为任务程序。机器人用三维测量结果核验前提和成功条件，再进入下一步。 [![arXiv](https://img.shields.io/badge/arXiv-2603.10675-b31b1b.svg)](https://arxiv.org/abs/2603.10675)

- **PLanAR**：规划器用谓词描述物体，用前提和效果定义技能。执行反馈用于更新符号状态并触发重规划。 [![arXiv](https://img.shields.io/badge/arXiv-2602.01662-b31b1b.svg)](https://arxiv.org/abs/2602.01662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://planar-robot.github.io/)

- **RoboScript**：系统根据自由表述的需求生成操作代码，结合感知、运动规划和控制，在仿真与真机上测试程序。 [![arXiv](https://img.shields.io/badge/arXiv-2402.14623-b31b1b.svg)](https://arxiv.org/abs/2402.14623)

- **AURA**：智能体将奖励函数、域随机化和训练设置写入 YAML 工作流，训练前通过静态检查发现无效配置。 [![arXiv](https://img.shields.io/badge/arXiv-2506.02507-b31b1b.svg)](https://arxiv.org/abs/2506.02507) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aura-research.org/)

- **STRIDE**：大模型为人形机器人行走编写奖励代码，并依据强化学习训练反馈修改代码。 [![arXiv](https://img.shields.io/badge/arXiv-2502.04692-b31b1b.svg)](https://arxiv.org/abs/2502.04692)

- **CaStL**：模型把任务约束转为 PDDL 和 Python 脚本，供规划器在长序列操作中执行这些约束。 [![arXiv](https://img.shields.io/badge/arXiv-2410.22225-b31b1b.svg)](https://arxiv.org/abs/2410.22225)

- **ROS-LLM**：语言模型将机器人动作组织成序列、行为树或状态机，再根据人与环境的反馈调整行为。 [![arXiv](https://img.shields.io/badge/arXiv-2406.19741-b31b1b.svg)](https://arxiv.org/abs/2406.19741)

- **Meta-Control**：模型针对不同机器人技能生成状态表示与控制策略，使控制器适应具体任务。 [![arXiv](https://img.shields.io/badge/arXiv-2405.11380-b31b1b.svg)](https://arxiv.org/abs/2405.11380) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://meta-control-paper.github.io/)

- **SMART-LLM**：规划器分解指令，组建机器人团队，再根据各台机器人的能力分配子任务。 [![arXiv](https://img.shields.io/badge/arXiv-2309.10062-b31b1b.svg)](https://arxiv.org/abs/2309.10062) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SMARTlab-Purdue/SMART-LLM)

- **Plug in the Safety Chip**：系统把自然语言限制转为线性时序逻辑公式，用这些约束检查候选动作。 [![arXiv](https://img.shields.io/badge/arXiv-2309.09919-b31b1b.svg)](https://arxiv.org/abs/2309.09919)

- **LLM+P**：语言模型将规划问题转为 PDDL，调用经典规划器，再用自然语言解释所得计划。 [![arXiv](https://img.shields.io/badge/arXiv-2304.11477-b31b1b.svg)](https://arxiv.org/abs/2304.11477) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Cranial-XIX/llm-pddl)

- **PodeRUA**：逐轮编写 Python 代码，将图像点位和三维偏移转换为机器人指令。 [![arXiv](https://img.shields.io/badge/arXiv-2612.45377-b31b1b.svg)](https://arxiv.org/abs/2612.45377) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chongyu-fan.netlify.app/posts/poderua/)

- **ActBridge Agent**：在双臂控制程序中结合图像分割、标定后的三维投影和逆运动学检查。 [![arXiv](https://img.shields.io/badge/arXiv-2612.44558-b31b1b.svg)](https://arxiv.org/abs/2612.44558) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yaowu-ai/actbridge-robodojo-submission)

- **SAGE-PhyRUA**：联合编写机器人和测量仪器的控制程序，根据实测反馈改进力控。 [![arXiv](https://img.shields.io/badge/arXiv-2612.43622-b31b1b.svg)](https://arxiv.org/abs/2612.43622)

- **MidRobo**：将机器人轨迹编译成可执行的 Python 循环，用于训练具身编程智能体。 [![arXiv](https://img.shields.io/badge/arXiv-2612.43021-b31b1b.svg)](https://arxiv.org/abs/2612.43021) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://humyushi.github.io/MidRobo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HumyuShi/MidRobo)

- **LazyRUA**：用最新测量值运行本地程序，若没有程序通过检查，再调用规划器。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42814-b31b1b.svg)](https://arxiv.org/abs/2612.42814)

- **ProDigi**：根据机器人模型和相机标定预先编写并测试运动工具，再控制 57 个关节。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41434-b31b1b.svg)](https://arxiv.org/abs/2612.41434) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Proception-AI/pro-digi)

- **Manicraft**：根据资产几何选择接触点，在仿真中测试并修改关节物体操作程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41040-b31b1b.svg)](https://arxiv.org/abs/2612.41040) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manicraft-agent.github.io)

- **Coding Agents as Task Compilers**：将任务规格编译为控制器，分开处理视觉估计、跨步状态和动作逻辑。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40577-b31b1b.svg)](https://arxiv.org/abs/2612.40577)

- **LoopRUA**：在仿真人台上测试穿衣策略，每轮尝试后修订程序、工具和记忆。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40549-b31b1b.svg)](https://arxiv.org/abs/2612.40549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jiaming.im/looprua/)

- **STARS\***：在真实主板上反复练习，逐步编写并修订拆解程序库。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40330-b31b1b.svg)](https://arxiv.org/abs/2612.40330) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stars-disassembly.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/STARS-Disassembly/STARS)

- **Code of Conduct**：离线编写社交导航规则，部署时用这些规则约束连续运动规划器。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38342-b31b1b.svg)](https://arxiv.org/abs/2612.38342) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sii-esilab.github.io/coco/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SII-ESILab/CoCo)

- **AgenDexGrasp**：在仿真中为不同灵巧手与物体生成闭环抓取程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37328-b31b1b.svg)](https://arxiv.org/abs/2612.37328) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nus-lins-lab.github.io/AgenDexGraspWeb/)

- **A2G**：将导航经验编译为可执行策略图，智能体离线修改技能接口、完成条件和恢复分支。 [![arXiv](https://img.shields.io/badge/arXiv-2612.49133-b31b1b.svg)](https://arxiv.org/abs/2612.49133) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://Liwei-Zhu.github.io/A2G) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Liwei-Zhu/A2G)

- **Code-Guided Policy Learning**：编程智能体编写闭环教师程序，利用仿真器的特权状态指导神经策略训练。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46251-b31b1b.svg)](https://arxiv.org/abs/2612.46251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yutong021.github.io/CGPL)

### 机器人使用智能体 RUA

这些智能体通过工具调用、动作原语或直接位姿指令控制机器人。其中一些会编写程序，另一些则逐步发出动作指令。

- **PEAR**：在仿真中只用任务成功奖励训练推理模型，无需示范。模型根据相机图像和机器人状态直接指定下一步末端位姿。 [![arXiv](https://img.shields.io/badge/arXiv-2611.18562-b31b1b.svg)](https://arxiv.org/abs/2611.18562) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mit-han-lab.github.io/pear-blog/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mit-han-lab/pear)

- **Fast-RUA**：将三维计算交给感知工具，先用精简的专家轨迹监督微调 Qwen，再用仿真强化学习降低响应延迟。 [![arXiv](https://img.shields.io/badge/arXiv-2612.06021-b31b1b.svg)](https://arxiv.org/abs/2612.06021) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboterax.github.io/Fast-RUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboterax/Fast-RUA)

- **PEAR-Go**：将示范拆成可验证的子任务，对超出每轮推理预算的部分扣减奖励，推理时移除已完成子任务的图像和推理记录。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29072-b31b1b.svg)](https://arxiv.org/abs/2612.29072) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://czg1225.github.io/PEAR-Go-Project-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/czg1225/PEAR-Go)

- **Neso**：通过树形课程和可验证的进度奖励训练模型输出末端指令，再将成功轨迹蒸馏到小模型。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02557-b31b1b.svg)](https://arxiv.org/abs/2612.02557) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://molinx.com/research/neso/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/molinx-ai/Neso)

- **FlashRUA**：将短动作排入队列，用本体感知和视觉监控判断何时继续或中断，减少逐步重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2612.13580-b31b1b.svg)](https://arxiv.org/abs/2612.13580)

- **MobileRUA**：结合目标级与运动级原语、可达区域掩码和在线地图，完成跨房间搜索与双臂操作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.14377-b31b1b.svg)](https://arxiv.org/abs/2612.14377) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaname-madoka18.github.io/mobilerua-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kaname-madoka18/MobileRUA)

- **SpecRUA**：本地模型在推理时预判只读工具调用，在运动期间准备后续调用，再用最新观测完成调用。 [![arXiv](https://img.shields.io/badge/arXiv-2612.14929-b31b1b.svg)](https://arxiv.org/abs/2612.14929) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lamda-effml.github.io/blogs/specrua/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LAMDA-effML/SpecRUA)

- **Lento 1.0**：研究模型控制机器人所需的接口，围绕空间定位、相对运动和闭环纠错训练 agent。 [![arXiv](https://img.shields.io/badge/arXiv-2612.18627-b31b1b.svg)](https://arxiv.org/abs/2612.18627) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lento-1.github.io/)

- **Nav-RUA**：冻结的 VLM 通过 MCP 工具和持久化场景地图，跨会话完成建图、物体回忆、新目标搜索和路线跟随。 [![arXiv](https://img.shields.io/badge/arXiv-2612.20497-b31b1b.svg)](https://arxiv.org/abs/2612.20497) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/leilegelei1/nav-rua)

- **TurboRUA**：结合多来源轨迹监督、进度与效率奖励和上下文管理，训练无需外部工具就能直接控制机器人的小模型。 [![arXiv](https://img.shields.io/badge/arXiv-2612.21840-b31b1b.svg)](https://arxiv.org/abs/2612.21840) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://littleor.github.io/TurboRUA) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Littleor/TurboRUA)

- **Bayesian-RUA**：跟踪抓取失败的可能原因，根据不确定性调用腕部相机验证或局部抓取搜索工具。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22791-b31b1b.svg)](https://arxiv.org/abs/2612.22791) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DataArcTech/Bayesian-RUA)

- **Can Astra Guide a VLA to Solve RoboMME?**：Astra 为冻结的 VLA 分配子目标和执行步数，选择触发提前复查的监控器，并在需要时介入纠错。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26742-b31b1b.svg)](https://arxiv.org/abs/2612.26742) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://legend717.github.io/astra-guide-vla-website/)

- **StreamRUA**：按行接收并执行动作原语，执行前根据实时状态复核队列指令，修正小幅漂移或中断动作流。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26902-b31b1b.svg)](https://arxiv.org/abs/2612.26902) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/synsis/StreamRUA)

- **From Episodic to Continual Robot-Use Agents**：异步协调感知与技能执行，在连续到达的移动操作请求间共享空间状态和观测证据。 [![arXiv](https://img.shields.io/badge/arXiv-2612.31068-b31b1b.svg)](https://arxiv.org/abs/2612.31068)

- **AuroRUA**：提供多种感知与执行工具，利用 agent 从自身错误中恢复的轨迹进行微调。 [![arXiv](https://img.shields.io/badge/arXiv-2612.31345-b31b1b.svg)](https://arxiv.org/abs/2612.31345) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://auro-rua.github.io/)

- **Free-RUA**：冻结的 VLM 选择动作、目标与几何类别，控制器将实测表面点转为三维路径点，并根据执行反馈调整。 [![arXiv](https://img.shields.io/badge/arXiv-2612.32974-b31b1b.svg)](https://arxiv.org/abs/2612.32974)

- **LiveRUA**：在冻结的规划器旁异步运行视觉监控器，必要时中断正在执行的操作并交回控制权，以便重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2612.34811-b31b1b.svg)](https://arxiv.org/abs/2612.34811) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boss-server-ops.github.io/LiveRUA-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boss-server-ops/LiveRUA)

- **Datum**：用仿真器特权状态编写示范脚本进行监督训练，部署时根据图像、机器人状态和指令输出文本命令。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35146-b31b1b.svg)](https://arxiv.org/abs/2612.35146) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bennidict23.github.io/Datum-4B/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bennidict23/Datum-4B)

- **AsyncRUA**：在机器人执行当前动作时预拟下一条末端指令，减少动作间的停顿。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35234-b31b1b.svg)](https://arxiv.org/abs/2612.35234) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://suhzhang.github.io/AsyncRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SuhZhang/AsyncRUA)

- **Embodied Agents Take Control**：研究比较了 14 个模型根据单目 RGB 观测直接选择基础动作、完成导航和具身问答的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2607.26148-b31b1b.svg)](https://arxiv.org/abs/2607.26148)

- **WorldWalker**：研究为通用编程智能体接入导航工具，通过仿真闭环训练学习探索物理和数字环境。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30215-b31b1b.svg)](https://arxiv.org/abs/2612.30215) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZYT-AIM/WorldWalker)

- **ANCHOR**：程序根据执行结果更新任务清单和空间记忆，并通过逆运动学判断底盘位置是否让机械臂够到目标。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02981-b31b1b.svg)](https://arxiv.org/abs/2612.02981)

- **Uni-MapX**：规划器根据腕部相机图像在线构建带实际尺度的点云，用来测量距离和预览动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22483-b31b1b.svg)](https://arxiv.org/abs/2612.22483)

- **Phycoder**：智能体根据实时图像和已核验的动作反馈发出可执行的六自由度运动序列。 [![arXiv](https://img.shields.io/badge/arXiv-2612.15470-b31b1b.svg)](https://arxiv.org/abs/2612.15470) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manifoldai-research.github.io/phycoder/)

- **SPAR**：模型通过重放验证的轨迹构建多轮对话数据，学习用自身的词元直接发出机器人动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22941-b31b1b.svg)](https://arxiv.org/abs/2612.22941) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manyuan97.github.io/spar/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/manyuan97/spar)

- **EVA**：视觉语言模型根据 RGB-D 测量结果一次下发多个末端位姿和夹爪指令，再检查执行反馈。 [![arXiv](https://img.shields.io/badge/arXiv-2612.09399-b31b1b.svg)](https://arxiv.org/abs/2612.09399)

- **StageCraft**：智能体在重建的三维场景中预演动作，预演失败后可修正场景或修改动作方案。 [![arXiv](https://img.shields.io/badge/arXiv-2612.04330-b31b1b.svg)](https://arxiv.org/abs/2612.04330) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yy-yi.github.io/StageCraft/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yy-yi/StageCraft)

- **ForceHarness**：力控原语在满足接触条件时自动停止，并将反馈交给参数固定的模型决定下一步动作。 [![arXiv](https://img.shields.io/badge/arXiv-2611.21099-b31b1b.svg)](https://arxiv.org/abs/2611.21099) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/ForceHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/ForceHarness)

- **AMP1**：通用模型通过同一控制接口直接指挥单臂、双臂和移动操作机器人。 [![arXiv](https://img.shields.io/badge/arXiv-2611.09892-b31b1b.svg)](https://arxiv.org/abs/2611.09892) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://apple-aiml-research.github.io/ml-amp/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/apple-aiml-research/ml-amp)

- **ThinkLocoManip**：智能体交替进行推理和工具调用，结合感知、导航与操作结果调整全身动作。 [![arXiv](https://img.shields.io/badge/arXiv-2610.34370-b31b1b.svg)](https://arxiv.org/abs/2610.34370)

- **FastHarness**：监督模型根据以往结果决定何时检查策略执行，在出现错误时介入并确认任务已恢复。 [![arXiv](https://img.shields.io/badge/arXiv-2610.31427-b31b1b.svg)](https://arxiv.org/abs/2610.31427) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fastharness.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FastHarness/fast-harness)

- **OpenETA**：规划器每次选择一个工具调用，根据返回结果和最新观测核验任务进展。 [![arXiv](https://img.shields.io/badge/arXiv-2608.03924-b31b1b.svg)](https://arxiv.org/abs/2608.03924) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA/v1.html) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA)

- **Guava**：研究比较工具调用流程、观测和动作接口，再把大模型的操作行为蒸馏到小型智能体中。 [![arXiv](https://img.shields.io/badge/arXiv-2606.18363-b31b1b.svg)](https://arxiv.org/abs/2606.18363) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://guava-harness.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hdacnw/guava-release)

- **FlashRobo**：系统缩短视觉语言策略的推理过程并加速解码，减少相邻机器人动作之间的等待时间。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36461-b31b1b.svg)](https://arxiv.org/abs/2612.36461) [![Paper](https://img.shields.io/badge/Paper-Link-b31b1b.svg)](https://xiyuanyang45.github.io/FlashRobo/paper/FlashRobo.pdf) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xiyuanyang45.github.io/FlashRobo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xiyuanyang45/FlashRobo)

- **The Harness**：模型编写程序来感知环境、执行动作并核验结果。程序可调用学习策略完成限定任务，监控规则则在每一步即时响应，无需等待模型回复。 [![arXiv](https://img.shields.io/badge/arXiv-2612.39739-b31b1b.svg)](https://arxiv.org/abs/2612.39739) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harness.lmms-lab.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EvolvingLMMs-Lab/the-harness)

- **Robo-Pi**：模型推理时，常驻的 Python 工作区继续运行控制器，根据传感器反馈调整指令。运动前，程序可用保存的深度图和相机标定参数检查路径碰撞。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38661-b31b1b.svg)](https://arxiv.org/abs/2612.38661) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://henryliu0405.github.io/robo-pi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HenryLiu0405/robo-pi)

- **AALS-1T**：任务失败后，智能体从一次人工示范中识别缺失技能，在仿真中分别练习，再组合起来测试。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35284-b31b1b.svg)](https://arxiv.org/abs/2612.35284)

- **HoloAgent-1**：协调智能体根据机器人能力和任务依赖分配子任务，各机器人调用本地工具，根据反馈继续执行、恢复或重新规划。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35204-b31b1b.svg)](https://arxiv.org/abs/2612.35204) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://horizonrobotics.github.io/robot_lab/holoagent_1) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HorizonRobotics/HoloAgent)

- **RING-Nav**：视觉语言模型结合任务进度、空间证据和历史经验图调用导航工具。 [![arXiv](https://img.shields.io/badge/arXiv-2612.34244-b31b1b.svg)](https://arxiv.org/abs/2612.34244)

- **SuperServo**：模型随场景变化修订三维路径点，高频控制器跟踪轨迹并补偿扰动。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28275-b31b1b.svg)](https://arxiv.org/abs/2612.28275) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jiajindou.com/precise-control/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JIAjindou/SuperServo)

- **ATHENA**：智能体自行决定何时补充观测、调用移动工具或直接发出基础动作指令。 [![arXiv](https://img.shields.io/badge/arXiv-2612.27944-b31b1b.svg)](https://arxiv.org/abs/2612.27944) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://miicheyang.github.io/athena-nav/)

- **AtomHarness**：规划器把任务拆成效果可逐项核验的短动作，交给解析动作原语或固定的 VLA 执行。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22959-b31b1b.svg)](https://arxiv.org/abs/2612.22959) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bwr-hhh.github.io/AtomHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BWR-hhh/AtomHarness)

- **RoboHarness-RL**：小型视觉语言模型通过多轮强化学习，根据任务结果奖励学习调用感知、规划与控制工具。 [![arXiv](https://img.shields.io/badge/arXiv-2611.32016-b31b1b.svg)](https://arxiv.org/abs/2611.32016) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aim-uofa.github.io/RoboHarness-RL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/aim-uofa/RoboHarness-RL)

- **Robo-MOPD**：一个机器人使用智能体在多个仿真领域自行采集交互轨迹，再向各领域的专家模型学习。 [![arXiv](https://img.shields.io/badge/arXiv-2611.30997-b31b1b.svg)](https://arxiv.org/abs/2611.30997)

- **Reins**：模型一次下发多个带条件的动作，条件不满足时停止执行。另一个模型持续观察相机画面并报告变化。 [![arXiv](https://img.shields.io/badge/arXiv-2611.16632-b31b1b.svg)](https://arxiv.org/abs/2611.16632) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://reins-robot.github.io)

- **Tactile-ETA**：智能体从同步记录视觉与触觉信息的示范中学习，通过机器人工具完成精细操作。 [![arXiv](https://img.shields.io/badge/arXiv-2610.27613-b31b1b.svg)](https://arxiv.org/abs/2610.27613) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://no-518.github.io/tactile-eta/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/No-518/Tactile-ETA)

- **Can a Frontier VLM Serve as a Robot Policy for Memory-Dependent Manipulation?**：模型利用整段任务历史，在 RoboMME 上逐步发出末端路径点和夹爪指令。 [![arXiv](https://img.shields.io/badge/arXiv-2610.17350-b31b1b.svg)](https://arxiv.org/abs/2610.17350) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodied-astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jackbjed/embodied-astra-robomme)

- **RobotUse**：智能体从图像中选择目标和位姿，后端计算几何关系并规划运动，各子智能体保留各自的子任务细节。 [![arXiv](https://img.shields.io/badge/arXiv-2610.04929-b31b1b.svg)](https://arxiv.org/abs/2610.04929) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotuse-team.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robotuse-team/RobotUse)

- **World Action Agent**：智能体从选定视角检查接触区域，在执行前预演并修改候选动作。 [![arXiv](https://img.shields.io/badge/arXiv-2609.29964-b31b1b.svg)](https://arxiv.org/abs/2609.29964)

- **Robo-Harness K1**：模型选择感知工具测量深度和几何关系，发出运动指令后重新测量场景以核验结果。 [![arXiv](https://img.shields.io/badge/arXiv-2609.29389-b31b1b.svg)](https://arxiv.org/abs/2609.29389) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-harness.github.io/k1/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Robo-Harness/k1)

- **HarnessVLN**：统一接口协调感知、记忆和移动工具，依据观测和几何约束检查导航方案。 [![arXiv](https://img.shields.io/badge/arXiv-2609.15195-b31b1b.svg)](https://arxiv.org/abs/2609.15195) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agibot-harnessvln.netlify.app/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AgibotGeneral/harnessvln)

- **Thea**：智能体通过工具调用机器人能力，在调用之间维护场景图，并通过退出码获取动作评估结果。 [![arXiv](https://img.shields.io/badge/arXiv-2608.11246-b31b1b.svg)](https://arxiv.org/abs/2608.11246) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://eit-hai.github.io/thea/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EIT-HAI/Thea)

- **Embodied Tool Protocol**：统一协议让智能体发现并调用一百多种感知、推理和物理执行工具。 [![arXiv](https://img.shields.io/badge/arXiv-2605.26637-b31b1b.svg)](https://arxiv.org/abs/2605.26637) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://racingemperor.github.io/manip-tool-hub/)

- **OpenSauce**：编程智能体在机器人之间共享任务技能，通过各平台的 MCP 接口操作本地硬件。 [![arXiv](https://img.shields.io/badge/arXiv-2612.17072-b31b1b.svg)](https://arxiv.org/abs/2612.17072) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robot-opensauce.github.io/)

- **BATON**：智能体分别探索各个子任务，保存解决方案，并检查前一阶段的结束状态能否满足下一阶段的启动条件。 [![arXiv](https://img.shields.io/badge/arXiv-2608.16889-b31b1b.svg)](https://arxiv.org/abs/2608.16889)

- **PRIORA**：智能体检查动作模型提出的候选运动，结合工具和场景观测决定保留、修改或替换哪些动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22936-b31b1b.svg)](https://arxiv.org/abs/2612.22936) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EchO-NN/PRIORA)

- **WB-RSI**：智能体通过全身指令接口协调观测与恢复，在多轮部署之间保留验证过的技能和故障检查规则。 [![arXiv](https://img.shields.io/badge/arXiv-2611.41697-b31b1b.svg)](https://arxiv.org/abs/2611.41697) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ytydt-reuz.github.io/WB-RSI-Website/)

- **TARSphere**：智能体在有其他角色参与的仿真环境中执行多层级技能，事件随着交互进程改变任务状态。 [![arXiv](https://img.shields.io/badge/arXiv-2610.30043-b31b1b.svg)](https://arxiv.org/abs/2610.30043) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xuyicheng-zju.github.io/TARSphere/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xuyicheng-zju/TARSphere)

- **SpatialHarness**：智能体向实时同步的仿真环境查询其他视角和几何测量结果，辅助精细操作。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12457-b31b1b.svg)](https://arxiv.org/abs/2610.12457) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emilia113.github.io/SpatialHarness/)

- **HomeBody**：人形机器人根据记住的空间和语义信息为目标选择技能，并在每次尝试后调整计划。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36163-b31b1b.svg)](https://arxiv.org/abs/2612.36163) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tml.stanford.edu/homebody/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Stanford-TML/homebody)

- **DexSkydive**：智能体绘制一条曲线同时控制多个手指关节，动力学模型在下一次输入前预览手部运动。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30130-b31b1b.svg)](https://arxiv.org/abs/2612.30130) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gulucaptain.github.io/DexSkydive/)

- **XR-Harness**：机器人智能体协议在运行时提供可用动作原语与物理约束，让智能体了解如何操作陌生硬件。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26417-b31b1b.svg)](https://arxiv.org/abs/2612.26417) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://x2robot.com/pages/xr-harness) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/X-Square-Robot/xr-harness)

- **Physical Coding for Brownfield Laboratory Automation**：系统将实验室设备映射为可调用函数和可观测状态，由移动机器人执行已注册操作组成的工作流。 [![arXiv](https://img.shields.io/badge/arXiv-2612.00384-b31b1b.svg)](https://arxiv.org/abs/2612.00384)

- **RoboVerify**：模型提出多个候选动作，根据观测逐一核验后选择一个执行。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40769-b31b1b.svg)](https://arxiv.org/abs/2611.40769) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboverify.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboverify/roboverify)

- **SuperNav-1.5**：智能体在占据地图上标注地点记忆，利用地图生成返回已知位置的可执行路线。 [![arXiv](https://img.shields.io/badge/arXiv-2611.29912-b31b1b.svg)](https://arxiv.org/abs/2611.29912) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zju3dv.github.io/SuperNav-1.5/)

- **Computer-Use Agents Are Embodied Generalists**：界面显示物理环境和操作控件，计算机操作智能体通过熟悉的输入设备执行具身任务。 [![arXiv](https://img.shields.io/badge/arXiv-2611.09847-b31b1b.svg)](https://arxiv.org/abs/2611.09847) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pranjal2041.github.io/cua-embodied)

- **SuperNav**：多模态模型负责导航决策，将移动交给工具执行，无需针对导航微调模型。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12126-b31b1b.svg)](https://arxiv.org/abs/2610.12126) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zju3dv.github.io/SuperNav/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zju3dv/SuperNav)

- **VIA**：智能体在图像上选点查询信息，移动虚拟末端执行器，为真实机械臂指定目标位姿。 [![arXiv](https://img.shields.io/badge/arXiv-2607.11119-b31b1b.svg)](https://arxiv.org/abs/2607.11119) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://via.hengyuanhu.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hengyuan-hu/via)

- **ABot-Claw**：统一接口描述各台机器人具备的能力，智能体据此在不同类型的机器人之间调度任务。 [![arXiv](https://img.shields.io/badge/arXiv-2604.10096-b31b1b.svg)](https://arxiv.org/abs/2604.10096) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/amap-cvlab/ABot-Claw)

- **RoboClaw**：智能体在数据采集和部署时沿用相同的任务上下文，随长程任务进展选择学到的动作原语。 [![arXiv](https://img.shields.io/badge/arXiv-2603.11558-b31b1b.svg)](https://arxiv.org/abs/2603.11558) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboclaw-agibot.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboClaw-Robotics/RoboClaw)

- **ROSClaw**：ROS 2 控制框架统一观测格式，在执行前检查动作，并记录不同模型与机器人配置下的工具调用。 [![arXiv](https://img.shields.io/badge/arXiv-2603.26997-b31b1b.svg)](https://arxiv.org/abs/2603.26997) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ros-claw/rosclaw)

- **RoboHarness (Memory-Augmented Policy Harness)**：多模态智能体检索可供对照的经验，在固定的 VLA 遇到困难时调用 MCP 工具介入。 [![arXiv](https://img.shields.io/badge/arXiv-2603.24060-b31b1b.svg)](https://arxiv.org/abs/2603.24060) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lzy-1021.github.io/RoboHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LZY-1021/RoboHarness)

- **From Language to Action**：研究测试智能体如何调用感知、导航、抓取和放置工具完成日常任务并从错误中恢复。 [![arXiv](https://img.shields.io/badge/arXiv-2603.03148-b31b1b.svg)](https://arxiv.org/abs/2603.03148) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://shinasshaji.github.io/icra-llm-robot-cognition/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShinasShaji/llm-robot-cognition)

- **AgentVLN**：导航智能体从模块化技能库中选择技能，将视觉观测和路线规划转为移动动作。 [![arXiv](https://img.shields.io/badge/arXiv-2603.17670-b31b1b.svg)](https://arxiv.org/abs/2603.17670)

- **FAEA**：研究在无示范条件下测试通用语言智能体的仿真操作能力，并考察读取仿真器状态对表现的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2601.20334-b31b1b.svg)](https://arxiv.org/abs/2601.20334) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robiemusketeer/faea-sim)

- **RAI**：框架提供与机器人软件和仿真器交互的工具，让多个智能体共用机器人系统。 [![arXiv](https://img.shields.io/badge/arXiv-2505.07532-b31b1b.svg)](https://arxiv.org/abs/2505.07532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotecai.github.io/rai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RobotecAI/rai)

- **Being-0**：基础模型解释指令并规划任务，模块化技能库负责执行人形机器人动作。 [![arXiv](https://img.shields.io/badge/arXiv-2503.12533-b31b1b.svg)](https://arxiv.org/abs/2503.12533) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://beingbeyond.github.io/being-0/)

- **EMOS**：智能体读取机器人描述文件并查询运动学工具，判断协作任务中的各部分可由哪台机器人完成。 [![arXiv](https://img.shields.io/badge/arXiv-2410.22662-b31b1b.svg)](https://arxiv.org/abs/2410.22662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emos-project.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SgtVincent/EMOS)

- **ROSA**：智能体把自然语言请求转为 ROS 工具调用，用于操作机器人和查询运行状态。 [![arXiv](https://img.shields.io/badge/arXiv-2410.06472-b31b1b.svg)](https://arxiv.org/abs/2410.06472) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nasa-jpl/rosa)

- **Language Models as Zero-Shot Trajectory Generators**：模型根据任务指令直接生成底层轨迹，作者在不提供示例轨迹的条件下测试了 30 项真实任务。 [![arXiv](https://img.shields.io/badge/arXiv-2310.11604-b31b1b.svg)](https://arxiv.org/abs/2310.11604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.robot-learning.uk/language-models-trajectory-generators) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kwonathan/language-models-trajectory-generators)

- **DoReMi**：规划器在生成计划时一并给出约束，视觉语言模型监测这些约束，发现执行偏差后触发恢复。 [![arXiv](https://img.shields.io/badge/arXiv-2307.00329-b31b1b.svg)](https://arxiv.org/abs/2307.00329)

- **SayPlan**：智能体搜索分层三维场景图，将寻路交给路径规划器，并根据场景反馈修正不可行的步骤。 [![arXiv](https://img.shields.io/badge/arXiv-2307.06135-b31b1b.svg)](https://arxiv.org/abs/2307.06135) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sayplan.github.io/)

- **RoCo**：多个机器人智能体协商子任务并提出路径点序列，再依据碰撞检查结果修订计划。 [![arXiv](https://img.shields.io/badge/arXiv-2307.04738-b31b1b.svg)](https://arxiv.org/abs/2307.04738) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://project-roco.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MandiZhao/robot-collab)

- **NavGPT**：模型根据当前视野、可选路线与导航历史的文字描述选择下一步移动动作。 [![arXiv](https://img.shields.io/badge/arXiv-2305.16986-b31b1b.svg)](https://arxiv.org/abs/2305.16986)

- **LLM-Planner**：智能体将少样本提示生成的计划落实到观测到的物体上，随场景变化调整后续步骤。 [![arXiv](https://img.shields.io/badge/arXiv-2212.04088-b31b1b.svg)](https://arxiv.org/abs/2212.04088) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dki-lab.github.io/LLM-Planner/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OSU-NLP-Group/LLM-Planner)

- **Inner Monologue**：规划器结合物体检测结果、动作成败和人的反馈，决定下一步调用哪项技能。 [![arXiv](https://img.shields.io/badge/arXiv-2207.05608-b31b1b.svg)](https://arxiv.org/abs/2207.05608) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://innermonologue.github.io/)

- **SayCan**：语言模型评估各项技能对完成指令的帮助，学习得到的价值函数估计机器人在当前状态下能否执行该技能。 [![arXiv](https://img.shields.io/badge/arXiv-2204.01691-b31b1b.svg)](https://arxiv.org/abs/2204.01691) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://say-can.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/google-research/google-research/tree/master/saycan)

- **Language Models as Zero-Shot Planners**：系统将语言模型的建议映射为仿真家庭环境允许的动作，并检查生成的计划能否执行。 [![arXiv](https://img.shields.io/badge/arXiv-2201.07207-b31b1b.svg)](https://arxiv.org/abs/2201.07207) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wenlong.page/language-planner/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/huangwl18/language-planner)

- **AeroDive**：视觉语言智能体规划短程航线，根据深度选择下降位置，抵近观察后决定是否停止。 [![arXiv](https://img.shields.io/badge/arXiv-2612.30655-b31b1b.svg)](https://arxiv.org/abs/2612.30655) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Admire-ljb/AeroDive)

- **Emerge-ICL**：智能体在执行前对照当前图像上的候选路径、历史动作与实际结果，评估这次运动方案。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22199-b31b1b.svg)](https://arxiv.org/abs/2612.22199) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emerge-policy.github.io/EMERGE-ICL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EMERGE-Policy/EMERGE-ICL)

- **Emerge-Harness**：协调智能体将各阶段交给对应的 VLA 技能专家，专家接口规定可执行的动作范围。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22178-b31b1b.svg)](https://arxiv.org/abs/2612.22178) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emerge-policy.github.io/EMERGE-Harness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EMERGE-Policy/EMERGE-Harness)

- **VoLo**：智能体将学习策略作为可中断的工具，在执行过程中调整策略行为，并按需调用感知工具或运动原语。 [![arXiv](https://img.shields.io/badge/arXiv-2606.07723-b31b1b.svg)](https://arxiv.org/abs/2606.07723) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chicychen.github.io/VoLo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/VoLoAgent)

- **Humanoid-CoA**：多模态模型结合空间推理和物体可供性，将指令分解为人形机器人可依次执行的移动与操作原语。 [![arXiv](https://img.shields.io/badge/arXiv-2504.09532-b31b1b.svg)](https://arxiv.org/abs/2504.09532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://humanoid-coa.github.io/)

- **η₀-RL**：在多种编程环境中用可验证的仿真奖励训练机器人使用智能体。 [![arXiv](https://img.shields.io/badge/arXiv-2612.45317-b31b1b.svg)](https://arxiv.org/abs/2612.45317) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA-RL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA-RL)

- **OmniRUA**：用同一模型处理全双工语音和机器人动作，运动过程中也能持续对话。 [![arXiv](https://img.shields.io/badge/arXiv-2612.45239-b31b1b.svg)](https://arxiv.org/abs/2612.45239) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boss-server-ops.github.io/OmniRUA-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boss-server-ops/OmniRUA)

- **GoodRUA**：根据智能体对各场景布局的掌握程度调整训练采样次数。 [![arXiv](https://img.shields.io/badge/arXiv-2612.44628-b31b1b.svg)](https://arxiv.org/abs/2612.44628)

- **E5prit**：用四维世界动作模型预测物理结果，在执行前后评估动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.43366-b31b1b.svg)](https://arxiv.org/abs/2612.43366) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://e5prit.github.io)

- **Giving LLM Agents a Body**：提供全身控制指令、按需取图和测距接口，每次运动后返回执行报告。 [![arXiv](https://img.shields.io/badge/arXiv-2612.43096-b31b1b.svg)](https://arxiv.org/abs/2612.43096)

- **CRANE**：将高层操作函数与几何计算、夹爪视觉反馈结合。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42946-b31b1b.svg)](https://arxiv.org/abs/2612.42946) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/sunnyraj10411/CRANE)

- **Dive2Sky**：智能体发出空中操作请求，机载控制器检查旋翼间距并恢复悬停。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42826-b31b1b.svg)](https://arxiv.org/abs/2612.42826)

- **Narua-0**：通过导航工具规划路线、获取观测并从错误中恢复。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42510-b31b1b.svg)](https://arxiv.org/abs/2612.42510)

- **DexHarness**：开发可复用的灵巧操作工具，整合并行训练中学到的策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42300-b31b1b.svg)](https://arxiv.org/abs/2612.42300) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/krafton-ai/DexHarness)

- **RUA-R1**：统一三维坐标系和分组动作指令，在七个仿真器中开展强化学习。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41437-b31b1b.svg)](https://arxiv.org/abs/2612.41437) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rua-r1.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RLinf/tree/reproduce/rua-r1)

- **GroundedRUA**：利用局部几何和机器人当前状态检查候选动作的可行性。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41331-b31b1b.svg)](https://arxiv.org/abs/2612.41331) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ingram78910.github.io/GroundedRUA/)

- **η₀ (ETA0)**：通过同一套 OpenETA 接口操作仿真和真实机器人。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40976-b31b1b.svg)](https://arxiv.org/abs/2612.40976) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA/index.html) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA)

- **Open-Ended Capability Expansion**：智能体获得机器人型号和目标后，自主获取并复用技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40243-b31b1b.svg)](https://arxiv.org/abs/2612.40243)

- **JevBot**：通过八道选择题指定机械臂的下一关键帧，交由运动规划器执行。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38446-b31b1b.svg)](https://arxiv.org/abs/2612.38446) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aigeeksgroup.github.io/JevBot/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AIGeeksGroup/JevBot)

- **WorldRUA**：在任务过程中构建世界模型，先在模型中预演动作程序，再交给机器人执行。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38306-b31b1b.svg)](https://arxiv.org/abs/2612.38306) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wuro-ai.github.io/WorldRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WURO-AI/WorldRUA)

- **Frontier Models are Strong Closed-Loop Drivers**：将观测转换为几何路径和速度指令，实现闭环驾驶。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37685-b31b1b.svg)](https://arxiv.org/abs/2612.37685)

- **SKIM**：从历史交互中选择决策线索，为参数冻结的机器人使用智能体构建紧凑状态。 [![arXiv](https://img.shields.io/badge/arXiv-2612.39037-b31b1b.svg)](https://arxiv.org/abs/2612.39037) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rpent-skim.github.io/)

- **StreamingRUA**：研究机器人在等待模型响应时持续运动，会如何限制后续仍可执行的请求。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37232-b31b1b.svg)](https://arxiv.org/abs/2612.37232) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mikamikasuki/StreamingRUA)

- **TouchICL**：根据触觉变化选择示例，在本地接触检查发现异常时中断当前动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37035-b31b1b.svg)](https://arxiv.org/abs/2612.37035) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jeffry-wen.github.io/TouchICL-Project-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Jeffry-wen/TouchICL)

- **PhaseRUA**：按阶段计划把常规运动交给控制器，在是否松开物体等关键节点交还视觉语言模型决策。 [![arXiv](https://img.shields.io/badge/arXiv-2612.48877-b31b1b.svg)](https://arxiv.org/abs/2612.48877)

- **Reflex-RUA**：遇到停滞、错误恢复或精细操作时，从快速世界动作模型切换到利用三维信息的视觉语言控制器。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47935-b31b1b.svg)](https://arxiv.org/abs/2612.47935)

- **RoGeTA**：通过技能库规划并监控任务，组合导航、运动规划和学习得到的操作技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47917-b31b1b.svg)](https://arxiv.org/abs/2612.47917)

- **CellRUA**：在共享机器人工作站中协调任务调度、按需感知和各工序的执行报告验收。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47752-b31b1b.svg)](https://arxiv.org/abs/2612.47752)

- **Second Nature**：用成功回合训练快速执行模式，监测到失败迹象时恢复显式推理。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47702-b31b1b.svg)](https://arxiv.org/abs/2612.47702)

- **One Trajectory, Whole-Body Control**：智能体只需指定单个手腕或脚踝的带时间三维路径，跟踪策略负责步态和全身协调。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47406-b31b1b.svg)](https://arxiv.org/abs/2612.47406)

- **WoRV-0**：通过文本关键位姿指令指定下一步运动和请求反馈的时机。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47164-b31b1b.svg)](https://arxiv.org/abs/2612.47164) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worv-ai.github.io/worv-0/)

- **RoboX**：在同一个可训练的视觉语言智能体中结合批量几何工具、闭环规划和技能反馈。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46910-b31b1b.svg)](https://arxiv.org/abs/2612.46910)

- **DuoRUA**：边运动边告知用户下一步计划，收到干预后修改仍可撤回的步骤。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46803-b31b1b.svg)](https://arxiv.org/abs/2612.46803)

- **Robota-PD**：在强化学习中利用拥有额外信息的教师模型，缩短机器人使用智能体每轮的推理过程。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46308-b31b1b.svg)](https://arxiv.org/abs/2612.46308) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robota-ai.github.io/robota-pd/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robota-ai/robota/tree/main/robota-pd)

- **VLMotion**：根据标定后的 RGB-D 观测生成可编辑三维轨迹，选择局部特写来细化接触动作。 [![arXiv](https://img.shields.io/badge/arXiv-2612.44968-b31b1b.svg)](https://arxiv.org/abs/2612.44968)

## Code as Memory

agent 将经验编码为可执行的对象与规则，或编写和修订程序来存储、更新和检索证据。

- **Spatial Memory by Agents, for Agents**：designer coding agent 针对固定的 query agent 编写并修订空间记忆构建和查询程序，在处理留出历史前冻结实现。 [![arXiv](https://img.shields.io/badge/arXiv-2610.22736-b31b1b.svg)](https://arxiv.org/abs/2610.22736)

- **MemEvolve**：在 agent 积累经验的同时，根据任务反馈修订负责经验编码、存储、检索与管理的程序。 [![arXiv](https://img.shields.io/badge/arXiv-2512.18746-b31b1b.svg)](https://arxiv.org/abs/2512.18746) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingreeky/MemEvolve)

- **M★ (Mstar)**：针对具体任务演化 Python 记忆程序，联合优化数据结构、处理逻辑和指令。 [![arXiv](https://img.shields.io/badge/arXiv-2604.11811-b31b1b.svg)](https://arxiv.org/abs/2604.11811) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mstar.wenbo.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wbopan/mstar)

- **MemPro**：维护可运行记忆系统的版本树，选择分支修改和调试，修复记忆构建与检索中反复出现的错误。 [![arXiv](https://img.shields.io/badge/arXiv-2606.00619-b31b1b.svg)](https://arxiv.org/abs/2606.00619)

- **User as Code**：定期将只追加的交互日志编译为带类型的 Python 对象和函数，分别表示用户状态和执行个性化规则。 [![arXiv](https://img.shields.io/badge/arXiv-2606.16707-b31b1b.svg)](https://arxiv.org/abs/2606.16707) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://01.me/research/user-as-code) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/19PINE-AI/user-as-code)

- **MemCodex**：改写各记忆层的构建、索引和查询程序。检索从摘要逐层深入，必要时回到原始记录。 [![arXiv](https://img.shields.io/badge/arXiv-2609.39765-b31b1b.svg)](https://arxiv.org/abs/2609.39765)

- **PrisMem**：针对不同能力优化记忆程序，在相同样例上比较执行轨迹，再合并互补的修改。 [![arXiv](https://img.shields.io/badge/arXiv-2610.06361-b31b1b.svg)](https://arxiv.org/abs/2610.06361)

- **Memory as Code (MaC)**：将交互历史组织为可组合的函数与关系，再将问题翻译成在该结构上运行的检索程序。 [![arXiv](https://img.shields.io/badge/arXiv-2610.27700-b31b1b.svg)](https://arxiv.org/abs/2610.27700)

- **Memory as Program (MemAP)**：将交互轨迹编译为可执行程序，检索可迁移经验，根据回报计算动作价值，并过滤不可接纳的动作。反馈会更新程序状态，程序定义保持不变。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38570-b31b1b.svg)](https://arxiv.org/abs/2612.38570) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://haorentang.github.io/MemAP/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MemoryAsProgram/MemAP-code)

- **Lifelong Robot Library Learning (LRLL)**：智能体从近期操作经验中提炼可复用技能并写入技能库，后续策略程序可调用这些技能完成更复杂的任务。 [![arXiv](https://img.shields.io/badge/arXiv-2406.18746-b31b1b.svg)](https://arxiv.org/abs/2406.18746) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gtziafas.github.io/LRLL_project)

- **Uni-MemRSI**：分别保存成功的 Python 工作流与失败诊断，复用时根据新观测重新绑定工具参数。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41662-b31b1b.svg)](https://arxiv.org/abs/2612.41662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://upstream001.github.io/Uni-MemRSI-page/)

- **Obs2Act**：用文本保存策略，把感知经验写成可检查自身输出的工具。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40783-b31b1b.svg)](https://arxiv.org/abs/2612.40783)

- **EvoPMG-Nav**：结合持久三维地图和失败尝试记录，提炼可跨场景复用的导航恢复规则。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42242-b31b1b.svg)](https://arxiv.org/abs/2612.42242)

- **Instant-RUA**：逐个对齐接触点以复用成功程序，迁移或局部修复失败时再调用语言模型。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46283-b31b1b.svg)](https://arxiv.org/abs/2612.46283) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chenkangjie1123.github.io/Instant-RUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chenkangjie1123/Instant-RUA)

- **SchemaRUA**：保存运动程序，通过短距离试走检验旧程序，失效时重写步态逻辑。 [![arXiv](https://img.shields.io/badge/arXiv-2612.45878-b31b1b.svg)](https://arxiv.org/abs/2612.45878)

## Code as World

### Inversion / Reconstruction

- [⭐️] **NeoWorld-Pro**: Programming Interactive Scenes from Monocular Images for Embodied Simulation. [![arXiv](https://img.shields.io/badge/arXiv-2608.24212-b31b1b.svg)](https://arxiv.org/abs/2608.24212) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://neoworldproject.github.io/neoworld-pro-website/)

- [⭐️] **Code as Worlds**: Agentic Discovery of Executable World Representations for Physical Reasoning. [![arXiv](https://img.shields.io/badge/arXiv-2608.27549-b31b1b.svg)](https://arxiv.org/abs/2608.27549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mirros-lab.github.io/code-as-world/)

- [⭐️] **Mundo**，Towards Customizable World Models：VLM agent 根据上下文图像，通过渲染与复核反复修改场景程序。程序维护对象及物理属性，仿真器计算交互，视频模型结合输入视图将仿真代理帧渲染为视频。作者已发布推理代码和适用于 MiniMax-H3 的 LoRA 权重。 [![arXiv](https://img.shields.io/badge/arXiv-2611.37932-b31b1b.svg)](https://arxiv.org/abs/2611.37932) [![博客](https://img.shields.io/badge/%E5%8D%9A%E5%AE%A2-Link-blue)](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mundo-world-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Luo-Yihang/Mundo) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Luo-Yihang/Mundo)

- [⭐️] **LiteReality-Agent**，An Agentic System for Interactable 3D Indoor Scene Reconstruction：把 RGB-D 扫描重建为可执行的 `Room.py` 场景程序，在观察、编辑、验证循环中收集证据并修改脚本。 [![arXiv](https://img.shields.io/badge/arXiv-2610.01863-b31b1b.svg)](https://arxiv.org/abs/2610.01863) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://litereality.github.io/agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LiteReality/LiteReality-Agent)

- **VIGA**, Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning. [![arXiv](https://img.shields.io/badge/arXiv-2601.11109-b31b1b.svg)](https://arxiv.org/abs/2601.11109) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fugtemypt123.github.io/VIGA-website)

- **Thinking in Blender**: Staged Executable Inverse Graphics with Vision-Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2606.02580-b31b1b.svg)](https://arxiv.org/abs/2606.02580)

- **RCWM**, Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs. [![arXiv](https://img.shields.io/badge/arXiv-2609.11499-b31b1b.svg)](https://arxiv.org/abs/2609.11499)

- **VisPhyWorld**: Probing Physical Reasoning via Code-Driven Video Reconstruction. [![arXiv](https://img.shields.io/badge/arXiv-2602.13294-b31b1b.svg)](https://arxiv.org/abs/2602.13294) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/TIGER-AI-Lab/VisPhyWorld)

- **AstraLOD3**: 多视图证据重建可编辑建筑。 [![arXiv](https://img.shields.io/badge/arXiv-2609.28061-b31b1b.svg)](https://arxiv.org/abs/2609.28061)

- **RoboSimStudio**：人和 coding agent 对照观察到的机器人行为，修改 Newton 仿真里的场景和物理参数。 [![arXiv](https://img.shields.io/badge/arXiv-2610.18835-b31b1b.svg)](https://arxiv.org/abs/2610.18835) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robosimstudio.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robosimstudio/robosimstudio)

- **WorldMirror**：coding agent 把机器人示范重建为可执行世界程序，根据视觉、几何和物理反馈修改资产与组装代码，并保留轨迹回放能力。 [![arXiv](https://img.shields.io/badge/arXiv-2610.31834-b31b1b.svg)](https://arxiv.org/abs/2610.31834) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldmirror-page.github.io/)

- **CUE**，Closing the Dynamics Gap through Self-Directed Robotic Interaction：构建 MuJoCo 场景和相机球体跟踪器，用观察到的轨迹拟合物理参数，并主动选择可执行仿真预测最不准确的交互继续校准。 [![arXiv](https://img.shields.io/badge/arXiv-2611.02691-b31b1b.svg)](https://arxiv.org/abs/2611.02691) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cue-dynamics.github.io/)

- **Ortho2CAD**：把正交工程图转成可编辑 CadQuery 程序，修复执行错误，再比较渲染出的正交投影与原图来修改代码。 [![arXiv](https://img.shields.io/badge/arXiv-2607.08891-b31b1b.svg)](https://arxiv.org/abs/2607.08891) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AdityaJoglekar/Ortho2CAD)

- **ExecWorld**：从操作视频重建仿真代码，通过回放示范和执行额外探测任务获取反馈，修订场景。 [![arXiv](https://img.shields.io/badge/arXiv-2612.31059-b31b1b.svg)](https://arxiv.org/abs/2612.31059) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://execworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ExecWorld/execworld)

- **Spatial Harness**：在物理引擎的统一坐标系中放置物体与相机，通过执行视角变换回答空间问题。 [![arXiv](https://img.shields.io/badge/arXiv-2611.11344-b31b1b.svg)](https://arxiv.org/abs/2611.11344)

- **Code2RSI**：用世界程序重建动态场景，分别处理单个场景的修复和可复用构建工具的改进。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40749-b31b1b.svg)](https://arxiv.org/abs/2611.40749) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aigeeksgroup.github.io/Code2RSI/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AIGeeksGroup/Code2RSI)

- **SimNet++**：将多视角采集结果重建为可编辑的场景程序，分别对齐部件并恢复关节状态。 [![arXiv](https://img.shields.io/badge/arXiv-2612.13621-b31b1b.svg)](https://arxiv.org/abs/2612.13621) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaldir.vc.cit.tum.de/simnetpp/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/quan-meng/simnetpp)

- **Mathes**：多个智能体把三维工具编排成可执行流程，从单张图像恢复场景，并复用此前运行中验证过的修复方法。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10899-b31b1b.svg)](https://arxiv.org/abs/2612.10899) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://adamcwan.github.io/mathes-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/adamcwan/mathes)

- **LEGO-Anything**：智能体把单张图像重建为可编辑的 Blender 场景代码，再检查渲染结果并修改程序。 [![arXiv](https://img.shields.io/badge/arXiv-2609.36380-b31b1b.svg)](https://arxiv.org/abs/2609.36380)

- **Harness4D**：智能体从 RGB 视频重建可编辑的 Blender 动画场景，通过轨迹、轮廓、遮挡和网格穿插检查指导修改。 [![arXiv](https://img.shields.io/badge/arXiv-2612.08678-b31b1b.svg)](https://arxiv.org/abs/2612.08678) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zcychar/Harness4D)

- **ARSTAG**：多个智能体为指定任务搭建仿真场景，生成机器人可执行的示范，在保留任务要求的前提下改变场景。 [![arXiv](https://img.shields.io/badge/arXiv-2609.24563-b31b1b.svg)](https://arxiv.org/abs/2609.24563) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boweili666.github.io/ARSTAG/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boweili666/ARSTAG)

- **Agentic Real2Sim**：视觉语言智能体把机器人交互录像转为可重放的仿真环境，用于策略训练和评测。 [![arXiv](https://img.shields.io/badge/arXiv-2607.19190-b31b1b.svg)](https://arxiv.org/abs/2607.19190) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-real2sim.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agentic-real2sim/agentic_real2sim)

- **PerceptTwin**：系统把物体地图转为交互式仿真环境，机器人可在实际行动前测试并修订计划。 [![arXiv](https://img.shields.io/badge/arXiv-2606.04226-b31b1b.svg)](https://arxiv.org/abs/2606.04226) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://percept-twin.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Velythyl/PerceptTwin)

- **Wearable-Free Human Real2Sim2Real**：系统根据房间相机的录像，在同一物理仿真环境中重建人物和物体，让机器人与录像中的参与者交互。 [![arXiv](https://img.shields.io/badge/arXiv-2612.14294-b31b1b.svg)](https://arxiv.org/abs/2612.14294)

- **Zero-HLM**：智能体对齐视觉重建与物理仿真，再根据试运行反馈同时调整参考动作和交互几何。 [![arXiv](https://img.shields.io/badge/arXiv-2610.35075-b31b1b.svg)](https://arxiv.org/abs/2610.35075) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://young-bit.github.io/zero-hlm/)

- **Narcissus**：系统根据机器人视频和已知的机器人几何重建仿真环境，将快速接触仿真与离线相机渲染分开。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26114-b31b1b.svg)](https://arxiv.org/abs/2612.26114) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jin-cao-tma.github.io/narcissus/)

- **InSpatio-R2S2R**：系统重建经过标定的工作站，对照片生成的物体进行物理检查，再由编程智能体在仿真中编写和验证控制策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.21930-b31b1b.svg)](https://arxiv.org/abs/2612.21930) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://r2s2r.inspatio.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/inspatio/InSpatio-R2S2R)

- **Ego2Robot**：系统根据第一视角视频重建物体目标、支撑面和接触约束，再在仿真中验证生成的机器人运动。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28251-b31b1b.svg)](https://arxiv.org/abs/2612.28251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://spencerjlsun.github.io/ego2robot-sim/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/spencerjlsun/ego2robot-sim)

- **EgoReal2Sim**：智能体在仿真中重建手与物体的交互并改变动作，通过物理和视觉检查改进仿真工具。 [![arXiv](https://img.shields.io/badge/arXiv-2612.18100-b31b1b.svg)](https://arxiv.org/abs/2612.18100)

- **Real2Worlds2Real**：智能体根据少量观测构建数字孪生，通过试运行修正几何与物理行为，再生成可执行的场景变体。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31098-b31b1b.svg)](https://arxiv.org/abs/2611.31098) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real2worlds2real.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real2worlds2real/real2worlds2real)

- **DexAgent**：智能体根据人类示范视频重建仿真场景，按物体属性选择或开发工具，在训练前检查机器人轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2609.35318-b31b1b.svg)](https://arxiv.org/abs/2609.35318) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dexagent123.github.io/)

- **LLMPhy**：语言模型把估计的场景参数写入程序，在物理引擎中执行，再根据重建反馈修正估计。 [![arXiv](https://img.shields.io/badge/arXiv-2411.08027-b31b1b.svg)](https://arxiv.org/abs/2411.08027)

- **RialTo**：系统根据真实工作区扫描结果构建交互式仿真环境，在其中训练操作策略，再迁移回真机。 [![arXiv](https://img.shields.io/badge/arXiv-2403.03949-b31b1b.svg)](https://arxiv.org/abs/2403.03949) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real-to-sim-to-real.github.io/RialTo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real-to-sim-to-real/RialToPolicyLearning)

- **RoboEden**：智能体根据视频重建交互式场景，再构建练习任务图，学习可在该场景中复用的技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.08837-b31b1b.svg)](https://arxiv.org/abs/2612.08837) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.ropl.ai/RoboEden/#real-world-transfer) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboticSJTU/RoboEden)

- **Building Explicit World Model for Zero-Shot Open-World Object Manipulation**：系统重建数字孪生，在物理仿真器中测试操作方案，再将选定方案迁移到机器人上。 [![arXiv](https://img.shields.io/badge/arXiv-2603.13825-b31b1b.svg)](https://arxiv.org/abs/2603.13825)

- **PhysX-Anything**：视觉语言模型从单张图像生成包含几何形状、关节结构和物理属性的仿真资产。 [![arXiv](https://img.shields.io/badge/arXiv-2511.13648-b31b1b.svg)](https://arxiv.org/abs/2511.13648) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ziangcao0312/PhysX-Anything)

- **Prompting with the Future**：智能体在数字孪生中预演候选运动，将渲染结果与任务指令对照后选择轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2506.13761-b31b1b.svg)](https://arxiv.org/abs/2506.13761) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/TritiumR/Prompting-with-the-Future)

- **DexSim2Real²**：机器人移动物体的活动部件，根据观测到的运动重建仿真模型，再在模型中搜索灵巧操作轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2409.08750-b31b1b.svg)](https://arxiv.org/abs/2409.08750) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jiangtaoran/DexSim2Real2)

- **RUA-RSI**：从初始视图重建仿真环境，在扰动下预演并记录操作步骤、检查条件和修复方法。 [![arXiv](https://img.shields.io/badge/arXiv-2612.43061-b31b1b.svg)](https://arxiv.org/abs/2612.43061) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://RUA-RSI.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RUA-RSI/RUA-RSI)

- **Scaling Physical Intelligence through Verifiable Experience**：重建仿真环境供智能体并行探索，将验证过的经验转化为本地策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41881-b31b1b.svg)](https://arxiv.org/abs/2612.41881) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.synthoid.cn/verifiable-experience-rsi/)

- **WareVerse**：重建具有真实尺度的仓库场景，通过可微接触模型标定资产的物理参数。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41737-b31b1b.svg)](https://arxiv.org/abs/2612.41737)

- **ActMirror**：编程智能体为每段单目操作视频设计重建流程，根据反馈修订几何、求解器和测试。 [![arXiv](https://img.shields.io/badge/arXiv-2612.48047-b31b1b.svg)](https://arxiv.org/abs/2612.48047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bear-ty.github.io/ActMirror_page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bear-ty/ActMirror)

### Generation

- [⭐️] **SceneCode**: Executable World Programs for Editable Indoor Scenes with Articulated Objects. [![arXiv](https://img.shields.io/badge/arXiv-2605.19587-b31b1b.svg)](https://arxiv.org/abs/2605.19587) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scene-code.github.io/)

- [⭐️] **VideoCoCo**: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System. [![arXiv](https://img.shields.io/badge/arXiv-2607.27380-b31b1b.svg)](https://arxiv.org/abs/2607.27380) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/micky-li-hd/VideoCoCo)

- **Code Video Model**：把提示写成 Three.js 程序当可执行预演，渲出代理视频和参考图，再只在采样早期把代理视频条件送进预训练视频模型。改代码就能改布局、运动和相机，然后再出成片。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-video-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/code-video-model/CodeVideoModel)

- **EmbodiedGen V2**：agent 搭建并编辑资产、多房间场景和任务环境，物理检查之后导出 URDF、USD 或 MJCF。 [![arXiv](https://img.shields.io/badge/arXiv-2607.07459-b31b1b.svg)](https://arxiv.org/abs/2607.07459) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HorizonRobotics/EmbodiedGen)

- **SimFoundry**：模块化的视频到仿真流程，重建物体、编译物理场景，并在 OmniGibson 里提出任务。 [![arXiv](https://img.shields.io/badge/arXiv-2606.28276-b31b1b.svg)](https://arxiv.org/abs/2606.28276) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/SimFoundry)

- **Procedura**：agent 搭的三维装配，零件有名字，连接是可机器检查的类型约束。 [![arXiv](https://img.shields.io/badge/arXiv-2608.26238-b31b1b.svg)](https://arxiv.org/abs/2608.26238)

- **Articraft**：做可动关节三维资产的 agent 流程。 [![arXiv](https://img.shields.io/badge/arXiv-2605.15187-b31b1b.svg)](https://arxiv.org/abs/2605.15187)

- **HARMONY**：分层 agent 推理，把一张图写成场景程序。 [![arXiv](https://img.shields.io/badge/arXiv-2609.26793-b31b1b.svg)](https://arxiv.org/abs/2609.26793) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cwchenwang.github.io/harmony/)

- **AssemblyWorld**：通用 agent 从渲染图和零件记录做三维装配，不看网格顶点。 [![arXiv](https://img.shields.io/badge/arXiv-2609.40353-b31b1b.svg)](https://arxiv.org/abs/2609.40353) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AssemblyWorld/assembly-world-bench)

- **USDCraft**：LLM 写并修改程序，把网格和参考图做成仿真可用的关节 USD 资产。 [![arXiv](https://img.shields.io/badge/arXiv-2610.11322-b31b1b.svg)](https://arxiv.org/abs/2610.11322)

- **AffordCraft**：一张照片加任务说明，做成任务可用的仿真资产。 [![arXiv](https://img.shields.io/badge/arXiv-2610.06643-b31b1b.svg)](https://arxiv.org/abs/2610.06643)

- **Agentic RSR**：通过场景重建和执行落地的机器人策略做 real-to-sim-to-real。两台机器人上 18 个场景通过联合视觉检查，真机任务成功率达到仿真的 80%。 [![arXiv](https://img.shields.io/badge/arXiv-2610.10479-b31b1b.svg)](https://arxiv.org/abs/2610.10479)

- **Artisan**：多智能体流程，做物理上站得住的关节三维资产。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physicalvision.github.io/artisan/)

- **Code-as-Room**: Generating 3D Rooms from Top-Down View Images via Agentic Code Synthesis. [![arXiv](https://img.shields.io/badge/arXiv-2605.18451-b31b1b.svg)](https://arxiv.org/abs/2605.18451) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-room.github.io/)

- **RoomWright**, Beyond Placement and Articulation: Usage-Driven Code Scenes for Embodied Interaction. [![arXiv](https://img.shields.io/badge/arXiv-2608.18840-b31b1b.svg)](https://arxiv.org/abs/2608.18840)

- **SR-Platform**: An Agentic Pipeline for Natural Language-Driven Robot Simulation Environment Synthesis. [![arXiv](https://img.shields.io/badge/arXiv-2605.14700-b31b1b.svg)](https://arxiv.org/abs/2605.14700)

- **GS-Agent**: Creating 4D Physical Worlds With Generative Simulation. [![arXiv](https://img.shields.io/badge/arXiv-2607.21522-b31b1b.svg)](https://arxiv.org/abs/2607.21522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umass-embodied-agi.github.io/gs-agent/)

- **SceneCraft**: An LLM Agent for Synthesizing 3D Scenes as Blender Code. [![arXiv](https://img.shields.io/badge/arXiv-2403.01248-b31b1b.svg)](https://arxiv.org/abs/2403.01248)

- **3D-GPT**: Procedural 3D Modeling with Large Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2310.12945-b31b1b.svg)](https://arxiv.org/abs/2310.12945)

- **LL3M**: Large Language 3D Modelers. [![arXiv](https://img.shields.io/badge/arXiv-2508.08228-b31b1b.svg)](https://arxiv.org/abs/2508.08228)

- **3DCodeVerse**：coding agent 直接写 Blender、Three.js、CadQuery、OpenSCAD、GLSL 或 OpenGL，harness 负责执行、测量和打分。发布里有约 200 万个可执行三维程序。100 个文本到三维物体的提示上，GPT-6 Astra 的人类偏好从 Codex 的 31% 升到这个 harness 里的 69%。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://3dcodeverse.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/gaoypeng/3dcodeverse)

- **BrickWright**：编写并修改 BrickLayer Python 程序，通过连接器装配、碰撞、悬空和连通性检查及渲染反馈生成 LEGO 模型，再导出 LDraw。 [![arXiv](https://img.shields.io/badge/arXiv-2610.31651-b31b1b.svg)](https://arxiv.org/abs/2610.31651) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://avalovelace1.github.io/brickwright/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AvaLovelace1/brickwright)

- **Gym-Anything for Robotics**：coding agent 编写机器人场景、物理、任务和奖励代码，再通过对抗式创建—审计循环修订。发布的 RoboWorld 包含 25 种仿真和 200 个 RL 环境。 [![arXiv](https://img.shields.io/badge/arXiv-2610.40565-b31b1b.svg)](https://arxiv.org/abs/2610.40565) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gym-anything.github.io/robotics/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/gym-anything/robotics)

- **BWM-Forge**：coding agent 在可编辑的 Blender 程序中指定物体、机器人运动和相机，用于引导视频生成。 [![arXiv](https://img.shields.io/badge/arXiv-2611.16221-b31b1b.svg)](https://arxiv.org/abs/2611.16221) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bwm-forge.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Lcixs/BWM-Forge)

- **USDCraft v2**：生成显式标注物理类型的物体程序，将仿真失败的修复经验写入后续物体可复用的规则。 [![arXiv](https://img.shields.io/badge/arXiv-2612.03411-b31b1b.svg)](https://arxiv.org/abs/2612.03411) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvlabs.github.io/USDCraft/v2/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/USDCraft)

- **RoMA**：coding agent 合成带自动验证机制的可执行仿真环境，用于机器人学习。 [![arXiv](https://img.shields.io/badge/arXiv-2611.41797-b31b1b.svg)](https://arxiv.org/abs/2611.41797) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vlm-as-policy.github.io/RoMA/)

- **Embodied Studio**：agent 根据任务描述编写场景、物理和评分代码，结合独立评审反馈修订，构建 RoboCha-40 任务集。 [![arXiv](https://img.shields.io/badge/arXiv-2612.33569-b31b1b.svg)](https://arxiv.org/abs/2612.33569) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ys-imtech.github.io/projects/EmbodiedStudio/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YS-IMTech/EmbodiedStudio)

- **PhysHow**：coding agent 将操作指南转成仿真场景、子目标和交互规则，再依据物理执行检查修订程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.17324-b31b1b.svg)](https://arxiv.org/abs/2612.17324) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physhow.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysHow/PhysHow)

- **RoboEscape**：将可复用机关组合成交互式密室，通过符号规划与 Isaac Sim 中的物理执行验证关卡可解性。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02012-b31b1b.svg)](https://arxiv.org/abs/2612.02012) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fudancvl.github.io/robotics/roboescape/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FudanCVL/RoboEscape)

- **RoboHome**：编程智能体在根据真实户型图生成的住宅中编写任务程序，通过回退和确定性重放生成长轨迹。 [![arXiv](https://img.shields.io/badge/arXiv-2611.37700-b31b1b.svg)](https://arxiv.org/abs/2611.37700)

- **AgentAssemble**：智能体根据零件网格、参考图和运动学模板生成关节物体描述文件，再根据诊断结果改进装配工具。 [![arXiv](https://img.shields.io/badge/arXiv-2611.40798-b31b1b.svg)](https://arxiv.org/abs/2611.40798) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/AgentAssemble/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AlayaLab/AgentAssemble)

- **ChronoAgentic**：智能体把用户审阅过的场景方案写成仿真代码，根据渲染结果和物理异常检查修改程序。 [![arXiv](https://img.shields.io/badge/arXiv-2605.14398-b31b1b.svg)](https://arxiv.org/abs/2605.14398)

- **SimScale**：智能体根据参考图编写程序化资产生成器，再依据独立的几何有效性和类别覆盖检查修改生成器。 [![arXiv](https://img.shields.io/badge/arXiv-2611.41502-b31b1b.svg)](https://arxiv.org/abs/2611.41502) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://simscale-agentic.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ARISE-Initiative/simscale)

- **AI agents can redesign engineering parts**：智能体修改支架的约 1,650 个 CAD 参数。系统为每个方案重建模型、划分网格并运行仿真，智能体检查结果后继续修改设计。 [![arXiv](https://img.shields.io/badge/arXiv-2611.26003-b31b1b.svg)](https://arxiv.org/abs/2611.26003)

- **EmbodiedSmith**：智能体联合生成仿真资产、场景和任务。任务暴露场景问题时，智能体修改相应部分并重新尝试。 [![arXiv](https://img.shields.io/badge/arXiv-2610.07969-b31b1b.svg)](https://arxiv.org/abs/2610.07969)

- **SAGE**：智能体根据任务组合布局和物体生成器来构建仿真环境，评审模块检查场景的语义、视觉和物理合理性。 [![arXiv](https://img.shields.io/badge/arXiv-2602.10116-b31b1b.svg)](https://arxiv.org/abs/2602.10116) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/cosmos-lab/sage/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/sage)

- **Learn2Fold**：系统根据文字描述在折痕图上生成折叠程序，用物理约束检查候选折叠步骤。 [![arXiv](https://img.shields.io/badge/arXiv-2603.29585-b31b1b.svg)](https://arxiv.org/abs/2603.29585)

- **World Craft**：多个智能体将文字描述转为可运行的虚拟小镇，构建可交互的游戏场景。 [![arXiv](https://img.shields.io/badge/arXiv-2601.09150-b31b1b.svg)](https://arxiv.org/abs/2601.09150) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HerzogFL/World-Craft)

- **SimWorld**：语言驱动的程序化生成器构建环境，智能体可通过不同层级的动作接口与物体及其他智能体交互。 [![arXiv](https://img.shields.io/badge/arXiv-2512.01078-b31b1b.svg)](https://arxiv.org/abs/2512.01078)

- **LatticeWorld**：语言模型与虚幻引擎 5 配合，构建可交互的三维环境。 [![arXiv](https://img.shields.io/badge/arXiv-2509.05263-b31b1b.svg)](https://arxiv.org/abs/2509.05263)

- **AVeG**：生成面向任务的仿真场景，在布局仍可调整时检查几何、视觉语义和任务可行性。 [![arXiv](https://img.shields.io/badge/arXiv-2612.48312-b31b1b.svg)](https://arxiv.org/abs/2612.48312)

<a id="programmable-world-models"></a>

## Code as Engine

本节也收录代码驱动世界的生成式渲染组件。这类系统由上游引擎或程序维护状态与转移规则，渲染器将其结构输出转为视频。

- [⭐️] **Code World Model**: Coding Agent as World Brain. [![arXiv](https://img.shields.io/badge/arXiv-2608.25927-b31b1b.svg)](https://arxiv.org/abs/2608.25927) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://buaacyw.github.io/cwm/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/buaacyw/code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/NTU-yiwen/awm-minimax-h3-new1344-lora-checkpoints)

- [⭐️] **Programmable World Model**. [![arXiv](https://img.shields.io/badge/arXiv-2609.10540-b31b1b.svg)](https://arxiv.org/abs/2609.10540) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/pwm/)

- [⭐️] **Fight World Model**，Customizable Combat through Visual Interaction Proxies：可执行引擎维护角色状态并执行战斗规则，确定性编译器将动作、受击反应和血量对齐编码为视觉交互代理，再交给视频模型渲染。伤害倍率、免疫、吸血和多阶段技能可在不重训渲染器的情况下修改。 [![arXiv](https://img.shields.io/badge/arXiv-2610.40607-b31b1b.svg)](https://arxiv.org/abs/2610.40607) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fight-world-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fight-world-model/FWM)

- **PoE-World**: Compositional World Modeling with Products of Programmatic Experts. [![arXiv](https://img.shields.io/badge/arXiv-2505.10819-b31b1b.svg)](https://arxiv.org/abs/2505.10819) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://topwasu.github.io/poe-world)

- **PatchWorld**: Gradient-Free Optimization of Executable World Models for Agent Environments. [![arXiv](https://img.shields.io/badge/arXiv-2605.30880-b31b1b.svg)](https://arxiv.org/abs/2605.30880) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/HKBU-KnowComp/PatchWorld)

- **Mind-Studio**: Executable World Models with Lookahead Evaluation for Partially Observable Games. [![arXiv](https://img.shields.io/badge/arXiv-2606.16070-b31b1b.svg)](https://arxiv.org/abs/2606.16070) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/HKBU-KnowComp/MindStudio)

- **CWM-GGP**, Code World Models for General Game Playing. [![arXiv](https://img.shields.io/badge/arXiv-2510.04542-b31b1b.svg)](https://arxiv.org/abs/2510.04542)

- **Web World Models**. [![arXiv](https://img.shields.io/badge/arXiv-2512.23676-b31b1b.svg)](https://arxiv.org/abs/2512.23676) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://princeton-ai2-lab.github.io/Web-World-Models/)

- **gWorld**, Generative Visual Code Mobile World Models. [![arXiv](https://img.shields.io/badge/arXiv-2602.01576-b31b1b.svg)](https://arxiv.org/abs/2602.01576) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://trillionlabs-gworld.github.io)

- **WorldCoder**: Building World Models by Writing Code and Interacting with the Environment. [![arXiv](https://img.shields.io/badge/arXiv-2402.12275-b31b1b.svg)](https://arxiv.org/abs/2402.12275)

- **GIF-MCTS**, Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search. [![arXiv](https://img.shields.io/badge/arXiv-2405.15383-b31b1b.svg)](https://arxiv.org/abs/2405.15383)

- **Baba in Wonderland**：在线发现动力学，并写成可执行的世界模型。 [![arXiv](https://img.shields.io/badge/arXiv-2605.16725-b31b1b.svg)](https://arxiv.org/abs/2605.16725)

- **Tycho**：用主动抽象为 ARC-AGI-3 建立程序化世界模型。 [![arXiv](https://img.shields.io/badge/arXiv-2607.28287-b31b1b.svg)](https://arxiv.org/abs/2607.28287) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NIMI-research/Tycho)

- **WALL-E**：学出对齐世界模型的规则，再拿这些规则做 LLM agent 规划。 [![arXiv](https://img.shields.io/badge/arXiv-2410.07484-b31b1b.svg)](https://arxiv.org/abs/2410.07484)

- **WALL-E 2.0**：学神经符号规则，让世界模型 agent 在环境变化时还能改。 [![arXiv](https://img.shields.io/badge/arXiv-2504.15785-b31b1b.svg)](https://arxiv.org/abs/2504.15785) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/elated-sawyer/WALL-E)

- **VisualPredicator**：把神经符号谓词学成抽象世界模型，用来做机器人规划。 [![arXiv](https://img.shields.io/badge/arXiv-2410.23156-b31b1b.svg)](https://arxiv.org/abs/2410.23156)

- **Matrix-Game 4.0**：玩法、物理和玩家输入留在可执行的游戏引擎里。因果视频模型只把引擎的低多边形画面渲染成细节。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://matrix-game-v4-0.github.io/page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SkyworkAI/Matrix-Game)

- **TheoryCoder**：人给出高层 PDDL 抽象，再配一个学出来的低层 Python 转移模型，做双层搜索。 [![arXiv](https://img.shields.io/badge/arXiv-2503.20124-b31b1b.svg)](https://arxiv.org/abs/2503.20124)

- **TheoryCoder-2**：高层抽象不再由人给，而是从经验里学出来，可以复用。 [![arXiv](https://img.shields.io/badge/arXiv-2602.00929-b31b1b.svg)](https://arxiv.org/abs/2602.00929) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZerghamAhmed/TheoryCoder)

- **OneLife**：把转移写成按条件激活的前提–效果定律，在一局探索内学完；只有被触发的定律会更新。 [![arXiv](https://img.shields.io/badge/arXiv-2510.12088-b31b1b.svg)](https://arxiv.org/abs/2510.12088) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/codezakh/onelife)

- **CASSANDRA**：确定性部分写成 Python 代码，随机变量用贝叶斯网络结构学习。 [![arXiv](https://img.shields.io/badge/arXiv-2601.18620-b31b1b.svg)](https://arxiv.org/abs/2601.18620)

- **Agent2World**：研究员、模型开发者和测试团队三类 agent 写单元测试和仿真测试，按失败结果修 PDDL 和 Python 世界模型。 [![arXiv](https://img.shields.io/badge/arXiv-2512.22336-b31b1b.svg)](https://arxiv.org/abs/2512.22336) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DeepExperience/agent2world)

- **Memento 3**：维护一份自然语言规则簿，编译成 Python 动力学；只有能逐格重放过去观测的更新才会被接受。 [![arXiv](https://img.shields.io/badge/arXiv-2610.11794-b31b1b.svg)](https://arxiv.org/abs/2610.11794)

- **Executable World Models for ARC-AGI-3** in the Era of Coding Agents：coding agent 用完整交互历史检查自己的 Python 世界模型，并定期按最小描述长度重构，把零散补丁压成紧凑规则。 [![arXiv](https://img.shields.io/badge/arXiv-2605.05138-b31b1b.svg)](https://arxiv.org/abs/2605.05138) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/astroseger/arc-3-agents-baseline1)

- **Do Coding Agents Need Executable World Models, Simplification, and Verification to Solve ARC-AGI-3?** 嵌套消融：只要求写可执行模型，相比文本推理有好有坏；完整的验证导向设计在报告的四组模型–推理强度设置里都最高，但 token 开销更大。 [![arXiv](https://img.shields.io/badge/arXiv-2607.15439-b31b1b.svg)](https://arxiv.org/abs/2607.15439)

- **OPINE-World**：用贝叶斯本体误差引导探索，优先尝试当前对象类型层级最解释不了的交互。 [![arXiv](https://img.shields.io/badge/arXiv-2607.01531-b31b1b.svg)](https://arxiv.org/abs/2607.01531)

- **Kepler**：每次动作前把预测和下一步观测对比，不一致就中止计划。审计显示，没有防护的评测可能混入源码泄露或 agent 悄悄自修复。 [![arXiv](https://img.shields.io/badge/arXiv-2610.00834-b31b1b.svg)](https://arxiv.org/abs/2610.00834) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Cveinnt/kepler)

- **RoleWorld**：在功能角色上写 DSL 转移规则；到新环境里只需主动探测，把物体绑定到这些角色。 [![arXiv](https://img.shields.io/badge/arXiv-2610.13172-b31b1b.svg)](https://arxiv.org/abs/2610.13172)

- **World-Time Compute**：从验证过的符号代码世界（OpenWorld）里采样轨迹当训练数据，提升跨世界泛化。 [![arXiv](https://img.shields.io/badge/arXiv-2609.09163-b31b1b.svg)](https://arxiv.org/abs/2609.09163) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/quome-cloud/openworld)

- **VisualPatchWorld**：从图像提取场景图，喂给 Python 运动学和接触草图，用 CEM-MPC 规划。同一规划器下，oracle 状态的规划成功率 69.0%，RGB 输入 61.0%，MuJoCo 为 97.5%。 [![arXiv](https://img.shields.io/badge/arXiv-2607.25236-b31b1b.svg)](https://arxiv.org/abs/2607.25236) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HKBU-KnowComp/VisualPatchWorld)

- **NeSyS**：用可执行规则的分数给神经网络的下一状态候选重排序，微调时侧重规则覆盖不足的转移。 [![arXiv](https://img.shields.io/badge/arXiv-2602.10480-b31b1b.svg)](https://arxiv.org/abs/2602.10480) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tianyi-lab/NeSyS)

- **ProgGen**：为物理场景合成状态估计、动力学和 RGB 渲染三部分 Python 程序。 [![arXiv](https://img.shields.io/badge/arXiv-2505.14948-b31b1b.svg)](https://arxiv.org/abs/2505.14948) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/metro-smiles/ProgGen)

- **DR-WM**：从机器人动作–响应数据标定地形接触属性，在物理仿真器里执行候选动作，再用仿真轨迹引导视频生成。动力学来自标定后的物理引擎，不是合成的转移代码。 [![arXiv](https://img.shields.io/badge/arXiv-2610.17630-b31b1b.svg)](https://arxiv.org/abs/2610.17630)

- **Streaming Code World Model**：为 CWM 加入因果分块渲染和 diffusion forcing 条件，代理信号来自独立的脚本世界生成器。作者报告四步蒸馏模型在单张 H200 上用 5.1 秒生成 0.71 秒视频，开源版本尚非实时。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/TingtingLiao/streaming-code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Luffuly/streaming-code-world-model)

- **CoDeR**：多个 agent 写 Three.js 搭出逻辑空间，扩散模型"画师"负责外观，生成的外观再配准回 3D 几何。 [![arXiv](https://img.shields.io/badge/arXiv-2609.26458-b31b1b.svg)](https://arxiv.org/abs/2609.26458) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://becauseimbatman0.github.io/CoDeR)

- **AgentGarten**：代码写成的仿真世界导出深度和法线缓冲，交给用 Adversarial Forcing 蒸馏的实时块因果神经渲染器。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12374-b31b1b.svg)](https://arxiv.org/abs/2610.12374) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MirroS-Lab/AgentGarten)

- **GameDirector**：用状态跟踪和 agent 动作控制把玩法逻辑和渲染分开，玩家可以自己改玩法机制。 [![arXiv](https://img.shields.io/badge/arXiv-2609.25652-b31b1b.svg)](https://arxiv.org/abs/2609.25652) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jimntu.github.io/gamedirector/)

- **DAO & JING**：维护一个持久的共享世界，世界状态的变化驱动每个观察者各自的音视频生成。 [![arXiv](https://img.shields.io/badge/arXiv-2610.19726-b31b1b.svg)](https://arxiv.org/abs/2610.19726) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/XGEN-Labs/XGEN-JING)

- **Magpie**：设计者写的玩法规则在游戏引擎里跑，独立的渲染服务器根据引擎输出的观测生成画面。 [![arXiv](https://img.shields.io/badge/arXiv-2608.27168-b31b1b.svg)](https://arxiv.org/abs/2608.27168) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhanxy.xyz/Magpie-website)

- **Code2World**：VLM 把下一屏手机界面预测成 HTML/CSS，由浏览器渲染。和 gWorld 一样，代码描述的是预测出的画面，转移仍在网络内部。 [![arXiv](https://img.shields.io/badge/arXiv-2602.09856-b31b1b.svg)](https://arxiv.org/abs/2602.09856) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AMAP-ML/Code2World)

- **StreamRender-H3**：地图、物理和交互规则留在代码游戏引擎里，引擎把平涂的语义图流式送给两步的流式扩散渲染器，外观由参考图和提示词决定。8 张 GB200 上每个流式步渲染 218 ms，所有结果都来自同一款赛车游戏。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/Sana/tree/sol-engine/models/streamrender_h3) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Efficient-Large-Model/StreamRender-H3)

- **SolarRenderer**：在冻结的 MiniMax-H3 主干上加一个控制 LoRA，逐帧对齐读入结构视频（白模、语义图、深度图），再用加速 LoRA 把采样压到四步。能泛化到训练中没见过的 11 种结构表示，块因果版本可实时流式输出 768p 视频。渲染器本身不维护世界状态，结构来自生成输入视频的引擎或程序。 [![arXiv](https://img.shields.io/badge/arXiv-2610.28630-b31b1b.svg)](https://arxiv.org/abs/2610.28630) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://enderfga.cn/SolarRenderer/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Enderfga/SolarRenderer) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Enderfga/SolarRenderer)

- **AnyGameRenderer**：重新渲染 agent 编写游戏的粗糙画面，改善实体位置、时序和数量对应性，游戏逻辑与状态仍由源程序维护。配套 benchmark 在 59 段留出片段里对 753 个实体打分；相比基座模型，时间匹配从 50.9% 升到 62.9%。 [![arXiv](https://img.shields.io/badge/arXiv-2610.31466-b31b1b.svg)](https://arxiv.org/abs/2610.31466) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/AnyGameRenderer/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AlayaLab/AnyGameRenderer) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/AlayaLab/AnyGameRenderer)

- **Trace2World**：从交互轨迹重建带来源证据的应用状态与转移，编译为可执行浏览器环境，再通过独立工作流回放修复实现。 [![arXiv](https://img.shields.io/badge/arXiv-2610.30792-b31b1b.svg)](https://arxiv.org/abs/2610.30792)

- **EvoBelief**：学习带证据关联的条件—动作—效果规则，执行已验证的规则来预测后果和规划；遇到反例后缩小规则范围或撤销规则，LLM 保持冻结。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12789-b31b1b.svg)](https://arxiv.org/abs/2610.12789)

- **Predictive Code Worlds**：agent 先编写可执行任务世界，再编写技能。通过注入故障检验子目标预测，仅将通过检验的预测用于执行监控。 [![arXiv](https://img.shields.io/badge/arXiv-2611.36808-b31b1b.svg)](https://arxiv.org/abs/2611.36808)

- **AppDeltaWorld**：模型预测界面操作引起的 HTML 改动，填入视觉素材后由浏览器渲染下一屏。 [![arXiv](https://img.shields.io/badge/arXiv-2608.05891-b31b1b.svg)](https://arxiv.org/abs/2608.05891)

- **Twin**：智能体在测试时编写游戏模型，把预测错误当作反例。修改后的程序须能重放所有已观测的状态转移，才能选择下一步动作。 [![arXiv](https://img.shields.io/badge/arXiv-2608.14490-b31b1b.svg)](https://arxiv.org/abs/2608.14490) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Alexyskoutnev/TWIN-ARC-AGI-3)

- **Distilling Game Code World Model Generation into Lightweight Large Language Models**：研究结合监督训练与强化学习，让小模型编写 Python 游戏模拟器，并在 30 款游戏上检查程序结构和行为。 [![arXiv](https://img.shields.io/badge/arXiv-2605.24375-b31b1b.svg)](https://arxiv.org/abs/2605.24375)

- **GAVEL**：图模型记录动作前提、效果和对隐藏物体位置的推断，在执行前预测违规步骤，并在信息充分时修复计划。 [![arXiv](https://img.shields.io/badge/arXiv-2609.19315-b31b1b.svg)](https://arxiv.org/abs/2609.19315)

- **EMPIRIC**：智能体用程序为物理引擎补充缺失的力、约束和隐藏状态，主动选择实验检验预测，并在预测失败时修订程序。 [![arXiv](https://img.shields.io/badge/arXiv-2609.35047-b31b1b.svg)](https://arxiv.org/abs/2609.35047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://basisresearch.github.io/empiric/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BasisResearch/predicators)

- **SWoMo**：规则模拟器与场景图描述白内障手术中的器械运动及其与组织的交互，扩散模型负责渲染对应状态。 [![arXiv](https://img.shields.io/badge/arXiv-2605.16530-b31b1b.svg)](https://arxiv.org/abs/2605.16530)

- **An Enclosed Mode Is a Gauge Choice**：研究通过环形环境说明，可执行模型即使错误描述了无法到达的状态，也可能通过所有可达范围内的测试。 [![arXiv](https://img.shields.io/badge/arXiv-2608.28541-b31b1b.svg)](https://arxiv.org/abs/2608.28541)

- **An Omitted Mode Is a Rare Rule**：研究量化采样测试漏掉罕见事件的概率，并分析规划器如何利用可执行世界模型由此产生的误差。 [![arXiv](https://img.shields.io/badge/arXiv-2608.17956-b31b1b.svg)](https://arxiv.org/abs/2608.17956)

- **Why We Need World Models for AGI**：论文用一个案例说明如何从文字规则推断隐含的动态机制，并将规则编译成显式状态转移模拟器。 [![arXiv](https://img.shields.io/badge/arXiv-2605.23972-b31b1b.svg)](https://arxiv.org/abs/2605.23972)

- **Code World Models for Parameter Control in Evolutionary Algorithms**：模型编写 Python 程序预测优化器在不同变异强度下的行为，据此选择下一步参数。 [![arXiv](https://img.shields.io/badge/arXiv-2602.22260-b31b1b.svg)](https://arxiv.org/abs/2602.22260)

- **DR. WELL**：多个智能体协商角色分工，执行符号计划，并根据动作结果更新共享环境模型。 [![arXiv](https://img.shields.io/badge/arXiv-2511.04646-b31b1b.svg)](https://arxiv.org/abs/2511.04646)

- **ExoPredicator**：系统结合语言模型的提议与贝叶斯推断，学习描述物体随时间变化的因果过程，供机器人规划使用。 [![arXiv](https://img.shields.io/badge/arXiv-2509.26255-b31b1b.svg)](https://arxiv.org/abs/2509.26255) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BasisResearch/predicators)

- **Generating Symbolic World Models via Test-time Scaling of Large Language Models**：模型采样多个 PDDL 规划域，选出候选后逐项修订，让经典规划器能在所得模型上搜索。 [![arXiv](https://img.shields.io/badge/arXiv-2502.04728-b31b1b.svg)](https://arxiv.org/abs/2502.04728)

- **Leveraging Pre-trained Large Language Models to Construct and Utilize World Models**：大模型根据文字构建 PDDL 规划域，依据验证器或人的反馈修订后交给规划器。 [![arXiv](https://img.shields.io/badge/arXiv-2305.14909-b31b1b.svg)](https://arxiv.org/abs/2305.14909) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/GuanSuns/LLMs-World-Models-for-Planning)

- **LitchiCore**：复用物理求解器并补充缺失的动力学过程，为具体任务组装仿真环境。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40699-b31b1b.svg)](https://arxiv.org/abs/2612.40699) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Litchi-AI/LitchiCore)

- **Litchi**：根据任务选择仿真尺度，覆盖城市通行到精细接触。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38163-b31b1b.svg)](https://arxiv.org/abs/2612.38163)

<a id="edit-graph"></a>

## Code as Creator

- [⭐️] **VisProg**, Visual Programming: Compositional Visual Reasoning Without Training. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://prior.allenai.org/projects/visprog)

- [⭐️] **IEAP**, Image Editing As Programs with Diffusion Models. [![arXiv](https://img.shields.io/badge/arXiv-2506.04158-b31b1b.svg)](https://arxiv.org/abs/2506.04158) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/YujiaHu1109/IEAP)

- [⭐️] **EditDuet**: A Multi-Agent System for Video Non-Linear Editing. [![arXiv](https://img.shields.io/badge/arXiv-2509.10761-b31b1b.svg)](https://arxiv.org/abs/2509.10761) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mudtriangle.com/editduet)

- [⭐️] **VideoAgent**: All-in-One Framework for Video Understanding and Editing. [![arXiv](https://img.shields.io/badge/arXiv-2606.23327-b31b1b.svg)](https://arxiv.org/abs/2606.23327) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/HKUDS/VideoAgent)

- **CoSTA\***: Cost-Sensitive Toolpath Agent for Multi-turn Image Editing. [![arXiv](https://img.shields.io/badge/arXiv-2503.10613-b31b1b.svg)](https://arxiv.org/abs/2503.10613) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/tianyi-lab/CoSTAR)

- **FaSTA\***: Fast-Slow Toolpath Agent with Subroutine Mining for Efficient Multi-turn Image Editing. [![arXiv](https://img.shields.io/badge/arXiv-2506.20911-b31b1b.svg)](https://arxiv.org/abs/2506.20911) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/tianyi-lab/FaSTAR)

- **Lego-Edit**: A General Image Editing Framework with Model-Level Bricks and MLLM Builder. [![arXiv](https://img.shields.io/badge/arXiv-2509.12883-b31b1b.svg)](https://arxiv.org/abs/2509.12883) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/xiaomi-research/lego-edit)

- **CanvasAgent**: Enabling Complex Image Creation and Editing via Visual Tool Orchestration. [![arXiv](https://img.shields.io/badge/arXiv-2607.05465-b31b1b.svg)](https://arxiv.org/abs/2607.05465) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/GML-FMGroup/CanvasAgent)

- **IMAGAgent**: Orchestrating Multi-Turn Image Editing via Constraint-Aware Planning and Reflection. [![arXiv](https://img.shields.io/badge/arXiv-2603.29602-b31b1b.svg)](https://arxiv.org/abs/2603.29602) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/hackermmzz/IMAGAgent)

- **RefineCut**, Plans You Can Check: Verifier-Grounded Learning of an Open-Weight Planner for Executable Video-Editing. [![arXiv](https://img.shields.io/badge/arXiv-2608.25622-b31b1b.svg)](https://arxiv.org/abs/2608.25622) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/Lancelot-wy/RefineCut)

- **RAP**：把人工海报还原成带类型槽位的 HTML/CSS，再检索一份模板并填槽，生成新海报。RAP-150 留出 150 篇论文，用渲染结果对照。 [![arXiv](https://img.shields.io/badge/arXiv-2610.23230-b31b1b.svg)](https://arxiv.org/abs/2610.23230) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://reconstruct-a-poster.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/VincentHancoder/RAP)

- **Back2Struct**：从栅格示意图或图表恢复对象级 SVG/XML（文字、形状、拓扑、布局），奖励同时看可编译性、长度一致性和结构相似度。输出可以导入 PowerPoint 等工具。 [![arXiv](https://img.shields.io/badge/arXiv-2609.37016-b31b1b.svg)](https://arxiv.org/abs/2609.37016) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pengyu965.github.io/Back2Struct.github.io/)

- **ImageEye**：从用户编辑过的几张图合成一个神经符号 DSL 程序。裁剪、模糊等带条件的动作作用在由预训练感知模型和符号关系选出的物体上，一个程序就能处理整批图片；评测的 50 个任务里自动完成 48 个。 [![arXiv](https://img.shields.io/badge/arXiv-2304.03253-b31b1b.svg)](https://arxiv.org/abs/2304.03253) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/celestebarnaby/ImageEye)

- **SIRI**：用参数优化、剪枝和嫁接三种重写器，在测试时改进推断出的视觉程序。 [![arXiv](https://img.shields.io/badge/arXiv-2309.14972-b31b1b.svg)](https://arxiv.org/abs/2309.14972) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bardofcodes.github.io/coref/)

- **Learning to Edit Visual Programs**：网络预测一次局部编辑，让完整程序更接近视觉目标。相同搜索时间下，基于编辑的搜索优于只用一次性预测器。 [![arXiv](https://img.shields.io/badge/arXiv-2406.02383-b31b1b.svg)](https://arxiv.org/abs/2406.02383) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/VPI-Edit)

- **Motion Vectorization**：从动态图形视频恢复 SVG 运动程序，显式给出物体、运动和逐帧遮挡顺序（38 段网络视频平均 L2 RGB 误差 0.0086），再通过变换 API 编辑，比如把物体运动重新对齐到音乐节拍。 [![arXiv](https://img.shields.io/badge/arXiv-2309.14642-b31b1b.svg)](https://arxiv.org/abs/2309.14642)

- **Differentiable 3D CAD Programs**：用户直接拖动几何时，把修改映射回已有 CAD 程序的参数。 [![arXiv](https://img.shields.io/badge/arXiv-2110.01182-b31b1b.svg)](https://arxiv.org/abs/2110.01182)

- **ParSEL**：把对分割网格的语言请求转成参数化编辑程序，参数决定编辑幅度。 [![arXiv](https://img.shields.io/badge/arXiv-2405.20319-b31b1b.svg)](https://arxiv.org/abs/2405.20319) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bardofcodes.github.io/parsel/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BardOfCodes/parsel)

- **DeTikZify**：从草图和已有科学图合成 TikZ 程序，基于 MCTS 的推理不需额外训练就能继续改进输出。 [![arXiv](https://img.shields.io/badge/arXiv-2405.15306-b31b1b.svg)](https://arxiv.org/abs/2405.15306) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/potamides/DeTikZify)

- **StarVector**：从图像和文本生成 SVG 代码，用椭圆、多边形、文字等图元，而不只是路径曲线。 [![arXiv](https://img.shields.io/badge/arXiv-2312.11556-b31b1b.svg)](https://arxiv.org/abs/2312.11556) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://starvector.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/joanrod/star-vector)

- **RefineSVG**：先渲染初版 SVG，与目标图对比，把残差图反馈回去再修正一步。 [![arXiv](https://img.shields.io/badge/arXiv-2607.27699-b31b1b.svg)](https://arxiv.org/abs/2607.27699)

- **ShapeMOD**：在 3D 形状程序数据集上发现宏操作；用户研究中，这些宏让交互式形状编辑更高效。 [![arXiv](https://img.shields.io/badge/arXiv-2104.06392-b31b1b.svg)](https://arxiv.org/abs/2104.06392) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/ShapeMOD)

- **ShapeCoder**：同时发现抽象函数和使用这些函数的程序，重写后的程序暴露更少的自由参数。 [![arXiv](https://img.shields.io/badge/arXiv-2305.05661-b31b1b.svg)](https://arxiv.org/abs/2305.05661) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/ShapeCoder)

- **MaLiang-Harness**：这是生成框架，不是编辑器。视觉程序、构建历史和验证共用一个修订引用；恢复早先内容会生成一个新修订，必须通过验证才算完成。 [![arXiv](https://img.shields.io/badge/arXiv-2609.34309-b31b1b.svg)](https://arxiv.org/abs/2609.34309)

- **WebWorld**：智能体把视觉反馈转为可测试的交互要求，在浏览器中重新执行网页代码，保留满足要求且未破坏原有功能的修改。 [![arXiv](https://img.shields.io/badge/arXiv-2608.30530-b31b1b.svg)](https://arxiv.org/abs/2608.30530)

- **ControlLLM**：系统搜索工具依赖图，执行选中的调用路径来处理图像、音频或视频。 [![arXiv](https://img.shields.io/badge/arXiv-2310.17796-b31b1b.svg)](https://arxiv.org/abs/2310.17796) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenGVLab/ControlLLM)

- **InvDSP**：生成可编辑的信号处理图，再通过独立的优化循环调整参数。 [![arXiv](https://img.shields.io/badge/arXiv-2612.38842-b31b1b.svg)](https://arxiv.org/abs/2612.38842) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zmk5566/InvDSP)

- **CodeV**：根据执行反馈修改时空代理程序，再用扩散模型渲染视频。 [![arXiv](https://img.shields.io/badge/arXiv-2612.07890-b31b1b.svg)](https://arxiv.org/abs/2612.07890)

- **PCBRouteAgent**：生成布线顺序、走线区域和换层指令，交由 PCB 详细布线器执行。 [![arXiv](https://img.shields.io/badge/arXiv-2611.08175-b31b1b.svg)](https://arxiv.org/abs/2611.08175) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chip-ai-agent/PCBRouteAgent)

## Benchmark

### 策略程序

agent 写出、跑通或修改机器人控制或学习程序。

- [⭐️] **RLE-Bench**: A Qualifying Exam for Coding Agents as Robot Learning Engineers. [![arXiv](https://img.shields.io/badge/arXiv-2609.34210-b31b1b.svg)](https://arxiv.org/abs/2609.34210) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rle-bench.github.io/)

- **CodeActionBench**：25 个仿真双臂任务，agent 对着机器人 API 写代码、跑代码、改代码，用 RGB 和标定几何，不用深度图或特权状态。 [![arXiv](https://img.shields.io/badge/arXiv-2609.33807-b31b1b.svg)](https://arxiv.org/abs/2609.33807) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://codeactionbench.org/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lyhkk/CodeActionBench)

- **LIBERO-Agent**：通用 agent 自己选观测、发原生机器人命令；评测拆成感知、短程执行和长程操作。 [![arXiv](https://img.shields.io/badge/arXiv-2609.39507-b31b1b.svg)](https://arxiv.org/abs/2609.39507) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/dzj441/Libero-Agent)

- **RoboQuest**：10 个仿真厨房移动操作任务，通用 agent 通过工具调用发机器人命令，要先搜索、检查或测试物体找到隐藏信息，再按 SUBMIT 提交。Astra 在 5 个前沿 agent 里排第一（成功率 23.2%）。 [![arXiv](https://img.shields.io/badge/arXiv-2610.10388-b31b1b.svg)](https://arxiv.org/abs/2610.10388) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://declare-lab.github.io/RoboQuest/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/declare-lab/RoboQuest)

- **AA-Robotics v0.1**：真机 Hiwonder NexArm 上 8 个桌面任务。coding agent 在隔离容器里通过 HTTP API 和四路相机控制机械臂，人按终态打分。GPT-6 Astra 69.4，五个模型里第一。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://artificialanalysis.ai/articles/aa-robotics)

- **SEAR**：评测 code-as-policy、实时 agent 控制和 agent 主导的 VLA 研究，通过对照区分持久技能记忆与额外重试预算。 [![arXiv](https://img.shields.io/badge/arXiv-2610.18792-b31b1b.svg)](https://arxiv.org/abs/2610.18792) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sear.bot/)

- **PhysRSI-Eval**：用 18 个仿真任务评测技能、工具、策略代码与笔记的持续修订，分别记录初始能力、获得收益的时间、最终分数、预算和恢复情况。 [![arXiv](https://img.shields.io/badge/arXiv-2610.26848-b31b1b.svg)](https://arxiv.org/abs/2610.26848) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physrsi-eval.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysRSI-Eval/PhysRSI-Eval-code)

- **EmbodiedSkillBench**：在 100 个带扰动的 LIBERO-Pro 任务上，比较原生控制、纯技能执行，以及 agent 选择、调用或修改技能的方式，记录成功率和成本。 [![arXiv](https://img.shields.io/badge/arXiv-2610.16238-b31b1b.svg)](https://arxiv.org/abs/2610.16238) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HanZhi306/EmbodiedSkill-Bench)

- **Embodied First Exam (EFE)**：冻结多个 benchmark 的机器人任务，要求 agent 用可执行程序作答，再在独立 sandbox 中验证程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.12177-b31b1b.svg)](https://arxiv.org/abs/2611.12177) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.embodied-first-exam.ai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mll-lab-nu/embodied-first-exam)

- **OpenCaP**：在 CaP-X 上审计 21 个开放权重模型，比较特权状态和传感器输入下的代码策略表现。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02930-b31b1b.svg)](https://arxiv.org/abs/2612.02930) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://forall-labs.github.io/OpenCaP/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/forall-labs/OpenCaP)

- **Body-of-Thought**：通过 BoTBench 和 BoTSys 检验 coding agent 如何使用全身控制接口，并根据真机反馈调整程序。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37604-b31b1b.svg)](https://arxiv.org/abs/2612.37604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaraxxus-me.github.io/BoTBench/)

- **RoboBuilder**：评测 coding agent 能否利用标准组件和定制打印部件联合设计机器人硬件与控制程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.23855-b31b1b.svg)](https://arxiv.org/abs/2611.23855) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ghadinehme.com/robobuilder.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ghadinehme/RoboBuilder)

- **RoboARC**：在刚性与柔性材料上评测受空间约束的操作，比较特权信息与标准观测两种设置。 [![arXiv](https://img.shields.io/badge/arXiv-2611.33390-b31b1b.svg)](https://arxiv.org/abs/2611.33390) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboarc.embodied-first-exam.ai) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mll-lab-nu/RoboARC)

- **RoboNemesis**：测试 agent 检查机器人程序及其执行轨迹，构造满足任务要求且能暴露隐含假设的测试实例。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35259-b31b1b.svg)](https://arxiv.org/abs/2612.35259) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/agentic-robot-intelligence-lab/projects/robneme/)

- **Robot Daily Exam**：在六种工作场所中连续模拟十个工作日，检验 agent 能否将用户反馈转成可复用的工作笔记和控制代码。 [![arXiv](https://img.shields.io/badge/arXiv-2612.15352-b31b1b.svg)](https://arxiv.org/abs/2612.15352) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.robot-daily-exam.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tapeo-ai/robot-daily-exam)

- **RoboRSIBench**：通过 30 个任务组成的技能依赖图，区分代码、技能和记忆修改带来的跨任务迁移与重复练习收益。 [![arXiv](https://img.shields.io/badge/arXiv-2612.25122-b31b1b.svg)](https://arxiv.org/abs/2612.25122) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scalelab-evolve.github.io/roborsibench.github.io/)

- **RUA-Arena**：练习结束后冻结执行框架，测试其在场景、物体、规则、指令和机器人本体变化下的迁移能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.37516-b31b1b.svg)](https://arxiv.org/abs/2612.37516) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xwzhang221.github.io/RUA-Arena/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xwzhang221/RUA-Arena)

- **AgentRoboCritic**：评判模型对照策略声明的意图和每步动作结果，在 12 个操作基准中定位失败环节。 [![arXiv](https://img.shields.io/badge/arXiv-2611.26613-b31b1b.svg)](https://arxiv.org/abs/2611.26613) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://adu2021.github.io/blog/AgentRoboCritic/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cxcscmu/AgentRoboCritic)

- **GPT-6-Astra on EBench**：研究在相同观测条件下比较直接输出路径点和额外允许调用 VLA 或世界动作模型两种控制方式。 [![arXiv](https://img.shields.io/badge/arXiv-2610.35832-b31b1b.svg)](https://arxiv.org/abs/2610.35832) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sage-physicalai.github.io/EBench-Astra-Tech-Report/)

- **GPT-GEAR**：研究考察深度信息、示范和触觉反馈对多模态模型闭环操作的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2610.28259-b31b1b.svg)](https://arxiv.org/abs/2610.28259) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://6uooon9.github.io/GPT-GEAR/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/6UOOON9/GPT-GEAR)

- **CaP-Safe**：基准评估机器人程序在仿真开发阶段和脱离编程智能体独立运行时的安全性。 [![arXiv](https://img.shields.io/badge/arXiv-2612.13899-b31b1b.svg)](https://arxiv.org/abs/2612.13899)

- **LEAF**：基准设置隐藏陷阱，区分智能体能否在单次尝试中发现并修复错误，以及能否从此前失败中学习。 [![arXiv](https://img.shields.io/badge/arXiv-2611.36670-b31b1b.svg)](https://arxiv.org/abs/2611.36670) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://peter-cuhk.github.io/LEAF/)

- **RUIBench**：基准在相同感知和控制条件下比较 13 种机器人使用接口，测量动作表示对表现的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31115-b31b1b.svg)](https://arxiv.org/abs/2611.31115) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/RUIBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/RUIBench)

- **RoboMite**：基准比较程序策略与学习策略在多轮关联任务中的表现，后续任务需要利用此前交互获取的信息。 [![arXiv](https://img.shields.io/badge/arXiv-2611.37041-b31b1b.svg)](https://arxiv.org/abs/2611.37041)

- **ArmedAgent**：基准评估编程智能体同时访问数字资源并控制机械臂时应对安全风险的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2611.11438-b31b1b.svg)](https://arxiv.org/abs/2611.11438) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ymsun2020.github.io/CodingAgentEmbodiedSafety/)

- **VABAR**：基准通过齿轮啮合、线缆布置等六类自动化任务，检验智能体如何针对任务变化调整操作程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.06881-b31b1b.svg)](https://arxiv.org/abs/2611.06881) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://berkeleyautomation.github.io/vabar-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BerkeleyAutomation/VABAR)

- **BiGym 2.0**：基准在相同机载观测和全身控制器条件下比较编程智能体与学习策略。 [![arXiv](https://img.shields.io/badge/arXiv-2610.07594-b31b1b.svg)](https://arxiv.org/abs/2610.07594) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bigym2.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/swirl-uk/BiGym2)

- **RobotWorld**：基准通过 84 项从操作到飞行控制的任务评测机器人接口，为每项任务规定交互预算并运行成功条件检查程序。 [![arXiv](https://img.shields.io/badge/arXiv-2610.10409-b31b1b.svg)](https://arxiv.org/abs/2610.10409) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotworldai.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robotworldai/robotworld)

- **ARC-AGI-3D**：成对指令在相同初始条件下改变目标的抽象程度，智能体可调用高层动作或直接控制仿真机器人。 [![arXiv](https://img.shields.io/badge/arXiv-2612.28817-b31b1b.svg)](https://arxiv.org/abs/2612.28817) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.cardinal-agi.com/benchmark/arc-agi-3d) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Tulirous/ARC-AGI-3D)

- **starRoboEval**：独立服务运行 14 个仿真基准并评估动作，智能体根据任务指令、相机图像和机器人状态发出控制命令。 [![arXiv](https://img.shields.io/badge/arXiv-2612.17522-b31b1b.svg)](https://arxiv.org/abs/2612.17522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://starvla.github.io/blogs/starRoboEval/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/starVLA/starRoboEval)

- **Flex-RSI**：在固定预算内，一个智能体修改解法，另一个改进执行框架，最终通过隐藏测试评估视觉和机器人任务表现。 [![arXiv](https://img.shields.io/badge/arXiv-2611.08946-b31b1b.svg)](https://arxiv.org/abs/2611.08946) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://flex-rsi.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/flex-rsi/rsi-bench)

- **CodeBotler and RoboEval**：CodeBotler 用嵌入式领域专用语言编写服务机器人程序，RoboEval 检查这些程序能否完成指定任务。 [![arXiv](https://img.shields.io/badge/arXiv-2311.11183-b31b1b.svg)](https://arxiv.org/abs/2311.11183) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://amrl.cs.utexas.edu/codebotler/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ut-amrl/codebotler)

- **Embodied Agent Interface**：基准分别测试目标解释、子目标分解、动作排序和状态转移建模，以定位规划错误发生的环节。 [![arXiv](https://img.shields.io/badge/arXiv-2410.07166-b31b1b.svg)](https://arxiv.org/abs/2410.07166) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodied-agent-interface.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/embodied-agent-interface/embodied-agent-interface)

- **LoTa-Bench**：基准在 AI2-THOR 和 VirtualHome 中执行家庭任务计划，比较语言模型规划器。 [![arXiv](https://img.shields.io/badge/arXiv-2402.08178-b31b1b.svg)](https://arxiv.org/abs/2402.08178) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://choi-jaewoo.github.io/LoTa-Bench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lbaa2022/LLMTaskPlanning)

- **EmbodiedBench**：基准比较多模态智能体的高层规划与底层执行能力，涵盖视觉导航和操作。 [![arXiv](https://img.shields.io/badge/arXiv-2502.09560-b31b1b.svg)](https://arxiv.org/abs/2502.09560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodiedbench.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EmbodiedBench/EmbodiedBench)

- **SafeGen-LLM**：作者构建带显式安全约束的 PDDL3 基准，测试机器人规划器能否满足此前未见的限制条件。 [![arXiv](https://img.shields.io/badge/arXiv-2602.24235-b31b1b.svg)](https://arxiv.org/abs/2602.24235)

- **From Reasoning to Action on LIBERO-10**：研究评测模型能否根据图像和机器人状态，通过结构化工具调用发出位姿和夹爪指令。 [![arXiv](https://img.shields.io/badge/arXiv-2610.30051-b31b1b.svg)](https://arxiv.org/abs/2610.30051) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://irvlutd.github.io/LLM-LIBERO/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/IRVLUTD/LLM_LIBERO)

- **Masonry Dojo**：评测语言模型如何根据观测和指令在仿真中砌砖。 [![arXiv](https://img.shields.io/badge/arXiv-2612.42551-b31b1b.svg)](https://arxiv.org/abs/2612.42551) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://choikichang.github.io/masonry-dojo/)

- **WEDex**：评测前沿模型控制两只真实灵巧手协同操作的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40532-b31b1b.svg)](https://arxiv.org/abs/2612.40532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldengine.ai/wedex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/worldEngineDev/WEDex-Harness)

- **SkydivetoLab**：比较标签指令与屏幕点击两种实验室机器人控制方式。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40507-b31b1b.svg)](https://arxiv.org/abs/2612.40507) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://haochengwang23.github.io/SkydivetoLab/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SII-ESILab/SkydivetoLab)

- **LabAtlas**：通过八个学科的 45 个仿真实验评测智能体操作仪器和开展实验的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35038-b31b1b.svg)](https://arxiv.org/abs/2612.35038)

- **CoMeBench**：将技能契约组合成任务图，区分人形机器人操作中的记忆错误和执行失败。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36576-b31b1b.svg)](https://arxiv.org/abs/2612.36576) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ltjcherry.github.io/comebench/)

- **RoamBench**：在 90 个重建场景中评测智能体提交可通行路线及依据自身记录重访地点的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.36406-b31b1b.svg)](https://arxiv.org/abs/2612.36406) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zyt-aim.github.io/ZYT-RoamBench)

- **RoboRookie**：评测智能体通过六自由度接口搜寻隐藏物体并自主决定何时停止的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.26252-b31b1b.svg)](https://arxiv.org/abs/2612.26252) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Elvin-yk/RoboRookie)

- **ThinkTime-Bench**：模型推理时仿真继续运行，用于衡量推理延迟对具身决策的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2612.48092-b31b1b.svg)](https://arxiv.org/abs/2612.48092)

- **RG-VLN**：改变导航请求的详细程度，评测智能体能否依据观测引导导航策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47997-b31b1b.svg)](https://arxiv.org/abs/2612.47997)

- **RoboMurphy**：对照设置有无连环障碍的操作任务，评测机器人使用智能体通过底层工具调用恢复执行的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47970-b31b1b.svg)](https://arxiv.org/abs/2612.47970)

### 世界程序

agent 写出可执行的场景、CAD 或物理程序，再交给渲染器或仿真器去跑。

- [⭐️] **PhysCodeGym**：156 个任务，coding agent 把参考视频重建成可执行的 Blender 程序。评分同时看渲染结果和场景里的物理行为，包括反事实干预。配 Codex 时，GPT-6 Astra 总分 0.663 排第一。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShaoShuai0605/PhysCodeGym) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/ShaoShuai0605/PhysCodeGym)

- **4DCodeBench**：agent 写可执行代码，从 200 段视频重建动态场景。Astra Max 在 18 个 agent 里总分 0.79 排第一，动态项领先 31%。 [![arXiv](https://img.shields.io/badge/arXiv-2610.03715-b31b1b.svg)](https://arxiv.org/abs/2610.03715) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://4dcodebench.com/)

- **Video2World**：189 段具身视频拆成 222 个任务，coding agent 重建可交互仿真世界。Astra 在 9 个 agent 里排第 2（V2WScore 43.55，成功率 10.7%），几何最准，但仍远低于人工辅助参考。 [![arXiv](https://img.shields.io/badge/arXiv-2610.04432-b31b1b.svg)](https://arxiv.org/abs/2610.04432) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aetherlabsai.github.io/Video2World/)

- **BVB**：agent 把每段视频重建成 Blender 程序，再在这份程序上回答时空问题。论文选出的前沿配置里，Astra high 总分 70.07，51 个里排第一。2026-10-14 的实时榜有 63 个配置，Astra xhigh 为 73.82，排第一。 [![arXiv](https://img.shields.io/badge/arXiv-2609.15478-b31b1b.svg)](https://arxiv.org/abs/2609.15478) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yunlong10/BVB) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/#3d-cad-and-spatial)

- **WorldCoder-Bench**: Evaluating Executable Three.js Worlds. [![arXiv](https://img.shields.io/badge/arXiv-2606.01869-b31b1b.svg)](https://arxiv.org/abs/2606.01869)

- **CodeVideoBench**：22 个可编辑 Three.js 案例，测可控视频，覆盖游戏、场景编辑、物理和 3D/4D 重建。配 MiniMax-H3 时，Code Video Model 在 QwenVL-3.8-27B、GPT-5.6、GPT-6 下总分 85.2 / 82.1 / 85.8，VACE 为 74.3 / 73.1 / 80.6。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/code-video-model/CodeVideoBench) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/code-video-model/CodeVideoModel)

- **3JSBench**：100 个短的文本到 Three.js 任务，生成请求和几何都可以检查。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/GeneralContext/3jsbench)

- **BenchCAD**：多视图渲染写成 CadQuery，用体素 IoU 打分。带工具时，报告里 Astra 为 95.9%。2026-11-03 的报告将 BenchCAD 2.0 的覆盖扩展到零件与装配重建，以及 PCB 连接识别。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/#3d-cad-and-spatial) [![Report](https://img.shields.io/badge/Report-Link-blue)](https://openai.com/index/accelerating-engineering-for-the-physical-world/)

- **Moonlake 3D Agent**：面向仿真可用资产的评测，22 项指标加 Isaac Sim 交互测试；报告排名分 65.2，Astra 为 47.0。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://moonlakeai.com/blog/evaluating-3d-agent)

- **BuildingBench**：coding agent 把公共建筑的四张照片做成一份带贴图的 glTF。2026-10-14 榜上，Codex CLI ultra 为 0.843 ± 0.014，32 个里第三。Claude Opus 5.5（max）以 0.868 排第一。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://enactra.ai/buildingbench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/enactra-ai/building-bench)

- **threejseval**：16 个固定的 Three.js 场景提示。人在未标名字的场景之间投票。Astra medium 的 Elo 为 1884 ± 105，36 个里第 4。Claude Opus 5.5 High 以 2071 排第一。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://threejseval.com/ranking)

- **MineBench**：模型对着一个很小的体素 API（`block`、`box`、`line`）写 JavaScript，再由人投票。Astra Pro 为 2259 ± 16.7，74 个里第 2。Gemini 4 Argon 以 2269 排第一，两者区间重叠。作者不把它叫 benchmark。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://minebench.ai/leaderboard) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Ammaar-Alam/minebench)

- **BlenderWorld**：223 个任务。agent 根据文字、图片或视频参考，交回可编辑的 Blender 工程，用 2,651 条二元标准打分。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://blenderworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/QwenLM/BlenderWorld)

- **LegoBench**：coding agent 根据说明书、成品照片或实车照片，把积木模型重建成 LDraw。评分看结构匹配和外观。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://unifiedsense.com/blog/legobench)

- **WorldBench**：一个提示要求做一座有十个生态区、河流、天气和季节的体素浮岛。模型必须交回一个能独立运行的 Three.js HTML 文件，按程序跑起来的结果打分。 [![arXiv](https://img.shields.io/badge/arXiv-2610.10622-b31b1b.svg)](https://arxiv.org/abs/2610.10622) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldbench.krishbakshi.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/KrishBakshi/worldbench)

- **RIFT**：在三种仿真器中评测 agent 从单张图像重建交互场景的能力，检查外观、结构、交互及能否从代码重新构建。 [![arXiv](https://img.shields.io/badge/arXiv-2611.41314-b31b1b.svg)](https://arxiv.org/abs/2611.41314) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rift-team.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JunhaoWu7/RIFT)

- **Real2SimLab**：提供统一评测流程，跨基准比较从场景记录重建的仿真程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.34849-b31b1b.svg)](https://arxiv.org/abs/2611.34849) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real2simhub.github.io/Real2SimLab/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Real2SimHub/Real2SimLab)

- **BrickBench**：基准检查根据文字生成的乐高设计能否实际搭建，以及是否符合设计要求。 [![arXiv](https://img.shields.io/badge/arXiv-2610.12452-b31b1b.svg)](https://arxiv.org/abs/2610.12452) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kulits/BrickAgent)

- **CraftBench-UE**：基准通过 70 项虚幻引擎任务检查代码、资产和运行时行为。 [![arXiv](https://img.shields.io/badge/arXiv-2609.23142-b31b1b.svg)](https://arxiv.org/abs/2609.23142) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ramenvr/craftbench-ue)

- **3DHarnessBench**：基准改变可用的参考视角和 Blender 工具，测量两者对 Blender Python 重建结果的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2609.06535-b31b1b.svg)](https://arxiv.org/abs/2609.06535) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://llada60.github.io/3DHarnessBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/llada60/3DHarnessBench)

- **GameCraft-Bench**：基准在游戏引擎中运行生成的游戏，通过重放示范和逐项评分检查玩法。 [![arXiv](https://img.shields.io/badge/arXiv-2606.17861-b31b1b.svg)](https://arxiv.org/abs/2606.17861) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tongxuluo.github.io/gamecraft-bench-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FreedomIntelligence/gamecraft-bench)

- **3DSceneBench**：基准通过隐藏交互测试，检查 49 个生成房间中的物体能否支持经人工验证的参考场景中的任务。 [![arXiv](https://img.shields.io/badge/arXiv-2612.25847-b31b1b.svg)](https://arxiv.org/abs/2612.25847) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pranalabs.github.io/3DSceneBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PranaLabs/3DSceneBench)

- **RoboSimReady**：基准分别评测重建保真度，以及仿真中的关节运动、抓取和示范重放。 [![arXiv](https://img.shields.io/badge/arXiv-2612.00957-b31b1b.svg)](https://arxiv.org/abs/2612.00957) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboSimReady/code)

- **BlenderArena**：基准通过 202 项物体、场景和关节角色任务，对 Blender 最终交付物的结构、外观和可用性分别评分。 [![arXiv](https://img.shields.io/badge/arXiv-2612.19785-b31b1b.svg)](https://arxiv.org/abs/2612.19785) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SeeleAI/BlenderArena)

- **Text2World**：基准通过实际执行检查语言模型能否将规划域描述转为可用的 PDDL 世界模型。 [![arXiv](https://img.shields.io/badge/arXiv-2502.13092-b31b1b.svg)](https://arxiv.org/abs/2502.13092) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Aaron617/text2world)

- **Code2Object**：评测从单视图或多视图编写代码重建三维物体的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.39734-b31b1b.svg)](https://arxiv.org/abs/2612.39734) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://larryshaw0079.github.io/code2object/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/larryshaw0079/code2object)

- **4DCodeArena**：用 158 个任务评测从图像或视频开头重建可执行动态场景的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.22564-b31b1b.svg)](https://arxiv.org/abs/2612.22564)

- **ScanRepair**：在八个真实场景中评测智能体利用几何和视觉反馈补全激光雷达缺失表面的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10299-b31b1b.svg)](https://arxiv.org/abs/2612.10299) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chjx395.github.io/ScanRepair/)

### 编辑程序

面向图表、SVG 图形、幻灯片等结构化图像的编辑评测，源程序或结构可以提供精确的参照。

- **StructBench**：评测图表、示意图等结构化图像的生成和编辑，用问答打分。即使在真值图上，这套指标起初也只有约 80%，把答错的问题改写后才超过 95%。 [![arXiv](https://img.shields.io/badge/arXiv-2510.05091-b31b1b.svg)](https://arxiv.org/abs/2510.05091) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://structvisuals.github.io)

- **ChartSync**：级联图表编辑 benchmark。GPT-5.5 流水线先从图表图片还原绘图代码，改代码后重新渲染，OCR F1 最高（88.76），但评判的背景保真度只有 37.44，Nano Banana Pro 为 89.60。 [![arXiv](https://img.shields.io/badge/arXiv-2607.10301-b31b1b.svg)](https://arxiv.org/abs/2607.10301)

- **VeriEdit-Bench**：对 SVG 图形、图表、网页界面和幻灯片的源码做受控编辑，编译出精确的目标图像和像素级编辑掩码。原图不改时，保持度得 100，保真度、定位和幅度都得 0。 [![arXiv](https://img.shields.io/badge/arXiv-2610.04381-b31b1b.svg)](https://arxiv.org/abs/2610.04381)

- **WebGen-Bench**：基准运行功能测试，检查根据指令生成的网站能否完成指定交互。 [![arXiv](https://img.shields.io/badge/arXiv-2505.03733-b31b1b.svg)](https://arxiv.org/abs/2505.03733) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mnluzimu/WebGen-Bench)

- **VS-Code Bench**：评测智能体通过 SVG、Pillow 和 Blender 编程解决视觉问题的能力。 [![arXiv](https://img.shields.io/badge/arXiv-2612.34255-b31b1b.svg)](https://arxiv.org/abs/2612.34255) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Zed-deZ/VS-Code-Bench)

- **FrontierAnimation**：评测智能体通过反复编程和渲染生成的可编辑二维与三维动画。 [![arXiv](https://img.shields.io/badge/arXiv-2612.33372-b31b1b.svg)](https://arxiv.org/abs/2612.33372)

- **FrontierCutBench**：评测要求智能体交付可编辑工程的专业视频剪辑任务。 [![arXiv](https://img.shields.io/badge/arXiv-2612.29424-b31b1b.svg)](https://arxiv.org/abs/2612.29424) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/frontiercutbench)

- **PrevisWorld**：将三维预演程序与最终视频渲染器分开评测。 [![arXiv](https://img.shields.io/badge/arXiv-2612.02018-b31b1b.svg)](https://arxiv.org/abs/2612.02018) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://previsworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PrevisWorld/PrevisWorld)

### 机器人评测基础设施

这些工作评测的是广义机器人策略，包括学习策略、程序接口和命令接口。它们是 policy-evaluation infrastructure，不是代码生成 benchmark。

- **XPolicyLab**: A Unified Standard and Open Ecosystem for Robot Policy Evaluation and Deployment. [![arXiv](https://img.shields.io/badge/arXiv-2608.09892-b31b1b.svg)](https://arxiv.org/abs/2608.09892) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/XPolicyLab/XPolicyLab)

- **RoboDojo**: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies. [![arXiv](https://img.shields.io/badge/arXiv-2607.04434-b31b1b.svg)](https://arxiv.org/abs/2607.04434) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robodojo-benchmark/RoboDojo)

- **HumanCLAW**: Can Vision-Language Models Act Through a Body? 用 harness 把 VLM 决策转成全身动作生成器调用，测试 VLM 能否通过身体行动。 [![arXiv](https://img.shields.io/badge/arXiv-2607.27180-b31b1b.svg)](https://arxiv.org/abs/2607.27180)

- **Robo Use Leaderboard**：汇总已发表试验里 agent harness 和 VLA 策略的成功率，带 95% Wilson 区间。每个任务对每个模型和 harness 只计一次。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robouse.ai/hub/leaderboard/)

- **RoboColosseum**：统一策略服务与盲化配对试验，在不同机器人形态和分布式真机上，用共同评测协议比较前沿 agent 与学习策略。 [![arXiv](https://img.shields.io/badge/arXiv-2611.02497-b31b1b.svg)](https://arxiv.org/abs/2611.02497) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboColosseum/robocolosseum-client)

- **RoboRisk / LEASH**：在仿真和真机任务中评测安全性，并用统一的安全策略检查任务、动作和不可逆操作。 [![arXiv](https://img.shields.io/badge/arXiv-2611.14115-b31b1b.svg)](https://arxiv.org/abs/2611.14115) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhuqinfeng1999.github.io/LEASH) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zhuqinfeng1999/LEASH)

- **RoboUniverse-10K**：从视频构建可复位的物理环境，留出 500 个经验证的任务，在隐藏特权状态与评分逻辑的条件下评测零样本执行。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31002-b31b1b.svg)](https://arxiv.org/abs/2611.31002) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/robo-universe/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Einsia/RoboUniverse-10K)

- **RoboLiveMem**：在模型思考时分别暂停和持续运行仿真环境，用同一组记忆任务测量观测过时的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2611.30047-b31b1b.svg)](https://arxiv.org/abs/2611.30047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robolivemem.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboLiveMem/RoboLiveMem)

- **e2RUA**：在 24 个双臂任务的执行过程中穿插视觉问答，区分任务理解与实际控制之间的差距。 [![arXiv](https://img.shields.io/badge/arXiv-2612.10501-b31b1b.svg)](https://arxiv.org/abs/2612.10501) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bbbbhua1.github.io/e2RUA-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboquiz/roboquiz)

- **RUABench**：在 73 种动态操作设置下比较四种计时模式，测量推理延迟对执行的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2612.25287-b31b1b.svg)](https://arxiv.org/abs/2612.25287) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ruabench.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RUABench)

- **RobotArena∞ 360**：系统把任务描述编译成确定性评分程序，根据仿真器状态逐项检查物理目标是否达成。 [![arXiv](https://img.shields.io/badge/arXiv-2612.15479-b31b1b.svg)](https://arxiv.org/abs/2612.15479)

- **Humanoid World**：评测结合 50 个重建空间和编程智能体生成的 1,000 件资产，逐阶段检查示范中的物理目标是否达成。 [![arXiv](https://img.shields.io/badge/arXiv-2612.11498-b31b1b.svg)](https://arxiv.org/abs/2612.11498)

- **Alloy**：编程智能体通过 MCP 调用物理工具。引擎按材料选择求解器，并报告仿真状态，帮助区分物理求解失败与策略失败。 [![arXiv](https://img.shields.io/badge/arXiv-2611.16312-b31b1b.svg)](https://arxiv.org/abs/2611.16312) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alloy.argonrobotics.ai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/argonrobotics-ai/alloy)

- **Embodied-BenchForge**：智能体把带类型的技能组合成生成具身基准的工作流，通过依赖图追踪检查失败后需要修复的产物。 [![arXiv](https://img.shields.io/badge/arXiv-2609.13082-b31b1b.svg)](https://arxiv.org/abs/2609.13082)

- **γ-Scape**：平台让智能体在持续运行的仿真环境中组合运动工具和学习技能，完成导航与操作，并记录每次动作的后果。 [![arXiv](https://img.shields.io/badge/arXiv-2611.27306-b31b1b.svg)](https://arxiv.org/abs/2611.27306)

- **ToyBlocks**：一份符号化任务规约同时驱动积木接触操作的示范生成、策略训练和评测。 [![arXiv](https://img.shields.io/badge/arXiv-2612.27334-b31b1b.svg)](https://arxiv.org/abs/2612.27334) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://allenai.github.io/ToyBlocks/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/allenai/ToyBlocks)

- **InteractionGym**：将模型推理时间与仿真动作时间分开计量，用于闭环智能体评测。 [![arXiv](https://img.shields.io/badge/arXiv-2612.40251-b31b1b.svg)](https://arxiv.org/abs/2612.40251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yinhongliu.com/InteractionGym/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/williamLyh/InteractionGym)

- **Project MoMaInf**：从场景交互构建移动操作测试，在不同布局中回放技能。 [![arXiv](https://img.shields.io/badge/arXiv-2612.35350-b31b1b.svg)](https://arxiv.org/abs/2612.35350)

- **Interject**：从同一状态出发，在同一时限内对比干预与继续执行，衡量干预本身的效果。 [![arXiv](https://img.shields.io/badge/arXiv-2612.48327-b31b1b.svg)](https://arxiv.org/abs/2612.48327) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://modaxiansheng.github.io/Interject-Project/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/modaxiansheng/Interject)

- **OpenMotion**：统一控制器的输入输出接口，从相同初始状态比较足式机器人控制器。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47947-b31b1b.svg)](https://arxiv.org/abs/2612.47947) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Philip-Niu/OpenMotion)

- **TOWER**：配对真实与仿真双臂任务，衡量持续接触过程中的阶段进展和扰动。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47800-b31b1b.svg)](https://arxiv.org/abs/2612.47800) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tower-benchmark.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tower-benchmark/TOWER)

- **AirDive**：从相同起点对比有无纠正的执行结果，判断干预在何种条件下对各策略有效。 [![arXiv](https://img.shields.io/badge/arXiv-2612.47757-b31b1b.svg)](https://arxiv.org/abs/2612.47757) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://modaxiansheng.github.io/AirDive/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/modaxiansheng/AirDive)

- **BAAI REAL**：覆盖具身推理、世界模型、仿真与真实操作，同时评估可靠性和部署成本。 [![arXiv](https://img.shields.io/badge/arXiv-2612.46224-b31b1b.svg)](https://arxiv.org/abs/2612.46224)

## 综述与经验

- **World Models for Embodied Intelligence: From Plausible to Controllable to Actionable**：按预测是否合理、干预是否可控、决策是否因此变好，综述具身世界模型。给可执行和可编程世界模型提供背景，但不要求把代码当中间表示。 [![arXiv](https://img.shields.io/badge/arXiv-2609.16697-b31b1b.svg)](https://arxiv.org/abs/2609.16697)

- **Robot-Use Agents**（Phillip Isola）：关于通用 agent 通过传感器和执行器 API 使用机器人的视角文章。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://web.mit.edu/phillipi/www/writing/robot-use-agents.html)

- **Goosebumps**（Ken Goldberg）：coding agent 可以离线编写、测试和修改模块化机器人程序，处在基于模型的工程和机器人学习之间。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Ken_Goldberg/status/2100986412762087909)

- **Multimodal Embodied Agents: A Unified Capability-centric Perspective from Computer-Use to Robot-Use**：把电脑使用和机器人使用收成感知、预期、规划、行动、验证。范围比 code-as-IR 方法更宽。 [![arXiv](https://img.shields.io/badge/arXiv-2610.30108-b31b1b.svg)](https://arxiv.org/abs/2610.30108) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/Awesome-Multimodal-Embodied-Agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/Awesome-Multimodal-Embodied-Agent)

- **Weights or Skills?** A Survey of Robot-Learning Techniques: from Action-Predicting Weights to Robots that Write their Own Skills：梳理 action-predicting frozen weights 和可执行 robot skills 这两条路线。 [![arXiv](https://img.shields.io/badge/arXiv-2608.01851-b31b1b.svg)](https://arxiv.org/abs/2608.01851)

- **Code as Agent Harness**：讨论可执行、可验证、带状态的 agent harness 设计，重点是 agent 写代码并运行代码的系统边界。 [![arXiv](https://img.shields.io/badge/arXiv-2605.18747-b31b1b.svg)](https://arxiv.org/abs/2605.18747)

- **What Stops Recursive Self-Improvement in Robotics?** Lessons from 123 Rounds of Agentic Skill Discovery：agent 写、安装并测试 skills，但最终没有完成目标冰箱任务；主要问题是关系感知、早期 skill bottleneck 和 evaluator 行为。 [![arXiv](https://img.shields.io/badge/arXiv-2609.31760-b31b1b.svg)](https://arxiv.org/abs/2609.31760)

- **Harness Engineering for Physical AI**：主张机器人中间件就该当 harness，负责约束、隔离和传递控制、计算与通信。 [![arXiv](https://img.shields.io/badge/arXiv-2606.09416-b31b1b.svg)](https://arxiv.org/abs/2606.09416)

- **Agentic World Modeling**：综述 agentic 世界模型、能力和作者提出的规律。范围比 code-as-IR 方法更宽。 [![arXiv](https://img.shields.io/badge/arXiv-2604.22748-b31b1b.svg)](https://arxiv.org/abs/2604.22748)

- **Towards Agentic Robots: Model, Data, Environment, and Harness**：把 agentic robot 研究分成模型、数据、环境和 harness 四块。范围比 code-as-IR 方法更宽，harness 是其中一块。 [![arXiv](https://img.shields.io/badge/arXiv-2610.20442-b31b1b.svg)](https://arxiv.org/abs/2610.20442) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chonghanqin/Awesome-Agentic-Robots)

- **Toward Recursive Self-Improvement in Physical AI**：综述物理反馈如何修改机器人行为及后续改进程序，区分持久收益与可归因于递归本身的证据。 [![arXiv](https://img.shields.io/badge/arXiv-2610.29677-b31b1b.svg)](https://arxiv.org/abs/2610.29677) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physical2rsi.github.io/)

- **Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement**：综述视频制作、世界模型交互与自我改进中的 harness，包括由程序维护世界状态、视频模型渲染观测的混合设计。范围比 code-as-IR 方法更宽；链接仓库收集文献与资源。 [![arXiv](https://img.shields.io/badge/arXiv-2610.40191-b31b1b.svg)](https://arxiv.org/abs/2610.40191) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-videogen.github.io/) [![Resources](https://img.shields.io/badge/Resources-GitHub-black)](https://github.com/agentic-videogen/awesome-agentic-videogen)

- **Recursive Self-Improvement in Physical AI: Mechanisms, Evidence, and Evaluation**：综述策略、记忆、技能与可执行 harness 的持久变化，区分学习器收益与改进程序本身的修订，并讨论归因所需的对照实验。 [![arXiv](https://img.shields.io/badge/arXiv-2610.38266-b31b1b.svg)](https://arxiv.org/abs/2610.38266) [![Resources](https://img.shields.io/badge/Resources-GitHub-black)](https://github.com/nkd-lkz/physical-ai-rsi-survey)

- **Agentic Policies: A Tutorial**：介绍如何将预训练模型接入机器人感知与运动工具，并通过执行反馈形成闭环。 [![arXiv](https://img.shields.io/badge/arXiv-2612.06301-b31b1b.svg)](https://arxiv.org/abs/2612.06301) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agenticpolicies.org/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/VT-Collab/agentic-tutorial)

- **Thinking Faster**：在仿真人形机器人骑车绕桩任务中比较直接关节指令、模型编写的控制器和 PPO。 [![arXiv](https://img.shields.io/badge/arXiv-2612.06920-b31b1b.svg)](https://arxiv.org/abs/2612.06920) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://by-crux.github.io/thinking-faster/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/By-Crux/thinking-faster)

- **Learning the Task or Learning the Verifier?**：研究公开成功判据会改善预期机器人行为，还是促使 agent 编写迎合检查条件的程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.08318-b31b1b.svg)](https://arxiv.org/abs/2611.08318) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dagroup-pku.github.io/PyRUA-Lean/RSIJudge)

- **When the World Is the Test Suite**：讨论哪些软件测试方法适用于 agent 为机器人、实验室和工业控制器编写的程序。 [![arXiv](https://img.shields.io/badge/arXiv-2611.22291-b31b1b.svg)](https://arxiv.org/abs/2611.22291) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physicalworldagent.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysicalWorldAgent/Awesome-PhysicalWorldAgent)

- **RoboAgentLab**：从执行、构建与演化三个方面梳理机器人 agent，并提供记录执行过程、记忆复用及软件修订的平台。 [![arXiv](https://img.shields.io/badge/arXiv-2611.39431-b31b1b.svg)](https://arxiv.org/abs/2611.39431) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboagentlab.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboAgentLab/RoboAgentLab)

- **Recursive Self-Improvement in Embodied Agents: What the Robot Experiments Show**：梳理机器人是否会根据经验改变后续学习试验的方式，并考察相同资源投入下的改进证据。 [![arXiv](https://img.shields.io/badge/arXiv-2612.06775-b31b1b.svg)](https://arxiv.org/abs/2612.06775)

- **Where Thought Meets the World**：综述具身 agent 框架如何在实时物理约束下将高层推理接入底层控制。 [![arXiv](https://img.shields.io/badge/arXiv-2612.33998-b31b1b.svg)](https://arxiv.org/abs/2612.33998) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xiarunyang/awesome-Rua-Harness)

- **JustRUA**：在统一实验框架中分别改变执行框架、动作接口、经验复用方式和场景几何信息，研究它们对直接控制的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2611.16009-b31b1b.svg)](https://arxiv.org/abs/2611.16009) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zefanw.github.io/JustRUA) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZefanW/JustRUA)

- **A Controlled Study of Models, Skills, Feedback, and Curriculum in Agentic Robotics**：研究分别改变模型、已有技能、反馈形式和训练顺序，考察智能体如何在仿真中改进机器人策略代码。 [![arXiv](https://img.shields.io/badge/arXiv-2611.09030-b31b1b.svg)](https://arxiv.org/abs/2611.09030) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://graph-robots.github.io/agentic-self-learning/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/graph-robots/agentic-self-learning)

- **Cléo**：开发智能体搭建环境、生成训练数据并迭代策略，机器人实时运行训练好的策略。 [![arXiv](https://img.shields.io/badge/arXiv-2612.07934-b31b1b.svg)](https://arxiv.org/abs/2612.07934) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cleo.blog/)

- **X-Harness**：研究在八个仿真基准中通过对照实验检验接口设计如何影响推理模型与机器人策略的协作。 [![arXiv](https://img.shields.io/badge/arXiv-2611.34778-b31b1b.svg)](https://arxiv.org/abs/2611.34778) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://google-research.github.io/x-as-policies/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/google-research/x-as-policies)

- **Embo-Harness**：研究分别调整提示、规划、动作执行和工具调用，分析哪些设计有助于通用模型控制机器人。 [![arXiv](https://img.shields.io/badge/arXiv-2611.31201-b31b1b.svg)](https://arxiv.org/abs/2611.31201) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dravenalg.github.io/projects/Embo-Harness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DravenALG/Embo-Harness)

- **Has GPT-6-Astra Achieved Embodied Intelligence?**：研究比较直接控制与混合控制，并考察示范获取成本和时间限制对真机部署的影响。 [![arXiv](https://img.shields.io/badge/arXiv-2610.22471-b31b1b.svg)](https://arxiv.org/abs/2610.22471) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sensenova.ai/has-gpt-6-astra-achieved-embodied-intelligence) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenSenseNova/SenseNova-RoboRSI)

- **No Free Checker**：综述比较了运行时监测器、时序逻辑规约等机器人策略验证方法，考察何时能检查、检查成本多高，以及评分能否可靠反映任务完成情况。 [![arXiv](https://img.shields.io/badge/arXiv-2609.09250-b31b1b.svg)](https://arxiv.org/abs/2609.09250) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zjuscl.github.io/Awesome-Robot-Verifier/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZJUSCL/Awesome-Robot-Verifier)

- **Agentic Game Development as a Verifiable Trajectory Data Engine for Scaling World Models**：作者提出结合游戏引擎的物理、碰撞和可达性检查与开发者评审，为空间世界模型提供监督信号。 [![arXiv](https://img.shields.io/badge/arXiv-2608.25518-b31b1b.svg)](https://arxiv.org/abs/2608.25518) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LanceZPF/cardinal-preview)

- **Agentic Robotics: A Functional Perspective**：综述梳理机器人如何表示状态和调用动作，以及这些设计如何影响规划、技能协调和闭环纠错。 [![arXiv](https://img.shields.io/badge/arXiv-2611.39572-b31b1b.svg)](https://arxiv.org/abs/2611.39572) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Agentic-Robotics/Agentic-Robotics)

- **From Pixels to States**：综述从游戏引擎的运行循环分析交互式世界模型，关注规则如何更新持久状态，以及渲染器如何将状态转为观测。 [![arXiv](https://img.shields.io/badge/arXiv-2607.14076-b31b1b.svg)](https://arxiv.org/abs/2607.14076)

- **ORA**：在受控条件下比较短程序等多种机器人动作接口。 [![arXiv](https://img.shields.io/badge/arXiv-2612.45193-b31b1b.svg)](https://arxiv.org/abs/2612.45193) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fastrua.ai/ora/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fast-rua/ORA)

- **When Should Robot-Use Agents Forget?**：研究何时清空对话历史有助于机器人使用智能体完成任务。 [![arXiv](https://img.shields.io/badge/arXiv-2612.41181-b31b1b.svg)](https://arxiv.org/abs/2612.41181)

## Projects

X、小红书、以及只有网页的系统。论文仍留在上面的栏目。案例合集见 [Awesome Astra Embodied AI](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI)。

- [⭐️] **Awesome Astra Embodied AI**: GPT-6 Astra 的具身工作流案例合集。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI)

- **GPT-6 Astra**（OpenAI）：这里被当成机器人策略、世界程序编写器和 RL 环境工程师来用。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openai.com/index/gpt-6-astra/)

### 智能体记忆工具

- **ReMynd**：适用于 macOS 和 Windows，默认将屏幕记录和通话转写保存在本机。智能体可通过桌面应用内置的只读 MCP 服务检索历史、查看截图和读取转写。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://remyndai.com/) [![GitHub](https://img.shields.io/badge/GitHub-MCP_Server-black)](https://github.com/move37-com/remynd-mcp)

### 评测报告

- **GPT-as-Policy**，银河通用：公开 benchmark 和报告，把 GPT-6 Astra 当具身策略来打分。 [![arXiv](https://img.shields.io/badge/arXiv-2609.38537-b31b1b.svg)](https://arxiv.org/abs/2609.38537) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://galaxygeneralrobotics.github.io/astra-policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anonymous-report-421/GPT-as-Policy)

- **RoboCurve GPT-6 Astra evaluation**：YAM 机械臂上的受控对比；报告碗任务 19/20，输出 token 少 80%。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openai.robocurve.org/gpt-6-astra/)

- **RPent**（RLinf）：递归 harness，agent 规划器配冻结的 VLA 原语。榜上 GPT-6 Astra 在 LIBERO-PRO 总成绩 92.63%（741/800），RoboCasa365 Target50 为 59.20%。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RPent)

- **Astra on RoboMME**：三层控制器跑 16 个 RoboMME 任务，报告成功率 79.13%（633/800），平均每回合 3.63 次 Astra 规划。微调过的 π0.5 执行子任务，Qwen3-VL-4B 判断何时重新规划。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bingaochen.github.io/Astra-on-RoboMME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingaochen/Astra-on-RoboMME)

- **RoboICL**：冻结的 Astra 跑 30 个 RoboDojo 任务，报告总进度分 50.64；Open 任务 zero-shot，其余给一段示范，另外还有三个真机任务。另见 [RoboICL](#code-as-policy)。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mosi-ai.github.io/RoboICL-GPT6-Astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Mosi-AI/RoboICL)

- **TacTalent**：在 RoboICL 闭环里把 GPT-6 Astra 当少样本视触觉策略，不做任务专用的策略训练。19 个 UniVTAC 和 OpenViTac 仿真任务上，视觉加触觉的平均成功率是 93.8% 和 81.8%，只看视觉是 76.3% 和 80.6%。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tactalent.github.io/)

### 仿真策略程序

- **UR10 传送带分拣**（NVIDIA Omniverse）：Astra 在 VS Code 里搭传送带和检测场景，再接上 UR10 和 Robotiq 夹爪分拣不合格件。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvidia-omniverse.github.io/omniverse-labs/projects/astra-vscode-simulation/)

- **G1 舞台波比跳**：公开代码里的一段脚本化 Unitree G1 表演：搬支架上台、摆姿势、俯卧撑，再起跳。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Siriuslala/g1-robot-burpee)

- **Dual-ALOHA 空间约束谜题**（[Qineng Wang](https://x.com/qineng_wang)）：规划 Dual-ALOHA 动作，解开互锁零件，并把绳子穿过三个环。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/qineng_wang/status/2099893504658866561) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://qinengwang-aiden.github.io/demos/constraint_demos/)

- **纯视觉人形控制**（[ZQ](https://www.rednote.com/user/profile/5f20ee17000000000101c247)）：只看相机、不用仿真器特权状态，控制仿真人形。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa7e0f6000000002b01297c?xsec_token=ABmjC06EQ2omZK2bVc-pqYOZHTFYlemRyPYY3Kj_9_a1g=&xsec_source=pc_search&source=web_search_result_notes)

- **Isaac Sim 里 G1 捡可乐**（[Flood Sung](https://x.com/RotekSong)）：给 Unitree G1 做高层规划，GEAR-SONIC 跟踪全身 qpos。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/RotekSong/status/2099104628562608371)

- **四足五关键关节轨迹**（[Akira Sasaki](https://x.com/gclue_akira)）：输出稀疏的五个关节轨迹，底层控制器在 MuJoCo 里跑四足。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/gclue_akira/status/2098300921658868185)

- **SONIC 跟踪的 G1 导航**（[Flood Sung](https://x.com/RotekSong)）：给仿真 G1 做导航规划，GEAR-SONIC 转成全身轨迹。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/RotekSong/status/2098212303263183329/video/1)

- **机械手解魔方**（[Ze Yanjie](https://x.com/ZeYanjie)）：仿真里 zero-shot 灵巧解魔方。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/ZeYanjie/status/2098118164626501669)

- **SuperDex 抓苹果柄**（[Kiki Huang](https://www.rednote.com/user/profile/62f72244000000001f0176ea)）：灵巧手在 SuperDex / MuJoCo 里抓住很细的苹果柄。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa27b3a000000002b025d03?xsec_token=ABWznjLAd9oNPOxPF1Mc6ZfMK0VKAVH4AMkoYwkdPqQRw=&xsec_source=pc_search&source=web_profile_page)

- **HumanCLAW-Bench**（[Jiawei Gu](https://x.com/Kuvvius)）：通过 HumanCLAW-Bench harness 完成导航和交互任务。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Kuvvius/status/2098038921301311753)

- **全身轨迹 + 全身控制器**（[橘子不是唯一的水果](https://www.rednote.com/user/profile/695bb2a2000000003702ea8f)）：写出全身轨迹，全身控制器闭环执行。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9fe4df00000000110341b8?xsec_token=ABMaVBcBS54ctuQIxmhMJMZVm36xy72xuPS8s6aICdfXM=&xsec_source=pc_search&source=web_profile_page)

- **一句话 Isaac Sim 抓方块**（[神秘小孙](https://www.rednote.com/user/profile/5b3f9fc86b58b75d4c02ccc0)）：一句任务描述，搭出带深度相机的 Isaac Sim 抓方块 demo。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa017a8000000002b002341?xsec_token=ABeuYgBbxlsBRQGFSm3KRd7TFtNG2CtmpEnSxlcSsSC4E=&xsec_source=pc_like)

- **物理写出斐波那契数列**（[Dmytro Hrybov](https://x.com/dimentary)）：仿真里 G1 做长程写斐波那契，最后给出代码和动作。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/dimentary/status/2097455860541009958)

- **桌面操作 LLM harness**（[Jiafei Duan](https://x.com/DJiafei)）：写出并跑通仿真桌面抓放的控制循环。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/DJiafei/status/2096601096705995155)

### 真机策略程序

- **真机 YAM 上的 Agent as Policy**：GPT-6 Astra 在 Codex 里写程序、跑程序，再按相机反馈修改。任务包括看人演示装配、按目标图搭积木、转骰子、投掷和双手叠毛巾。另见 [AGP](#code-as-policy)。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agent-as-policy-2026.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agent-as-policy-2026/agent-as-policy)

- **学打字、自我表达**（[Kaifeng Zhang](https://x.com/kaiwynd)）：开放指令「表达自己」，大约 40 分钟视觉反馈后在真机键盘上打出字。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/kaiwynd/status/2098823484474348008)

- **只从底层控制抓马克笔**（[star大小变](https://www.rednote.com/user/profile/69c2311e000000003203e786)）：没有先验技能，大约 30 分钟摸清关节到末端的控制并抓住马克笔。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa4d7e200000000260145ff?xsec_token=ABur_B60E14GxVQp2ei3USGtEElW40SN75Vj5aB_USVUA=&xsec_source=pc_search&source=web_profile_page)

- **移动操作 in-context learning**（[Axel](https://x.com/ax_pey)）：不给任务文本，只靠视觉上下文在不同房间和布局里推断移动操作。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/ax_pey/status/2098216469012283681)

- **快速适应未见过的本体**（[Lucas Cassiano](https://x.com/lucascassiano)）：在线学会新机器人和 [Vitrus AI](https://x.com/Vitrus_ai) 控制接口，不用人类第一人称数据，也不用 VLA。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/lucascassiano/status/2097830777438486557)

- **ENPIRE harness in-context learning**（[Tonghe Zhang](https://x.com/TongheZhang01)）：通过 ENPIRE harness 做真机 in-context learning，不针对任务重新训练。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/TongheZhang01/status/2097801107602911243)

- **Loop-ROS 切黄瓜**（[盒子桥](https://www.rednote.com/user/profile/65bb8b3d000000000d03e137)）：经 Loop-ROS 直接控制真机手臂完成切黄瓜。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa0c4900000000012034a2f?xsec_token=ABYB6HItIwwYq0Yyi9-hwoM-vMalkFRmYMAkN0iUWpTM4=&xsec_source=pc_search&source=web_profile_page)

- **画金门大桥**（[thijs](https://x.com/cdngdev)）：给机器人、画笔和相机，把语义提示变成真机笔触，并靠视觉反馈一轮轮改。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/cdngdev/status/2097339677128982873)

- **直接输出末端位姿**（[Loule](https://www.rednote.com/user/profile/69ddd8920000000033024ad0)）：用第三人称和腕部相机，输出末端位姿，把最长的面包放进篮子。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9fc0710000000029015578?xsec_token=ABMaVBcBS54ctuQIxmhMJMZSAU7Wspgd3bmCnb4tQqHsU=&xsec_source=pc_search&source=web_profile_page)

- **Piper 抓放胡萝卜**（[虽然不但是](https://www.rednote.com/user/profile/5f5ca72900000000010061fb)）：只用 Codex / GPT-6、Piper 和 RealSense，反复视觉抓放胡萝卜。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9bd4c80000000028037f67?xsec_token=ABLUcokp8Tzdy13Avv1khxst1pWqWBaR7JLjQhUhWsSs4=&xsec_source=pc_like)

- **双臂 YAM 上的 SimEX**：仿真里自动研究之后，扫条码、盘子放进周转箱、叠衣服每个任务大约用十分钟真机时间。另见 [SimEX](#code-as-policy)。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-simex.github.io/)

- **动捕甩鞭和套索**（[Krishna Suresh](https://krishnasuresh.org/blog/2026/robot-whips/)）：一句提示写出逆运动学、带动力学约束的轨迹优化和逆动力学控制器，OpenarmX 和 xArm7 开环复现甩鞭和套缆桩。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://krishnasuresh.org/blog/2026/robot-whips/)

### 规划后调用 VLA

- **Harness VLA / RPent**：Astra 用记忆和视觉反馈做规划，再调用冻结的 VLA 和一组固定的解析运动原语。真机 demo 分拣盘子，抓取失败后重试，不微调 VLA。另见 [Harness VLA](#code-as-policy)。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harnessvla.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RPent)

- **Recursive Harness Distillation**：Astra 把机器人解题写成 playbook，再按 Luna 的反馈改写，让 Luna 去指挥冻结的 VLA。另见 [Recursive Harness Distillation](#code-as-policy)。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://seungyeon.me/RHD/)

- **Astra on RoboMME**：Astra 根据指令和视觉历史规划子任务，微调过的 π0.5 执行，微调过的 Qwen3-VL-4B 判断子任务是否完成。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bingaochen.github.io/Astra-on-RoboMME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingaochen/Astra-on-RoboMME)

- **经 FluxVLA 做 zero-shot 任务**（[Jikun](https://www.rednote.com/user/profile/5e25bcdc00000000010085a8)）：Astra 负责任务理解和规划，预训练 [FluxVLA](https://github.com/FluxVLA/FluxVLA) 跑底层动作。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa16835000000000b00f46d?xsec_token=ABDcu5eBZZYkAUcveAv8IZNWsbLmXk6CUM5u5BhDPODB0=&xsec_source=pc_search&source=web_profile_page)

### 从视频反演世界程序

- **Astra 做 4D 形状拟合**（[Edgar Sucar](https://x.com/SucarEdgar)）：从视频拟合 4D 形状，人工提示叶子对称来约束拟合。要几个小时，并且来回 prompt。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/SucarEdgar/status/2101739645759361322)

- **Guan’s Fencing Club**：比赛录像、两名动画击剑手和程序化剑馆放在 UE5 时间轴上，剑尖留一秒轨迹。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/samguan2020/guans-fencing-club)

- **AHa-3D**：Astra 加重建工具，把室内视频做成可编辑的 Blender 房间，带接触修正地恢复人体动作，再导出浏览器场景。 [![arXiv](https://img.shields.io/badge/arXiv-2612.15487-b31b1b.svg)](https://arxiv.org/abs/2612.15487) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kevinxu02.github.io/real2sim-indoor-site/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/KevinXu02/aha-3d)

- **Real2Gym**：agent 从视频重建 Blender / MuJoCo gym，再用生成的 Python 阶段和视觉反馈跑操作，然后迁移技能。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real2gym/Real2Gym)

- **实验室厨房重建**（[Frank ZY Dou](https://www.rednote.com/user/profile/5e3431cf0000000001002919)）：20 秒单目 RGB 视频重建带可动柜门的实验室厨房。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa4d64c000000000b037809?xsec_token=ABur_B60E14GxVQp2ei3USGkgJntlivJm_02tlDaUFWmg=&xsec_source=pc_search&source=web_profile_page)

- **绳驱灵巧手重建**（[Dmytro Hrybov](https://x.com/dimentary)）：在 MuJoCo 里复现 1X 腱驱手 demo，腱传动做了简化。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/dimentary/status/2097857980150763900)

- **腱驱灵巧手动作重建**（[Jake Fitzgerald](https://x.com/earthtojake)）：设计腱驱手，并在仿真里重建缆线驱动的手指动作。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/earthtojake/status/2097789988670709821)

- **灵巧手-物体 data rollout**（[Lingxiao](https://x.com/Lingxiao234)）：两段视频做 real-to-sim 重建，再物理重定向到 Wuji 手上，没有显式状态或动作。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Lingxiao234/status/2097717020540481630)

- **Video in → Physics out**（[xiao hu](https://x.com/huxiao93612565)）：给 44 自由度手写手部跟踪、IK 重定向和抓取精修代码。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/huxiao93612565/status/2097815230105399402)

- **多视角 real-to-sim**（[Lingxiao](https://x.com/Lingxiao234)）：用多视角 RGB、机器人动作、标定、资产和系统辨识，搭出可回放的 MuJoCo / Blender 仿真。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Lingxiao234/status/2096992059731443923)

- **Robotica Real2Sim**：一张桌面照片变成带 Franka Panda 的 MuJoCo 场景。Codex 录下 50 段逆运动学轨迹，再把规划放到不同物理参数下回放。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/inematds/robotica-real2sim)

- **AWSM**，Agentic World Simulation and Mapping：用相机位姿与深度证据约束 agent 编写的 Blender 场景程序，再通过渲染检查和修改，得到可用于建图与仿真的可编辑空间参考。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://phygital-ai.github.io/agentic-world-simulation-and-mapping/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wentingw/AWSM)

### 编写 RL 训练栈

- **Dexterous Astra**（[Jianglong Ye](https://github.com/jianglongye)）：放出的是 Astra 实验的最终产物，不是事先给 agent 的 harness。Sharpa Wave 在 Isaac Lab 里转笔（zero-shot 关键帧规划，再 PPO 转三圈并握住），Wuji 手在 MuJoCo 里解魔方（zero-shot 双手脚本，再学单手策略解出 `U F L`）。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jianglongye/dexterous-astra)

- **办公室 Real2Sim2Real 推车**（[watchtower](https://www.rednote.com/user/profile/5e38ca4e00000000010034fa)）：重建办公室，估计接触监督，用 SONIC 做全身运动并训练推车 RL，再部署回真机人形。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6ab34cfd0000000018005cab?xsec_token=CBoKOnuhKTqoyv12enaYThxB4L_a-12BnOafHa5vF3aRw=&xsec_source=app_share)

- **Sharpa 手转笔 RL**（[Wentao Zhu](https://x.com/walterzhu8) / Chengyang Li）：大约一天半的自主运行，建笔 mesh、Isaac Lab 任务、PPO 策略和可视化视频。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/walterzhu8/status/2100212420840989112)

- **RL 训练的鸭子机器人**（[拂晓时分_茉莉飘香](https://www.rednote.com/user/profile/5ffbc96d00000000010060ae)）：一张图加一句描述，训出鸭子行走 demo。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa347e2000000000b036667?xsec_token=AB1z4k50CvQ0PFZpqtQXWYlVMONqE2yr3ER8jk-hVWI74=&xsec_source=pc_search&source=web_profile_page)

- **四足 RL 运动系统**（[Akira Sasaki](https://x.com/gclue_akira)）：共同设计机器狗，五天 25 轮迭代，用 RL 训出九个仿真动作。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/gclue_akira/status/2098300921658868185)

- **灵巧手掌内操作 RL**（[十一](https://www.rednote.com/user/profile/610bc8f100000000200284e2)）：训练掌内转核桃；报告的这次 run 没开自碰撞。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa3e146000000002b0123dc?xsec_token=AB5n_GSvnshtGoIJqykTNpkWlIS-zHnIYe2n5pAiGLSgw=&xsec_source=pc_like)

- **办公室扫描 → Newton / G1 Gym**（[Jiarui Xu](https://x.com/Jiarui_X)）：把办公室扫描重建进 Blender，导出 USD，在 Newton 里做成 G1 行走场景。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Jiarui_X/status/2098439950991806804)

- **Isaac Sim 环境、PPO 训练和调参**（[十一](https://www.rednote.com/user/profile/610bc8f100000000200284e2)）：一个工作流里搭 Isaac Sim RL 环境、配 PPO、再迭代训练。 [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa29087000000002600bb2e?xsec_token=ABupW63bXfa1dAqIk6vaYviNev-xOXuTmePvxk8Su9NK4=&xsec_source=pc_collect)

### 视觉程序

- **Claude Animated Shorts**：coding agent 工作流编写可编辑的 Three.js、Remotion 场景与镜头程序，检查静帧和渲染帧后输出动画短片。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mromidev/claude-animated-shorts)

- **pixelfx**：可编辑的 JavaScript 像素特效库与 agent skill，按起草、渲染、查看和修改的循环迭代，审核帧预览拼图后导出精灵图集。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://patch-gg.github.io/pixelfx/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/patch-gg/pixelfx)

### 场景程序

coding agent 把场景、CAD 或可玩世界写成程序，再交给 Blender、OpenSCAD、Three.js 或游戏引擎去跑。Astra 图集 [Awesome Astra 3D](https://github.com/carpentry-liu/awesome-astra-3d) 收录 1,105 个 Astra 案例（[画廊](https://carpentry-liu.github.io/awesome-astra-3d/)）。下面只收有源码或可检查程序的入口，按跑起来的程序分组。只有视频的渲染留在那个图集里。

- [⭐️] **Awesome Astra 3D**：Blender、Houdini、Three.js、CAD、VRM 和交互游戏的案例合集。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/carpentry-liu/awesome-astra-3d) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://carpentry-liu.github.io/awesome-astra-3d/)

#### 可执行场景

- **Solace**：用 Blender、Cycles 和 UE5 迭代建筑方案。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://developers.openai.com/blog/architectural-visualization-with-astra)

- **骑自行车的鹈鹕**：三次 Blender 迭代，网格可编辑，对话有记录。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/simonw/gpt-6-astra-blender-pelican-bicycle)

- **GPTBlender 平面图**：平面图生成带家具的四卧室 Blender 房屋。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gptblender.com/turn-floor-plan-into-3d-model-gpt6-astra/)

- **Realsee**：实景扫描到可编辑的 Blender 空间，带漫游视频和提示词。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/realsee-developer/realsee-astra-blender)

- **Orbital Core**：Blender 和 GLB 放进可交互的 Three.js 页面。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wangruofeng/orbital-core-showcase)

- **Piața Unirii**：同一简报做出的体素广场，提示词和源码都在。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/danmana/piata-unirii)

- **Real2Sim 房间**：照片重建成可编辑房间，失败结果也留在仓库里。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Roboparty/gpt-6-astra-real2sim-workflow)

- **Jetis**：从 DWG 做成可漫游工厂，并导出原生 SketchUp 模型。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bambssquad/jetis-digital-twin-astra)

- **WorldGen**：三句文字场景，分别在 Blender 和 Unity 里搭出来。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/andyyuyc/WorldGen_Unity)

- **Junya 日本城市生成器**：JSON 路网写成可编辑的 Blender 场景，再进 Unreal 渲染。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/junya-tashiro/agent-jp-citygen)

- **Renders**：四座建筑的 Blender 工程，带修订脚本和旧版存档。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lucas-chu/Renders)

- **Stanford in Blender**：五组可编辑校园场景，带程序化脚本和可单独打开的 `.blend`。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/minsik-ai/stanford-in-blender)

- **鼓楼校园**：用 TypeScript、Three.js 和 Rapier 做成可走的南京大学鼓楼校区，可以骑行、滑翔、切换天气。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wang-jiahao/gulou)

- **Gargantua**：着色器画的吸积盘和弯曲光线，相机可以环绕。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/pedroaugustonyo/gargantua)

- **BHBench**：Astra 写的原生黑洞渲染，带生成的 C++ / GLSL、光线积分和曲率网格。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SSHdotCodes/bhbench/tree/main/submissions/gpt-6-astra-xhigh)

- **One Equation, Three Worlds**：同一条洛伦兹曲线做成可编辑铜雕、程序墨迹和移动光线。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/davisbuilds/oneshots/tree/main/runs/three-worlds-chatgpt)

- **Gemera**：公开的 Koenigsegg Gemera Blender 场景。Astra 负责材质逻辑和资产整合，几何来自已有资产。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ITzNomadic/koenigsegg-gemera-blender)

- **单张桌面照片重建**：一张 RGB 照片变成 Blender 场景。Codex 和 Blender MCP 摆放被挡住的物体，最多改五轮。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anhao-zhang/gpt6-blender-reconstruction)

- **Hina**：Three.js 里的程序撑伞角色，带四面检查和一份静态 GLB。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ecooxai.github.io/hina-gpt6-astra-pro-chatgpt-threejs/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ecooxai/hina-gpt6-astra-pro-chatgpt-threejs)

- **A Frontier for the Zeros**：Manim 里穿过 ζ 函数曲面的镜头，场景留成可编辑的 Python。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HarleyCoops/Math-To-Manim/tree/main/papers/quasi-riemann)

- **teardown**：agent skill 生成自包含 HTML 机械模型，提供控制与拆解视图，再检查渲染结果。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/elvarofficial/teardown)

- **AnyScene**：agent 围绕生成的道具资产编写 Blender 布局、灯光、相机和渲染脚本，通过视觉复核后接受场景。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/apekshik/anyscene)

- **ascii-diorama**：agent skill 编写 Three.js 微缩场景与材质着色器，将画面渲染成动态彩色字符。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JDhruv14/ascii-diorama)

- **Leon Lin's procedural scene programs**：agent 用 Three.js、WebGL2、Python 或 GLSL 编写建筑、地形与海洋程序，对照参考渲染修改，并保留可编辑镜头与声画时间线。源码：[Athenaion](https://github.com/Leonxlnx/athenaion)、[Golden Temple](https://github.com/Leonxlnx/golden-temple)、[Halo Above the Clouds](https://github.com/Leonxlnx/halo-above-the-clouds)、[Na Pali](https://github.com/Leonxlnx/napali)、[Open Water](https://github.com/Leonxlnx/open-water)、[Procedural Alpine Lake](https://github.com/Leonxlnx/procedural-alpine-lake)、[Shanshui](https://github.com/Leonxlnx/shanshui)。

#### CAD 程序

- **J 型挂钩**：OpenSCAD 打印设计的模型对照，强度测试还没做。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/WescheNex1q/status/2104590493191479337)

- **别墅、递归电影、涡轮 CAD**：一个仓库里三个可编辑三维项目。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/az9713/gpt-6-3d-projects)

- **Realitizer**：用 Swift 做代码优先的蝠鲼和房屋模型。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/koher/realitizer)

- **Aetheris 差分机**：数位轮、进位齿轮和曲柄的层级 CAD，可导出 STEP。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yuechen-li-dev/Aetheris/tree/master/demos/Aetheris.DifferenceEngine.Showcase)

- **LDraw Nova**：Python 生成器输出可编辑的 LDraw 大教堂和潮汐观测站。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anteloc/ldraw-nova)

- **DeepSeek 鲸鱼摆件**：标志剪影做成可改尺寸的单实体打印网格。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/shyrz/gpt-6-astra-3dp-test)

- **cad-image-to-3d**：Claude skill 将正交图转成 CadQuery，检查渲染图与命名特征，再导出 STEP 和 Unity 场景。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/skykim/cad-image-to-3d)

- **itwalks**：面向小型步行机器人的 agent skill。agent 用 JSON 或 MJCF 编写机体，用 Python 编写打印零件；固定的 MuJoCo 程序搜索步态，再在 100 个变化的世界中考核，未通过则由 agent 修改机体。目前仅有仿真结果。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://abdumutalipabay0.github.io/itwalks/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/abdumutalipabay0/itwalks)

#### 可玩的世界程序

- **Living Deep**：在已有海洋仿真上加海底生态。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/emollick/abyssal-living-deep)

- **Smash Karts**：多人客户端、服务端，以及公开的 agent 轨迹。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/amsminn/gpt-6-astra-smash-karts)

- **Little Flock**：一次写出的牧场世界，目标提示词在仓库里。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/songkeys/little-flock)

- **Windfield**：三维冒险加上地形编辑器。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/fuguai1/status/2104531704740512143)

- **Melon Jelly**：WebGPU 软体果冻的模型对照。 [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/esrhengwu/status/2104504957173153951)

- **Pelagic**：程序化海洋和帆船探索。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/az9713/gpt-6-astra-3D-ocean)

- **H3 Battle Lab**：三维兵种接到原生 VCMI 战斗接口。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yzh119/h3-battle-lab)

- **Seabright**：Unity 海岸建城，含道路、公共服务和税收。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/codersusu/game-city-skylines)

- **Octane Arena**：程序化三维车球，物理源码公开。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Goofykings/Octane-Arena)

- **Astra Air Combat**：按种子生成战区，60 Hz 空战循环。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FLYING37520/astra-air-combat)

- **Palm Bay**：保留下来的一次生成的低多边形驾驶沙盒，原始提示和恢复出的 JavaScript 都在仓库里。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nitzangames/PalmBayOneShot)

- **Corner Mart**：可编辑便利店，带购物清单和三分钟营业，仓库里有 `.blend`、GLB 和生成脚本。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ericyanpek/game-sample-corner-mart)

- **Hallowmere**：火炬村庄 RPG，程序化角色、战斗和合作模式。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/miguelsolorio/hallowmere)

- **Morrow**：一个 HTML 里的月光毛绒幽灵，可以抓、戳、梳毛和改颜色。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Kayou-31/moonlit-plush-gallery/blob/main/morrow.html)

- **Moss & Moon**：Three.js 里的程序赤狐和林地生态，带骨架、足部 IK 和按需求寻路。Astra 的提交单独放在一个目录里。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hdnng/ai-3d-animal-astra-vs-argon-vs-opus/tree/main/astra)

- **Sunline Archipelago**：热带群岛铁路，Blender 场景加 Three.js 查看器，可以步行，也可以跟车。 [![Website](https://img.shields.io/badge/Website-Link-blue)](https://givros.github.io/sunline-archipelago/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/givros/sunline-archipelago)

- **Robot Curling**：Codex 辅助编写 Python、MuJoCo 冰壶游戏，根据运动估计冰面条件并模拟终点，由玩家选择投掷。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MasahitoKumada/physical_ai_last_assignment)

## 相关资源

- **Awesome Physical AI**：更宽的 robot-policy VLM、coding agent、policy harness 和 RoboDojo 类 scorecard 阅读列表。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/Awesome-Physical-AI)

- **Awesome Robot Use Agent**：robot-use agent、harness、ROS 工具栈和社交 demo 的总表。这里只收把程序当中间表示的条目。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kairunwen/Awesome-Robot-Use-Agent) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kairunwen.github.io/Awesome-Robot-Use-Agent/)

- **Awesome RUA & VLA & WAM**：按机器人使用智能体、视觉语言动作模型和世界动作模型等方向整理机器人论文、数据集与评测环境。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DravenALG/awesome-rua-vla-wam)

- **Awesome AI for 3D Modeling & Robotics**：AI 三维建模、CAD 和机器人控制的带来源案例，以及从原文读来的评测数字。社交视频留在那个目录里。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Frank-ZY-Dou/awesome-ai-3d-modeling-robotics) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/)

- **Awesome Multimodal Embodied Agent**：从电脑使用到机器人使用的多模态 agent，含综述和评测。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/Awesome-Multimodal-Embodied-Agent)

- **Awesome Embodied RSI**：具身递归自我改进，按改的是模型、记忆、技能还是 harness 来分。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cocacola-lab/awesome-embodied-rsi)

- **Awesome Humanoid Robot Learning**：人形行走、操作、遥操作和 sim-to-real。多数是学习策略，不是程序。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YanjieZe/awesome-humanoid-robot-learning)

- **Awesome Embodied Robotics and Agent**：具身机器人方法和评测。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zchoi/Awesome-Embodied-Robotics-and-Agent)

- **Awesome Agentic Robotics**：机器人控制里的 agent、harness 和 VLA 栈。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/w-xb/awesome-agentic-robotics)

- **Awesome Agentic World Modeling**：世界模型按预测器、仿真器和演化器来分。 [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/matrix-agent/awesome-agentic-world-modeling)
