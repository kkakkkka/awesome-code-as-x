<div align="center">

# Awesome Code as X

**Coding-agent papers that treat a program as the intermediate representation.** </br>

<p align="center">
  <img src="assets/awesome-code-as-x.png" alt="Awesome Code as X" width="100%" style="border-radius: 15px; box-shadow: 0 4px 24px rgba(0,0,0,.1); margin: 5px 0;">
</p>

[Website](https://kkakkkka.github.io/awesome-code-as-x/) | [Blog](https://huggingface.co/blog/kkakkkka/from-coding-agents-to-physical-agents) | [SourceMind](assets/sourcemind.jpg) | [Article](https://mp.weixin.qq.com/s/MuOz0KmmQa5CxzjY7WEEvA)

</div>

## Overview
- 🎯 [Aim](#aim)
- 📚 [Definitions](#definitions)
- 🦾 [Code as Policy](#code-as-policy)
    - [Robot-use agents (RUA)](#robot-use-agents-rua)
- 🧠 [Code as Memory](#code-as-memory)
- 🗺️ [Code as World](#code-as-world)
- ⚙️ [Code as Engine](#code-as-engine)
- 🎨 [Code as Creator](#code-as-creator)
- 📊 [Benchmark](#benchmark)
    - [Policy programs](#policy-programs)
    - [World programs](#world-programs)
    - [Edit programs](#edit-programs)
    - [Robot evaluation infrastructure](#robot-evaluation-infrastructure)
- 📚 [Surveys and Lessons](#surveys-and-lessons)
- 🛠️ [Projects](#projects)
    - [Agent memory tools](#agent-memory-tools)
    - [Eval reports](#eval-reports)
    - [Policy programs in simulation](#policy-programs-in-simulation)
    - [Policy programs on a real robot](#policy-programs-on-a-real-robot)
    - [Plan, then call a VLA](#plan-then-call-a-vla)
    - [World programs from video](#world-programs-from-video)
    - [RL training stacks](#rl-training-stacks)
    - [Visual programs](#visual-programs)
    - [Scene programs](#scene-programs)
- 🔗 [Related Resources](#related-resources)

## Aim
We collect work where agents use code as an executable intermediate representation. We group papers by what the code does. It can control a robot, preserve experience, build a world, simulate how that world changes, or create visual content. We also track benchmarks for these capabilities. Systems, evaluations and case studies without a paper appear under Projects.

New papers and projects get added as they appear. PRs are welcome.

## Definitions

- [Code as Policy](#def-policy-program)
- [Code as Memory](#def-memory)
- [Code as World](#def-world-program)
- [Code as Engine](#def-programmable-world-model)
- [Code as Creator](#def-edit-graph)
- [Benchmark](#def-benchmark)
- [Project](#def-project)

<a id="def-policy-program"></a>
**Code as Policy.** Code specifies what the robot should do next. An agent can write a control program or call skills and issue pose commands through a robot interface. The name comes from Code as Policies.

- [⭐️] **Code as Policies**: Language Model Programs for Embodied Control. [![arXiv](https://img.shields.io/badge/arXiv-2209.07753-b31b1b.svg)](https://arxiv.org/abs/2209.07753) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-policies.github.io)

<a id="def-memory"></a>
**Code as Memory.** Code determines what an agent keeps from experience and how it uses that knowledge later. An agent might turn a successful routine into a callable skill or revise the functions that store and retrieve observations.

<a id="def-world-program"></a>
**Code as World.** Code describes the scene a simulator or renderer loads, including objects, geometry, joints and materials. A program might build a cabinet from a text description or reconstruct its doors and hinges from video.

- [⭐️] **SceneCode**: Executable World Programs for Editable Indoor Scenes with Articulated Objects. [![arXiv](https://img.shields.io/badge/arXiv-2605.19587-b31b1b.svg)](https://arxiv.org/abs/2605.19587) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scene-code.github.io/)

Physical Coding, from Self-Evolving Coding Agents: From Digital Programs to Physical-World Intelligence, also uses Code as World for symbolic robot task state: objects, relations, constraints, observations, and progress predicates. That is separate from the executable scene programs grouped below; see [Physical Coding / HexaAnything](#code-as-policy). [![arXiv](https://img.shields.io/badge/arXiv-2609.35432-b31b1b.svg)](https://arxiv.org/abs/2609.35432) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/PhysicalCoding)

<a id="def-programmable-world-model"></a>
**Code as Engine.** In programmable world models, code computes how an action changes the current state. For example, it determines how far a cabinet door swings when pushed and when a collision stops it. A renderer can then draw the result.

- [⭐️] **Code World Model**: Coding Agent as World Brain. [![arXiv](https://img.shields.io/badge/arXiv-2608.25927-b31b1b.svg)](https://arxiv.org/abs/2608.25927) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://buaacyw.github.io/cwm/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/buaacyw/code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/NTU-yiwen/awm-minimax-h3-new1344-lora-checkpoints)

<a id="def-edit-graph"></a>
**Code as Creator.** An agent writes a program to create or edit an image, video, diagram or design. The program can be an edit graph of tool calls, an SVG drawing or a timeline patch. Editing a single step and running it again lets the agent refine the result.

- [⭐️] **VisProg**, Visual Programming: Compositional Visual Reasoning Without Training. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://prior.allenai.org/projects/visprog)

<a id="def-benchmark"></a>
**Benchmark.** These benchmarks test whether a coding agent can write, run, and revise a program. RLE-Bench is the policy side: robot learning, training stacks, and control. PhysCodeGym is the world side: reconstruct a video as an executable Blender program and check that the physics holds.

- [⭐️] **RLE-Bench**: A Qualifying Exam for Coding Agents as Robot Learning Engineers. [![arXiv](https://img.shields.io/badge/arXiv-2609.34210-b31b1b.svg)](https://arxiv.org/abs/2609.34210) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rle-bench.github.io/)

- [⭐️] **PhysCodeGym**: Benchmarking Coding Agents for Physically Verifiable 4D Reconstruction. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShaoShuai0605/PhysCodeGym) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/ShaoShuai0605/PhysCodeGym)

<a id="def-project"></a>
**Project.** A project here is an X post, Xiaohongshu post, webpage-only system, or eval whose primary artifact is not a paper. The coding agent still writes a program as the IR, or closed-loop controls a robot or simulator from code.

- [⭐️] **Awesome Astra Embodied AI**: GPT-6 Astra with embodied AI / robotics workflows and demos. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI)

## Code as Policy

- [⭐️] **Code as Policies**: Language Model Programs for Embodied Control. [![arXiv](https://img.shields.io/badge/arXiv-2209.07753-b31b1b.svg)](https://arxiv.org/abs/2209.07753) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-policies.github.io)

- [⭐️] **CaP-X**: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2603.22435-b31b1b.svg)](https://arxiv.org/abs/2603.22435) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://capgym.github.io)

- [⭐️] **RATs**, Playful Agentic Robot Learning. [![arXiv](https://img.shields.io/badge/arXiv-2606.19419-b31b1b.svg)](https://arxiv.org/abs/2606.19419) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://Playful-RATs.github.io/)

- [⭐️] **Show-Harness**: Just a VLM Agent Can Play Robots. [![arXiv](https://img.shields.io/badge/arXiv-2609.10522-b31b1b.svg)](https://arxiv.org/abs/2609.10522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/Show-Harness/)

- **RACaP**, Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning: evolves typed Policy APIs offline, then a runtime ReAct loop calls the frozen APIs. [![arXiv](https://img.shields.io/badge/arXiv-2609.29394-b31b1b.svg)](https://arxiv.org/abs/2609.29394)

- **RoboDawn**, Transferring the Intelligence of VLMs to Robotic Control: gives the VLM a thin discrete command interface that grounds `move`, `rotate`, `gripper`, and related commands into motion. [![arXiv](https://img.shields.io/badge/arXiv-2609.22966-b31b1b.svg)](https://arxiv.org/abs/2609.22966) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodawn.top/)

- **GPT-Policy**, In-Context Robot Learning with VLM Agents: compiles context for a VLM agent that issues robot-tool commands through a constrained controller. [![arXiv](https://img.shields.io/badge/arXiv-2609.19138-b31b1b.svg)](https://arxiv.org/abs/2609.19138) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cheng-haha.github.io/GPT-Policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cheng-haha/GPT-Policy-Eval)

- **RoboDojo GPT-6 Astra evaluation**, An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond: runs a VLM policy through the fixed RoboProbe harness on 42 simulation tasks and 2,100 trials; reports 28.97 average score and 22.48% average success, with real-robot testing halted for safety. [![arXiv](https://img.shields.io/badge/arXiv-2609.24170-b31b1b.svg)](https://arxiv.org/abs/2609.24170) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodojo-benchmark.com/report/gpt-6-astra-eval)

- **SafeHarness**, Coding Agents with an Obstacle-Aware Harness for Safe Robot Manipulation: adds obstacle-aware routing and contact execution to reduce collisions in generated robot controllers. [![arXiv](https://img.shields.io/badge/arXiv-2609.20822-b31b1b.svg)](https://arxiv.org/abs/2609.20822)

- **WetRobo**, A Reproducible Robot Kit for Coding Agents in Biological Laboratories: lets agents write and execute lab protocols while calling perception, planning, and simulation tools. [![arXiv](https://img.shields.io/badge/arXiv-2609.18435-b31b1b.svg)](https://arxiv.org/abs/2609.18435)

- **AGP**, Agent as Policy for Robotic Manipulation: writes runtime programs, executes them, and revises the policy from physical feedback. [![arXiv](https://img.shields.io/badge/arXiv-2609.12541-b31b1b.svg)](https://arxiv.org/abs/2609.12541) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agent-as-policy-2026/agent-as-policy)

- **PhysCaP**, Grounding Code-as-Policy Agent with Physics-Informed Exploration: adds information-seeking interactions to estimate hidden physical properties for robot manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2608.21031-b31b1b.svg)](https://arxiv.org/abs/2608.21031) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physcap.github.io/)

- **Agentic Push-T**, Revisiting the "Push-T" Robot Manipulation Task with Agentic Robotics: has a coding agent write the manipulation algorithm for Push-T without demonstrations. [![arXiv](https://img.shields.io/badge/arXiv-2608.18227-b31b1b.svg)](https://arxiv.org/abs/2608.18227)

- **GaP**, A Graph-as-Policy Multi-Agent Self-Learning Harness for Variational Automation Tasks: represents policy as a directed perception-planning-control graph and refines it in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2607.05369-b31b1b.svg)](https://arxiv.org/abs/2607.05369)

- **ASPIRE**: Agentic /Skills Discovery for Robotics. Writes and repairs control programs from execution traces, then stores validated fixes in a reusable skill library. [![arXiv](https://img.shields.io/badge/arXiv-2607.00272-b31b1b.svg)](https://arxiv.org/abs/2607.00272) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/ASPIRE)

- **ENPIRE**: Agentic Robot Policy Self-Improvement in the Real World. Resets scenes, executes policies, verifies outcomes, and refines policy or training code from real-robot feedback. [![arXiv](https://img.shields.io/badge/arXiv-2606.19980-b31b1b.svg)](https://arxiv.org/abs/2606.19980) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/gear/enpire/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/ENPIRE)

- **Physical Coding / HexaAnything**, Self-Evolving Coding Agents: From Digital Programs to Physical-World Intelligence: uses Code as World for symbolic task state and Code as Policy for execution; HexaAnything routes perception, planning, control, and VLA / WAM tools, verifies outcomes, and persists accepted traces as memory or training data. [![arXiv](https://img.shields.io/badge/arXiv-2609.35432-b31b1b.svg)](https://arxiv.org/abs/2609.35432) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/PhysicalCoding)

- **Harness VLA**: memory and visual feedback compose frozen VLA calls with analytic motion primitives. [![arXiv](https://img.shields.io/badge/arXiv-2607.08448-b31b1b.svg)](https://arxiv.org/abs/2607.08448) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harnessvla.github.io/)

- **Recursive Harness Distillation**: Astra writes a playbook and revises it from Luna’s execution feedback, so the cheaper agent can guide a frozen VLA. [![arXiv](https://img.shields.io/badge/arXiv-2609.33378-b31b1b.svg)](https://arxiv.org/abs/2609.33378) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://seungyeon.me/RHD/)

- **RoboICL**: frozen GPT-6 Astra controls a robot from demonstration context and bounded interaction memory, without robot-specific finetuning or a learned VLA. [![arXiv](https://img.shields.io/badge/arXiv-2609.34261-b31b1b.svg)](https://arxiv.org/abs/2609.34261) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mosi-ai.github.io/RoboICL-GPT6-Astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Mosi-AI/RoboICL)

- **SimEX**: a coding agent grows a toolbox of perception and action primitives in simulation, then writes a fresh code-as-policies script per instruction. Five real-robot trials adapt the toolbox and the simulator together. [![arXiv](https://img.shields.io/badge/arXiv-2609.38982-b31b1b.svg)](https://arxiv.org/abs/2609.38982) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-simex.github.io/)

- **OpenRUA**: coding agents use native ROS 2 from the terminal, treat sensor readings as file I/O, and revise manipulation programs from execution feedback. [![arXiv](https://img.shields.io/badge/arXiv-2610.02459-b31b1b.svg)](https://arxiv.org/abs/2610.02459)

- **URAI**, Make Code as Policy Great Again: a programming agent writes and revises reusable robot tools; an execution agent picks tools between complete local motions. [![arXiv](https://img.shields.io/badge/arXiv-2609.39018-b31b1b.svg)](https://arxiv.org/abs/2609.39018)

- **EmbodiedSWE**: coding agents solve long-horizon dexterous tasks, then turn successful programs into simulation demonstrations for policy training. [![arXiv](https://img.shields.io/badge/arXiv-2609.27308-b31b1b.svg)](https://arxiv.org/abs/2609.27308)

- **SpatialClaw**: a VLM writes iterative Python cells in a persistent kernel, mixing geometry tools with intermediate visual feedback. [![arXiv](https://img.shields.io/badge/arXiv-2606.13673-b31b1b.svg)](https://arxiv.org/abs/2606.13673)

- **EmbodiedRSI**: picks informative trials, tests competing hypotheses, and revises executable code, skills, and memory around a frozen robot model. [![arXiv](https://img.shields.io/badge/arXiv-2610.10498-b31b1b.svg)](https://arxiv.org/abs/2610.10498)

- **Recova**: a coding agent discovers recovery skills in a digital twin, then calls task and recovery policies with progress checks on the robot. [![arXiv](https://img.shields.io/badge/arXiv-2610.01178-b31b1b.svg)](https://arxiv.org/abs/2610.01178)

- **PyRUA-Lean**: composes robot primitives and frozen VLA calls inside persistent Python cells, with local checks and retries. [![arXiv](https://img.shields.io/badge/arXiv-2610.01939-b31b1b.svg)](https://arxiv.org/abs/2610.01939)

- **DynaHarness**: grounds runtime commands, monitors execution, and revises reusable robot programs only after regression checks. [![arXiv](https://img.shields.io/badge/arXiv-2609.40306-b31b1b.svg)](https://arxiv.org/abs/2609.40306)

- **HarnessPAI**: runs a fixed task program over perception and action primitives, then edits that code between rollouts and keeps repair skills that pass. [![arXiv](https://img.shields.io/badge/arXiv-2609.29166-b31b1b.svg)](https://arxiv.org/abs/2609.29166)

- **Eureka**: an LLM writes reward code from the environment source and task text, then revises it from RL returns. [![arXiv](https://img.shields.io/badge/arXiv-2310.12931-b31b1b.svg)](https://arxiv.org/abs/2310.12931)

- **Code-as-Monitor**: generates visual monitoring code for spatio-temporal constraints, including checks that fire before a violation. [![arXiv](https://img.shields.io/badge/arXiv-2412.04455-b31b1b.svg)](https://arxiv.org/abs/2412.04455)

- **ReKep**: turns language and RGB-D into Python constraint functions over 3D keypoints, then solves end-effector actions from those functions. [![arXiv](https://img.shields.io/badge/arXiv-2409.01652-b31b1b.svg)](https://arxiv.org/abs/2409.01652)

- **COAP**, Embodied Turing Machines: improvement is a diff to stateful robot code. A shared library is written, tested, and debugged across rounds, then frozen and replayed. Reports 70.24% success on RoboDojo’s 42 bimanual tasks. [![arXiv](https://img.shields.io/badge/arXiv-2610.12369-b31b1b.svg)](https://arxiv.org/abs/2610.12369)

- **AgenticGenTAMP**: coding agents synthesize one program per task-and-motion-planning environment; the frozen program then runs on held-out instances. [![arXiv](https://img.shields.io/badge/arXiv-2609.30233-b31b1b.svg)](https://arxiv.org/abs/2609.30233) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tomsilver/robocode)

- **PhysEvo**: keeps one model frozen and improves robot behavior from physical trials on RoboDojo and a real AgileX PiPER. [![arXiv](https://img.shields.io/badge/arXiv-2610.08995-b31b1b.svg)](https://arxiv.org/abs/2610.08995)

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

- **AdaHVLA**: separate agents analyze evidence, revise a code harness, and judge behavior, keeping a graph of hypotheses and observed effects. [![arXiv](https://img.shields.io/badge/arXiv-2609.29204-b31b1b.svg)](https://arxiv.org/abs/2609.29204)

- **RegenHarness**: proposes versioned edits to task templates, routing, and recovery rules, and only keeps a harness change after regression checks. [![arXiv](https://img.shields.io/badge/arXiv-2609.27612-b31b1b.svg)](https://arxiv.org/abs/2609.27612)

- **Zetta**: freezes the base policy and grows runtime critics, recovery playbooks, and tools from failure diagnosis and held-out promotion. [![arXiv](https://img.shields.io/badge/arXiv-2608.16590-b31b1b.svg)](https://arxiv.org/abs/2608.16590) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://air-embodied-brain.github.io/zetta/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/air-embodied-brain/Zetta-Embodiment)

- **SHAPER**: with model weights frozen, target-environment rollouts evolve reusable skills and the context-code harness around them. [![arXiv](https://img.shields.io/badge/arXiv-2608.11350-b31b1b.svg)](https://arxiv.org/abs/2608.11350)

- **VASO**: revises embodied skill contracts against temporal specifications and model-checking counterexamples. [![arXiv](https://img.shields.io/badge/arXiv-2606.05395-b31b1b.svg)](https://arxiv.org/abs/2606.05395) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://languagegroundedriskdetection.github.io/ProjectPage/vaso-webpage)

- **Code-as-Symbolic-Planner**: writes executable symbolic planning code from multimodal task context, then reuses those planning abstractions. [![arXiv](https://img.shields.io/badge/arXiv-2503.01700-b31b1b.svg)](https://arxiv.org/abs/2503.01700) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yongchao98.github.io/Code-Symbol-Planner)

- **Agentic Skill Discovery**: a language model writes tasks and reward code, RL trains the skill, and a visual check decides whether the skill enters a persistent library. [![arXiv](https://img.shields.io/badge/arXiv-2405.15019-b31b1b.svg)](https://arxiv.org/abs/2405.15019) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-skill-discovery.github.io)

- **RAX**: a coding agent explores a robot task, records successful preconditions, actions, and effects, then compiles a standalone Python controller that runs without the agent. [![arXiv](https://img.shields.io/badge/arXiv-2610.22496-b31b1b.svg)](https://arxiv.org/abs/2610.22496) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robot-agent-exploration.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robot-agent-exploration/rax)

- **ASENA**: connects a coding agent to robot sensing, supervised execution, and persistent experience. An optional learned navigation policy can be called as a tool. Model weights stay fixed while repeated tasks improve. [![arXiv](https://img.shields.io/badge/arXiv-2609.39207-b31b1b.svg)](https://arxiv.org/abs/2609.39207) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/gear/asena/)

- **EmbodiedEvo**: turns interaction feedback in a playground scene into reusable code skills and diagnostic lessons, then freezes them so a fresh agent can solve unseen scenes without weight updates. On RoboDojo-Sim the authors report an average score of 44.48 and 37.82% success. [![arXiv](https://img.shields.io/badge/arXiv-2610.18867-b31b1b.svg)](https://arxiv.org/abs/2610.18867) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/embodiedevo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Einsia/EmbodiedEvo)

- **Kinex**: a harness that connects coding agents to robots and simulators through device, tool, and skill layers. The agent reaches a configured device with executable tools. [![arXiv](https://img.shields.io/badge/arXiv-2612.12448-b31b1b.svg)](https://arxiv.org/abs/2612.12448) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stacx-lab.github.io/kinex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/stacx-lab/kinex)

- **BT-Agent**: an onboard language model makes task decisions, and behavior-tree skills check local execution conditions and return structured failure feedback. The paper reports onboard quadruped runs and a 161-task text benchmark, with 39 tasks evaluated in Habitat. [![arXiv](https://img.shields.io/badge/arXiv-2610.13862-b31b1b.svg)](https://arxiv.org/abs/2610.13862) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://goldengait.github.io/bt-agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fabiohuebel/bt-agent)

- **robot-use**: a coding agent writes short Python programs for bimanual SO-101 arms, with MCP tools and an optional MuJoCo preview. It checks cameras at program checkpoints, and a procedure becomes a skill only after repeated runs on different layouts. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tensortron/robot-use)

- **CarryOn**: a dual-loop harness around a frozen VLA. It keeps user and scene memory, shields actions with geometry, and revises recovery skills from reflection. [![arXiv](https://img.shields.io/badge/arXiv-2610.21453-b31b1b.svg)](https://arxiv.org/abs/2610.21453) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vincent2311.github.io/Projects/CarryOn/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JIA-Lab-research/CarryOn)

- **ChunkAct**: groups robot-tool primitives into reusable action chunks, and hands control back to the agent when a chunk fails. Chunks can be triggered online or compiled offline from agent memory. [![arXiv](https://img.shields.io/badge/arXiv-2610.18874-b31b1b.svg)](https://arxiv.org/abs/2610.18874)

- **RoboHarness**: connects a general-purpose LLM to visual-geometric tools, using clicks, tracked keypoints, and spatial constraints instead of a trained robot policy. [![arXiv](https://img.shields.io/badge/arXiv-2610.14018-b31b1b.svg)](https://arxiv.org/abs/2610.14018) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboharness-lab.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BinceQu/RoboHarness)

- **CoEvolve**: represents multi-robot coordination as executable code over fixed motor skills. A verifier checks each transition, and a rejected behavior is revised from the last accepted checkpoint. [![arXiv](https://img.shields.io/badge/arXiv-2610.23288-b31b1b.svg)](https://arxiv.org/abs/2610.23288)

- **SenseNova-RoboRSI**: a shared runtime revises the harness from execution traces while model weights stay fixed. On RoboDojo it reports an average score of 60.08 and 54.17% success, against a GPT-6 Astra baseline of 28.97. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenSenseNova/SenseNova-RoboRSI)

- **MOTIO**, Agentic Skill Engineering for Reality-Grounded Humanoid Loco-Manipulation: turns human-action videos, metric assets, and reusable robot skills into staged executable programs, then revises targets and contact logic using physics execution, multi-frame feedback, and human review. [![arXiv](https://img.shields.io/badge/arXiv-2610.33446-b31b1b.svg)](https://arxiv.org/abs/2610.33446) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://iiiiqiiii.github.io/motio/)

- **METATRON**, A Promptable Whole-Body Execution Layer for Humanoids: coding agents write and refine stateful skill programs that supply timed body goals and velocity commands to a frozen whole-body policy, without task-specific policy retraining. [![arXiv](https://img.shields.io/badge/arXiv-2610.38027-b31b1b.svg)](https://arxiv.org/abs/2610.38027) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/par/projects/metatron/)

- **Spotter**: a parallel VLM monitor intervenes only after confirming a failure, composes executable motion primitives for recovery, verifies the repair, and returns control to the frozen embodied policy. [![arXiv](https://img.shields.io/badge/arXiv-2609.36808-b31b1b.svg)](https://arxiv.org/abs/2609.36808) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zqc3117.github.io/Spotter/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zqc3117/Spotter)

- **Self-Building Labs**: an agent builds a laboratory digital twin, turns exploration guided by execution feedback into reusable Python skills with sensor conditions and recovery branches, and composes those skills into experimental workflows. [![arXiv](https://img.shields.io/badge/arXiv-2610.23826-b31b1b.svg)](https://arxiv.org/abs/2610.23826) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://self-building-labs.github.io/)

- **Recursia**, Learning to Compose: revises an executable stack of shared tools, skills, contracts, handoffs, and verification from execution traces, then freezes it for composition on new tasks. [![arXiv](https://img.shields.io/badge/arXiv-2610.24464-b31b1b.svg)](https://arxiv.org/abs/2610.24464) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cocacola-lab.github.io/Recursia-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cocacola-lab/Recursia)

- **Skill-RSI**, Compile Once, Run Cheap: a coding agent writes, tests, and repairs Python manipulation skills offline in simulation, freezes candidates before hidden-layout qualification, and deploys accepted files unchanged without continuous frontier-model control. [![arXiv](https://img.shields.io/badge/arXiv-2610.25114-b31b1b.svg)](https://arxiv.org/abs/2610.25114) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Orillusion/embodied-skill-rsi)

- **InstAgent**: represents heterogeneous robot cooperation as executable behavior trees, revises them from feedback, and checks capability bindings and handoffs. [![arXiv](https://img.shields.io/badge/arXiv-2610.23098-b31b1b.svg)](https://arxiv.org/abs/2610.23098) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://instagent01.github.io/)

- **AdaRSI**: writes and repairs tools and harness code before retrying from saved states; selectively finetunes VLA substeps that remain unreliable after those repairs. [![arXiv](https://img.shields.io/badge/arXiv-2610.20474-b31b1b.svg)](https://arxiv.org/abs/2610.20474)

- **HexaShell**: an acting agent controls robots through a lightweight CLI, while an optimizer turns failure traces into reusable tool programs with tests, retaining experience in code. [![arXiv](https://img.shields.io/badge/arXiv-2610.23479-b31b1b.svg)](https://arxiv.org/abs/2610.23479) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/HexaShell)

- **Fly-by-Code**: writes aerial manipulation programs and separate diagnostic programs that change viewpoints or test physical hypotheses, then uses their results to revise the task program. [![arXiv](https://img.shields.io/badge/arXiv-2610.12549-b31b1b.svg)](https://arxiv.org/abs/2610.12549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fly-by-code.github.io/)

- **RAPID**, Robot Agentic Programming from Demonstrations: infers task specifications, action primitives, and an interactive test environment from one visual demonstration, then validates and revises programs centered on object relations. [![arXiv](https://img.shields.io/badge/arXiv-2609.30249-b31b1b.svg)](https://arxiv.org/abs/2609.30249) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yuyaoliu.me/projects/rapid/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nature21/RAPID)

- **AgenticRoboRL**: trains a planner with SFT and multi-turn RL inside a fixed harness, supporting VLA tool calls and generated Python control code while leaving the executor unchanged. [![arXiv](https://img.shields.io/badge/arXiv-2610.28589-b31b1b.svg)](https://arxiv.org/abs/2610.28589) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xinxinliu-ai.github.io/AgenticRoboRL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xinxinliu-ai/AgenticRoboRL)

- **SERA**: revises planning guidance, verdict criteria, and supported executable harness rules from rollout feedback while keeping the VLA fixed; freezes the selected configuration before held-out evaluation. [![arXiv](https://img.shields.io/badge/arXiv-2610.29560-b31b1b.svg)](https://arxiv.org/abs/2610.29560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stevenkkxs.github.io/sera-webpage/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/StevenKKXS/SERA)

- **Scale and Selection**: an optimizer coding agent revises a robot harness with visual interfaces, testing generalization through larger rollout batches and paired incumbent-candidate selection. [![arXiv](https://img.shields.io/badge/arXiv-2609.39304-b31b1b.svg)](https://arxiv.org/abs/2609.39304)

- **HARBOR**: coding agents develop simulation tasks, reward code, and policy-training configurations through persistent artifacts, executable gates, and parallel experiments. [![arXiv](https://img.shields.io/badge/arXiv-2606.08610-b31b1b.svg)](https://arxiv.org/abs/2606.08610) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://supersglzc.github.io/harbor-rl/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/supersglzc/harbor-rl)

- **RoboArchitect**: diagnoses rollout failures and revises control code and persistent memory around a frozen policy, then evaluates the harness on held-out scenes and tasks. [![arXiv](https://img.shields.io/badge/arXiv-2610.42141-b31b1b.svg)](https://arxiv.org/abs/2610.42141) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboarchitect-ai.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboarchitect-ai/RoboArchitect)

- **TinyAstral**: coding agents revise a frozen teacher's tool, feedback, memory, and recovery harness through paired checks, then distill its reasoning and tool use into a smaller trained planner that runs the same frozen harness. [![arXiv](https://img.shields.io/badge/arXiv-2610.41216-b31b1b.svg)](https://arxiv.org/abs/2610.41216) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://garfield-kh.github.io/TinyAstral/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Garfield-kh/TinyAstral)

- **CaPtain**: synthetic SFT and multi-turn RL train a small VLM to generate Python programs calling perception, geometry, and guarded-motion APIs; a privileged critic supplies training feedback but stays out of deployment. [![arXiv](https://img.shields.io/badge/arXiv-2610.40799-b31b1b.svg)](https://arxiv.org/abs/2610.40799) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://waltstephen.github.io/captain/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/waltstephen/CaPtain)

- **Auriga**: controls two arms through direct tools or generated multi-step Python programs, previews trajectories before motion, and repairs execution from tolerance and grasping feedback. [![arXiv](https://img.shields.io/badge/arXiv-2611.01112-b31b1b.svg)](https://arxiv.org/abs/2611.01112) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://auriga.stelledge.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lose4578/Auriga)

- **uni-robot-agent**: gives open-weight agents shared robot-tool interfaces and execution feedback across environments, supporting direct tool control or hybrid execution with compatible action models. [![arXiv](https://img.shields.io/badge/arXiv-2611.01560-b31b1b.svg)](https://arxiv.org/abs/2611.01560) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Open-RUA/uni-robot-agent)

- **TAMPAgent**: writes sandboxed Python scripts that build a computation graph linking perception and motion tools to belief-space task-and-motion constraints, certifies the next action, then observes and replans. [![arXiv](https://img.shields.io/badge/arXiv-2611.03584-b31b1b.svg)](https://arxiv.org/abs/2611.03584) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umishra.me/TAMPAgent/)

- **REA**: a reasoning agent writes and selects capabilities offline; a lightweight runtime routes execution among frozen code programs, learned policies, and tool controllers, consulting the slower model only at execution boundaries. [![arXiv](https://img.shields.io/badge/arXiv-2610.42053-b31b1b.svg)](https://arxiv.org/abs/2610.42053) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mikeeeeeeeeeeeeee.github.io/REA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/InfRec-Cardinal/REA)

- **VISTA**: a meta coding agent probes failures in simulation and repairs executable skills and decision logic, keeping frozen harness versions, evaluation evidence, and revision lineage in a graph. [![arXiv](https://img.shields.io/badge/arXiv-2610.35051-b31b1b.svg)](https://arxiv.org/abs/2610.35051) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agenticei.github.io/VISTA-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AgenticEI/VISTA)

- **RoboDoctor**: a frozen multimodal agent diagnoses policy action chunks, releases a bounded prefix or corrects execution through grounded end-effector and joint tools, then verifies the effect and records conditions for reuse. [![arXiv](https://img.shields.io/badge/arXiv-2610.35604-b31b1b.svg)](https://arxiv.org/abs/2610.35604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robodoctor-rsi.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/THUSI-Lab/RoboDoctor)

- **The Trinity**: a general-agent harness generates verifiable training worlds and revises reusable capability modules through versioned function interfaces, routing tasks to compatible executable harnesses while the backbone stays frozen. Its demonstrations include robot use. [![arXiv](https://img.shields.io/badge/arXiv-2610.36077-b31b1b.svg)](https://arxiv.org/abs/2610.36077) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://trinity-rsi.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/InfRec-Cardinal/The-Trinity)

- **HALO**, Perceptive Humanoid Motion from Simulation: a VLM writes and revises ordered plans through a fixed skill-tool interface, checking completion, retrying, or inserting steps from visual feedback; learned motion generation and tracking execute each subtask. [![arXiv](https://img.shields.io/badge/arXiv-2611.06908-b31b1b.svg)](https://arxiv.org/abs/2611.06908) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://apple-aiml-research.github.io/ml-halo/)

- **MetaAct**: Compiles typed action rules learned from execution feedback into deterministic guards and validates them by replaying trajectories. [![arXiv](https://img.shields.io/badge/arXiv-2611.20655-b31b1b.svg)](https://arxiv.org/abs/2611.20655) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BaiCubed/MetaAct)

- **Tripwire (TRIP)**: For each policy call, the agent writes a stateful Python monitor that can interrupt execution and return control with a reason. [![arXiv](https://img.shields.io/badge/arXiv-2611.27182-b31b1b.svg)](https://arxiv.org/abs/2611.27182)

- **MARGIN**: Uses the remaining time budget of the slowest successful rollout to prioritize fragile control programs for repair. [![arXiv](https://img.shields.io/badge/arXiv-2611.32093-b31b1b.svg)](https://arxiv.org/abs/2611.32093)

- **SEEK**: Retains executable manipulation procedures alongside measured action effects and chooses each action from the current scene. [![arXiv](https://img.shields.io/badge/arXiv-2611.33915-b31b1b.svg)](https://arxiv.org/abs/2611.33915) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zeyangguan.github.io/SEEK-Agentic-Robot-Manipulation/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation)

- **Code as Tactile Supervisor (CaTS)**: Extracts stages and contact relations from one RGB-D demonstration and synthesizes tactile monitors for each stage. [![arXiv](https://img.shields.io/badge/arXiv-2611.38632-b31b1b.svg)](https://arxiv.org/abs/2611.38632) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://iairplane.github.io/tactile_agent_page/)

- **Pixel Code Policy**: A coding agent learns from demonstrations by writing a program that extracts RGB features, maps them to motions and tracks task state. [![arXiv](https://img.shields.io/badge/arXiv-2611.40331-b31b1b.svg)](https://arxiv.org/abs/2611.40331) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jianghanxiao.github.io/pixel-code-policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Jianghanxiao/PixelCodePolicy)

- **CaAP**: The agent programs when to observe execution and suspends the policy with scene and program state intact when its assumptions fail. [![arXiv](https://img.shields.io/badge/arXiv-2611.40563-b31b1b.svg)](https://arxiv.org/abs/2611.40563) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://hollow2003.github.io/CaAP-ProjectPage/)

- **ORCAs**: Coding agents use instructions and privileged simulator state to build reusable task and motion planners that generate demonstrations. [![arXiv](https://img.shields.io/badge/arXiv-2612.00846-b31b1b.svg)](https://arxiv.org/abs/2612.00846)

- **SCAR**: Registers skills with typed interfaces and state predicates, checking both prior completion and current readiness before advancing a stage. [![arXiv](https://img.shields.io/badge/arXiv-2612.01225-b31b1b.svg)](https://arxiv.org/abs/2612.01225)

- **Code as DAgger**: An agent inspects policy rollouts and writes a reusable recovery program that supplies corrective actions during later rollouts. [![arXiv](https://img.shields.io/badge/arXiv-2612.10332-b31b1b.svg)](https://arxiv.org/abs/2612.10332) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://shunkaizhou.github.io/code-as-dagger/)

- **R²SI**: Revises shared Python tools, instructions and execution settings across tasks while keeping the reasoning and policy models frozen. [![arXiv](https://img.shields.io/badge/arXiv-2612.11024-b31b1b.svg)](https://arxiv.org/abs/2612.11024) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/manifoldai-research/R2SI)

- **PyRUA-Coder 1.0**: Combines end-effector commands and high-level function calls in executable code, using line annotations to retain reasoning context. [![arXiv](https://img.shields.io/badge/arXiv-2612.17172-b31b1b.svg)](https://arxiv.org/abs/2612.17172) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dagroup-pku.github.io/PyRUA-Lean/coder/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Coder)

- **ReCaP**: A coded monitor watches a compiled policy and calls a recovery agent only when a disturbance threatens execution, then lets the policy resume. [![arXiv](https://img.shields.io/badge/arXiv-2612.17848-b31b1b.svg)](https://arxiv.org/abs/2612.17848)

- **AGenCode**: Coding agents write closed-loop controllers, run them on training instances and revise the scripts from execution feedback for use on unseen instances. [![arXiv](https://img.shields.io/badge/arXiv-2612.20951-b31b1b.svg)](https://arxiv.org/abs/2612.20951) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agencodeweb.github.io/)

- **Auto-Insert**: Constrains insertion programs with a fixed sequence of stages, calibrated vision-to-motion mappings and phase-specific force noise checks. [![arXiv](https://img.shields.io/badge/arXiv-2612.22108-b31b1b.svg)](https://arxiv.org/abs/2612.22108) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/dexmal/Auto-Insert)

- **RehearseBot**: Agents reconstruct a physical sandbox from observations and rehearse manipulation programs against task specifications before execution. [![arXiv](https://img.shields.io/badge/arXiv-2612.24939-b31b1b.svg)](https://arxiv.org/abs/2612.24939)

- **Explicit Intelligence**: Represents tasks as nested statecharts of interpretable programs so that skills can be adapted by editing parameters or code. [![arXiv](https://img.shields.io/badge/arXiv-2612.26639-b31b1b.svg)](https://arxiv.org/abs/2612.26639)

- **LOGIC**: Generates parameterized controllers for competing geometric hypotheses and uses rollouts to tune parameters and select programs. [![arXiv](https://img.shields.io/badge/arXiv-2612.30258-b31b1b.svg)](https://arxiv.org/abs/2612.30258)

- **VSAP**: An offline agent builds a digital twin, selects visual references and compiles motion limits and phase logic into a visual servoing specification. [![arXiv](https://img.shields.io/badge/arXiv-2612.36946-b31b1b.svg)](https://arxiv.org/abs/2612.36946) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vsap-robot.github.io)

- **MAESTRO**: A VLM writes robot programs using perception, planning and control tools, then checks execution visually and replans after failures. [![arXiv](https://img.shields.io/badge/arXiv-2511.00917-b31b1b.svg)](https://arxiv.org/abs/2511.00917) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://maestro-robot.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/penn-pal-lab/maestro)

- **Skill2Real**: Learns executable skills through a shared API for simulation and real robots. [![arXiv](https://img.shields.io/badge/arXiv-2610.02788-b31b1b.svg)](https://arxiv.org/abs/2610.02788)

- **RoboRSI**: Divides a task into skills with explicit interfaces, traces failures to individual branches and revises only the responsible branch. [![arXiv](https://img.shields.io/badge/arXiv-2610.12424-b31b1b.svg)](https://arxiv.org/abs/2610.12424) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.noematrix.ai/blog/2-roborsi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nssmd/RoboRSI)

- **Flip Anything**: A coding agent uses physics feedback to combine grasping, handovers and pushing into reactive bimanual flipping programs. [![arXiv](https://img.shields.io/badge/arXiv-2611.11941-b31b1b.svg)](https://arxiv.org/abs/2611.11941) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://berkeleyautomation.github.io/flipanything/)

- **ACE-CaP-0**: Uses demonstrations on request and simulation trials to guide the development of reusable robot code policies. [![arXiv](https://img.shields.io/badge/arXiv-2611.16872-b31b1b.svg)](https://arxiv.org/abs/2611.16872) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://acerobotics2025.github.io/ACE-CaP/)

- **ACAP**: Assigns persistent coding agents to different robot control groups so that independent motions can run asynchronously while coupled motions are coordinated. [![arXiv](https://img.shields.io/badge/arXiv-2611.31205-b31b1b.svg)](https://arxiv.org/abs/2611.31205) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://projects.zxhezexin.com/acap)

- **RESET**: Reconstructs a contact-rich task from one demonstration, freezes its success test and revises task graphs and skill code from failures at individual nodes. [![arXiv](https://img.shields.io/badge/arXiv-2611.31894-b31b1b.svg)](https://arxiv.org/abs/2611.31894) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zainzh.github.io/RESET/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZainZh/RESET)

- **Skeptic**: Uses depth and proprioception to record action effects separately from inferred causes when revising skill programs. [![arXiv](https://img.shields.io/badge/arXiv-2611.33560-b31b1b.svg)](https://arxiv.org/abs/2611.33560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wenfangsun.cn/Skeptic/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lmsdss/Skeptic)

- **RegHarness**: Replays accepted program steps from reset, requires two checks before accepting another step and uses failure logs to revise the harness across runs. [![arXiv](https://img.shields.io/badge/arXiv-2611.33739-b31b1b.svg)](https://arxiv.org/abs/2611.33739)

- **DemoFoundry**: Coding agents reconstruct task geometry and write interaction programs to generate demonstrations, using a video renderer trained on paired proxy and real footage. [![arXiv](https://img.shields.io/badge/arXiv-2611.34671-b31b1b.svg)](https://arxiv.org/abs/2611.34671) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robbinw.github.io/DemoFoundry-Web) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RobbinW/DemoFoundry)

- **RoboEvo²**: A coding agent searches for code or hybrid solutions to policy failures and turns verified corrections into training examples for the next policy. [![arXiv](https://img.shields.io/badge/arXiv-2611.34675-b31b1b.svg)](https://arxiv.org/abs/2611.34675) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaiknower.github.io/RoboEvo2/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kaiknower/RoboEvo2)

- **Structuring Robotic Harnesses Through Adversarial and Collaborative Play**: A second agent inspects the current policy and proposes challenging variations or related tasks for code refinement. [![arXiv](https://img.shields.io/badge/arXiv-2611.37676-b31b1b.svg)](https://arxiv.org/abs/2611.37676) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rally-robot.github.io/)

- **LabApprentice**: A laboratory agent retains executable tools, written skills and measurements across experiments while keeping model weights fixed. [![arXiv](https://img.shields.io/badge/arXiv-2611.40568-b31b1b.svg)](https://arxiv.org/abs/2611.40568)

- **Harness²**: A coding agent builds a staged manipulation harness in simulation, including visuomotor skills for a VLM to invoke. [![arXiv](https://img.shields.io/badge/arXiv-2611.41846-b31b1b.svg)](https://arxiv.org/abs/2611.41846) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://galaxygeneralrobotics.github.io/Harness-2/)

- **TouchMem**: Encodes contact signals into compact features for code generation and retrieves earlier manipulation experience for skill reuse. [![arXiv](https://img.shields.io/badge/arXiv-2612.01109-b31b1b.svg)](https://arxiv.org/abs/2612.01109) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://flyingc2004.github.io/TouchMem/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FVL-Repo/TouchMem)

- **KnowinAgent-for-RoboDojo**: An agent revises instructions and Python helpers during practice and reviews them across runs to remove scene-specific assumptions. [![arXiv](https://img.shields.io/badge/arXiv-2612.01893-b31b1b.svg)](https://arxiv.org/abs/2612.01893) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Robo-Harness/KnowinAgent-for-RoboDojo)

- **GigaEvo-Robotics**: Combines rollout feedback with quality-diversity search to evolve executable planners for long-horizon mobile manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.02290-b31b1b.svg)](https://arxiv.org/abs/2612.02290) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gigaevo-robotics.github.io/)

- **ToaSt**: A tactile interpreter converts sensor images into physical state that generated robot programs can query and branch on. [![arXiv](https://img.shields.io/badge/arXiv-2612.10533-b31b1b.svg)](https://arxiv.org/abs/2612.10533) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaewony-agilab.github.io/ToaSt/)

- **Robota-RSI**: Coding agents revise harness instructions and executable tools from execution feedback while the underlying models stay frozen. [![arXiv](https://img.shields.io/badge/arXiv-2612.13193-b31b1b.svg)](https://arxiv.org/abs/2612.13193) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robota-ai.github.io/robota-rsi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robota-ai/robota)

- **PACE**: Gives a coding agent executable tools for structuring manipulation phases, probing alternative explanations and verifying changes in paired trials. [![arXiv](https://img.shields.io/badge/arXiv-2612.14682-b31b1b.svg)](https://arxiv.org/abs/2612.14682)

- **DemoEvo**: A coding agent refines a robot program across simulated layouts, first using ground-truth poses and then RGB-D observations. [![arXiv](https://img.shields.io/badge/arXiv-2612.19550-b31b1b.svg)](https://arxiv.org/abs/2612.19550) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xinchen-stars.github.io/demoevo-website/)

- **RTGR**: Requests hands-on teaching for failed segments and converts the measured robot motions into reusable skill code. [![arXiv](https://img.shields.io/badge/arXiv-2612.20904-b31b1b.svg)](https://arxiv.org/abs/2612.20904) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rtgr-robot.github.io/)

- **AGCCD**: Co-designs a gripper and its control code by tracing simulated failures to design or control choices. [![arXiv](https://img.shields.io/badge/arXiv-2612.23116-b31b1b.svg)](https://arxiv.org/abs/2612.23116) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-design.github.io/)

- **SCALPEL**: Locates the action responsible for a failure, patches only that action and specifies the physical conditions under which the patch applies. [![arXiv](https://img.shields.io/badge/arXiv-2612.23648-b31b1b.svg)](https://arxiv.org/abs/2612.23648)

- **Fast Monitor, Slow Agent**: Trains a phase-aware monitor to decide when a running code policy needs to pause for agent review. [![arXiv](https://img.shields.io/badge/arXiv-2612.26338-b31b1b.svg)](https://arxiv.org/abs/2612.26338)

- **Act, Observe, Evolve**: Replays recorded actions to check deformable object models and tests executable manipulation skills from shared simulation states. [![arXiv](https://img.shields.io/badge/arXiv-2612.28265-b31b1b.svg)](https://arxiv.org/abs/2612.28265) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tsingqingyun.github.io/AOE-Act-Observe-Evolve/)

- **GrimoDex**: Uses hand-specific physical knowledge and tactile feedback to refine code policies across different dexterous hands. [![arXiv](https://img.shields.io/badge/arXiv-2612.28344-b31b1b.svg)](https://arxiv.org/abs/2612.28344) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://oscarhuangwind.github.io/GrimoDex/)

- **Native-RUA**: Post-trains an open-weight VLM to write executable Python subgoals from RGB images and robot state. [![arXiv](https://img.shields.io/badge/arXiv-2612.28879-b31b1b.svg)](https://arxiv.org/abs/2612.28879) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wzdthu.github.io/NativeRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WZDTHU/NativeRUA)

- **EdgeRunner**: Explores candidate subproblems with programs before deciding which parts of a task need reinforcement learning. [![arXiv](https://img.shields.io/badge/arXiv-2612.29497-b31b1b.svg)](https://arxiv.org/abs/2612.29497) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaraxxus-me.github.io/EdgeRunner/)

- **InterHarness**: An agent writes whole-body programs that pair kinematic references with physics-tested grasps and executable checks to generate robot data. [![arXiv](https://img.shields.io/badge/arXiv-2612.29980-b31b1b.svg)](https://arxiv.org/abs/2612.29980) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhuyf456.github.io/InterHarness/)

- **ManiCycle**: A coding agent writes task and reset programs to collect verified demonstrations before policy training and subsequent weight updates. [![arXiv](https://img.shields.io/badge/arXiv-2612.30834-b31b1b.svg)](https://arxiv.org/abs/2612.30834) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manicycle.github.io/)

- **CodeMotion**: A coding agent splits tasks into subtasks, prompts a human motion model and writes a program combining motions and contacts on a whole-body tracker. [![arXiv](https://img.shields.io/badge/arXiv-2612.32134-b31b1b.svg)](https://arxiv.org/abs/2612.32134)

- **PRIME**: Trains an agent to write Python for RGB-D measurements, trajectory computation and execution in procedural environments built by a separate coding agent. [![arXiv](https://img.shields.io/badge/arXiv-2612.33800-b31b1b.svg)](https://arxiv.org/abs/2612.33800) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umass-embodied-agi.github.io/PRIME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/UMass-Embodied-AGI/PRIME)

- **A Cross-Embodiment Agent for Humanoid Loco-Manipulation**: Uses onboard observations to issue direct commands or write sensor-reactive programs across bipedal and wheeled robots. [![arXiv](https://img.shields.io/badge/arXiv-2612.35138-b31b1b.svg)](https://arxiv.org/abs/2612.35138)

- **SIMON**: Writes editable whole-body motion programs, compares tracking results with kinematic references and revises failed motions. [![arXiv](https://img.shields.io/badge/arXiv-2612.35514-b31b1b.svg)](https://arxiv.org/abs/2612.35514) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://simon-agentic-humanoid.github.io/)

- **LongRua-Mech**: Combines Python programs written within each episode with runtime checks on observations and manipulation progress. [![arXiv](https://img.shields.io/badge/arXiv-2612.36158-b31b1b.svg)](https://arxiv.org/abs/2612.36158) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LongShine-AI-Research/LongRua-Mech)

- **EmbodyAgent**: Distills successful teacher explanations and control programs into a VLM, then improves the student through online reinforcement learning. [![arXiv](https://img.shields.io/badge/arXiv-2611.26196-b31b1b.svg)](https://arxiv.org/abs/2611.26196)

- **NavRSI**: A designer agent analyzes failed navigation trajectories and revises a frozen navigator’s tools and execution harness. Only the designer sees privileged diagnostics. [![arXiv](https://img.shields.io/badge/arXiv-2611.27499-b31b1b.svg)](https://arxiv.org/abs/2611.27499)

- **COHERE**: Separate planners direct task execution and scene resets through a shared robot agent, turning resets into additional practice for reusable skills. [![arXiv](https://img.shields.io/badge/arXiv-2612.27471-b31b1b.svg)](https://arxiv.org/abs/2612.27471) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://hydrofoooil.github.io/COHERE/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysicalRSI/COHERE)

- **HERON-WorldRUA-Preview**: Maintains robot geometry, scene geometry and grasped objects in code, then checks candidate trajectories against that state before moving. [![arXiv](https://img.shields.io/badge/arXiv-2612.29099-b31b1b.svg)](https://arxiv.org/abs/2612.29099)

- **WBC-Agent**: Skill programs specify targets for selected body parts. A real-time whole-body controller coordinates the remaining joints. [![arXiv](https://img.shields.io/badge/arXiv-2612.32725-b31b1b.svg)](https://arxiv.org/abs/2612.32725)

- **HuGo**: An LLM writes closed-loop control code against a fixed whole-body policy and revises it using measurements from trial runs. [![arXiv](https://img.shields.io/badge/arXiv-2609.30594-b31b1b.svg)](https://arxiv.org/abs/2609.30594)

- **AgentHOI**: The agent combines learned behaviors into state-feedback programs, tests them in simulation and saves successful routines. [![arXiv](https://img.shields.io/badge/arXiv-2612.07435-b31b1b.svg)](https://arxiv.org/abs/2612.07435)

- **ReSkill**: The agent locates failures in an object-centric task graph and tests skill changes in paired runs of the full task. [![arXiv](https://img.shields.io/badge/arXiv-2611.10510-b31b1b.svg)](https://arxiv.org/abs/2611.10510)

- **HoloAgent-0**: The system turns instructions into executable skill graphs, schedules shared resources and requests clarification or replans as execution unfolds. [![arXiv](https://img.shields.io/badge/arXiv-2606.23565-b31b1b.svg)](https://arxiv.org/abs/2606.23565)

- **AgentChord**: The planner compiles recovery branches into the task graph so monitors can trigger them immediately when execution goes wrong. [![arXiv](https://img.shields.io/badge/arXiv-2605.11951-b31b1b.svg)](https://arxiv.org/abs/2605.11951) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://edem-ai.github.io/AgentChord/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EDEM-AI/AgentChord)

- **TENET**: Typed contracts govern which version of a robot program can run and when to roll back to a verified version. [![arXiv](https://img.shields.io/badge/arXiv-2612.29296-b31b1b.svg)](https://arxiv.org/abs/2612.29296)

- **BennuFork**: Coding agents test competing fixes to the same controller. Paired, interleaved trials determine which changes to keep. [![arXiv](https://img.shields.io/badge/arXiv-2612.07080-b31b1b.svg)](https://arxiv.org/abs/2612.07080) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodion.github.io/BennuFork/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Embodion/BennuFork)

- **ManipISA**: An instruction set makes the meaning of each manipulation command explicit so a planner and a low-level executor can share the same interface. [![arXiv](https://img.shields.io/badge/arXiv-2612.05002-b31b1b.svg)](https://arxiv.org/abs/2612.05002) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Harbara-Ai/ManipISA)

- **LEAP**: The agent expresses feasible actions in Lean 4, separates hard constraints from user preferences and checks the chosen motion before execution. [![arXiv](https://img.shields.io/badge/arXiv-2611.36564-b31b1b.svg)](https://arxiv.org/abs/2611.36564) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WeichenFan/LEAP)

- **VLAs Execute, Code Recovers**: Recovery code uses 3D regions measured from successful trials to clear obstacles between calls to a frozen VLA. [![arXiv](https://img.shields.io/badge/arXiv-2611.32245-b31b1b.svg)](https://arxiv.org/abs/2611.32245)

- **Encore**: A coding agent studies demonstrations, writes policies against a fixed API and revises them through rollouts before freezing them for evaluation. [![arXiv](https://img.shields.io/badge/arXiv-2609.37359-b31b1b.svg)](https://arxiv.org/abs/2609.37359) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yifank.github.io/encore/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YIFANK/encore)

- **PyRUA-Dex**: Coding agents explore bimanual skills in parallel, combine successful attempts into one program and refine it across randomized layouts. [![arXiv](https://img.shields.io/badge/arXiv-2611.33144-b31b1b.svg)](https://arxiv.org/abs/2611.33144) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vme0522.github.io/PyRUA-Dex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DAGroup-PKU/PyRUA-Lean/tree/dex)

- **RPG**: The agent rehearses tasks in simulation and uses failure traces to write and refine reusable symbolic skills before real-world deployment. [![arXiv](https://img.shields.io/badge/arXiv-2610.02204-b31b1b.svg)](https://arxiv.org/abs/2610.02204) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rpg-robot.github.io/)

- **Robot Design-and-Use Agent**: The agent searches over robot designs and executable control policies together, testing how each design affects task success, torque and component cost. [![arXiv](https://img.shields.io/badge/arXiv-2612.30328-b31b1b.svg)](https://arxiv.org/abs/2612.30328) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rdu-agent.github.io/)

- **CoGrow**: An executable planner assembles skills. The system uses failed stages to revise the plan and target further training at the controllers responsible. [![arXiv](https://img.shields.io/badge/arXiv-2612.18192-b31b1b.svg)](https://arxiv.org/abs/2612.18192) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PKU-VaLuE-Lab/CoGrow)

- **DexRUA-Zero**: The agent learns explicit programs for contact transitions by exploring simulated objects. At deployment it calls those programs to perform dexterous tasks. [![arXiv](https://img.shields.io/badge/arXiv-2612.10606-b31b1b.svg)](https://arxiv.org/abs/2612.10606)

- **CARIO**: A coding agent inspects the scene and robot posture, then chooses a tool call or a Python program for the next step of mobile manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.10357-b31b1b.svg)](https://arxiv.org/abs/2612.10357) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.dstarai.com/cario/)

- **Agentic Data Curation**: Coding agents write demonstration generators, train policies on the resulting data and trace failures back to the generator or training recipe. [![arXiv](https://img.shields.io/badge/arXiv-2612.06252-b31b1b.svg)](https://arxiv.org/abs/2612.06252) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yolandaxzhu.com/agentic-data-curation/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YolandaXZhu/agentic-data-curation)

- **ReSOAR**: The planner connects natural-language steps with formal start and stop conditions. Background controllers can interrupt execution when a higher-priority event occurs. [![arXiv](https://img.shields.io/badge/arXiv-2612.02952-b31b1b.svg)](https://arxiv.org/abs/2612.02952)

- **Demo2Skill**: The agent reconstructs a simulation scene from a demonstration, verifies skill programs there and adapts them to objects with different shapes. [![arXiv](https://img.shields.io/badge/arXiv-2611.39453-b31b1b.svg)](https://arxiv.org/abs/2611.39453) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://orangerangeangenge.github.io/Demo2Skill/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OrangeRangeAngeNge/Demo2Skill)

- **BeyondContact**: A contact program assigns a purpose and priority to each contact. Whole-body optimization transfers the interaction to new bodies and objects and checks that each contact serves its purpose. [![arXiv](https://img.shields.io/badge/arXiv-2612.08389-b31b1b.svg)](https://arxiv.org/abs/2612.08389) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://daydreamer-f.github.io/BeyondContact/)

- **ReEnact**: A coding agent writes a task specification from human video. A compiler uses physics checks to synthesize and repair whole-body motions before rendering the demonstration. [![arXiv](https://img.shields.io/badge/arXiv-2612.01632-b31b1b.svg)](https://arxiv.org/abs/2612.01632)

- **InterEvolve**: An agent revises staged reward programs using trial outcomes and a library of verified programs. A numerical optimizer tunes the constants before the controller tries again. [![arXiv](https://img.shields.io/badge/arXiv-2610.02196-b31b1b.svg)](https://arxiv.org/abs/2610.02196) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sirui-xu.github.io/InterEvolve)

- **Physical Agentic AI**: The planner assigns each phase to a robot and a typed skill. A separate controller checks capabilities, state and workflow constraints before execution. [![arXiv](https://img.shields.io/badge/arXiv-2608.22657-b31b1b.svg)](https://arxiv.org/abs/2608.22657)

- **Neurosymbolic Embodied Agents**: The agent grounds predicates from observations and uses PDDL transition rules to restrict plan generation to applicable actions. [![arXiv](https://img.shields.io/badge/arXiv-2608.16794-b31b1b.svg)](https://arxiv.org/abs/2608.16794)

- **ResetBot**: A coding agent generates and tests simulation resets that restore actuator targets and controller history along with the physical state for humanoid training. [![arXiv](https://img.shields.io/badge/arXiv-2612.31359-b31b1b.svg)](https://arxiv.org/abs/2612.31359)

- **Dataset as Policy**: A coding agent splits dexterous demonstrations at changes in hand contact and adapts the resulting segments into programs for new tasks. [![arXiv](https://img.shields.io/badge/arXiv-2612.14378-b31b1b.svg)](https://arxiv.org/abs/2612.14378) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jingliangli.com/DaP/)

- **Agentic-Teacher**: The agent diagnoses recurring errors and writes closed-loop policies that take over from failure states to collect corrective trajectories for VLA training. [![arXiv](https://img.shields.io/badge/arXiv-2611.17394-b31b1b.svg)](https://arxiv.org/abs/2611.17394)

- **HIGenNTO**: A coding agent compiles interaction tasks into prompts, constraints and scene programs that guide humanoid motion generation. [![arXiv](https://img.shields.io/badge/arXiv-2609.22611-b31b1b.svg)](https://arxiv.org/abs/2609.22611)

- **LinkAgent 1.0**: A dialogue agent routes follow-up instructions to active tasks. A task agent revises a hierarchical execution graph using visual feedback and goal checks. [![arXiv](https://img.shields.io/badge/arXiv-2612.22771-b31b1b.svg)](https://arxiv.org/abs/2612.22771)

- **EviPilot**: A persistent Python workspace lets the model combine tools, compute over their outputs and reuse intermediate results across interactions. [![arXiv](https://img.shields.io/badge/arXiv-2612.05163-b31b1b.svg)](https://arxiv.org/abs/2612.05163) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xpeng-robotics.github.io/EviPilot/)

- **BISON**: The system infers a symbolic high-level policy from demonstrations and pairs it with a neural controller trained to execute the underlying motions. [![arXiv](https://img.shields.io/badge/arXiv-2605.15975-b31b1b.svg)](https://arxiv.org/abs/2605.15975)

- **Cybo-Waiter**: A vision-language model compiles instructions into task programs. The robot checks preconditions and success predicates against 3D measurements before advancing. [![arXiv](https://img.shields.io/badge/arXiv-2603.10675-b31b1b.svg)](https://arxiv.org/abs/2603.10675)

- **PLanAR**: The planner represents objects with predicates and skills with preconditions and effects. Execution feedback updates the symbolic state and triggers replanning. [![arXiv](https://img.shields.io/badge/arXiv-2602.01662-b31b1b.svg)](https://arxiv.org/abs/2602.01662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://planar-robot.github.io/)

- **RoboScript**: The system generates manipulation code from free-form requests and tests it with perception, motion planning and control on simulated and real robots. [![arXiv](https://img.shields.io/badge/arXiv-2402.14623-b31b1b.svg)](https://arxiv.org/abs/2402.14623)

- **AURA**: Agents write YAML workflows containing rewards, domain randomization and training settings. Static checks catch invalid configurations before training starts. [![arXiv](https://img.shields.io/badge/arXiv-2506.02507-b31b1b.svg)](https://arxiv.org/abs/2506.02507) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aura-research.org/)

- **STRIDE**: An LLM writes reward code for humanoid locomotion and revises it using feedback from reinforcement learning runs. [![arXiv](https://img.shields.io/badge/arXiv-2502.04692-b31b1b.svg)](https://arxiv.org/abs/2502.04692)

- **CaStL**: The model translates task constraints into PDDL and Python scripts so a planner can enforce them across long manipulation sequences. [![arXiv](https://img.shields.io/badge/arXiv-2410.22225-b31b1b.svg)](https://arxiv.org/abs/2410.22225)

- **ROS-LLM**: A language model organizes robot actions into sequences, behavior trees or state machines and adapts them using feedback from people and the environment. [![arXiv](https://img.shields.io/badge/arXiv-2406.19741-b31b1b.svg)](https://arxiv.org/abs/2406.19741)

- **Meta-Control**: The model synthesizes a state representation and a control strategy for each robot skill, adapting the controller to the task. [![arXiv](https://img.shields.io/badge/arXiv-2405.11380-b31b1b.svg)](https://arxiv.org/abs/2405.11380) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://meta-control-paper.github.io/)

- **SMART-LLM**: The planner decomposes instructions, forms robot teams and assigns subtasks according to the capabilities of each robot. [![arXiv](https://img.shields.io/badge/arXiv-2309.10062-b31b1b.svg)](https://arxiv.org/abs/2309.10062) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SMARTlab-Purdue/SMART-LLM)

- **Plug in the Safety Chip**: The system translates natural-language restrictions into linear temporal logic and checks proposed robot actions against those constraints. [![arXiv](https://img.shields.io/badge/arXiv-2309.09919-b31b1b.svg)](https://arxiv.org/abs/2309.09919)

- **LLM+P**: The language model translates a planning problem into PDDL, invokes a classical planner and explains the resulting plan in natural language. [![arXiv](https://img.shields.io/badge/arXiv-2304.11477-b31b1b.svg)](https://arxiv.org/abs/2304.11477) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Cranial-XIX/llm-pddl)

- **PodeRUA**: Writes Python one cell at a time, turning image points and 3D offsets into robot commands. [![arXiv](https://img.shields.io/badge/arXiv-2612.45377-b31b1b.svg)](https://arxiv.org/abs/2612.45377) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chongyu-fan.netlify.app/posts/poderua/)

- **ActBridge Agent**: Combines segmentation, calibrated 3D projection and inverse kinematics checks in Python programs for two arms. [![arXiv](https://img.shields.io/badge/arXiv-2612.44558-b31b1b.svg)](https://arxiv.org/abs/2612.44558) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yaowu-ai/actbridge-robodojo-submission)

- **SAGE-PhyRUA**: Programs robots and measuring instruments together, using physical feedback to refine force control. [![arXiv](https://img.shields.io/badge/arXiv-2612.43622-b31b1b.svg)](https://arxiv.org/abs/2612.43622)

- **MidRobo**: Compiles robot trajectories into executable Python loops for training embodied coding agents. [![arXiv](https://img.shields.io/badge/arXiv-2612.43021-b31b1b.svg)](https://arxiv.org/abs/2612.43021) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://humyushi.github.io/MidRobo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HumyuShi/MidRobo)

- **LazyRUA**: Runs local programs on fresh measurements and calls the planner again when none pass their checks. [![arXiv](https://img.shields.io/badge/arXiv-2612.42814-b31b1b.svg)](https://arxiv.org/abs/2612.42814)

- **ProDigi**: Prepares and tests motion tools against a robot model and camera calibration before commanding 57 joints. [![arXiv](https://img.shields.io/badge/arXiv-2612.41434-b31b1b.svg)](https://arxiv.org/abs/2612.41434) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Proception-AI/pro-digi)

- **Manicraft**: Uses asset geometry to choose contacts, then tests and revises manipulation programs in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.41040-b31b1b.svg)](https://arxiv.org/abs/2612.41040) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manicraft-agent.github.io)

- **Coding Agents as Task Compilers**: Compiles task specifications into controllers that separate visual estimates, persistent state and action logic. [![arXiv](https://img.shields.io/badge/arXiv-2612.40577-b31b1b.svg)](https://arxiv.org/abs/2612.40577)

- **LoopRUA**: Tests dressing strategies on a simulated manikin and revises the programs, tools and memory after each attempt. [![arXiv](https://img.shields.io/badge/arXiv-2612.40549-b31b1b.svg)](https://arxiv.org/abs/2612.40549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jiaming.im/looprua/)

- **STARS\***: Builds and revises a library of disassembly routines through repeated practice on a physical motherboard. [![arXiv](https://img.shields.io/badge/arXiv-2612.40330-b31b1b.svg)](https://arxiv.org/abs/2612.40330) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://stars-disassembly.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/STARS-Disassembly/STARS)

- **Code of Conduct**: Writes social navigation rules offline and runs them as constraints on a continuous planner during deployment. [![arXiv](https://img.shields.io/badge/arXiv-2612.38342-b31b1b.svg)](https://arxiv.org/abs/2612.38342) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sii-esilab.github.io/coco/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SII-ESILab/CoCo)

- **AgenDexGrasp**: Generates closed-loop grasp programs in simulation for different robotic hands and objects. [![arXiv](https://img.shields.io/badge/arXiv-2612.37328-b31b1b.svg)](https://arxiv.org/abs/2612.37328) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nus-lins-lab.github.io/AgenDexGraspWeb/)

- **A2G**: Compiles navigation experience into an executable policy graph. Agents revise skill interfaces, completion checks and recovery branches offline. [![arXiv](https://img.shields.io/badge/arXiv-2612.49133-b31b1b.svg)](https://arxiv.org/abs/2612.49133) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://Liwei-Zhu.github.io/A2G) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Liwei-Zhu/A2G)

- **Code-Guided Policy Learning**: Coding agents write closed-loop teachers that use privileged simulation state to guide neural policy training. [![arXiv](https://img.shields.io/badge/arXiv-2612.46251-b31b1b.svg)](https://arxiv.org/abs/2612.46251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yutong021.github.io/CGPL)

### Robot-use agents (RUA)

These agents control robots through tool calls, motion primitives or direct pose commands. Some write programs, while others issue one command at a time.

- **PEAR**: Trains a reasoning model in simulation with task-success rewards and no demonstrations. Given camera views and robot state, it directly specifies the next end-effector pose. [![arXiv](https://img.shields.io/badge/arXiv-2611.18562-b31b1b.svg)](https://arxiv.org/abs/2611.18562) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mit-han-lab.github.io/pear-blog/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mit-han-lab/pear)

- **Fast-RUA**: Delegates 3D calculations to perception tools and trains a Qwen agent on concise expert traces followed by simulation RL to reduce response time. [![arXiv](https://img.shields.io/badge/arXiv-2612.06021-b31b1b.svg)](https://arxiv.org/abs/2612.06021) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboterax.github.io/Fast-RUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboterax/Fast-RUA)

- **PEAR-Go**: Splits demonstrations into verifiable subtasks, discounts rewards for excess reasoning and drops images and reasoning from completed subtasks at inference. [![arXiv](https://img.shields.io/badge/arXiv-2612.29072-b31b1b.svg)](https://arxiv.org/abs/2612.29072) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://czg1225.github.io/PEAR-Go-Project-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/czg1225/PEAR-Go)

- **Neso**: Trains a model to issue end-effector commands with a branching task curriculum and verifiable progress rewards, then distills successful runs into a smaller model. [![arXiv](https://img.shields.io/badge/arXiv-2612.02557-b31b1b.svg)](https://arxiv.org/abs/2612.02557) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://molinx.com/research/neso/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/molinx-ai/Neso)

- **FlashRUA**: Queues short motions and uses proprioceptive and visual monitors to decide when to advance or abort without replanning every step. [![arXiv](https://img.shields.io/badge/arXiv-2612.13580-b31b1b.svg)](https://arxiv.org/abs/2612.13580)

- **MobileRUA**: Combines goal and motion primitives with reachability masks and an online map for cross-room search and bimanual manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.14377-b31b1b.svg)](https://arxiv.org/abs/2612.14377) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaname-madoka18.github.io/mobilerua-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kaname-madoka18/MobileRUA)

- **SpecRUA**: A local model anticipates read-only tool calls during reasoning and prepares later calls during motion, completing them with fresh observations. [![arXiv](https://img.shields.io/badge/arXiv-2612.14929-b31b1b.svg)](https://arxiv.org/abs/2612.14929) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lamda-effml.github.io/blogs/specrua/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LAMDA-effML/SpecRUA)

- **Lento 1.0**: Studies which robot APIs a model needs for control and trains an agent around spatial grounding, relative motion and closed-loop corrections. [![arXiv](https://img.shields.io/badge/arXiv-2612.18627-b31b1b.svg)](https://arxiv.org/abs/2612.18627) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lento-1.github.io/)

- **Nav-RUA**: A frozen VLM uses MCP tools and a persistent scene atlas to map rooms, recall objects, search for new targets and follow routes across sessions. [![arXiv](https://img.shields.io/badge/arXiv-2612.20497-b31b1b.svg)](https://arxiv.org/abs/2612.20497) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/leilegelei1/nav-rua)

- **TurboRUA**: Trains a compact agent for direct control without external tools using mixed trajectory supervision, progress and efficiency rewards, and context management. [![arXiv](https://img.shields.io/badge/arXiv-2612.21840-b31b1b.svg)](https://arxiv.org/abs/2612.21840) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://littleor.github.io/TurboRUA) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Littleor/TurboRUA)

- **Bayesian-RUA**: Tracks likely causes of failed grasps and uses that uncertainty to choose wrist-camera checks or local grasp searches through a robot tool interface. [![arXiv](https://img.shields.io/badge/arXiv-2612.22791-b31b1b.svg)](https://arxiv.org/abs/2612.22791) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DataArcTech/Bayesian-RUA)

- **Can Astra Guide a VLA to Solve RoboMME?**: Astra assigns subgoals and step budgets to a frozen VLA, selects monitors for early review and intervenes when corrections are needed. [![arXiv](https://img.shields.io/badge/arXiv-2612.26742-b31b1b.svg)](https://arxiv.org/abs/2612.26742) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://legend717.github.io/astra-guide-vla-website/)

- **StreamRUA**: Executes motion primitives as each line arrives, checking queued commands against the live state to correct small drifts or stop the stream. [![arXiv](https://img.shields.io/badge/arXiv-2612.26902-b31b1b.svg)](https://arxiv.org/abs/2612.26902) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/synsis/StreamRUA)

- **From Episodic to Continual Robot-Use Agents**: Coordinates perception and skill execution asynchronously, sharing spatial state and evidence across successive mobile manipulation requests. [![arXiv](https://img.shields.io/badge/arXiv-2612.31068-b31b1b.svg)](https://arxiv.org/abs/2612.31068)

- **AuroRUA**: Provides alternative perception and execution tools and fine-tunes the agent on trajectories in which it recovers from its own mistakes. [![arXiv](https://img.shields.io/badge/arXiv-2612.31345-b31b1b.svg)](https://arxiv.org/abs/2612.31345) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://auro-rua.github.io/)

- **Free-RUA**: A frozen VLM chooses an action, target and geometry class. A controller turns measured surface points into 3D waypoints and adjusts them from feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.32974-b31b1b.svg)](https://arxiv.org/abs/2612.32974)

- **LiveRUA**: Runs an asynchronous visual monitor alongside a frozen planner to interrupt ongoing manipulation and return control for replanning. [![arXiv](https://img.shields.io/badge/arXiv-2612.34811-b31b1b.svg)](https://arxiv.org/abs/2612.34811) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boss-server-ops.github.io/LiveRUA-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boss-server-ops/LiveRUA)

- **Datum**: Uses privileged simulator state to script demonstrations for supervised training, then predicts text commands from images, robot state and instructions. [![arXiv](https://img.shields.io/badge/arXiv-2612.35146-b31b1b.svg)](https://arxiv.org/abs/2612.35146) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bennidict23.github.io/Datum-4B/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bennidict23/Datum-4B)

- **AsyncRUA**: Drafts the next end-effector command while the robot executes the current one to reduce pauses between motions. [![arXiv](https://img.shields.io/badge/arXiv-2612.35234-b31b1b.svg)](https://arxiv.org/abs/2612.35234) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://suhzhang.github.io/AsyncRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SuhZhang/AsyncRUA)

- **Embodied Agents Take Control**: The study compares 14 models that choose primitive actions directly from monocular RGB observations for navigation and embodied question answering. [![arXiv](https://img.shields.io/badge/arXiv-2607.26148-b31b1b.svg)](https://arxiv.org/abs/2607.26148)

- **WorldWalker**: A general coding agent gains navigation tools and learns through closed-loop trials in simulation to explore physical and digital environments. [![arXiv](https://img.shields.io/badge/arXiv-2612.30215-b31b1b.svg)](https://arxiv.org/abs/2612.30215) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZYT-AIM/WorldWalker)

- **ANCHOR**: Programmed state transitions update a task checklist and spatial memory. Inverse kinematics ties base placement to arm reachability. [![arXiv](https://img.shields.io/badge/arXiv-2612.02981-b31b1b.svg)](https://arxiv.org/abs/2612.02981)

- **Uni-MapX**: The planner builds a metric point cloud from wrist-camera images to measure distances and preview actions. [![arXiv](https://img.shields.io/badge/arXiv-2612.22483-b31b1b.svg)](https://arxiv.org/abs/2612.22483)

- **Phycoder**: The agent issues executable sequences of 6-DoF motions using live images and verified feedback from earlier actions. [![arXiv](https://img.shields.io/badge/arXiv-2612.15470-b31b1b.svg)](https://arxiv.org/abs/2612.15470) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manifoldai-research.github.io/phycoder/)

- **SPAR**: The model learns to issue robot actions in its native token space from multi-turn dialogues built from replay-verified trajectories. [![arXiv](https://img.shields.io/badge/arXiv-2612.22941-b31b1b.svg)](https://arxiv.org/abs/2612.22941) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://manyuan97.github.io/spar/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/manyuan97/spar)

- **EVA**: A vision-language model uses RGB-D measurements to send several end-effector poses and gripper commands at once, then checks execution feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.09399-b31b1b.svg)](https://arxiv.org/abs/2612.09399)

- **StageCraft**: The agent rehearses motions in a reconstructed 3D scene. A failed rehearsal can trigger a change to the scene or to the proposed motion. [![arXiv](https://img.shields.io/badge/arXiv-2612.04330-b31b1b.svg)](https://arxiv.org/abs/2612.04330) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yy-yi.github.io/StageCraft/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yy-yi/StageCraft)

- **ForceHarness**: Force-control primitives stop automatically on contact conditions and return feedback that a frozen model can use for its next decision. [![arXiv](https://img.shields.io/badge/arXiv-2611.21099-b31b1b.svg)](https://arxiv.org/abs/2611.21099) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/ForceHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/ForceHarness)

- **AMP1**: A general-purpose model directly commands single-arm, bimanual and mobile manipulators through the same control interface. [![arXiv](https://img.shields.io/badge/arXiv-2611.09892-b31b1b.svg)](https://arxiv.org/abs/2611.09892) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://apple-aiml-research.github.io/ml-amp/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/apple-aiml-research/ml-amp)

- **ThinkLocoManip**: The agent alternates reasoning with calls to perception, navigation and manipulation tools, adjusting whole-body actions after each observation. [![arXiv](https://img.shields.io/badge/arXiv-2610.34370-b31b1b.svg)](https://arxiv.org/abs/2610.34370)

- **FastHarness**: The supervisor uses past outcomes to decide when to review a running policy, intervenes on failures and checks that execution has recovered. [![arXiv](https://img.shields.io/badge/arXiv-2610.31427-b31b1b.svg)](https://arxiv.org/abs/2610.31427) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fastharness.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FastHarness/fast-harness)

- **OpenETA**: The planner selects one tool call at a time and uses the returned result and a fresh observation to verify progress. [![arXiv](https://img.shields.io/badge/arXiv-2608.03924-b31b1b.svg)](https://arxiv.org/abs/2608.03924) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA/v1.html) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA)

- **Guava**: The authors compare tool workflows, observations and action interfaces, then distill a larger model’s manipulation behavior into a smaller agent. [![arXiv](https://img.shields.io/badge/arXiv-2606.18363-b31b1b.svg)](https://arxiv.org/abs/2606.18363) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://guava-harness.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hdacnw/guava-release)

- **FlashRobo**: The system shortens a vision-language policy’s reasoning and accelerates decoding to reduce the delay between robot actions. [![arXiv](https://img.shields.io/badge/arXiv-2612.36461-b31b1b.svg)](https://arxiv.org/abs/2612.36461) [![Paper](https://img.shields.io/badge/Paper-Link-b31b1b.svg)](https://xiyuanyang45.github.io/FlashRobo/paper/FlashRobo.pdf) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xiyuanyang45.github.io/FlashRobo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xiyuanyang45/FlashRobo)

- **The Harness**: The model writes programs that perceive, act and check results. These programs can call learned policies for bounded tasks, while guard rules react on each step without waiting for the model. [![arXiv](https://img.shields.io/badge/arXiv-2612.39739-b31b1b.svg)](https://arxiv.org/abs/2612.39739) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harness.lmms-lab.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EvolvingLMMs-Lab/the-harness)

- **Robo-Pi**: A persistent Python workspace runs sensor feedback controllers while the model reasons. Before moving, the program can check a path for collisions using saved depth maps and camera calibration. [![arXiv](https://img.shields.io/badge/arXiv-2612.38661-b31b1b.svg)](https://arxiv.org/abs/2612.38661) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://henryliu0405.github.io/robo-pi/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HenryLiu0405/robo-pi)

- **AALS-1T**: After a task fails, the agent identifies missing skills from one human demonstration, practices them separately in simulation and tests them together. [![arXiv](https://img.shields.io/badge/arXiv-2612.35284-b31b1b.svg)](https://arxiv.org/abs/2612.35284)

- **HoloAgent-1**: A coordinator assigns subtasks by robot capability and task dependencies. Each robot uses local tools and execution feedback to continue, recover or replan. [![arXiv](https://img.shields.io/badge/arXiv-2612.35204-b31b1b.svg)](https://arxiv.org/abs/2612.35204) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://horizonrobotics.github.io/robot_lab/holoagent_1) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HorizonRobotics/HoloAgent)

- **RING-Nav**: A vision-language model calls navigation tools using task progress, spatial evidence and a graph of past navigation experience. [![arXiv](https://img.shields.io/badge/arXiv-2612.34244-b31b1b.svg)](https://arxiv.org/abs/2612.34244)

- **SuperServo**: The model revises 3D waypoints as the scene changes while a fast controller tracks the path and compensates for disturbances. [![arXiv](https://img.shields.io/badge/arXiv-2612.28275-b31b1b.svg)](https://arxiv.org/abs/2612.28275) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jiajindou.com/precise-control/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JIAjindou/SuperServo)

- **ATHENA**: The agent chooses when to gather more observations, call a movement tool or issue a primitive action directly. [![arXiv](https://img.shields.io/badge/arXiv-2612.27944-b31b1b.svg)](https://arxiv.org/abs/2612.27944) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://miicheyang.github.io/athena-nav/)

- **AtomHarness**: The planner splits a task into short motions with individually verifiable effects and routes each motion to an analytic primitive or a frozen VLA. [![arXiv](https://img.shields.io/badge/arXiv-2612.22959-b31b1b.svg)](https://arxiv.org/abs/2612.22959) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bwr-hhh.github.io/AtomHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BWR-hhh/AtomHarness)

- **RoboHarness-RL**: A compact vision-language model learns to call perception, planning and control tools through multi-turn reinforcement learning with task outcome rewards. [![arXiv](https://img.shields.io/badge/arXiv-2611.32016-b31b1b.svg)](https://arxiv.org/abs/2611.32016) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aim-uofa.github.io/RoboHarness-RL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/aim-uofa/RoboHarness-RL)

- **Robo-MOPD**: A single robot-use agent learns from multiple specialist teachers by collecting its own interactions in simulation across domains. [![arXiv](https://img.shields.io/badge/arXiv-2611.30997-b31b1b.svg)](https://arxiv.org/abs/2611.30997)

- **Reins**: The model batches actions with conditions that stop execution on failure. A second model watches the cameras and reports what changed. [![arXiv](https://img.shields.io/badge/arXiv-2611.16632-b31b1b.svg)](https://arxiv.org/abs/2611.16632) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://reins-robot.github.io)

- **Tactile-ETA**: The agent studies demonstrations pairing camera images with tactile readings and uses robot tools to perform fine manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2610.27613-b31b1b.svg)](https://arxiv.org/abs/2610.27613) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://no-518.github.io/tactile-eta/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/No-518/Tactile-ETA)

- **Can a Frontier VLM Serve as a Robot Policy for Memory-Dependent Manipulation?**: The model uses the episode history to issue every end-effector waypoint and gripper command on RoboMME. [![arXiv](https://img.shields.io/badge/arXiv-2610.17350-b31b1b.svg)](https://arxiv.org/abs/2610.17350) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodied-astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jackbjed/embodied-astra-robomme)

- **RobotUse**: Agents select targets and poses visually. The backend computes geometry and motion plans, while subagents retain details of each subtask. [![arXiv](https://img.shields.io/badge/arXiv-2610.04929-b31b1b.svg)](https://arxiv.org/abs/2610.04929) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotuse-team.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robotuse-team/RobotUse)

- **World Action Agent**: The agent inspects contact regions from selected viewpoints and rehearses editable action proposals before execution. [![arXiv](https://img.shields.io/badge/arXiv-2609.29964-b31b1b.svg)](https://arxiv.org/abs/2609.29964)

- **Robo-Harness K1**: The model chooses perception tools to measure depth and geometry, commands a motion and measures the scene again to check the outcome. [![arXiv](https://img.shields.io/badge/arXiv-2609.29389-b31b1b.svg)](https://arxiv.org/abs/2609.29389) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-harness.github.io/k1/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Robo-Harness/k1)

- **HarnessVLN**: A shared interface coordinates perception, memory and movement tools and checks navigation proposals against observations and geometry. [![arXiv](https://img.shields.io/badge/arXiv-2609.15195-b31b1b.svg)](https://arxiv.org/abs/2609.15195) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agibot-harnessvln.netlify.app/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AgibotGeneral/harnessvln)

- **Thea**: The agent calls robot capabilities as tools, maintains a scene graph between calls and receives action evaluations as exit codes. [![arXiv](https://img.shields.io/badge/arXiv-2608.11246-b31b1b.svg)](https://arxiv.org/abs/2608.11246) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://eit-hai.github.io/thea/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EIT-HAI/Thea)

- **Embodied Tool Protocol**: A common protocol lets agents discover and invoke more than 100 tools for perception, reasoning and physical execution. [![arXiv](https://img.shields.io/badge/arXiv-2605.26637-b31b1b.svg)](https://arxiv.org/abs/2605.26637) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://racingemperor.github.io/manip-tool-hub/)

- **OpenSauce**: Coding agents share task skills across robots. Platform-specific MCP interfaces tell each agent how to use the local hardware. [![arXiv](https://img.shields.io/badge/arXiv-2612.17072-b31b1b.svg)](https://arxiv.org/abs/2612.17072) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robot-opensauce.github.io/)

- **BATON**: The agent explores subtasks separately, stores their solutions and checks whether the end state of one stage lets the next stage begin. [![arXiv](https://img.shields.io/badge/arXiv-2608.16889-b31b1b.svg)](https://arxiv.org/abs/2608.16889)

- **PRIORA**: The agent inspects candidate motions from learned action models and uses tools and scene observations to decide which proposals to keep, modify or replace. [![arXiv](https://img.shields.io/badge/arXiv-2612.22936-b31b1b.svg)](https://arxiv.org/abs/2612.22936) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EchO-NN/PRIORA)

- **WB-RSI**: An agent coordinates observation and recovery through a whole-body command interface and retains verified skills and failure checks across deployments. [![arXiv](https://img.shields.io/badge/arXiv-2611.41697-b31b1b.svg)](https://arxiv.org/abs/2611.41697) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ytydt-reuz.github.io/WB-RSI-Website/)

- **TARSphere**: An agent executes multi-level skills in a simulated environment with other characters. Events change the task state as interactions unfold. [![arXiv](https://img.shields.io/badge/arXiv-2610.30043-b31b1b.svg)](https://arxiv.org/abs/2610.30043) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xuyicheng-zju.github.io/TARSphere/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xuyicheng-zju/TARSphere)

- **SpatialHarness**: The agent queries an online simulation for alternative viewpoints and geometric measurements to guide precise manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2610.12457-b31b1b.svg)](https://arxiv.org/abs/2610.12457) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emilia113.github.io/SpatialHarness/)

- **HomeBody**: The humanoid selects skills for each goal using remembered spatial and semantic information and updates its plan after each attempt. [![arXiv](https://img.shields.io/badge/arXiv-2612.36163-b31b1b.svg)](https://arxiv.org/abs/2612.36163) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tml.stanford.edu/homebody/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Stanford-TML/homebody)

- **DexSkydive**: The agent draws a curve to command multiple finger joints at once. A dynamics model previews how the hand will move before the next input. [![arXiv](https://img.shields.io/badge/arXiv-2612.30130-b31b1b.svg)](https://arxiv.org/abs/2612.30130) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gulucaptain.github.io/DexSkydive/)

- **XR-Harness**: The Robot Agent Protocol exposes each robot’s available primitives and physical constraints at runtime so agents can discover how to act on unfamiliar hardware. [![arXiv](https://img.shields.io/badge/arXiv-2612.26417-b31b1b.svg)](https://arxiv.org/abs/2612.26417) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://x2robot.com/pages/xr-harness) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/X-Square-Robot/xr-harness)

- **Physical Coding for Brownfield Laboratory Automation**: The system maps laboratory devices to callable functions and observable states. A mobile robot executes workflows assembled from registered operations. [![arXiv](https://img.shields.io/badge/arXiv-2612.00384-b31b1b.svg)](https://arxiv.org/abs/2612.00384)

- **RoboVerify**: The model proposes several actions and checks its own candidates against observations before choosing one to execute. [![arXiv](https://img.shields.io/badge/arXiv-2611.40769-b31b1b.svg)](https://arxiv.org/abs/2611.40769) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboverify.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboverify/roboverify)

- **SuperNav-1.5**: The agent annotates an occupancy map with location memories and uses the map to produce routes back to known places. [![arXiv](https://img.shields.io/badge/arXiv-2611.29912-b31b1b.svg)](https://arxiv.org/abs/2611.29912) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zju3dv.github.io/SuperNav-1.5/)

- **Computer-Use Agents Are Embodied Generalists**: A screen displays the physical environment and controls, letting computer-use agents perform embodied tasks through familiar input devices. [![arXiv](https://img.shields.io/badge/arXiv-2611.09847-b31b1b.svg)](https://arxiv.org/abs/2611.09847) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pranjal2041.github.io/cua-embodied)

- **SuperNav**: A multimodal model makes navigation decisions and delegates movement to tools without navigation-specific fine-tuning. [![arXiv](https://img.shields.io/badge/arXiv-2610.12126-b31b1b.svg)](https://arxiv.org/abs/2610.12126) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zju3dv.github.io/SuperNav/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zju3dv/SuperNav)

- **VIA**: The agent probes image pixels and moves a virtual end effector to specify target poses for the real manipulator. [![arXiv](https://img.shields.io/badge/arXiv-2607.11119-b31b1b.svg)](https://arxiv.org/abs/2607.11119) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://via.hengyuanhu.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hengyuan-hu/via)

- **ABot-Claw**: A shared interface exposes what each robot can do so the agent can schedule work across different embodiments. [![arXiv](https://img.shields.io/badge/arXiv-2604.10096-b31b1b.svg)](https://arxiv.org/abs/2604.10096) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/amap-cvlab/ABot-Claw)

- **RoboClaw**: An agent uses the same task context for data collection and deployment, selecting learned action primitives as long tasks unfold. [![arXiv](https://img.shields.io/badge/arXiv-2603.11558-b31b1b.svg)](https://arxiv.org/abs/2603.11558) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboclaw-agibot.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboClaw-Robotics/RoboClaw)

- **ROSClaw**: A ROS 2 controller normalizes observations, checks actions before execution and records tool calls across model and robot configurations. [![arXiv](https://img.shields.io/badge/arXiv-2603.26997-b31b1b.svg)](https://arxiv.org/abs/2603.26997) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ros-claw/rosclaw)

- **RoboHarness (Memory-Augmented Policy Harness)**: A multimodal agent retrieves contrasting experiences and invokes MCP tools to intervene when a frozen VLA struggles. [![arXiv](https://img.shields.io/badge/arXiv-2603.24060-b31b1b.svg)](https://arxiv.org/abs/2603.24060) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lzy-1021.github.io/RoboHarness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LZY-1021/RoboHarness)

- **From Language to Action**: The study tests how agents use perception, navigation, grasping and placement tools to execute everyday tasks and recover from mistakes. [![arXiv](https://img.shields.io/badge/arXiv-2603.03148-b31b1b.svg)](https://arxiv.org/abs/2603.03148) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://shinasshaji.github.io/icra-llm-robot-cognition/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShinasShaji/llm-robot-cognition)

- **AgentVLN**: A navigation agent selects skills from a modular library to connect visual observations and route planning with movement. [![arXiv](https://img.shields.io/badge/arXiv-2603.17670-b31b1b.svg)](https://arxiv.org/abs/2603.17670)

- **FAEA**: The study tests a general-purpose language agent on simulated manipulation without demonstrations and examines the effect of access to simulator state. [![arXiv](https://img.shields.io/badge/arXiv-2601.20334-b31b1b.svg)](https://arxiv.org/abs/2601.20334) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robiemusketeer/faea-sim)

- **RAI**: The framework gives agents tools to interact with robot software and simulators, letting multiple agents share a robotics stack. [![arXiv](https://img.shields.io/badge/arXiv-2505.07532-b31b1b.svg)](https://arxiv.org/abs/2505.07532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotecai.github.io/rai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RobotecAI/rai)

- **Being-0**: A foundation model interprets instructions and plans tasks while a modular skill library handles humanoid motion. [![arXiv](https://img.shields.io/badge/arXiv-2503.12533-b31b1b.svg)](https://arxiv.org/abs/2503.12533) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://beingbeyond.github.io/being-0/)

- **EMOS**: Agents read robot descriptions and query kinematics tools to decide which robot can carry out each part of a shared task. [![arXiv](https://img.shields.io/badge/arXiv-2410.22662-b31b1b.svg)](https://arxiv.org/abs/2410.22662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emos-project.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SgtVincent/EMOS)

- **ROSA**: The agent translates natural-language requests into calls to ROS tools for robot operation and inspection. [![arXiv](https://img.shields.io/badge/arXiv-2410.06472-b31b1b.svg)](https://arxiv.org/abs/2410.06472) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nasa-jpl/rosa)

- **Language Models as Zero-Shot Trajectory Generators**: The model produces low-level trajectories directly from task instructions. The authors test it on 30 real-world tasks without example trajectories. [![arXiv](https://img.shields.io/badge/arXiv-2310.11604-b31b1b.svg)](https://arxiv.org/abs/2310.11604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.robot-learning.uk/language-models-trajectory-generators) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kwonathan/language-models-trajectory-generators)

- **DoReMi**: The planner generates constraints alongside a plan. A vision-language model monitors those constraints to detect when execution drifts and recovery is needed. [![arXiv](https://img.shields.io/badge/arXiv-2307.00329-b31b1b.svg)](https://arxiv.org/abs/2307.00329)

- **SayPlan**: The agent searches a hierarchical 3D scene graph, delegates route finding to a path planner and revises infeasible steps using scene feedback. [![arXiv](https://img.shields.io/badge/arXiv-2307.06135-b31b1b.svg)](https://arxiv.org/abs/2307.06135) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sayplan.github.io/)

- **RoCo**: Robot agents negotiate subtasks and propose waypoint paths. Collision checks feed back into the next round of planning. [![arXiv](https://img.shields.io/badge/arXiv-2307.04738-b31b1b.svg)](https://arxiv.org/abs/2307.04738) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://project-roco.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MandiZhao/robot-collab)

- **NavGPT**: The model reads descriptions of the current view, available routes and navigation history to select the next movement. [![arXiv](https://img.shields.io/badge/arXiv-2305.16986-b31b1b.svg)](https://arxiv.org/abs/2305.16986)

- **LLM-Planner**: The agent grounds a few-shot language plan in observed objects and revises the remaining steps as the scene changes. [![arXiv](https://img.shields.io/badge/arXiv-2212.04088-b31b1b.svg)](https://arxiv.org/abs/2212.04088) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dki-lab.github.io/LLM-Planner/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OSU-NLP-Group/LLM-Planner)

- **Inner Monologue**: The planner uses object detections, action outcomes and human feedback to decide which skill to invoke next. [![arXiv](https://img.shields.io/badge/arXiv-2207.05608-b31b1b.svg)](https://arxiv.org/abs/2207.05608) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://innermonologue.github.io/)

- **SayCan**: A language model scores how useful each skill is for an instruction. Learned value functions estimate whether the robot can carry it out in the current state. [![arXiv](https://img.shields.io/badge/arXiv-2204.01691-b31b1b.svg)](https://arxiv.org/abs/2204.01691) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://say-can.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/google-research/google-research/tree/master/saycan)

- **Language Models as Zero-Shot Planners**: The system maps language-model suggestions to admissible actions in a simulated household and checks whether the resulting plans can run. [![arXiv](https://img.shields.io/badge/arXiv-2201.07207-b31b1b.svg)](https://arxiv.org/abs/2201.07207) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wenlong.page/language-planner/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/huangwl18/language-planner)

- **AeroDive**: A vision-language agent plans short flight paths, selects a descent site using depth and decides whether to stop after a closer inspection. [![arXiv](https://img.shields.io/badge/arXiv-2612.30655-b31b1b.svg)](https://arxiv.org/abs/2612.30655) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Admire-ljb/AeroDive)

- **Emerge-ICL**: The agent reviews the proposed path drawn on the current image alongside past actions and their outcomes before execution. [![arXiv](https://img.shields.io/badge/arXiv-2612.22199-b31b1b.svg)](https://arxiv.org/abs/2612.22199) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emerge-policy.github.io/EMERGE-ICL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EMERGE-Policy/EMERGE-ICL)

- **Emerge-Harness**: A coordinating agent delegates each phase to a skill-specific VLA expert whose interface defines which actions it can execute. [![arXiv](https://img.shields.io/badge/arXiv-2612.22178-b31b1b.svg)](https://arxiv.org/abs/2612.22178) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://emerge-policy.github.io/EMERGE-Harness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EMERGE-Policy/EMERGE-Harness)

- **VoLo**: The agent treats a learned policy as an interruptible tool, steering it during execution and calling perception tools or motion primitives when needed. [![arXiv](https://img.shields.io/badge/arXiv-2606.07723-b31b1b.svg)](https://arxiv.org/abs/2606.07723) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chicychen.github.io/VoLo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/VoLoAgent)

- **Humanoid-CoA**: A multimodal model uses spatial reasoning and object affordances to turn instructions into ordered locomotion and manipulation primitives for humanoid robots. [![arXiv](https://img.shields.io/badge/arXiv-2504.09532-b31b1b.svg)](https://arxiv.org/abs/2504.09532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://humanoid-coa.github.io/)

- **η₀-RL**: Trains robot-use agents in simulation with verifiable rewards across coding environments. [![arXiv](https://img.shields.io/badge/arXiv-2612.45317-b31b1b.svg)](https://arxiv.org/abs/2612.45317) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA-RL/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA-RL)

- **OmniRUA**: Combines full-duplex speech and robot action in one model so conversation can continue during motion. [![arXiv](https://img.shields.io/badge/arXiv-2612.45239-b31b1b.svg)](https://arxiv.org/abs/2612.45239) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boss-server-ops.github.io/OmniRUA-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boss-server-ops/OmniRUA)

- **GoodRUA**: Adjusts the number of training rollouts per layout based on which layouts the agent has mastered. [![arXiv](https://img.shields.io/badge/arXiv-2612.44628-b31b1b.svg)](https://arxiv.org/abs/2612.44628)

- **E5prit**: Uses a 4D world-action model to forecast physical outcomes and evaluates actions before and after execution. [![arXiv](https://img.shields.io/badge/arXiv-2612.43366-b31b1b.svg)](https://arxiv.org/abs/2612.43366) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://e5prit.github.io)

- **Giving LLM Agents a Body**: Exposes whole-body commands, on-demand images and distance queries, with a report after each motion. [![arXiv](https://img.shields.io/badge/arXiv-2612.43096-b31b1b.svg)](https://arxiv.org/abs/2612.43096)

- **CRANE**: Pairs high-level manipulation functions with geometric computation and visual feedback from the gripper. [![arXiv](https://img.shields.io/badge/arXiv-2612.42946-b31b1b.svg)](https://arxiv.org/abs/2612.42946) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/sunnyraj10411/CRANE)

- **Dive2Sky**: Lets an agent request aerial manipulation while onboard control checks rotor clearance and restores hover. [![arXiv](https://img.shields.io/badge/arXiv-2612.42826-b31b1b.svg)](https://arxiv.org/abs/2612.42826)

- **Narua-0**: Plans routes, requests observations and recovers from errors inside a navigation harness. [![arXiv](https://img.shields.io/badge/arXiv-2612.42510-b31b1b.svg)](https://arxiv.org/abs/2612.42510)

- **DexHarness**: Develops reusable dexterous manipulation tools and combines strategies learned in parallel. [![arXiv](https://img.shields.io/badge/arXiv-2612.42300-b31b1b.svg)](https://arxiv.org/abs/2612.42300) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/krafton-ai/DexHarness)

- **RUA-R1**: Trains across seven simulators using a shared 3D coordinate system and grouped action commands. [![arXiv](https://img.shields.io/badge/arXiv-2612.41437-b31b1b.svg)](https://arxiv.org/abs/2612.41437) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rua-r1.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RLinf/tree/reproduce/rua-r1)

- **GroundedRUA**: Checks proposed motions against local geometry and the current robot state. [![arXiv](https://img.shields.io/badge/arXiv-2612.41331-b31b1b.svg)](https://arxiv.org/abs/2612.41331) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ingram78910.github.io/GroundedRUA/)

- **η₀ (ETA0)**: Operates simulated and physical robots through the same OpenETA interface. [![arXiv](https://img.shields.io/badge/arXiv-2612.40976-b31b1b.svg)](https://arxiv.org/abs/2612.40976) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openmoss.ai/OpenETA/index.html) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenMOSS/OpenETA)

- **Open-Ended Capability Expansion**: Lets agents acquire and reuse skills after receiving a robot model and a goal. [![arXiv](https://img.shields.io/badge/arXiv-2612.40243-b31b1b.svg)](https://arxiv.org/abs/2612.40243)

- **JevBot**: Answers eight multiple-choice questions to specify an arm keyframe for a motion planner. [![arXiv](https://img.shields.io/badge/arXiv-2612.38446-b31b1b.svg)](https://arxiv.org/abs/2612.38446) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aigeeksgroup.github.io/JevBot/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AIGeeksGroup/JevBot)

- **WorldRUA**: Builds a world model during the task and rehearses action programs before executing them on the robot. [![arXiv](https://img.shields.io/badge/arXiv-2612.38306-b31b1b.svg)](https://arxiv.org/abs/2612.38306) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://wuro-ai.github.io/WorldRUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/WURO-AI/WorldRUA)

- **Frontier Models are Strong Closed-Loop Drivers**: Turns observations into geometric paths and speed commands for closed-loop driving. [![arXiv](https://img.shields.io/badge/arXiv-2612.37685-b31b1b.svg)](https://arxiv.org/abs/2612.37685)

- **SKIM**: Selects cues from past interactions to build a compact decision state for a frozen robot-use agent. [![arXiv](https://img.shields.io/badge/arXiv-2612.39037-b31b1b.svg)](https://arxiv.org/abs/2612.39037) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rpent-skim.github.io/)

- **StreamingRUA**: Studies how moving while waiting for a model response limits which future requests a robot can still satisfy. [![arXiv](https://img.shields.io/badge/arXiv-2612.37232-b31b1b.svg)](https://arxiv.org/abs/2612.37232) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mikamikasuki/StreamingRUA)

- **TouchICL**: Uses tactile transitions to select examples and interrupts ongoing actions when local contact checks detect anomalies. [![arXiv](https://img.shields.io/badge/arXiv-2612.37035-b31b1b.svg)](https://arxiv.org/abs/2612.37035) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jeffry-wen.github.io/TouchICL-Project-Page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Jeffry-wen/TouchICL)

- **PhaseRUA**: Uses a phase plan to delegate routine motions to controllers and return decisions such as object release to a vision-language model. [![arXiv](https://img.shields.io/badge/arXiv-2612.48877-b31b1b.svg)](https://arxiv.org/abs/2612.48877)

- **Reflex-RUA**: Switches from a fast world-action model to a 3D-aware vision-language controller for stalls, recovery and precision work. [![arXiv](https://img.shields.io/badge/arXiv-2612.47935-b31b1b.svg)](https://arxiv.org/abs/2612.47935)

- **RoGeTA**: Plans and monitors tasks using a library that combines navigation and motion planning with learned manipulation skills. [![arXiv](https://img.shields.io/badge/arXiv-2612.47917-b31b1b.svg)](https://arxiv.org/abs/2612.47917)

- **CellRUA**: Coordinates job dispatch, optional sensing and acceptance of operation reports across a shared robot workcell. [![arXiv](https://img.shields.io/badge/arXiv-2612.47752-b31b1b.svg)](https://arxiv.org/abs/2612.47752)

- **Second Nature**: Trains a fast mode on successful episodes and resumes explicit reasoning when a monitor detects signs of failure. [![arXiv](https://img.shields.io/badge/arXiv-2612.47702-b31b1b.svg)](https://arxiv.org/abs/2612.47702)

- **One Trajectory, Whole-Body Control**: An agent specifies a timed 3D path for one wrist or ankle and leaves gait and whole-body coordination to a tracking policy. [![arXiv](https://img.shields.io/badge/arXiv-2612.47406-b31b1b.svg)](https://arxiv.org/abs/2612.47406)

- **WoRV-0**: Uses text keypose commands to specify both the next motion and when the robot should request feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.47164-b31b1b.svg)](https://arxiv.org/abs/2612.47164) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worv-ai.github.io/worv-0/)

- **RoboX**: Combines batched geometry tools, closed-loop planning and skill feedback in a single trainable vision-language agent. [![arXiv](https://img.shields.io/badge/arXiv-2612.46910-b31b1b.svg)](https://arxiv.org/abs/2612.46910)

- **DuoRUA**: Announces upcoming steps while moving and revises steps that are still reversible when a person intervenes. [![arXiv](https://img.shields.io/badge/arXiv-2612.46803-b31b1b.svg)](https://arxiv.org/abs/2612.46803)

- **Robota-PD**: Uses a teacher with privileged information during reinforcement learning to shorten a robot-use agent’s reasoning at each turn. [![arXiv](https://img.shields.io/badge/arXiv-2612.46308-b31b1b.svg)](https://arxiv.org/abs/2612.46308) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robota-ai.github.io/robota-pd/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robota-ai/robota/tree/main/robota-pd)

- **VLMotion**: Builds an editable 3D trajectory from calibrated RGB-D observations and selects close-up views to refine contact actions. [![arXiv](https://img.shields.io/badge/arXiv-2612.44968-b31b1b.svg)](https://arxiv.org/abs/2612.44968)

## Code as Memory

Agents encode experience as executable objects and rules, or write and revise programs that store, update and retrieve evidence.

- **Spatial Memory by Agents, for Agents**: a designer coding agent writes and revises spatial-memory construction and query programs for a fixed query agent, freezing the implementation before processing held-out histories. [![arXiv](https://img.shields.io/badge/arXiv-2610.22736-b31b1b.svg)](https://arxiv.org/abs/2610.22736)

- **MemEvolve**: Uses task feedback to revise the implementations that encode, store, retrieve and manage experience as the agent accumulates it. [![arXiv](https://img.shields.io/badge/arXiv-2512.18746-b31b1b.svg)](https://arxiv.org/abs/2512.18746) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingreeky/MemEvolve)

- **M★ (Mstar)**: Evolves a task-specific Python memory program whose data schema, processing logic and instructions are optimized together. [![arXiv](https://img.shields.io/badge/arXiv-2604.11811-b31b1b.svg)](https://arxiv.org/abs/2604.11811) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mstar.wenbo.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wbopan/mstar)

- **MemPro**: Keeps a version tree of runnable memory systems and edits and debugs selected branches to repair recurring construction and retrieval failures. [![arXiv](https://img.shields.io/badge/arXiv-2606.00619-b31b1b.svg)](https://arxiv.org/abs/2606.00619)

- **User as Code**: Periodically compiles an append-only interaction log into typed Python objects for user state and functions for applying user-specific rules. [![arXiv](https://img.shields.io/badge/arXiv-2606.16707-b31b1b.svg)](https://arxiv.org/abs/2606.16707) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://01.me/research/user-as-code) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/19PINE-AI/user-as-code)

- **MemCodex**: Rewrites how memory layers are built, indexed and queried. Retrieval moves from summaries to finer evidence and can reach the original history. [![arXiv](https://img.shields.io/badge/arXiv-2609.39765-b31b1b.svg)](https://arxiv.org/abs/2609.39765)

- **PrisMem**: Optimizes memory programs for individual capabilities and compares their execution traces on the same cases to combine complementary revisions. [![arXiv](https://img.shields.io/badge/arXiv-2610.06361-b31b1b.svg)](https://arxiv.org/abs/2610.06361)

- **Memory as Code (MaC)**: Organizes interaction history into composable functions and relations, then translates questions into retrieval programs over that structure. [![arXiv](https://img.shields.io/badge/arXiv-2610.27700-b31b1b.svg)](https://arxiv.org/abs/2610.27700)

- **Memory as Program (MemAP)**: Compiles interaction traces into executable programs that retrieve transferable experience, compute return-grounded action values, and filter inadmissible actions. Feedback updates program state while leaving the program definitions fixed. [![arXiv](https://img.shields.io/badge/arXiv-2612.38570-b31b1b.svg)](https://arxiv.org/abs/2612.38570) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://haorentang.github.io/MemAP/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MemoryAsProgram/MemAP-code)

- **Lifelong Robot Library Learning (LRLL)**: The agent turns recent manipulation experience into reusable library skills. Future policy programs can call these skills as the robot takes on more complex tasks. [![arXiv](https://img.shields.io/badge/arXiv-2406.18746-b31b1b.svg)](https://arxiv.org/abs/2406.18746) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gtziafas.github.io/LRLL_project)

- **Uni-MemRSI**: Retains successful Python workflows and failure diagnoses separately, rebinding tool arguments to new observations. [![arXiv](https://img.shields.io/badge/arXiv-2612.41662-b31b1b.svg)](https://arxiv.org/abs/2612.41662) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://upstream001.github.io/Uni-MemRSI-page/)

- **Obs2Act**: Stores strategy in text and perceptual routines in executable tools that check their own results. [![arXiv](https://img.shields.io/badge/arXiv-2612.40783-b31b1b.svg)](https://arxiv.org/abs/2612.40783)

- **EvoPMG-Nav**: Combines a persistent 3D map and a record of failed attempts with reusable navigation recovery rules. [![arXiv](https://img.shields.io/badge/arXiv-2612.42242-b31b1b.svg)](https://arxiv.org/abs/2612.42242)

- **Instant-RUA**: Reuses successful programs by aligning each contact separately and calls a language model when transfer or local repair fails. [![arXiv](https://img.shields.io/badge/arXiv-2612.46283-b31b1b.svg)](https://arxiv.org/abs/2612.46283) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chenkangjie1123.github.io/Instant-RUA/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chenkangjie1123/Instant-RUA)

- **SchemaRUA**: Saves motor programs, tests them on short calibration walks and rewrites gait logic when previous programs fail. [![arXiv](https://img.shields.io/badge/arXiv-2612.45878-b31b1b.svg)](https://arxiv.org/abs/2612.45878)

## Code as World

### Inversion / Reconstruction

- [⭐️] **NeoWorld-Pro**: Programming Interactive Scenes from Monocular Images for Embodied Simulation. [![arXiv](https://img.shields.io/badge/arXiv-2608.24212-b31b1b.svg)](https://arxiv.org/abs/2608.24212) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://neoworldproject.github.io/neoworld-pro-website/)

- [⭐️] **Code as Worlds**: Agentic Discovery of Executable World Representations for Physical Reasoning. [![arXiv](https://img.shields.io/badge/arXiv-2608.27549-b31b1b.svg)](https://arxiv.org/abs/2608.27549) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mirros-lab.github.io/code-as-world/)

- [⭐️] **Mundo**, Towards Customizable World Models: a VLM agent refines a scene program from context images through rendering and review. The program maintains objects and physical properties, a simulator computes interactions, and a video model renders the resulting proxy frames using the input views. The authors released inference code and a LoRA adapter for MiniMax-H3. [![arXiv](https://img.shields.io/badge/arXiv-2611.37932-b31b1b.svg)](https://arxiv.org/abs/2611.37932) [![Blog](https://img.shields.io/badge/Blog-Link-blue)](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mundo-world-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Luo-Yihang/Mundo) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Luo-Yihang/Mundo)

- [⭐️] **LiteReality-Agent**, An Agentic System for Interactable 3D Indoor Scene Reconstruction: reconstructs RGB-D scans as executable `Room.py` scene programs, gathering evidence and revising the script through an observe-edit-verify loop. [![arXiv](https://img.shields.io/badge/arXiv-2610.01863-b31b1b.svg)](https://arxiv.org/abs/2610.01863) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://litereality.github.io/agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LiteReality/LiteReality-Agent)

- **VIGA**, Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning. [![arXiv](https://img.shields.io/badge/arXiv-2601.11109-b31b1b.svg)](https://arxiv.org/abs/2601.11109) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fugtemypt123.github.io/VIGA-website)

- **Thinking in Blender**: Staged Executable Inverse Graphics with Vision-Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2606.02580-b31b1b.svg)](https://arxiv.org/abs/2606.02580)

- **RCWM**, Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs. [![arXiv](https://img.shields.io/badge/arXiv-2609.11499-b31b1b.svg)](https://arxiv.org/abs/2609.11499)

- **VisPhyWorld**: Probing Physical Reasoning via Code-Driven Video Reconstruction. [![arXiv](https://img.shields.io/badge/arXiv-2602.13294-b31b1b.svg)](https://arxiv.org/abs/2602.13294) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/TIGER-AI-Lab/VisPhyWorld)

- **AstraLOD3**: multi-view evidence to an editable building reconstruction. [![arXiv](https://img.shields.io/badge/arXiv-2609.28061-b31b1b.svg)](https://arxiv.org/abs/2609.28061)

- **RoboSimStudio**: humans and coding agents refine a Newton simulation's scene and physical parameters against observed robot behavior. [![arXiv](https://img.shields.io/badge/arXiv-2610.18835-b31b1b.svg)](https://arxiv.org/abs/2610.18835) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robosimstudio.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robosimstudio/robosimstudio)

- **WorldMirror**: a coding agent reconstructs robot demonstrations as executable world programs, revising asset and assembly code from visual, geometric, and physical feedback while preserving trajectory replay. [![arXiv](https://img.shields.io/badge/arXiv-2610.31834-b31b1b.svg)](https://arxiv.org/abs/2610.31834) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldmirror-page.github.io/)

- **CUE**, Closing the Dynamics Gap through Self-Directed Robotic Interaction: builds a MuJoCo scene and camera-based ball tracker, fits physical parameters to observed trajectories, and actively selects new interactions where the executable simulation predicts poorly. [![arXiv](https://img.shields.io/badge/arXiv-2611.02691-b31b1b.svg)](https://arxiv.org/abs/2611.02691) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cue-dynamics.github.io/)

- **Ortho2CAD**: turns orthographic engineering drawings into editable CadQuery programs, repairing execution errors and revising code by comparing rendered orthographic projections with the drawings. [![arXiv](https://img.shields.io/badge/arXiv-2607.08891-b31b1b.svg)](https://arxiv.org/abs/2607.08891) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AdityaJoglekar/Ortho2CAD)

- **ExecWorld**: Reconstructs simulation code from manipulation videos and revises the scene using feedback from replayed demonstrations and additional probes. [![arXiv](https://img.shields.io/badge/arXiv-2612.31059-b31b1b.svg)](https://arxiv.org/abs/2612.31059) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://execworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ExecWorld/execworld)

- **Spatial Harness**: Places objects and cameras in a shared physics-engine state and executes viewpoint changes to answer spatial questions. [![arXiv](https://img.shields.io/badge/arXiv-2611.11344-b31b1b.svg)](https://arxiv.org/abs/2611.11344)

- **Code2RSI**: Reconstructs dynamic scenes as world programs, separating fixes to an individual scene from reusable changes to the construction tools. [![arXiv](https://img.shields.io/badge/arXiv-2611.40749-b31b1b.svg)](https://arxiv.org/abs/2611.40749) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aigeeksgroup.github.io/Code2RSI/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AIGeeksGroup/Code2RSI)

- **SimNet++**: Reconstructs multi-view captures as editable scene programs with separately aligned parts and joint states. [![arXiv](https://img.shields.io/badge/arXiv-2612.13621-b31b1b.svg)](https://arxiv.org/abs/2612.13621) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kaldir.vc.cit.tum.de/simnetpp/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/quan-meng/simnetpp)

- **Mathes**: Agents compose 3D tools into executable pipelines for single-image scene recovery and reuse fixes from earlier runs. [![arXiv](https://img.shields.io/badge/arXiv-2612.10899-b31b1b.svg)](https://arxiv.org/abs/2612.10899) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://adamcwan.github.io/mathes-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/adamcwan/mathes)

- **LEGO-Anything**: The agent reconstructs a scene from one image as editable Blender code, then inspects renders and revises the program. [![arXiv](https://img.shields.io/badge/arXiv-2609.36380-b31b1b.svg)](https://arxiv.org/abs/2609.36380)

- **Harness4D**: The agent reconstructs an animated Blender scene from RGB video and checks tracks, silhouettes, occlusions and mesh intersections to guide revisions. [![arXiv](https://img.shields.io/badge/arXiv-2612.08678-b31b1b.svg)](https://arxiv.org/abs/2612.08678) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zcychar/Harness4D)

- **ARSTAG**: Agents construct a simulation scene for a specific task, generate feasible robot demonstrations and vary the scene while preserving the task. [![arXiv](https://img.shields.io/badge/arXiv-2609.24563-b31b1b.svg)](https://arxiv.org/abs/2609.24563) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://boweili666.github.io/ARSTAG/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/boweili666/ARSTAG)

- **Agentic Real2Sim**: Vision-language agents turn recordings of robot interactions into simulations that can replay episodes for policy training and evaluation. [![arXiv](https://img.shields.io/badge/arXiv-2607.19190-b31b1b.svg)](https://arxiv.org/abs/2607.19190) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-real2sim.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agentic-real2sim/agentic_real2sim)

- **PerceptTwin**: The system turns object maps into interactive simulations where a robot can test and revise plans before acting. [![arXiv](https://img.shields.io/badge/arXiv-2606.04226-b31b1b.svg)](https://arxiv.org/abs/2606.04226) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://percept-twin.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Velythyl/PerceptTwin)

- **Wearable-Free Human Real2Sim2Real**: Room cameras capture people and objects together. The system reconstructs them in a shared physics simulation where robots can interact with the recorded participants. [![arXiv](https://img.shields.io/badge/arXiv-2612.14294-b31b1b.svg)](https://arxiv.org/abs/2612.14294)

- **Zero-HLM**: The agent aligns the visual reconstruction with a physical simulation and uses rollout feedback to adjust both motion references and interaction geometry. [![arXiv](https://img.shields.io/badge/arXiv-2610.35075-b31b1b.svg)](https://arxiv.org/abs/2610.35075) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://young-bit.github.io/zero-hlm/)

- **Narcissus**: The system reconstructs a simulation from robot video and known robot geometry, separating fast contact simulation from offline camera rendering. [![arXiv](https://img.shields.io/badge/arXiv-2612.26114-b31b1b.svg)](https://arxiv.org/abs/2612.26114) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jin-cao-tma.github.io/narcissus/)

- **InSpatio-R2S2R**: The system reconstructs calibrated workcells and checks the physics of objects built from photos. Coding agents then write and verify control policies inside the simulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.21930-b31b1b.svg)](https://arxiv.org/abs/2612.21930) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://r2s2r.inspatio.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/inspatio/InSpatio-R2S2R)

- **Ego2Robot**: The system reconstructs object goals, support surfaces and contact constraints from first-person video, then checks the resulting robot motions in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.28251-b31b1b.svg)](https://arxiv.org/abs/2612.28251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://spencerjlsun.github.io/ego2robot-sim/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/spencerjlsun/ego2robot-sim)

- **EgoReal2Sim**: The agent reconstructs hand–object interactions in simulation and varies the motion. Physics and visual checks guide revisions to the simulation tools. [![arXiv](https://img.shields.io/badge/arXiv-2612.18100-b31b1b.svg)](https://arxiv.org/abs/2612.18100)

- **Real2Worlds2Real**: Agents reconstruct a digital twin from sparse observations, refine its geometry and physical behavior through trials and generate executable scene variants. [![arXiv](https://img.shields.io/badge/arXiv-2611.31098-b31b1b.svg)](https://arxiv.org/abs/2611.31098) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real2worlds2real.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real2worlds2real/real2worlds2real)

- **DexAgent**: The agent reconstructs a simulation from human video, chooses or develops tools for the object’s physical properties and checks robot trajectories before training. [![arXiv](https://img.shields.io/badge/arXiv-2609.35318-b31b1b.svg)](https://arxiv.org/abs/2609.35318) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dexagent123.github.io/)

- **LLMPhy**: A language model writes programs that encode estimated scene parameters, runs them in a physics engine and uses reconstruction feedback to revise its estimates. [![arXiv](https://img.shields.io/badge/arXiv-2411.08027-b31b1b.svg)](https://arxiv.org/abs/2411.08027)

- **RialTo**: The system builds an interactive simulation from a scan of the real workspace, trains a manipulation policy there and transfers it back to the robot. [![arXiv](https://img.shields.io/badge/arXiv-2403.03949-b31b1b.svg)](https://arxiv.org/abs/2403.03949) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real-to-sim-to-real.github.io/RialTo/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real-to-sim-to-real/RialToPolicyLearning)

- **RoboEden**: The agent reconstructs an interactive scene from video and builds a graph of practice tasks to learn skills it can reuse there. [![arXiv](https://img.shields.io/badge/arXiv-2612.08837-b31b1b.svg)](https://arxiv.org/abs/2612.08837) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.ropl.ai/RoboEden/#real-world-transfer) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboticSJTU/RoboEden)

- **Building Explicit World Model for Zero-Shot Open-World Object Manipulation**: The system reconstructs a digital twin, tests manipulation strategies in a physics simulator and transfers the selected strategy to the robot. [![arXiv](https://img.shields.io/badge/arXiv-2603.13825-b31b1b.svg)](https://arxiv.org/abs/2603.13825)

- **PhysX-Anything**: A vision-language model turns a single image into a simulation asset with geometry, articulation and physical attributes. [![arXiv](https://img.shields.io/badge/arXiv-2511.13648-b31b1b.svg)](https://arxiv.org/abs/2511.13648) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ziangcao0312/PhysX-Anything)

- **Prompting with the Future**: The agent simulates candidate motions in a digital twin and compares rendered outcomes to the task instruction before choosing a trajectory. [![arXiv](https://img.shields.io/badge/arXiv-2506.13761-b31b1b.svg)](https://arxiv.org/abs/2506.13761) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/TritiumR/Prompting-with-the-Future)

- **DexSim2Real²**: The robot moves an articulated part, reconstructs a simulation model from the observed motion and searches for dexterous manipulation trajectories in that model. [![arXiv](https://img.shields.io/badge/arXiv-2409.08750-b31b1b.svg)](https://arxiv.org/abs/2409.08750) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jiangtaoran/DexSim2Real2)

- **RUA-RSI**: Reconstructs a simulator from initial views, rehearses under perturbations and records steps, checks and repairs. [![arXiv](https://img.shields.io/badge/arXiv-2612.43061-b31b1b.svg)](https://arxiv.org/abs/2612.43061) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://RUA-RSI.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RUA-RSI/RUA-RSI)

- **Scaling Physical Intelligence through Verifiable Experience**: Reconstructs simulation environments for parallel exploration and turns verified experience into local policies. [![arXiv](https://img.shields.io/badge/arXiv-2612.41881-b31b1b.svg)](https://arxiv.org/abs/2612.41881) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.synthoid.cn/verifiable-experience-rsi/)

- **WareVerse**: Reconstructs metric warehouse scenes and calibrates asset physics through differentiable contact. [![arXiv](https://img.shields.io/badge/arXiv-2612.41737-b31b1b.svg)](https://arxiv.org/abs/2612.41737)

- **ActMirror**: A coding agent designs a reconstruction procedure for each monocular manipulation video and revises geometry, solvers and tests from feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.48047-b31b1b.svg)](https://arxiv.org/abs/2612.48047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bear-ty.github.io/ActMirror_page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bear-ty/ActMirror)

### Generation

- [⭐️] **SceneCode**: Executable World Programs for Editable Indoor Scenes with Articulated Objects. [![arXiv](https://img.shields.io/badge/arXiv-2605.19587-b31b1b.svg)](https://arxiv.org/abs/2605.19587) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scene-code.github.io/)

- [⭐️] **VideoCoCo**: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System. [![arXiv](https://img.shields.io/badge/arXiv-2607.27380-b31b1b.svg)](https://arxiv.org/abs/2607.27380) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/micky-li-hd/VideoCoCo)

- **Code Video Model**: writes a Three.js program as an executable previs, renders a proxy video and a reference image, then conditions a pretrained video model on the proxy only in early sampling steps. Code edits change layout, motion, and camera before the final clip. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-video-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/code-video-model/CodeVideoModel)

- **EmbodiedGen V2**: an agent builds and edits assets, multi-room scenes, and task environments, then exports URDF, USD, or MJCF after physics checks. [![arXiv](https://img.shields.io/badge/arXiv-2607.07459-b31b1b.svg)](https://arxiv.org/abs/2607.07459) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HorizonRobotics/EmbodiedGen)

- **SimFoundry**: a modular video-to-simulation pipeline that reconstructs objects, compiles a physical scene, and proposes tasks in OmniGibson. [![arXiv](https://img.shields.io/badge/arXiv-2606.28276-b31b1b.svg)](https://arxiv.org/abs/2606.28276) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/SimFoundry)

- **Procedura**: agentic 3D assemblies whose named parts are joined by typed, machine-checkable constraints. [![arXiv](https://img.shields.io/badge/arXiv-2608.26238-b31b1b.svg)](https://arxiv.org/abs/2608.26238)

- **Articraft**: an agentic pipeline for scalable articulated 3D assets. [![arXiv](https://img.shields.io/badge/arXiv-2605.15187-b31b1b.svg)](https://arxiv.org/abs/2605.15187)

- **HARMONY**: hierarchical agentic reasoning that turns one image into a scene program. [![arXiv](https://img.shields.io/badge/arXiv-2609.26793-b31b1b.svg)](https://arxiv.org/abs/2609.26793) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cwchenwang.github.io/harmony/)

- **AssemblyWorld**: general-purpose agents solve 3D assembly from rendered views and part records, not mesh vertices. [![arXiv](https://img.shields.io/badge/arXiv-2609.40353-b31b1b.svg)](https://arxiv.org/abs/2609.40353) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AssemblyWorld/assembly-world-bench)

- **USDCraft**: an LLM writes and revises a program that turns a mesh and a reference image into a simulation-ready articulated USD asset. [![arXiv](https://img.shields.io/badge/arXiv-2610.11322-b31b1b.svg)](https://arxiv.org/abs/2610.11322)

- **AffordCraft**: from one photo and a task, builds task-ready simulation assets. [![arXiv](https://img.shields.io/badge/arXiv-2610.06643-b31b1b.svg)](https://arxiv.org/abs/2610.06643)

- **Agentic RSR**: real-to-sim-to-real through scene reconstruction and execution-grounded robot policies. Eighteen scenes on two robots pass a joint visual check, and real-robot task success reaches 80% of simulation success. [![arXiv](https://img.shields.io/badge/arXiv-2610.10479-b31b1b.svg)](https://arxiv.org/abs/2610.10479)

- **Artisan**: a multi-agent pipeline for physically grounded articulated 3D assets. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physicalvision.github.io/artisan/)

- **Code-as-Room**: Generating 3D Rooms from Top-Down View Images via Agentic Code Synthesis. [![arXiv](https://img.shields.io/badge/arXiv-2605.18451-b31b1b.svg)](https://arxiv.org/abs/2605.18451) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://code-as-room.github.io/)

- **RoomWright**, Beyond Placement and Articulation: Usage-Driven Code Scenes for Embodied Interaction. [![arXiv](https://img.shields.io/badge/arXiv-2608.18840-b31b1b.svg)](https://arxiv.org/abs/2608.18840)

- **SR-Platform**: An Agentic Pipeline for Natural Language-Driven Robot Simulation Environment Synthesis. [![arXiv](https://img.shields.io/badge/arXiv-2605.14700-b31b1b.svg)](https://arxiv.org/abs/2605.14700)

- **GS-Agent**: Creating 4D Physical Worlds With Generative Simulation. [![arXiv](https://img.shields.io/badge/arXiv-2607.21522-b31b1b.svg)](https://arxiv.org/abs/2607.21522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://umass-embodied-agi.github.io/gs-agent/)

- **SceneCraft**: An LLM Agent for Synthesizing 3D Scenes as Blender Code. [![arXiv](https://img.shields.io/badge/arXiv-2403.01248-b31b1b.svg)](https://arxiv.org/abs/2403.01248)

- **3D-GPT**: Procedural 3D Modeling with Large Language Models. [![arXiv](https://img.shields.io/badge/arXiv-2310.12945-b31b1b.svg)](https://arxiv.org/abs/2310.12945)

- **LL3M**: Large Language 3D Modelers. [![arXiv](https://img.shields.io/badge/arXiv-2508.08228-b31b1b.svg)](https://arxiv.org/abs/2508.08228)

- **3DCodeVerse**: coding agents write raw Blender, Three.js, CadQuery, OpenSCAD, GLSL, or OpenGL, and a harness executes, measures, and judges the program. The release includes about 2M executable 3D programs. On 100 text-to-3D prompts, GPT-6 Astra's human preference rises from 31% in Codex to 69% inside this harness. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://3dcodeverse.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/gaoypeng/3dcodeverse)

- **BrickWright**: writes and revises BrickLayer Python programs for LEGO models using connector assembly, collision, floating-part, and connectivity checks, and rendered feedback, then exports LDraw. [![arXiv](https://img.shields.io/badge/arXiv-2610.31651-b31b1b.svg)](https://arxiv.org/abs/2610.31651) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://avalovelace1.github.io/brickwright/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AvaLovelace1/brickwright)

- **Gym-Anything for Robotics**: coding agents build robot scenes, physics, tasks, and reward code, then revise them through adversarial creation–audit loops. The released RoboWorld collection contains 25 simulations and 200 RL environments. [![arXiv](https://img.shields.io/badge/arXiv-2610.40565-b31b1b.svg)](https://arxiv.org/abs/2610.40565) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gym-anything.github.io/robotics/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/gym-anything/robotics)

- **BWM-Forge**: A coding agent specifies objects, robot motion and cameras in editable Blender programs that guide video generation. [![arXiv](https://img.shields.io/badge/arXiv-2611.16221-b31b1b.svg)](https://arxiv.org/abs/2611.16221) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bwm-forge.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Lcixs/BWM-Forge)

- **USDCraft v2**: Generates object programs with explicit physical types and carries simulation fixes into reusable rules for later objects. [![arXiv](https://img.shields.io/badge/arXiv-2612.03411-b31b1b.svg)](https://arxiv.org/abs/2612.03411) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvlabs.github.io/USDCraft/v2/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/USDCraft)

- **RoMA**: A coding agent synthesizes executable simulation environments with automatic verification for robot learning. [![arXiv](https://img.shields.io/badge/arXiv-2611.41797-b31b1b.svg)](https://arxiv.org/abs/2611.41797) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://vlm-as-policy.github.io/RoMA/)

- **Embodied Studio**: An agent implements scene, physics and scoring code from task descriptions and revises it using independent critiques, producing the RoboCha-40 task suite. [![arXiv](https://img.shields.io/badge/arXiv-2612.33569-b31b1b.svg)](https://arxiv.org/abs/2612.33569) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ys-imtech.github.io/projects/EmbodiedStudio/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YS-IMTech/EmbodiedStudio)

- **PhysHow**: A coding agent converts written procedures into simulated scenes, subgoals and interaction rules, then revises them from physical execution checks. [![arXiv](https://img.shields.io/badge/arXiv-2612.17324-b31b1b.svg)](https://arxiv.org/abs/2612.17324) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physhow.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysHow/PhysHow)

- **RoboEscape**: Composes reusable mechanisms into interactive escape rooms and checks solvability through symbolic planning and physical execution in Isaac Sim. [![arXiv](https://img.shields.io/badge/arXiv-2612.02012-b31b1b.svg)](https://arxiv.org/abs/2612.02012) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fudancvl.github.io/robotics/roboescape/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FudanCVL/RoboEscape)

- **RoboHome**: A coding agent writes task programs for homes built from real floor plans and uses rollback and deterministic replay to generate long trajectories. [![arXiv](https://img.shields.io/badge/arXiv-2611.37700-b31b1b.svg)](https://arxiv.org/abs/2611.37700)

- **AgentAssemble**: The agent assembles articulated objects from part meshes, a reference image and a kinematic template, then uses diagnostic checks to improve its assembly tools. [![arXiv](https://img.shields.io/badge/arXiv-2611.40798-b31b1b.svg)](https://arxiv.org/abs/2611.40798) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/AgentAssemble/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AlayaLab/AgentAssemble)

- **ChronoAgentic**: The agent turns a user-reviewed scene plan into simulation code and revises it after inspecting renders and checking for physical anomalies. [![arXiv](https://img.shields.io/badge/arXiv-2605.14398-b31b1b.svg)](https://arxiv.org/abs/2605.14398)

- **SimScale**: An agent writes a procedural generator from reference images and revises it after independent checks of shape validity and category coverage. [![arXiv](https://img.shields.io/badge/arXiv-2611.41502-b31b1b.svg)](https://arxiv.org/abs/2611.41502) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://simscale-agentic.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ARISE-Initiative/simscale)

- **AI agents can redesign engineering parts**: An agent edits about 1,650 CAD parameters for a stent. Each proposal is rebuilt, meshed and simulated so the agent can inspect the results before revising the design. [![arXiv](https://img.shields.io/badge/arXiv-2611.26003-b31b1b.svg)](https://arxiv.org/abs/2611.26003)

- **EmbodiedSmith**: An agent generates simulated assets, scenes and tasks together. When a task exposes a problem in a scene, the agent edits the scene and tries again. [![arXiv](https://img.shields.io/badge/arXiv-2610.07969-b31b1b.svg)](https://arxiv.org/abs/2610.07969)

- **SAGE**: Agents combine layout and object generators to build simulation environments from tasks. Critics check whether the scenes make sense visually and physically. [![arXiv](https://img.shields.io/badge/arXiv-2602.10116-b31b1b.svg)](https://arxiv.org/abs/2602.10116) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/cosmos-lab/sage/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/sage)

- **Learn2Fold**: The system converts text into a folding program over a crease graph and checks proposed folds against physical constraints. [![arXiv](https://img.shields.io/badge/arXiv-2603.29585-b31b1b.svg)](https://arxiv.org/abs/2603.29585)

- **World Craft**: Agents convert a textual description into an executable town with interactive game scenes. [![arXiv](https://img.shields.io/badge/arXiv-2601.09150-b31b1b.svg)](https://arxiv.org/abs/2601.09150) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HerzogFL/World-Craft)

- **SimWorld**: Language-driven procedural generation creates environments where agents can interact with objects and other agents at different levels of control. [![arXiv](https://img.shields.io/badge/arXiv-2512.01078-b31b1b.svg)](https://arxiv.org/abs/2512.01078)

- **LatticeWorld**: Language models coordinate scene generation with Unreal Engine 5 to build interactive 3D environments. [![arXiv](https://img.shields.io/badge/arXiv-2509.05263-b31b1b.svg)](https://arxiv.org/abs/2509.05263)

- **AVeG**: Generates task-specific simulation scenes and checks geometry, visual semantics and task feasibility while layouts are still editable. [![arXiv](https://img.shields.io/badge/arXiv-2612.48312-b31b1b.svg)](https://arxiv.org/abs/2612.48312)

<a id="programmable-world-models"></a>

## Code as Engine

This section also includes generative rendering components for code-driven worlds. In those systems, the upstream engine or program maintains state and transition rules, while the renderer turns its structural output into video.

- [⭐️] **Code World Model**: Coding Agent as World Brain. [![arXiv](https://img.shields.io/badge/arXiv-2608.25927-b31b1b.svg)](https://arxiv.org/abs/2608.25927) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://buaacyw.github.io/cwm/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/buaacyw/code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/NTU-yiwen/awm-minimax-h3-new1344-lora-checkpoints)

- [⭐️] **Programmable World Model**. [![arXiv](https://img.shields.io/badge/arXiv-2609.10540-b31b1b.svg)](https://arxiv.org/abs/2609.10540) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/pwm/)

- [⭐️] **Fight World Model**, Customizable Combat through Visual Interaction Proxies: an executable engine maintains fighter state and resolves combat rules; a deterministic compiler aligns actions, hit reactions, and health in a visual interaction proxy for video rendering. Damage scaling, immunity, lifesteal, and multi-stage skills can change without retraining the renderer. [![arXiv](https://img.shields.io/badge/arXiv-2610.40607-b31b1b.svg)](https://arxiv.org/abs/2610.40607) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fight-world-model.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fight-world-model/FWM)

- **PoE-World**: Compositional World Modeling with Products of Programmatic Experts. [![arXiv](https://img.shields.io/badge/arXiv-2505.10819-b31b1b.svg)](https://arxiv.org/abs/2505.10819) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://topwasu.github.io/poe-world)

- **PatchWorld**: Gradient-Free Optimization of Executable World Models for Agent Environments. [![arXiv](https://img.shields.io/badge/arXiv-2605.30880-b31b1b.svg)](https://arxiv.org/abs/2605.30880) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/HKBU-KnowComp/PatchWorld)

- **Mind-Studio**: Executable World Models with Lookahead Evaluation for Partially Observable Games. [![arXiv](https://img.shields.io/badge/arXiv-2606.16070-b31b1b.svg)](https://arxiv.org/abs/2606.16070) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://github.com/HKBU-KnowComp/MindStudio)

- **CWM-GGP**, Code World Models for General Game Playing. [![arXiv](https://img.shields.io/badge/arXiv-2510.04542-b31b1b.svg)](https://arxiv.org/abs/2510.04542)

- **Web World Models**. [![arXiv](https://img.shields.io/badge/arXiv-2512.23676-b31b1b.svg)](https://arxiv.org/abs/2512.23676) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://princeton-ai2-lab.github.io/Web-World-Models/)

- **gWorld**, Generative Visual Code Mobile World Models. [![arXiv](https://img.shields.io/badge/arXiv-2602.01576-b31b1b.svg)](https://arxiv.org/abs/2602.01576) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://trillionlabs-gworld.github.io)

- **WorldCoder**: Building World Models by Writing Code and Interacting with the Environment. [![arXiv](https://img.shields.io/badge/arXiv-2402.12275-b31b1b.svg)](https://arxiv.org/abs/2402.12275)

- **GIF-MCTS**, Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search. [![arXiv](https://img.shields.io/badge/arXiv-2405.15383-b31b1b.svg)](https://arxiv.org/abs/2405.15383)

- **Baba in Wonderland**: discovers dynamics online and writes them down as an executable world model. [![arXiv](https://img.shields.io/badge/arXiv-2605.16725-b31b1b.svg)](https://arxiv.org/abs/2605.16725)

- **Tycho**: builds programmatic world models by active abstraction for ARC-AGI-3. [![arXiv](https://img.shields.io/badge/arXiv-2607.28287-b31b1b.svg)](https://arxiv.org/abs/2607.28287) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NIMI-research/Tycho)

- **WALL-E**: learns rules that align a world model, then uses those rules for LLM-agent planning. [![arXiv](https://img.shields.io/badge/arXiv-2410.07484-b31b1b.svg)](https://arxiv.org/abs/2410.07484)

- **WALL-E 2.0**: learns neurosymbolic rules so a world-model agent can adapt when the environment changes. [![arXiv](https://img.shields.io/badge/arXiv-2504.15785-b31b1b.svg)](https://arxiv.org/abs/2504.15785) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/elated-sawyer/WALL-E)

- **VisualPredicator**: learns neuro-symbolic predicates as an abstract world model for robot planning. [![arXiv](https://img.shields.io/badge/arXiv-2410.23156-b31b1b.svg)](https://arxiv.org/abs/2410.23156)

- **Matrix-Game 4.0**: gameplay, physics, and player input stay in an executable game engine. A causal video model only turns the engine's low-poly frames into detailed visuals. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://matrix-game-v4-0.github.io/page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SkyworkAI/Matrix-Game)

- **TheoryCoder**, Synthesizing World Models for Bilevel Planning: pairs human-provided high-level PDDL abstractions with a learned low-level Python transition model for bilevel search. [![arXiv](https://img.shields.io/badge/arXiv-2503.20124-b31b1b.svg)](https://arxiv.org/abs/2503.20124)

- **TheoryCoder-2**, Learning Abstractions for Hierarchical Planning in Program-Synthesis Agents: learns the reusable high-level abstractions from experience instead of taking them from people. [![arXiv](https://img.shields.io/badge/arXiv-2602.00929-b31b1b.svg)](https://arxiv.org/abs/2602.00929) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZerghamAhmed/TheoryCoder)

- **OneLife**, One Life to Learn: Inferring Symbolic World Models for Stochastic Environments from Unguided Exploration: writes transitions as conditionally activated precondition–effect laws, learned within one episode; only the laws that fire get updated. [![arXiv](https://img.shields.io/badge/arXiv-2510.12088-b31b1b.svg)](https://arxiv.org/abs/2510.12088) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/codezakh/onelife)

- **CASSANDRA**: Programmatic and Probabilistic Learning and Inference for Stochastic World Modeling. Python code covers the deterministic features, and Bayesian-network structure learning covers the stochastic variables. [![arXiv](https://img.shields.io/badge/arXiv-2601.18620-b31b1b.svg)](https://arxiv.org/abs/2601.18620)

- **Agent2World**: Learning to Generate Symbolic World Models via Adaptive Multi-Agent Feedback. A researcher, a model developer, and a testing team write unit and simulation tests, then repair PDDL and Python world models from the failures. [![arXiv](https://img.shields.io/badge/arXiv-2512.22336-b31b1b.svg)](https://arxiv.org/abs/2512.22336) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DeepExperience/agent2world)

- **Memento 3**: Model-Based Recursive Self-Improvement through Reflective Rulebooks. Keeps a natural-language rulebook, compiles it into Python dynamics, and accepts an update only if it replays past observations cell for cell. [![arXiv](https://img.shields.io/badge/arXiv-2610.11794-b31b1b.svg)](https://arxiv.org/abs/2610.11794)

- **Executable World Models for ARC-AGI-3** in the Era of Coding Agents: a coding agent checks its Python world model against the full interaction history and periodically refactors it for minimum description length, so ad-hoc fixes collapse into compact rules. [![arXiv](https://img.shields.io/badge/arXiv-2605.05138-b31b1b.svg)](https://arxiv.org/abs/2605.05138) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/astroseger/arc-3-agents-baseline1)

- **Do Coding Agents Need Executable World Models, Simplification, and Verification to Solve ARC-AGI-3?** Nested ablations: requiring an executable model alone has mixed effects against text reasoning, while the full verification-oriented design scores highest in all four reported model–effort settings, at a higher token cost. [![arXiv](https://img.shields.io/badge/arXiv-2607.15439-b31b1b.svg)](https://arxiv.org/abs/2607.15439)

- **OPINE-World**: Programmatic World Modeling with Ontology-error-Prioritized Interactive Exploration for ARC-AGI-3. Explores where a Bayesian ontology error says the current object-type hierarchy explains interactions worst. [![arXiv](https://img.shields.io/badge/arXiv-2607.01531-b31b1b.svg)](https://arxiv.org/abs/2607.01531)

- **Kepler**: Auditable World Models for ARC-AGI-3. Compares each pre-action prediction with the next observation and halts the plan on a mismatch. The audits show that unguarded runs can be confounded by source-code leakage or silent agent self-repair. [![arXiv](https://img.shields.io/badge/arXiv-2610.00834-b31b1b.svg)](https://arxiv.org/abs/2610.00834) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Cveinnt/kepler)

- **RoleWorld**: Knowledge Transfer in World Modeling with Functional Role Abstractions. Writes DSL transition rules over functional roles, then probes a new environment only to bind its objects to those roles. [![arXiv](https://img.shields.io/badge/arXiv-2610.13172-b31b1b.svg)](https://arxiv.org/abs/2610.13172)

- **World-Time Compute** with Verified Code World Models: samples trajectories from verified symbolic code worlds (OpenWorld) as training data for cross-world generalization. [![arXiv](https://img.shields.io/badge/arXiv-2609.09163-b31b1b.svg)](https://arxiv.org/abs/2609.09163) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/quome-cloud/openworld)

- **VisualPatchWorld**: Code World Models as Latent Structured Representations for Planning. Image-derived scene graphs feed Python kinematic and contact sketches for CEM-MPC. Planning success is 69.0% with oracle state and 61.0% from RGB, against 97.5% for MuJoCo under the same planner. [![arXiv](https://img.shields.io/badge/arXiv-2607.25236-b31b1b.svg)](https://arxiv.org/abs/2607.25236) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HKBU-KnowComp/VisualPatchWorld)

- **NeSyS**, Neuro-Symbolic Synergy for World Modeling: reranks neural next-state candidates with executable rule scores, and focuses fine-tuning on transitions the rules cover weakly. [![arXiv](https://img.shields.io/badge/arXiv-2602.10480-b31b1b.svg)](https://arxiv.org/abs/2602.10480) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tianyi-lab/NeSyS)

- **ProgGen**, Programmatic Video Prediction Using Large Language Models: synthesizes Python programs for state estimation, dynamics, and RGB rendering of physical scenes. [![arXiv](https://img.shields.io/badge/arXiv-2505.14948-b31b1b.svg)](https://arxiv.org/abs/2505.14948) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/metro-smiles/ProgGen)

- **DR-WM**, From Pixels to Executable Physics: Behavior-Grounded World Models for Embodied Action Consequence Prediction: calibrates terrain contact from robot action–response data, runs candidate actions in a physics simulator, and uses the simulated trajectories to guide video generation. The dynamics come from a calibrated physics engine, not from synthesized transition code. [![arXiv](https://img.shields.io/badge/arXiv-2610.17630-b31b1b.svg)](https://arxiv.org/abs/2610.17630)

- **Streaming Code World Model**: adds causal chunk-wise rendering and diffusion-forcing conditioning to CWM, using proxies from a separate scripted-world generator. The authors report 5.1 s to render a 0.71 s chunk with the four-step distilled model on one H200; the release is not real time. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/TingtingLiao/streaming-code-world-model) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Luffuly/streaming-code-world-model)

- **CoDeR**, Code Plans, Diffusion Renders: Open-Ended Generative World Modeling: multi-agent Three.js coders build the logical space, diffusion "Artists" paint it, and the generated appearance is registered back onto the 3D geometry. [![arXiv](https://img.shields.io/badge/arXiv-2609.26458-b31b1b.svg)](https://arxiv.org/abs/2609.26458) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://becauseimbatman0.github.io/CoDeR)

- **AgentGarten**: Code Worlds for Evolving Agents. Code-authored simulation worlds export depth and normal buffers to a real-time block-causal neural renderer distilled with Adversarial Forcing. [![arXiv](https://img.shields.io/badge/arXiv-2610.12374-b31b1b.svg)](https://arxiv.org/abs/2610.12374) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MirroS-Lab/AgentGarten)

- **GameDirector**: Decoupling Gameplay Logic from Rendering for Player-Configurable Game World Models. State tracking and agentic action control let players reconfigure gameplay mechanics separately from the renderer. [![arXiv](https://img.shields.io/badge/arXiv-2609.25652-b31b1b.svg)](https://arxiv.org/abs/2609.25652) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jimntu.github.io/gamedirector/)

- **DAO & JING**, Generative World Simulation with DAO and JING: keeps one persistent shared world whose evolving state conditions audiovisual generation for each observer. [![arXiv](https://img.shields.io/badge/arXiv-2610.19726-b31b1b.svg)](https://arxiv.org/abs/2610.19726) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/XGEN-Labs/XGEN-JING)

- **Magpie**: Real-Time World Renderer for Interactive Games. Designer-written gameplay rules run in a game engine; a separate render server generates visuals from the engine's observations. [![arXiv](https://img.shields.io/badge/arXiv-2608.27168-b31b1b.svg)](https://arxiv.org/abs/2608.27168) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhanxy.xyz/Magpie-website)

- **Code2World**: A GUI World Model via Renderable Code Generation. A VLM predicts the next mobile screen as HTML/CSS that a browser renders. As with gWorld, the code describes the predicted screen, and the transition stays inside the network. [![arXiv](https://img.shields.io/badge/arXiv-2602.09856-b31b1b.svg)](https://arxiv.org/abs/2602.09856) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AMAP-ML/Code2World)

- **StreamRender-H3**: Interactive Coding Worlds with Real-time Streaming Diffusion Render. Maps, physics, and interaction rules stay in a code game engine, which streams flat-colored semantic maps to a two-step streaming diffusion renderer styled by a reference image and a prompt. Rendering takes 218 ms per streaming step on eight GB200 GPUs, and all reported results come from one racing game. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/NVlabs/Sana/tree/sol-engine/models/streamrender_h3) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Efficient-Large-Model/StreamRender-H3)

- **SolarRenderer**: Few-Step Generative Reference Rendering. A control LoRA on a frozen MiniMax-H3 backbone reads structural videos (block-outs, semantic maps, depth maps) frame by frame, and an acceleration LoRA cuts sampling to four steps. It generalizes to 11 structural representations unseen in training, and a block-causal variant streams 768p video in real time. The renderer keeps no world state; the structure comes from whatever engine or program makes the input video. [![arXiv](https://img.shields.io/badge/arXiv-2610.28630-b31b1b.svg)](https://arxiv.org/abs/2610.28630) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://enderfga.cn/SolarRenderer/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Enderfga/SolarRenderer) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/Enderfga/SolarRenderer)

- **AnyGameRenderer**: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark. Re-renders crude gameplay from agent-made games, improving entity position, timing, and count correspondence while leaving game logic and state to the source program. Its benchmark scores 753 entities in 59 held-out clips; temporal match rises from 50.9% to 62.9% over the base model. [![arXiv](https://img.shields.io/badge/arXiv-2610.31466-b31b1b.svg)](https://arxiv.org/abs/2610.31466) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alaya-lab.github.io/AnyGameRenderer/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/AlayaLab/AnyGameRenderer) [![Weights](https://img.shields.io/badge/Weights-HuggingFace-ffcc00)](https://huggingface.co/AlayaLab/AnyGameRenderer)

- **Trace2World**: reconstructs app states and transitions with source evidence from interaction traces, compiles them into executable browser environments, and repairs the implementation through independent workflow replay. [![arXiv](https://img.shields.io/badge/arXiv-2610.30792-b31b1b.svg)](https://arxiv.org/abs/2610.30792)

- **EvoBelief**: learns evidence-linked condition–action–effect rules and executes validated rules to predict consequences and plan; counterexamples narrow or retire their scope while the LLM stays frozen. [![arXiv](https://img.shields.io/badge/arXiv-2610.12789-b31b1b.svg)](https://arxiv.org/abs/2610.12789)

- **Predictive Code Worlds**: The agent writes an executable task world before the skill and tests its subgoal predictions against injected faults before using them to monitor execution. [![arXiv](https://img.shields.io/badge/arXiv-2611.36808-b31b1b.svg)](https://arxiv.org/abs/2611.36808)

- **AppDeltaWorld**: The model predicts how a GUI action changes HTML, fills in visual assets and lets the browser render the next screen. [![arXiv](https://img.shields.io/badge/arXiv-2608.05891-b31b1b.svg)](https://arxiv.org/abs/2608.05891)

- **Twin**: The agent writes a game model at test time and treats prediction errors as counterexamples. The revised program must replay all observed transitions before the next move. [![arXiv](https://img.shields.io/badge/arXiv-2608.14490-b31b1b.svg)](https://arxiv.org/abs/2608.14490) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Alexyskoutnev/TWIN-ARC-AGI-3)

- **Distilling Game Code World Model Generation into Lightweight Large Language Models**: Small models learn to write Python game simulators through supervised training and reinforcement learning with structural and behavioral checks across 30 games. [![arXiv](https://img.shields.io/badge/arXiv-2605.24375-b31b1b.svg)](https://arxiv.org/abs/2605.24375)

- **GAVEL**: A graph records action preconditions, effects and beliefs about hidden objects. It predicts violations and repairs plans when the graph supplies enough information. [![arXiv](https://img.shields.io/badge/arXiv-2609.19315-b31b1b.svg)](https://arxiv.org/abs/2609.19315)

- **EMPIRIC**: The agent extends a physics engine with programs for missing forces, constraints and hidden state. It chooses experiments to test its predictions and revises the programs when they fail. [![arXiv](https://img.shields.io/badge/arXiv-2609.35047-b31b1b.svg)](https://arxiv.org/abs/2609.35047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://basisresearch.github.io/empiric/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BasisResearch/predicators)

- **SWoMo**: A rule-based simulator and scene graph model instrument motion and tissue interaction in cataract surgery. A diffusion model renders the resulting state. [![arXiv](https://img.shields.io/badge/arXiv-2605.16530-b31b1b.svg)](https://arxiv.org/abs/2605.16530)

- **An Enclosed Mode Is a Gauge Choice**: The study uses a ring-shaped environment to show when an executable model can pass every reachable test despite modeling inaccessible states incorrectly. [![arXiv](https://img.shields.io/badge/arXiv-2608.28541-b31b1b.svg)](https://arxiv.org/abs/2608.28541)

- **An Omitted Mode Is a Rare Rule**: The study quantifies how often sampled transitions miss a rare event and shows how a planner can exploit the resulting error in an executable world model. [![arXiv](https://img.shields.io/badge/arXiv-2608.17956-b31b1b.svg)](https://arxiv.org/abs/2608.17956)

- **Why We Need World Models for AGI**: The paper illustrates latent dynamics inference by compiling rules written in text into an explicit state-transition simulator. [![arXiv](https://img.shields.io/badge/arXiv-2605.23972-b31b1b.svg)](https://arxiv.org/abs/2605.23972)

- **Code World Models for Parameter Control in Evolutionary Algorithms**: A model writes Python programs to predict how an optimizer responds to different mutation strengths and uses those predictions to select the next setting. [![arXiv](https://img.shields.io/badge/arXiv-2602.22260-b31b1b.svg)](https://arxiv.org/abs/2602.22260)

- **DR. WELL**: Agents agree on roles, execute symbolic plans and update a shared model of the environment as their actions take effect. [![arXiv](https://img.shields.io/badge/arXiv-2511.04646-b31b1b.svg)](https://arxiv.org/abs/2511.04646)

- **ExoPredicator**: The system combines language-model proposals with Bayesian inference to learn causal processes that predict how objects change over time during planning. [![arXiv](https://img.shields.io/badge/arXiv-2509.26255-b31b1b.svg)](https://arxiv.org/abs/2509.26255) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BasisResearch/predicators)

- **Generating Symbolic World Models via Test-time Scaling of Large Language Models**: The model samples several candidate PDDL domains, selects one and refines individual parts so a classical planner can search the resulting model. [![arXiv](https://img.shields.io/badge/arXiv-2502.04728-b31b1b.svg)](https://arxiv.org/abs/2502.04728)

- **Leveraging Pre-trained Large Language Models to Construct and Utilize World Models**: An LLM builds a PDDL domain from text and revises it using feedback from validators or people before handing it to a planner. [![arXiv](https://img.shields.io/badge/arXiv-2305.14909-b31b1b.svg)](https://arxiv.org/abs/2305.14909) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/GuanSuns/LLMs-World-Models-for-Planning)

- **LitchiCore**: Assembles task-specific simulations by reusing physics solvers and adding missing dynamics. [![arXiv](https://img.shields.io/badge/arXiv-2612.40699-b31b1b.svg)](https://arxiv.org/abs/2612.40699) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Litchi-AI/LitchiCore)

- **Litchi**: Selects the simulation scale for each task, from urban travel to fine contact. [![arXiv](https://img.shields.io/badge/arXiv-2612.38163-b31b1b.svg)](https://arxiv.org/abs/2612.38163)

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

- **RAP**: turns a human poster into styled HTML/CSS with typed slots, then generates a new poster by retrieving a template and refilling those slots. RAP-150 holds out 150 papers for render-and-compare. [![arXiv](https://img.shields.io/badge/arXiv-2610.23230-b31b1b.svg)](https://arxiv.org/abs/2610.23230) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://reconstruct-a-poster.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/VincentHancoder/RAP)

- **Back2Struct**: Making Structured Images Editable Again. Recovers object-level SVG/XML (text, shapes, topology, layout) from a raster diagram or chart, with rewards for compilability, length consistency, and structural similarity. The output imports into tools such as PowerPoint. [![arXiv](https://img.shields.io/badge/arXiv-2609.37016-b31b1b.svg)](https://arxiv.org/abs/2609.37016) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pengyu965.github.io/Back2Struct.github.io/)

- **ImageEye**: Batch Image Processing Using Program Synthesis. Synthesizes a neuro-symbolic DSL program from a few user-edited images. Guarded actions such as crop or blur apply to objects picked by pretrained perception models and symbolic relations, so one program processes a whole batch; it automates 48 of 50 evaluated tasks. [![arXiv](https://img.shields.io/badge/arXiv-2304.03253-b31b1b.svg)](https://arxiv.org/abs/2304.03253) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/celestebarnaby/ImageEye)

- **SIRI**, Improving Unsupervised Visual Program Inference with Code Rewriting Families: parameter-optimization, pruning, and grafting rewriters improve inferred visual programs at test time. [![arXiv](https://img.shields.io/badge/arXiv-2309.14972-b31b1b.svg)](https://arxiv.org/abs/2309.14972) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bardofcodes.github.io/coref/)

- **Learning to Edit Visual Programs** with Self-Supervision: a network predicts a local edit that brings a complete program closer to a visual target. Under equal search time, edit-based search beats the one-shot predictor alone. [![arXiv](https://img.shields.io/badge/arXiv-2406.02383-b31b1b.svg)](https://arxiv.org/abs/2406.02383) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/VPI-Edit)

- **Motion Vectorization**, Editing Motion Graphics Video via Motion Vectorization and Transformation: recovers an SVG motion program with explicit objects, motions, and per-frame occlusion order (average L2 RGB error 0.0086 over 38 web videos), then edits it through a transformation API, for example retiming object motion to a music beat. [![arXiv](https://img.shields.io/badge/arXiv-2309.14642-b31b1b.svg)](https://arxiv.org/abs/2309.14642)

- **Differentiable 3D CAD Programs** for Bidirectional Editing: maps direct manipulation of the geometry back to updates of the existing CAD program's parameters. [![arXiv](https://img.shields.io/badge/arXiv-2110.01182-b31b1b.svg)](https://arxiv.org/abs/2110.01182)

- **ParSEL**: Parameterized Shape Editing with Language. Turns a language request on a segmented mesh into a parameterized editing program whose parameters set the edit magnitudes. [![arXiv](https://img.shields.io/badge/arXiv-2405.20319-b31b1b.svg)](https://arxiv.org/abs/2405.20319) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bardofcodes.github.io/parsel/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BardOfCodes/parsel)

- **DeTikZify**: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ. MCTS-based inference refines the TikZ output without extra training. [![arXiv](https://img.shields.io/badge/arXiv-2405.15306-b31b1b.svg)](https://arxiv.org/abs/2405.15306) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/potamides/DeTikZify)

- **StarVector**: Generating Scalable Vector Graphics Code from Images and Text. Writes SVG with primitives such as ellipses, polygons, and text, not only path curves. [![arXiv](https://img.shields.io/badge/arXiv-2312.11556-b31b1b.svg)](https://arxiv.org/abs/2312.11556) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://starvector.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/joanrod/star-vector)

- **RefineSVG**: Visual Feedback-Driven Reinforcement Learning for Image-to-SVG Generation. Renders its first SVG, compares it with the target, and feeds the residual map back for a correction step. [![arXiv](https://img.shields.io/badge/arXiv-2607.27699-b31b1b.svg)](https://arxiv.org/abs/2607.27699)

- **ShapeMOD**: Macro Operation Discovery for 3D Shape Programs. Discovers macros across datasets of shape programs; in a user study, the macros made interactive shape editing more efficient. [![arXiv](https://img.shields.io/badge/arXiv-2104.06392-b31b1b.svg)](https://arxiv.org/abs/2104.06392) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/ShapeMOD)

- **ShapeCoder**: Discovering Abstractions for Visual Programs from Unstructured Primitives. Jointly discovers abstraction functions and programs that use them, so rewritten programs expose fewer free parameters. [![arXiv](https://img.shields.io/badge/arXiv-2305.05661-b31b1b.svg)](https://arxiv.org/abs/2305.05661) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/rkjones4/ShapeCoder)

- **MaLiang-Harness**: A Programmable Path to Image and Video Generation. A generation framework rather than an editor: the visual program, its construction history, and its verification share one revision reference. Restoring earlier content creates a new revision that must pass verification. [![arXiv](https://img.shields.io/badge/arXiv-2609.34309-b31b1b.svg)](https://arxiv.org/abs/2609.34309)

- **WebWorld**: The agent translates visual critiques into testable interaction requirements and keeps web code revisions that pass browser tests without breaking existing behavior. [![arXiv](https://img.shields.io/badge/arXiv-2608.30530-b31b1b.svg)](https://arxiv.org/abs/2608.30530)

- **ControlLLM**: The system searches a graph of tool dependencies and executes the chosen path to process images, audio or video. [![arXiv](https://img.shields.io/badge/arXiv-2310.17796-b31b1b.svg)](https://arxiv.org/abs/2310.17796) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenGVLab/ControlLLM)

- **InvDSP**: Synthesizes editable signal-processing graphs and tunes their parameters in a separate optimization loop. [![arXiv](https://img.shields.io/badge/arXiv-2612.38842-b31b1b.svg)](https://arxiv.org/abs/2612.38842) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zmk5566/InvDSP)

- **CodeV**: Revises spatiotemporal proxy programs using execution feedback before rendering video with diffusion. [![arXiv](https://img.shields.io/badge/arXiv-2612.07890-b31b1b.svg)](https://arxiv.org/abs/2612.07890)

- **PCBRouteAgent**: Specifies routing order, corridors and layer changes for a detailed PCB router to execute. [![arXiv](https://img.shields.io/badge/arXiv-2611.08175-b31b1b.svg)](https://arxiv.org/abs/2611.08175) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chip-ai-agent/PCBRouteAgent)

## Benchmark

### Policy programs

The agent writes, runs, or revises a robot control or learning program.

- [⭐️] **RLE-Bench**: A Qualifying Exam for Coding Agents as Robot Learning Engineers. [![arXiv](https://img.shields.io/badge/arXiv-2609.34210-b31b1b.svg)](https://arxiv.org/abs/2609.34210) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rle-bench.github.io/)

- **CodeActionBench**: 25 simulated dual-arm tasks where the agent writes, runs, and revises code against a robot API with RGB and calibrated geometry, without depth or privileged state. [![arXiv](https://img.shields.io/badge/arXiv-2609.33807-b31b1b.svg)](https://arxiv.org/abs/2609.33807) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://codeactionbench.org/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lyhkk/CodeActionBench)

- **LIBERO-Agent**: general-purpose agents choose observations and issue native robot commands; the split is perception, short-horizon execution, and long-horizon manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2609.39507-b31b1b.svg)](https://arxiv.org/abs/2609.39507) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/dzj441/Libero-Agent)

- **RoboQuest**: general-purpose agents issue robot commands through tool calls on ten simulated kitchen mobile-manipulation tasks, searching, inspecting, or testing to find hidden information before pressing SUBMIT. Astra leads five frontier agents (23.2% success). [![arXiv](https://img.shields.io/badge/arXiv-2610.10388-b31b1b.svg)](https://arxiv.org/abs/2610.10388) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://declare-lab.github.io/RoboQuest/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/declare-lab/RoboQuest)

- **AA-Robotics v0.1**: eight tabletop tasks on a real Hiwonder NexArm. A coding agent in an isolated container drives the arm through an HTTP API and four cameras, and a person scores the end state. GPT-6 Astra scores 69.4, first of five. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://artificialanalysis.ai/articles/aa-robotics)

- **SEAR**: evaluates code-as-policy, live agent control, and agent-led VLA research, with controls that separate persistent skill memory from extra retry budgets. [![arXiv](https://img.shields.io/badge/arXiv-2610.18792-b31b1b.svg)](https://arxiv.org/abs/2610.18792) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sear.bot/)

- **PhysRSI-Eval**: 18 simulated tasks evaluate continued revision of skills, tools, policy code, and notes, separating initial ability, time to improvement, final score, budget, and recovery. [![arXiv](https://img.shields.io/badge/arXiv-2610.26848-b31b1b.svg)](https://arxiv.org/abs/2610.26848) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physrsi-eval.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysRSI-Eval/PhysRSI-Eval-code)

- **EmbodiedSkillBench**: compares native control, skill-only execution, and agents that select, call, or modify skills on 100 perturbed LIBERO-Pro tasks, recording success and cost. [![arXiv](https://img.shields.io/badge/arXiv-2610.16238-b31b1b.svg)](https://arxiv.org/abs/2610.16238) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HanZhi306/EmbodiedSkill-Bench)

- **Embodied First Exam (EFE)**: freezes robot tasks across multiple benchmarks, asks agents to answer with executable programs, and validates those programs in an independent sandbox. [![arXiv](https://img.shields.io/badge/arXiv-2611.12177-b31b1b.svg)](https://arxiv.org/abs/2611.12177) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.embodied-first-exam.ai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mll-lab-nu/embodied-first-exam)

- **OpenCaP**: Audits 21 open-weight models on CaP-X, comparing code policies with privileged state and sensor inputs. [![arXiv](https://img.shields.io/badge/arXiv-2612.02930-b31b1b.svg)](https://arxiv.org/abs/2612.02930) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://forall-labs.github.io/OpenCaP/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/forall-labs/OpenCaP)

- **Body-of-Thought**: BoTBench and BoTSys test how coding agents use whole-body control abstractions and adapt programs from real robot feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.37604-b31b1b.svg)](https://arxiv.org/abs/2612.37604) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://jaraxxus-me.github.io/BoTBench/)

- **RoboBuilder**: Tests whether coding agents can jointly design robot hardware and control programs from standard components and a custom printed part. [![arXiv](https://img.shields.io/badge/arXiv-2611.23855-b31b1b.svg)](https://arxiv.org/abs/2611.23855) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ghadinehme.com/robobuilder.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ghadinehme/RoboBuilder)

- **RoboARC**: Tests manipulation under spatial constraints across rigid and soft materials, comparing privileged and standard observation settings. [![arXiv](https://img.shields.io/badge/arXiv-2611.33390-b31b1b.svg)](https://arxiv.org/abs/2611.33390) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboarc.embodied-first-exam.ai) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mll-lab-nu/RoboARC)

- **RoboNemesis**: A testing agent inspects a robot program and its rollouts to construct valid task instances that expose hidden assumptions. [![arXiv](https://img.shields.io/badge/arXiv-2612.35259-b31b1b.svg)](https://arxiv.org/abs/2612.35259) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://research.nvidia.com/labs/agentic-robot-intelligence-lab/projects/robneme/)

- **Robot Daily Exam**: Tests whether agents turn user feedback into reusable workspace notes and control code across ten simulated workdays in six workplaces. [![arXiv](https://img.shields.io/badge/arXiv-2612.15352-b31b1b.svg)](https://arxiv.org/abs/2612.15352) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.robot-daily-exam.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tapeo-ai/robot-daily-exam)

- **RoboRSIBench**: Tests whether revisions to code, skills and memory transfer across a dependency graph of 30 tasks instead of merely improving repeated attempts. [![arXiv](https://img.shields.io/badge/arXiv-2612.25122-b31b1b.svg)](https://arxiv.org/abs/2612.25122) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://scalelab-evolve.github.io/roborsibench.github.io/)

- **RUA-Arena**: Freezes robot harnesses after practice and tests their transfer across changes in scenes, objects, rules, instructions and robot bodies. [![arXiv](https://img.shields.io/badge/arXiv-2612.37516-b31b1b.svg)](https://arxiv.org/abs/2612.37516) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://xwzhang221.github.io/RUA-Arena/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xwzhang221/RUA-Arena)

- **AgentRoboCritic**: A critic compares the outcome of each robot action with the policy’s stated intent to locate failures across 12 manipulation benchmarks. [![arXiv](https://img.shields.io/badge/arXiv-2611.26613-b31b1b.svg)](https://arxiv.org/abs/2611.26613) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://adu2021.github.io/blog/AgentRoboCritic/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cxcscmu/AgentRoboCritic)

- **GPT-6-Astra on EBench**: The study compares direct waypoint control with an agent that can also call a trained VLA or world action model. [![arXiv](https://img.shields.io/badge/arXiv-2610.35832-b31b1b.svg)](https://arxiv.org/abs/2610.35832) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sage-physicalai.github.io/EBench-Astra-Tech-Report/)

- **GPT-GEAR**: The study probes how depth, demonstrations and tactile feedback influence closed-loop manipulation by a multimodal model. [![arXiv](https://img.shields.io/badge/arXiv-2610.28259-b31b1b.svg)](https://arxiv.org/abs/2610.28259) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://6uooon9.github.io/GPT-GEAR/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/6UOOON9/GPT-GEAR)

- **CaP-Safe**: The benchmark tests the safety of standalone robot programs during development in simulation and deployment without the coding agent. [![arXiv](https://img.shields.io/badge/arXiv-2612.13899-b31b1b.svg)](https://arxiv.org/abs/2612.13899)

- **LEAF**: Tasks with hidden traps test whether robot agents detect failure and repair it within one attempt or learn from earlier attempts. [![arXiv](https://img.shields.io/badge/arXiv-2611.36670-b31b1b.svg)](https://arxiv.org/abs/2611.36670) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://peter-cuhk.github.io/LEAF/)

- **RUIBench**: The benchmark compares 13 robot-use interfaces under shared perception and control to isolate how action representation affects performance. [![arXiv](https://img.shields.io/badge/arXiv-2611.31115-b31b1b.svg)](https://arxiv.org/abs/2611.31115) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/RUIBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/RUIBench)

- **RoboMite**: The benchmark compares program-based and learned manipulation policies on linked tasks where later steps require information from earlier interactions. [![arXiv](https://img.shields.io/badge/arXiv-2611.37041-b31b1b.svg)](https://arxiv.org/abs/2611.37041)

- **ArmedAgent**: The benchmark tests how coding agents handle safety risks when they control a robot arm while using digital resources. [![arXiv](https://img.shields.io/badge/arXiv-2611.11438-b31b1b.svg)](https://arxiv.org/abs/2611.11438) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ymsun2020.github.io/CodingAgentEmbodiedSafety/)

- **VABAR**: Six automation task families, including gear meshing and cable routing, test how agents adapt their manipulation programs to task variations. [![arXiv](https://img.shields.io/badge/arXiv-2611.06881-b31b1b.svg)](https://arxiv.org/abs/2611.06881) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://berkeleyautomation.github.io/vabar-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/BerkeleyAutomation/VABAR)

- **BiGym 2.0**: The benchmark compares coding agents with learned policies using the same onboard observations and whole-body controller. [![arXiv](https://img.shields.io/badge/arXiv-2610.07594-b31b1b.svg)](https://arxiv.org/abs/2610.07594) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bigym2.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/swirl-uk/BiGym2)

- **RobotWorld**: The benchmark tests robot interfaces across 84 tasks with explicit interaction budgets and executable success checks, from manipulation to aerial control. [![arXiv](https://img.shields.io/badge/arXiv-2610.10409-b31b1b.svg)](https://arxiv.org/abs/2610.10409) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robotworldai.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robotworldai/robotworld)

- **ARC-AGI-3D**: Paired prompts change the abstraction of a goal while keeping initial conditions fixed. Agents can use high-level actions or directly control simulated robots. [![arXiv](https://img.shields.io/badge/arXiv-2612.28817-b31b1b.svg)](https://arxiv.org/abs/2612.28817) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://www.cardinal-agi.com/benchmark/arc-agi-3d) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Tulirous/ARC-AGI-3D)

- **starRoboEval**: A separate service runs 14 simulation benchmarks and evaluates robot commands while the agent receives instructions, camera images and robot state. [![arXiv](https://img.shields.io/badge/arXiv-2612.17522-b31b1b.svg)](https://arxiv.org/abs/2612.17522) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://starvla.github.io/blogs/starRoboEval/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/starVLA/starRoboEval)

- **Flex-RSI**: An executor revises a solution while a second agent revises the execution environment under a fixed budget. Hidden tests measure the final result on vision and robotics tasks. [![arXiv](https://img.shields.io/badge/arXiv-2611.08946-b31b1b.svg)](https://arxiv.org/abs/2611.08946) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://flex-rsi.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/flex-rsi/rsi-bench)

- **CodeBotler and RoboEval**: CodeBotler writes service robot programs in an embedded domain-specific language. RoboEval tests whether generated programs complete the requested tasks. [![arXiv](https://img.shields.io/badge/arXiv-2311.11183-b31b1b.svg)](https://arxiv.org/abs/2311.11183) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://amrl.cs.utexas.edu/codebotler/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ut-amrl/codebotler)

- **Embodied Agent Interface**: The benchmark separates goal interpretation, subgoal decomposition, action sequencing and transition modeling so errors can be traced to specific planning stages. [![arXiv](https://img.shields.io/badge/arXiv-2410.07166-b31b1b.svg)](https://arxiv.org/abs/2410.07166) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodied-agent-interface.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/embodied-agent-interface/embodied-agent-interface)

- **LoTa-Bench**: The benchmark executes household plans in AI2-THOR and VirtualHome to compare language-based task planners. [![arXiv](https://img.shields.io/badge/arXiv-2402.08178-b31b1b.svg)](https://arxiv.org/abs/2402.08178) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://choi-jaewoo.github.io/LoTa-Bench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lbaa2022/LLMTaskPlanning)

- **EmbodiedBench**: The benchmark compares multimodal agents on high-level planning and low-level actions, including visual navigation and manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2502.09560-b31b1b.svg)](https://arxiv.org/abs/2502.09560) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://embodiedbench.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/EmbodiedBench/EmbodiedBench)

- **SafeGen-LLM**: The authors build a PDDL3 benchmark with explicit safety constraints to test whether robot planners can satisfy unfamiliar requirements. [![arXiv](https://img.shields.io/badge/arXiv-2602.24235-b31b1b.svg)](https://arxiv.org/abs/2602.24235)

- **From Reasoning to Action on LIBERO-10**: The study evaluates models that inspect images and robot state, then issue pose and gripper commands through structured tool calls. [![arXiv](https://img.shields.io/badge/arXiv-2610.30051-b31b1b.svg)](https://arxiv.org/abs/2610.30051) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://irvlutd.github.io/LLM-LIBERO/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/IRVLUTD/LLM_LIBERO)

- **Masonry Dojo**: Tests how language models use observations and instructions to lay bricks in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.42551-b31b1b.svg)](https://arxiv.org/abs/2612.42551) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://choikichang.github.io/masonry-dojo/)

- **WEDex**: Tests frontier models on coordinated manipulation with two physical dexterous hands. [![arXiv](https://img.shields.io/badge/arXiv-2612.40532-b31b1b.svg)](https://arxiv.org/abs/2612.40532) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldengine.ai/wedex/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/worldEngineDev/WEDex-Harness)

- **SkydivetoLab**: Compares label-based commands and screen clicks for controlling laboratory robots. [![arXiv](https://img.shields.io/badge/arXiv-2612.40507-b31b1b.svg)](https://arxiv.org/abs/2612.40507) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://haochengwang23.github.io/SkydivetoLab/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SII-ESILab/SkydivetoLab)

- **LabAtlas**: Evaluates agents on 45 simulated experiments with working instruments across eight disciplines. [![arXiv](https://img.shields.io/badge/arXiv-2612.35038-b31b1b.svg)](https://arxiv.org/abs/2612.35038)

- **CoMeBench**: Composes skill contracts into task graphs to distinguish memory errors from execution failures in humanoid manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.36576-b31b1b.svg)](https://arxiv.org/abs/2612.36576) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ltjcherry.github.io/comebench/)

- **RoamBench**: Tests route submission and revisiting from agent records across 90 reconstructed scenes. [![arXiv](https://img.shields.io/badge/arXiv-2612.36406-b31b1b.svg)](https://arxiv.org/abs/2612.36406) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zyt-aim.github.io/ZYT-RoamBench)

- **RoboRookie**: Tests whether agents using a six-degree-of-freedom interface can search for hidden objects and decide when to stop. [![arXiv](https://img.shields.io/badge/arXiv-2612.26252-b31b1b.svg)](https://arxiv.org/abs/2612.26252) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Elvin-yk/RoboRookie)

- **ThinkTime-Bench**: Keeps simulation running during inference to measure how reasoning latency affects embodied decisions. [![arXiv](https://img.shields.io/badge/arXiv-2612.48092-b31b1b.svg)](https://arxiv.org/abs/2612.48092)

- **RG-VLN**: Varies the detail in navigation requests and tests whether agents can use observations to guide a navigation policy. [![arXiv](https://img.shields.io/badge/arXiv-2612.47997-b31b1b.svg)](https://arxiv.org/abs/2612.47997)

- **RoboMurphy**: Pairs manipulation tasks with and without chains of obstacles to test how robot-use agents recover through low-level tool calls. [![arXiv](https://img.shields.io/badge/arXiv-2612.47970-b31b1b.svg)](https://arxiv.org/abs/2612.47970)

### World programs

The agent writes an executable scene, CAD model, or physics program. A renderer or simulator then runs it.

- [⭐️] **PhysCodeGym**: 156 tasks where a coding agent reconstructs a reference video as an executable Blender program. Scoring covers the rendered video and the scene's physical behavior, including counterfactual interventions. With Codex, GPT-6 Astra leads overall at 0.663. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ShaoShuai0605/PhysCodeGym) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/ShaoShuai0605/PhysCodeGym)

- **4DCodeBench**: agents write executable code that reconstructs dynamic scenes from 200 videos. Astra Max leads 18 agents (overall 0.79) and leads dynamics by 31%. [![arXiv](https://img.shields.io/badge/arXiv-2610.03715-b31b1b.svg)](https://arxiv.org/abs/2610.03715) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://4dcodebench.com/)

- **Video2World**: 222 tasks from 189 embodied videos; coding agents rebuild interactive simulated worlds. Astra ranks 2nd of 9 (V2WScore 43.55, 10.7% success) with the most accurate geometry, still far below the human-assisted reference. [![arXiv](https://img.shields.io/badge/arXiv-2610.04432-b31b1b.svg)](https://arxiv.org/abs/2610.04432) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://aetherlabsai.github.io/Video2World/)

- **BVB**: the agent rebuilds each video as a Blender program, then answers spatiotemporal questions on that program. Astra high scores overall 70.07, rank 1 of 51 on the paper's frontier set. On the live leaderboard of 63 configurations (2026-10-14), Astra xhigh is 73.82, rank 1. [![arXiv](https://img.shields.io/badge/arXiv-2609.15478-b31b1b.svg)](https://arxiv.org/abs/2609.15478) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yunlong10/BVB) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/#3d-cad-and-spatial)

- **WorldCoder-Bench**: Evaluating Executable Three.js Worlds. [![arXiv](https://img.shields.io/badge/arXiv-2606.01869-b31b1b.svg)](https://arxiv.org/abs/2606.01869)

- **CodeVideoBench**: 22 editable Three.js cases for controllable video, covering gaming, scene editing, physics, and 3D/4D reconstruction. With MiniMax-H3, Code Video Model reports overall scores of 85.2 / 82.1 / 85.8 under QwenVL-3.8-27B, GPT-5.6, and GPT-6, versus 74.3 / 73.1 / 80.6 for VACE. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://huggingface.co/datasets/code-video-model/CodeVideoBench) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/code-video-model/CodeVideoModel)

- **3JSBench**: 100 short text-to-Three.js tasks, with the generation requests and inspectable geometry. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/GeneralContext/3jsbench)

- **BenchCAD**: multi-view renders to CadQuery, scored by mean voxel IoU. With tools, Astra is reported at 95.9%. A 2026-11-03 report extends the coverage in BenchCAD 2.0 to part and assembly reconstruction and PCB connection identification. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/#3d-cad-and-spatial) [![Report](https://img.shields.io/badge/Report-Link-blue)](https://openai.com/index/accelerating-engineering-for-the-physical-world/)

- **Moonlake 3D Agent**: sim-ready asset benchmark across 22 metrics and Isaac Sim interaction tests; reported rank score 65.2 versus Astra 47.0. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://moonlakeai.com/blog/evaluating-3d-agent)

- **BuildingBench**: a coding agent turns four photographs of a public building into one textured glTF. On the 2026-10-14 leaderboard, Codex CLI at ultra effort scores 0.843 ± 0.014, third of 32. Claude Opus 5.5 (max) leads at 0.868. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://enactra.ai/buildingbench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/enactra-ai/building-bench)

- **threejseval**: 16 fixed Three.js scene prompts. People vote between unlabeled scenes. Astra at medium effort is Elo 1884 ± 105, rank 4 of 36. Claude Opus 5.5 High leads at 2071. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://threejseval.com/ranking)

- **MineBench**: the model writes JavaScript against a small voxel API (`block`, `box`, `line`), then people vote. Astra Pro is 2259 ± 16.7, rank 2 of 74. Gemini 4 Argon leads at 2269, and the two intervals overlap. The author does not call it a benchmark. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://minebench.ai/leaderboard) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Ammaar-Alam/minebench)

- **BlenderWorld**: 223 tasks. The agent turns text, image, or video references into an editable Blender project, scored on 2,651 binary criteria. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://blenderworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/QwenLM/BlenderWorld)

- **LegoBench**: a coding agent rebuilds a brick model as LDraw from instructions, a finished-set photo, or a real-car photo. Scoring covers structural match and appearance. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://unifiedsense.com/blog/legobench)

- **WorldBench**: one prompt asks for a floating voxel island with ten biomes, rivers, weather, and seasons. The model must return one self-contained Three.js HTML file, scored by what that program does when it runs. [![arXiv](https://img.shields.io/badge/arXiv-2610.10622-b31b1b.svg)](https://arxiv.org/abs/2610.10622) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://worldbench.krishbakshi.com) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/KrishBakshi/worldbench)

- **RIFT**: Tests whether agents can reconstruct interactive scenes from one image across three simulators, checking appearance, structure, interaction and clean rebuilds from code. [![arXiv](https://img.shields.io/badge/arXiv-2611.41314-b31b1b.svg)](https://arxiv.org/abs/2611.41314) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://rift-team.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JunhaoWu7/RIFT)

- **Real2SimLab**: Provides a common evaluation pipeline for comparing simulation programs reconstructed from recorded scenes across benchmarks. [![arXiv](https://img.shields.io/badge/arXiv-2611.34849-b31b1b.svg)](https://arxiv.org/abs/2611.34849) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://real2simhub.github.io/Real2SimLab/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Real2SimHub/Real2SimLab)

- **BrickBench**: The benchmark tests whether text-generated LEGO designs are physically valid and match the requested design. [![arXiv](https://img.shields.io/badge/arXiv-2610.12452-b31b1b.svg)](https://arxiv.org/abs/2610.12452) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kulits/BrickAgent)

- **CraftBench-UE**: The benchmark checks code, assets and runtime behavior across 70 Unreal Engine tasks. [![arXiv](https://img.shields.io/badge/arXiv-2609.23142-b31b1b.svg)](https://arxiv.org/abs/2609.23142) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ramenvr/craftbench-ue)

- **3DHarnessBench**: The benchmark varies access to reference views and Blender tools to measure how each affects reconstruction with Blender Python. [![arXiv](https://img.shields.io/badge/arXiv-2609.06535-b31b1b.svg)](https://arxiv.org/abs/2609.06535) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://llada60.github.io/3DHarnessBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/llada60/3DHarnessBench)

- **GameCraft-Bench**: The benchmark runs generated games in a game engine and uses demonstration replay and scoring rubrics to check gameplay. [![arXiv](https://img.shields.io/badge/arXiv-2606.17861-b31b1b.svg)](https://arxiv.org/abs/2606.17861) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tongxuluo.github.io/gamecraft-bench-website/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FreedomIntelligence/gamecraft-bench)

- **3DSceneBench**: Hidden interaction tests check whether objects in 49 generated room scenes support the same tasks as their human-verified references. [![arXiv](https://img.shields.io/badge/arXiv-2612.25847-b31b1b.svg)](https://arxiv.org/abs/2612.25847) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://pranalabs.github.io/3DSceneBench/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PranaLabs/3DSceneBench)

- **RoboSimReady**: The benchmark evaluates reconstruction fidelity separately from articulation, grasping and demonstration replay in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.00957-b31b1b.svg)](https://arxiv.org/abs/2612.00957) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboSimReady/code)

- **BlenderArena**: Task-specific evaluators check the structure, appearance and usability of finished Blender assets across 202 tasks involving objects, scenes and articulated characters. [![arXiv](https://img.shields.io/badge/arXiv-2612.19785-b31b1b.svg)](https://arxiv.org/abs/2612.19785) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SeeleAI/BlenderArena)

- **Text2World**: Execution-based tests check whether language models translate domain descriptions into working PDDL world models. [![arXiv](https://img.shields.io/badge/arXiv-2502.13092-b31b1b.svg)](https://arxiv.org/abs/2502.13092) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Aaron617/text2world)

- **Code2Object**: Tests code-based 3D object reconstruction from single or multiple views. [![arXiv](https://img.shields.io/badge/arXiv-2612.39734-b31b1b.svg)](https://arxiv.org/abs/2612.39734) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://larryshaw0079.github.io/code2object/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/larryshaw0079/code2object)

- **4DCodeArena**: Tests executable scene reconstruction on 158 tasks starting from an image or a video prefix. [![arXiv](https://img.shields.io/badge/arXiv-2612.22564-b31b1b.svg)](https://arxiv.org/abs/2612.22564)

- **ScanRepair**: Tests whether agents can recover missing LiDAR surfaces in eight real scenes using geometric and visual feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.10299-b31b1b.svg)](https://arxiv.org/abs/2612.10299) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://chjx395.github.io/ScanRepair/)

### Edit programs

Editing benchmarks for structured visuals such as charts, SVG graphics, and slides, where the source program or structure can supply exact references.

- **StructBench**, Factuality Matters: When Image Generation and Editing Meet Structured Visuals: generation and editing of charts, diagrams, and other structured visuals, scored by question answering. On ground-truth targets the metric first scored about 80%, and rose above 95% only after the failing questions were rewritten. [![arXiv](https://img.shields.io/badge/arXiv-2510.05091-b31b1b.svg)](https://arxiv.org/abs/2510.05091) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://structvisuals.github.io)

- **ChartSync**: A Benchmark for Visuo-Logical Cascading Chart Editing. A GPT-5.5 pipeline that reconstructs plotting code from the chart image, edits it, and re-renders gets the highest OCR F1 (88.76) but a judged background fidelity of 37.44, against 89.60 for Nano Banana Pro. [![arXiv](https://img.shields.io/badge/arXiv-2607.10301-b31b1b.svg)](https://arxiv.org/abs/2607.10301)

- **VeriEdit-Bench**, Beyond Plausibility: Verifiable Fine-Grained Image Editing on Structured Assets: compiles controlled edits to the source of SVG graphics, charts, web interfaces, and slides into exact target images and pixel-level edit masks. The unchanged input scores 100 on preservation and 0 on fidelity, localization, and magnitude. [![arXiv](https://img.shields.io/badge/arXiv-2610.04381-b31b1b.svg)](https://arxiv.org/abs/2610.04381)

- **WebGen-Bench**: Functional tests check whether websites generated from instructions support the requested user interactions. [![arXiv](https://img.shields.io/badge/arXiv-2505.03733-b31b1b.svg)](https://arxiv.org/abs/2505.03733) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mnluzimu/WebGen-Bench)

- **VS-Code Bench**: Evaluates visual problem solving with code using SVG, Pillow and Blender. [![arXiv](https://img.shields.io/badge/arXiv-2612.34255-b31b1b.svg)](https://arxiv.org/abs/2612.34255) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Zed-deZ/VS-Code-Bench)

- **FrontierAnimation**: Evaluates editable 2D and 3D animations produced through iterative coding and rendering. [![arXiv](https://img.shields.io/badge/arXiv-2612.33372-b31b1b.svg)](https://arxiv.org/abs/2612.33372)

- **FrontierCutBench**: Tests professional video editing tasks that require agents to deliver editable projects. [![arXiv](https://img.shields.io/badge/arXiv-2612.29424-b31b1b.svg)](https://arxiv.org/abs/2612.29424) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/frontiercutbench)

- **PrevisWorld**: Evaluates 3D previsualization programs separately from the final video renderer. [![arXiv](https://img.shields.io/badge/arXiv-2612.02018-b31b1b.svg)](https://arxiv.org/abs/2612.02018) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://previsworld.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PrevisWorld/PrevisWorld)

### Robot evaluation infrastructure

These evaluate robot policies broadly, including learned policies and program or command interfaces. They are policy-evaluation infrastructure, not code-generation benchmarks.

- **XPolicyLab**: A Unified Standard and Open Ecosystem for Robot Policy Evaluation and Deployment. [![arXiv](https://img.shields.io/badge/arXiv-2608.09892-b31b1b.svg)](https://arxiv.org/abs/2608.09892) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/XPolicyLab/XPolicyLab)

- **RoboDojo**: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies. [![arXiv](https://img.shields.io/badge/arXiv-2607.04434-b31b1b.svg)](https://arxiv.org/abs/2607.04434) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/robodojo-benchmark/RoboDojo)

- **HumanCLAW**: Can Vision-Language Models Act Through a Body? Tests VLM decisions through a harness that turns them into humanoid motion-generator calls. [![arXiv](https://img.shields.io/badge/arXiv-2607.27180-b31b1b.svg)](https://arxiv.org/abs/2607.27180)

- **Robo Use Leaderboard**: aggregates published solve rates for agent harnesses and VLA policies, with 95% Wilson intervals. Each task counts once per model and harness. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robouse.ai/hub/leaderboard/)

- **RoboColosseum**: unifies policy serving and blinded paired trials across embodiments and distributed real robots, comparing frontier agents and learned policies under a common evaluation protocol. [![arXiv](https://img.shields.io/badge/arXiv-2611.02497-b31b1b.svg)](https://arxiv.org/abs/2611.02497) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboColosseum/robocolosseum-client)

- **RoboRisk / LEASH**: Evaluates safety in simulated and real robot tasks and introduces a harness that checks tasks, actions and irreversible operations against a shared safety policy. [![arXiv](https://img.shields.io/badge/arXiv-2611.14115-b31b1b.svg)](https://arxiv.org/abs/2611.14115) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zhuqinfeng1999.github.io/LEASH) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zhuqinfeng1999/LEASH)

- **RoboUniverse-10K**: Builds resettable physics environments from videos and holds out 500 verified tasks for zero-shot evaluation with privileged state and grading logic hidden. [![arXiv](https://img.shields.io/badge/arXiv-2611.31002-b31b1b.svg)](https://arxiv.org/abs/2611.31002) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://lab.einsia.ai/robo-universe/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Einsia/RoboUniverse-10K)

- **RoboLiveMem**: Runs the same memory tasks with the world paused or moving during reasoning to measure the effect of stale observations. [![arXiv](https://img.shields.io/badge/arXiv-2611.30047-b31b1b.svg)](https://arxiv.org/abs/2611.30047) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robolivemem.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboLiveMem/RoboLiveMem)

- **e2RUA**: Interleaves visual questions with real-time execution across 24 bimanual tasks to isolate gaps between understanding and control. [![arXiv](https://img.shields.io/badge/arXiv-2612.10501-b31b1b.svg)](https://arxiv.org/abs/2612.10501) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bbbbhua1.github.io/e2RUA-page/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/roboquiz/roboquiz)

- **RUABench**: Compares four timing modes across 73 dynamic manipulation settings to measure how inference delays affect execution. [![arXiv](https://img.shields.io/badge/arXiv-2612.25287-b31b1b.svg)](https://arxiv.org/abs/2612.25287) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ruabench.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RUABench)

- **RobotArena∞ 360**: The system compiles task descriptions into deterministic scoring programs that check physical milestones against simulator state. [![arXiv](https://img.shields.io/badge/arXiv-2612.15479-b31b1b.svg)](https://arxiv.org/abs/2612.15479)

- **Humanoid World**: The evaluation combines 50 reconstructed spaces with 1,000 assets generated by coding agents and checks physical progress at each stage of a demonstration. [![arXiv](https://img.shields.io/badge/arXiv-2612.11498-b31b1b.svg)](https://arxiv.org/abs/2612.11498)

- **Alloy**: Coding agents call physics tools through MCP. The engine assigns solvers by material and reports simulation health to help separate physics failures from policy failures. [![arXiv](https://img.shields.io/badge/arXiv-2611.16312-b31b1b.svg)](https://arxiv.org/abs/2611.16312) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://alloy.argonrobotics.ai/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/argonrobotics-ai/alloy)

- **Embodied-BenchForge**: The agent composes typed skills into workflows that build embodied benchmarks. A dependency graph tracks which artifacts need repair after a check fails. [![arXiv](https://img.shields.io/badge/arXiv-2609.13082-b31b1b.svg)](https://arxiv.org/abs/2609.13082)

- **γ-Scape**: The platform lets agents combine motion tools with learned skills for navigation and manipulation in a persistent simulation that records the consequences of each action. [![arXiv](https://img.shields.io/badge/arXiv-2611.27306-b31b1b.svg)](https://arxiv.org/abs/2611.27306)

- **ToyBlocks**: A single symbolic task specification drives demonstration generation, training and evaluation for contact-rich block manipulation. [![arXiv](https://img.shields.io/badge/arXiv-2612.27334-b31b1b.svg)](https://arxiv.org/abs/2612.27334) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://allenai.github.io/ToyBlocks/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/allenai/ToyBlocks)

- **InteractionGym**: Separates model inference time from simulated action time for closed-loop agent evaluation. [![arXiv](https://img.shields.io/badge/arXiv-2612.40251-b31b1b.svg)](https://arxiv.org/abs/2612.40251) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://yinhongliu.com/InteractionGym/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/williamLyh/InteractionGym)

- **Project MoMaInf**: Builds mobile manipulation tests from scene interactions and replays skills across layouts. [![arXiv](https://img.shields.io/badge/arXiv-2612.35350-b31b1b.svg)](https://arxiv.org/abs/2612.35350)

- **Interject**: Compares an intervention with uninterrupted execution from the same state and under the same deadline to isolate its effect. [![arXiv](https://img.shields.io/badge/arXiv-2612.48327-b31b1b.svg)](https://arxiv.org/abs/2612.48327) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://modaxiansheng.github.io/Interject-Project/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/modaxiansheng/Interject)

- **OpenMotion**: Standardizes controller inputs and outputs to compare legged controllers from matched starting states. [![arXiv](https://img.shields.io/badge/arXiv-2612.47947-b31b1b.svg)](https://arxiv.org/abs/2612.47947) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Philip-Niu/OpenMotion)

- **TOWER**: Pairs real and simulated bimanual tasks to measure partial progress and disturbances during sustained contact. [![arXiv](https://img.shields.io/badge/arXiv-2612.47800-b31b1b.svg)](https://arxiv.org/abs/2612.47800) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tower-benchmark.com/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/tower-benchmark/TOWER)

- **AirDive**: Compares policy rollouts with and without corrections from identical starts to identify when intervention helps each policy. [![arXiv](https://img.shields.io/badge/arXiv-2612.47757-b31b1b.svg)](https://arxiv.org/abs/2612.47757) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://modaxiansheng.github.io/AirDive/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/modaxiansheng/AirDive)

- **BAAI REAL**: Evaluates physical AI across embodied reasoning, world models and simulated and real manipulation, including reliability and deployment costs. [![arXiv](https://img.shields.io/badge/arXiv-2612.46224-b31b1b.svg)](https://arxiv.org/abs/2612.46224)

## Surveys and Lessons

- **World Models for Embodied Intelligence: From Plausible to Controllable to Actionable**: surveys embodied world models by predictive plausibility, intervention controllability, and downstream decision utility. Useful context for executable and programmable world models. It does not require code as the intermediate representation. [![arXiv](https://img.shields.io/badge/arXiv-2609.16697-b31b1b.svg)](https://arxiv.org/abs/2609.16697)

- **Robot-Use Agents** (Phillip Isola): perspective on general-purpose agents that use robots through sensor and actuator APIs. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://web.mit.edu/phillipi/www/writing/robot-use-agents.html)

- **Goosebumps** (Ken Goldberg): argues that coding agents can write, test, and revise modular robot programs offline, between model-based engineering and robot learning. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Ken_Goldberg/status/2100986412762087909)

- **Multimodal Embodied Agents: A Unified Capability-centric Perspective from Computer-Use to Robot-Use**: unifies computer-use and robot-use as perceive, anticipate, plan, act, and verify. Broader than code-as-IR methods. [![arXiv](https://img.shields.io/badge/arXiv-2610.30108-b31b1b.svg)](https://arxiv.org/abs/2610.30108) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://showlab.github.io/Awesome-Multimodal-Embodied-Agent/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/Awesome-Multimodal-Embodied-Agent)

- **Weights or Skills?** A Survey of Robot-Learning Techniques: from Action-Predicting Weights to Robots that Write their Own Skills: frames the split between frozen action-predicting weights and executable robot skills. [![arXiv](https://img.shields.io/badge/arXiv-2608.01851-b31b1b.svg)](https://arxiv.org/abs/2608.01851)

- **Code as Agent Harness**: surveys executable, verifiable, stateful harness design for agents that write and run code. [![arXiv](https://img.shields.io/badge/arXiv-2605.18747-b31b1b.svg)](https://arxiv.org/abs/2605.18747)

- **What Stops Recursive Self-Improvement in Robotics?** Lessons from 123 Rounds of Agentic Skill Discovery: reports an agent that wrote, installed, and tested skills, but never solved the target fridge task; relational perception, early-skill bottlenecks, and evaluator behavior were the main failure points. [![arXiv](https://img.shields.io/badge/arXiv-2609.31760-b31b1b.svg)](https://arxiv.org/abs/2609.31760)

- **Harness Engineering for Physical AI**: argues that robot middleware should be the harness: it projects, isolates, and transfers control, compute, and communication around a model. [![arXiv](https://img.shields.io/badge/arXiv-2606.09416-b31b1b.svg)](https://arxiv.org/abs/2606.09416)

- **Agentic World Modeling**: a survey of agentic world models, their capabilities, and the laws proposed for them. It is broader than code-as-IR methods. [![arXiv](https://img.shields.io/badge/arXiv-2604.22748-b31b1b.svg)](https://arxiv.org/abs/2604.22748)

- **Towards Agentic Robots: Model, Data, Environment, and Harness**: organizes agentic-robot research into those four domains. Broader than code-as-IR methods; harness is one of the four. [![arXiv](https://img.shields.io/badge/arXiv-2610.20442-b31b1b.svg)](https://arxiv.org/abs/2610.20442) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/chonghanqin/Awesome-Agentic-Robots)

- **Toward Recursive Self-Improvement in Physical AI**: surveys physical feedback that revises robot behavior and the procedures for subsequent improvement, distinguishing persistent gains from evidence attributable to recursion itself. [![arXiv](https://img.shields.io/badge/arXiv-2610.29677-b31b1b.svg)](https://arxiv.org/abs/2610.29677) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physical2rsi.github.io/)

- **Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement**: surveys harnesses for video production, world-model interaction, and self-improvement, including hybrid designs where programs maintain world state and video models render observations. Broader than code-as-IR methods; the linked repository collects literature and resources. [![arXiv](https://img.shields.io/badge/arXiv-2610.40191-b31b1b.svg)](https://arxiv.org/abs/2610.40191) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agentic-videogen.github.io/) [![Resources](https://img.shields.io/badge/Resources-GitHub-black)](https://github.com/agentic-videogen/awesome-agentic-videogen)

- **Recursive Self-Improvement in Physical AI: Mechanisms, Evidence, and Evaluation**: surveys persistent policy, memory, skill, and executable-harness changes, distinguishing learner gains from revisions to the improvement procedure and discussing the controls needed to attribute them. [![arXiv](https://img.shields.io/badge/arXiv-2610.38266-b31b1b.svg)](https://arxiv.org/abs/2610.38266) [![Resources](https://img.shields.io/badge/Resources-GitHub-black)](https://github.com/nkd-lkz/physical-ai-rsi-survey)

- **Agentic Policies: A Tutorial**: Explains how to connect a pretrained model to robot sensing and motion tools and close the loop with execution feedback. [![arXiv](https://img.shields.io/badge/arXiv-2612.06301-b31b1b.svg)](https://arxiv.org/abs/2612.06301) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agenticpolicies.org/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/VT-Collab/agentic-tutorial)

- **Thinking Faster**: Compares direct joint commands, model-written controllers and PPO on simulated humanoid bicycle slalom tasks. [![arXiv](https://img.shields.io/badge/arXiv-2612.06920-b31b1b.svg)](https://arxiv.org/abs/2612.06920) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://by-crux.github.io/thinking-faster/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/By-Crux/thinking-faster)

- **Learning the Task or Learning the Verifier?**: Studies whether exposing success criteria improves the intended robot behavior or encourages code that exploits the checks. [![arXiv](https://img.shields.io/badge/arXiv-2611.08318-b31b1b.svg)](https://arxiv.org/abs/2611.08318) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dagroup-pku.github.io/PyRUA-Lean/RSIJudge)

- **When the World Is the Test Suite**: Examines which software testing practices transfer to agent-written programs for robots, laboratories and industrial controllers. [![arXiv](https://img.shields.io/badge/arXiv-2611.22291-b31b1b.svg)](https://arxiv.org/abs/2611.22291) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://physicalworldagent.github.io) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/PhysicalWorldAgent/Awesome-PhysicalWorldAgent)

- **RoboAgentLab**: Organizes agentic robotics around acting, building and evolving, with a platform that records execution, memory reuse and software revisions. [![arXiv](https://img.shields.io/badge/arXiv-2611.39431-b31b1b.svg)](https://arxiv.org/abs/2611.39431) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://roboagentlab.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RoboAgentLab/RoboAgentLab)

- **Recursive Self-Improvement in Embodied Agents: What the Robot Experiments Show**: Reviews evidence that experience changes how robots conduct later learning experiments, accounting for the resources consumed. [![arXiv](https://img.shields.io/badge/arXiv-2612.06775-b31b1b.svg)](https://arxiv.org/abs/2612.06775)

- **Where Thought Meets the World**: Surveys how embodied agent harnesses connect deliberation to low-level control under real-time physical constraints. [![arXiv](https://img.shields.io/badge/arXiv-2612.33998-b31b1b.svg)](https://arxiv.org/abs/2612.33998) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/xiarunyang/awesome-Rua-Harness)

- **JustRUA**: Varies the harness, action interface, experience reuse and scene geometry in one controlled study of direct robot control. [![arXiv](https://img.shields.io/badge/arXiv-2611.16009-b31b1b.svg)](https://arxiv.org/abs/2611.16009) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zefanw.github.io/JustRUA) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZefanW/JustRUA)

- **A Controlled Study of Models, Skills, Feedback, and Curriculum in Agentic Robotics**: Controlled experiments vary the model, prior skills, feedback and training order to study how agents improve robot policy code in simulation. [![arXiv](https://img.shields.io/badge/arXiv-2611.09030-b31b1b.svg)](https://arxiv.org/abs/2611.09030) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://graph-robots.github.io/agentic-self-learning/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/graph-robots/agentic-self-learning)

- **Cléo**: A development agent builds the environment, generates training data and iterates on the policy. The robot runs the resulting policy in real time. [![arXiv](https://img.shields.io/badge/arXiv-2612.07934-b31b1b.svg)](https://arxiv.org/abs/2612.07934) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://cleo.blog/)

- **X-Harness**: Controlled studies across eight simulation benchmarks test how interface design affects collaboration between reasoning models and learned robot policies. [![arXiv](https://img.shields.io/badge/arXiv-2611.34778-b31b1b.svg)](https://arxiv.org/abs/2611.34778) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://google-research.github.io/x-as-policies/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/google-research/x-as-policies)

- **Embo-Harness**: The study varies prompting, planning, action execution and tool use to identify which choices help a general-purpose model control a robot. [![arXiv](https://img.shields.io/badge/arXiv-2611.31201-b31b1b.svg)](https://arxiv.org/abs/2611.31201) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://dravenalg.github.io/projects/Embo-Harness/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DravenALG/Embo-Harness)

- **Has GPT-6-Astra Achieved Embodied Intelligence?**: The study compares direct and hybrid control and examines how demonstration availability and time limits affect real-world deployment. [![arXiv](https://img.shields.io/badge/arXiv-2610.22471-b31b1b.svg)](https://arxiv.org/abs/2610.22471) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://sensenova.ai/has-gpt-6-astra-achieved-embodied-intelligence) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/OpenSenseNova/SenseNova-RoboRSI)

- **No Free Checker**: This survey compares robot policy verifiers, including runtime monitors and temporal logic specifications. It asks when a check can run, what it costs and how reliably its score reflects task success. [![arXiv](https://img.shields.io/badge/arXiv-2609.09250-b31b1b.svg)](https://arxiv.org/abs/2609.09250) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://zjuscl.github.io/Awesome-Robot-Verifier/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ZJUSCL/Awesome-Robot-Verifier)

- **Agentic Game Development as a Verifiable Trajectory Data Engine for Scaling World Models**: The authors propose using game engine checks for physics, collisions and navigability alongside developer review to supervise spatial world models. [![arXiv](https://img.shields.io/badge/arXiv-2608.25518-b31b1b.svg)](https://arxiv.org/abs/2608.25518) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/LanceZPF/cardinal-preview)

- **Agentic Robotics: A Functional Perspective**: The survey relates how robots represent state and invoke actions to how they plan, coordinate capabilities and correct behavior using feedback. [![arXiv](https://img.shields.io/badge/arXiv-2611.39572-b31b1b.svg)](https://arxiv.org/abs/2611.39572) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Agentic-Robotics/Agentic-Robotics)

- **From Pixels to States**: The survey examines interactive world models through the game engine loop in which rules update persistent state and a renderer turns that state into observations. [![arXiv](https://img.shields.io/badge/arXiv-2607.14076-b31b1b.svg)](https://arxiv.org/abs/2607.14076)

- **ORA**: Compares robot action interfaces, including short programs, under controlled conditions. [![arXiv](https://img.shields.io/badge/arXiv-2612.45193-b31b1b.svg)](https://arxiv.org/abs/2612.45193) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://fastrua.ai/ora/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/fast-rua/ORA)

- **When Should Robot-Use Agents Forget?**: Studies when resetting conversation history helps robot-use agents complete tasks. [![arXiv](https://img.shields.io/badge/arXiv-2612.41181-b31b1b.svg)](https://arxiv.org/abs/2612.41181)

## Projects

X posts, Xiaohongshu posts, and webpage-only systems. Papers stay in the sections above. Case catalog: [Awesome Astra Embodied AI](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI).

- [⭐️] **Awesome Astra Embodied AI**: GPT-6 Astra case catalog for embodied workflows. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zjwzcx/Awesome-Astra-Embodied-AI)

- **GPT-6 Astra** (OpenAI): coding agent used here as a robot policy, world programmer, and RL environment engineer. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openai.com/index/gpt-6-astra/)

### Agent memory tools

- **ReMynd**: Available on macOS and Windows. Stores screen history and call transcripts locally by default. Agents can search past activity, view screenshots and read transcripts through the desktop app’s built-in read-only MCP server. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://remyndai.com/) [![GitHub](https://img.shields.io/badge/GitHub-MCP_Server-black)](https://github.com/move37-com/remynd-mcp)

### Eval reports

- **GPT-as-Policy**, Galbot: public benchmark and report that scores GPT-6 Astra as an embodied policy. [![arXiv](https://img.shields.io/badge/arXiv-2609.38537-b31b1b.svg)](https://arxiv.org/abs/2609.38537) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://galaxygeneralrobotics.github.io/astra-policy/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anonymous-report-421/GPT-as-Policy)

- **RoboCurve GPT-6 Astra evaluation**: controlled YAM-arm study; reports 19/20 bowl-task completions and 80% fewer output tokens. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://openai.robocurve.org/gpt-6-astra/)

- **RPent** (RLinf): recursive harness that pairs an agentic planner with frozen VLA primitives. The leaderboard reports GPT-6 Astra at 92.63% overall on LIBERO-PRO (741/800) and 59.20% on RoboCasa365 Target50. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RPent)

- **Astra on RoboMME**: three-tier controller on 16 RoboMME tasks; reports 79.13% success (633/800) with 3.63 Astra planning calls per episode. A fine-tuned π0.5 runs the subtask, and a Qwen3-VL-4B monitor decides when Astra should replan. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bingaochen.github.io/Astra-on-RoboMME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingaochen/Astra-on-RoboMME)

- **RoboICL**: frozen Astra on 30 RoboDojo tasks; reports overall progress 50.64, zero-shot on Open and one demonstration elsewhere, plus three real-robot tasks. See also [RoboICL](#code-as-policy). [![Website](https://img.shields.io/badge/Website-Link-blue)](https://mosi-ai.github.io/RoboICL-GPT6-Astra.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Mosi-AI/RoboICL)

- **TacTalent**: few-shot GPT-6 Astra as a visuo-tactile policy inside the RoboICL loop, with no task-specific policy training. On 19 UniVTAC and OpenViTac simulation tasks, vision plus tactile reports 93.8% and 81.8% average success, against 76.3% and 80.6% for vision only. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://tactalent.github.io/)

### Policy programs in simulation

- **UR10 conveyor sorting** (NVIDIA Omniverse): Astra builds a conveyor and inspection scene in VS Code, then wires a UR10 and Robotiq gripper to sort rejects. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://nvidia-omniverse.github.io/omniverse-labs/projects/astra-vscode-simulation/)

- **G1 stage burpee**: a scripted Unitree G1 routine in public code: carry a stand on stage, hold a pose, do push-ups, then jump. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Siriuslala/g1-robot-burpee)

- **Dual-ALOHA Spatial-constraint Puzzles** ([Qineng Wang](https://x.com/qineng_wang)): plans Dual-ALOHA motions that unhook interlocked parts and thread a rope through three rings. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/qineng_wang/status/2099893504658866561) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://qinengwang-aiden.github.io/demos/constraint_demos/)

- **Vision-only Humanoid Body Control** ([ZQ](https://www.rednote.com/user/profile/5f20ee17000000000101c247)): controls a simulated humanoid from camera observations only, with no privileged simulator state. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa7e0f6000000002b01297c?xsec_token=ABmjC06EQ2omZK2bVc-pqYOZHTFYlemRyPYY3Kj_9_a1g=&xsec_source=pc_search&source=web_search_result_notes)

- **G1 Cola Bottle Pick-up in Isaac Sim** ([Flood Sung](https://x.com/RotekSong)): high-level plan for a Unitree G1 cola pick-up; GEAR-SONIC tracks the whole-body qpos. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/RotekSong/status/2099104628562608371)

- **Quadruped Five-key-joint Trajectory** ([Akira Sasaki](https://x.com/gclue_akira)): outputs a sparse five-joint trajectory; a low-level controller runs the quadruped in MuJoCo. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/gclue_akira/status/2098300921658868185)

- **G1 Navigation Tracked by SONIC** ([Flood Sung](https://x.com/RotekSong)): navigation plan for a simulated G1; GEAR-SONIC converts it into a whole-body trajectory. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/RotekSong/status/2098212303263183329/video/1)

- **Robot Hands Solve a Rubik’s Cube** ([Ze Yanjie](https://x.com/ZeYanjie)): zero-shot dexterous cube solving in simulation. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/ZeYanjie/status/2098118164626501669)

- **Dexterous Apple-stem Grasp in SuperDex** ([Kiki Huang](https://www.rednote.com/user/profile/62f72244000000001f0176ea)): dexterous hand grasps the narrow stem of an apple in SuperDex / MuJoCo. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa27b3a000000002b025d03?xsec_token=ABWznjLAd9oNPOxPF1Mc6ZfMK0VKAVH4AMkoYwkdPqQRw=&xsec_source=pc_search&source=web_profile_page)

- **HumanCLAW-Bench** ([Jiawei Gu](https://x.com/Kuvvius)): completes benchmark navigation and interaction tasks through the HumanCLAW-Bench harness. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Kuvvius/status/2098038921301311753)

- **Whole-body Trajectory + Controller** ([橘子不是唯一的水果](https://www.rednote.com/user/profile/695bb2a2000000003702ea8f)): writes a whole-body trajectory; a whole-body controller closes the loop. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9fe4df00000000110341b8?xsec_token=ABMaVBcBS54ctuQIxmhMJMZVm36xy72xuPS8s6aICdfXM=&xsec_source=pc_search&source=web_profile_page)

- **Isaac Sim Cube Grasp from One Prompt** ([神秘小孙](https://www.rednote.com/user/profile/5b3f9fc86b58b75d4c02ccc0)): one task sentence builds a depth-camera cube-grasp demo in Isaac Sim. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa017a8000000002b002341?xsec_token=ABeuYgBbxlsBRQGFSm3KRd7TFtNG2CtmpEnSxlcSsSC4E=&xsec_source=pc_like)

- **Physically Writing a Fibonacci Sequence** ([Dmytro Hrybov](https://x.com/dimentary)): long-horizon G1 Fibonacci-writing task in simulation, ending in generated code and motion. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/dimentary/status/2097455860541009958)

- **LLM Harness for Tabletop Robot Control** ([Jiafei Duan](https://x.com/DJiafei)): writes and runs the control loop for a simulated tabletop grasp-and-place task. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/DJiafei/status/2096601096705995155)

### Policy programs on a real robot

- **Agent as Policy on a real YAM**: GPT-6 Astra in Codex writes and runs programs on a real arm, then revises them from camera feedback. Tasks include assembly from a human video, block building from a goal image, dice reorientation, throwing, and bimanual towel folding. See also [AGP](#code-as-policy). [![Website](https://img.shields.io/badge/Website-Link-blue)](https://agent-as-policy-2026.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/agent-as-policy-2026/agent-as-policy)

- **Learning to Type on a Keyboard** ([Kaifeng Zhang](https://x.com/kaiwynd)): turns an open-ended “express yourself” prompt into real key presses with about 40 minutes of visual feedback. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/kaiwynd/status/2098823484474348008)

- **Marker Grasp from Low-level Control Only** ([star大小变](https://www.rednote.com/user/profile/69c2311e000000003203e786)): discovers joint-to-end-effector control and grasps a marker in about 30 minutes, with no prior skills. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa4d7e200000000260145ff?xsec_token=ABur_B60E14GxVQp2ei3USGtEElW40SN75Vj5aB_USVUA=&xsec_source=pc_search&source=web_profile_page)

- **Mobile Manipulation with In-context Learning** ([Axel](https://x.com/ax_pey)): infers mobile-manipulation behavior from visual context across rooms and layouts, without a task-specific text prompt. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/ax_pey/status/2098216469012283681)

- **Rapid Adaptation to an Unseen Embodiment** ([Lucas Cassiano](https://x.com/lucascassiano)): learns a new robot and [Vitrus AI](https://x.com/Vitrus_ai) control interface online, without human egocentric data or a VLA. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/lucascassiano/status/2097830777438486557)

- **ENPIRE Robotics Harness In-context Learning** ([Tonghe Zhang](https://x.com/TongheZhang01)): in-context robot learning through the ENPIRE harness, without task-specific retraining. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/TongheZhang01/status/2097801107602911243)

- **Cucumber Slicing with Loop-ROS** ([盒子桥](https://www.rednote.com/user/profile/65bb8b3d000000000d03e137)): directly controls a real arm through Loop-ROS for a cucumber-slicing sequence. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa0c4900000000012034a2f?xsec_token=ABYB6HItIwwYq0Yyi9-hwoM-vMalkFRmYMAkN0iUWpTM4=&xsec_source=pc_search&source=web_profile_page)

- **Painting the Golden Gate Bridge** ([thijs](https://x.com/cdngdev)): given a robot, a paintbrush, and a camera, turns a semantic prompt into real brush strokes and improves across attempts. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/cdngdev/status/2097339677128982873)

- **Direct End-effector Pose Control** ([Loule](https://www.rednote.com/user/profile/69ddd8920000000033024ad0)): outputs end-effector poses to put the longest piece of bread into a basket, using third-person and wrist cameras. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9fc0710000000029015578?xsec_token=ABMaVBcBS54ctuQIxmhMJMZSAU7Wspgd3bmCnb4tQqHsU=&xsec_source=pc_search&source=web_profile_page)

- **Piper Carrot Pick-and-place** ([虽然不但是](https://www.rednote.com/user/profile/5f5ca72900000000010061fb)): Codex / GPT-6 plus Piper and RealSense; repeated visual pick-and-place of a carrot. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6a9bd4c80000000028037f67?xsec_token=ABLUcokp8Tzdy13Avv1khxst1pWqWBaR7JLjQhUhWsSs4=&xsec_source=pc_like)

- **SimEX on a dual-arm YAM**: after sim autoresearch, about ten minutes of real-robot time per task covers barcode scanning, plate-to-tote, and towel folding. See also [SimEX](#code-as-policy). [![Website](https://img.shields.io/badge/Website-Link-blue)](https://robo-simex.github.io/)

- **Mocap whip and lasso** ([Krishna Suresh](https://krishnasuresh.org/blog/2026/robot-whips/)): one prompt builds IK, dynamics-constrained trajectory optimization, and an inverse-dynamics controller so an OpenarmX and an xArm7 replay whip cracking and cleat lassoing open-loop. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://krishnasuresh.org/blog/2026/robot-whips/)

### Plan, then call a VLA

- **Harness VLA / RPent**: Astra plans with memory and visual feedback, then calls a frozen VLA plus a fixed library of analytic motion primitives. The real-robot demo sorts plates and retries a failed grasp without fine-tuning the VLA. See also [Harness VLA](#code-as-policy). [![Website](https://img.shields.io/badge/Website-Link-blue)](https://harnessvla.github.io/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/RLinf/RPent)

- **Recursive Harness Distillation**: Astra distills robot problem solving into a playbook and revises it from Luna’s feedback, so Luna can steer a frozen VLA. See also [Recursive Harness Distillation](#code-as-policy). [![Website](https://img.shields.io/badge/Website-Link-blue)](https://seungyeon.me/RHD/)

- **Astra on RoboMME**: Astra plans subtasks from instructions and visual history; a fine-tuned π0.5 executes them, and a fine-tuned Qwen3-VL-4B says when the subtask is done. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://bingaochen.github.io/Astra-on-RoboMME/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bingaochen/Astra-on-RoboMME)

- **Zero-shot Task Execution through FluxVLA** ([Jikun](https://www.rednote.com/user/profile/5e25bcdc00000000010085a8)): Astra does task inference and planning; pretrained [FluxVLA](https://github.com/FluxVLA/FluxVLA) runs the low-level actions. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa16835000000000b00f46d?xsec_token=ABDcu5eBZZYkAUcveAv8IZNWsbLmXk6CUM5u5BhDPODB0=&xsec_source=pc_search&source=web_profile_page)

### World programs from video

- **Astra for 4D Shape Fitting** ([Edgar Sucar](https://x.com/SucarEdgar)): fits a 4D shape from video, using a human tip that leaves are symmetric to constrain the fit. Takes hours and back-and-forth prompting. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/SucarEdgar/status/2101739645759361322)

- **Guan’s Fencing Club**: match video, two animated fencers, and a procedural hall on a UE5 timeline, with a one-second sword-tip trail. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/samguan2020/guans-fencing-club)

- **AHa-3D**: Astra plus reconstruction tools turn indoor video into editable Blender rooms, recover human motion with contact refinement, and export a browser scene. [![arXiv](https://img.shields.io/badge/arXiv-2612.15487-b31b1b.svg)](https://arxiv.org/abs/2612.15487) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kevinxu02.github.io/real2sim-indoor-site/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/KevinXu02/aha-3d)

- **Real2Gym**: an agent rebuilds a Blender / MuJoCo gym from video, then runs generated Python stages with visual feedback before skill transfer. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/real2gym/Real2Gym)

- **Lab Kitchen Reconstruction** ([Frank ZY Dou](https://www.rednote.com/user/profile/5e3431cf0000000001002919)): rebuilds a lab kitchen with articulated cabinets from a 20-second monocular RGB video. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa4d64c000000000b037809?xsec_token=ABur_B60E14GxVQp2ei3USGkgJntlivJm_02tlDaUFWmg=&xsec_source=pc_search&source=web_profile_page)

- **Rope-driven Dexterous Hand Reconstruction** ([Dmytro Hrybov](https://x.com/dimentary)): recreates 1X’s tendon-driven hand demo in MuJoCo, with simplified tendon mechanics. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/dimentary/status/2097857980150763900)

- **Tendon-driven Dexterous Hand Motion Reconstruction** ([Jake Fitzgerald](https://x.com/earthtojake)): designs a tendon-driven hand and reconstructs cable-actuated finger motion in simulation. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/earthtojake/status/2097789988670709821)

- **Dexterous Hand-object Data Rollout** ([Lingxiao](https://x.com/Lingxiao234)): two videos drive real-to-sim reconstruction and physical retargeting onto Wuji hands, without explicit states or actions. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Lingxiao234/status/2097717020540481630)

- **Video in → Physics out** ([xiao hu](https://x.com/huxiao93612565)): writes hand tracking, IK retargeting, and grasp-refinement code for a 44-DoF hand. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/huxiao93612565/status/2097815230105399402)

- **Multi-view Real-to-sim Reconstruction** ([Lingxiao](https://x.com/Lingxiao234)): builds a replayable MuJoCo / Blender simulator from multi-view RGB, robot actions, calibration, assets, and system identification. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Lingxiao234/status/2096992059731443923)

- **Robotica Real2Sim**: a table photo becomes a MuJoCo scene with a Franka Panda. Codex records 50 inverse-kinematics episodes, then a plan is replayed under physics variations. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/inematds/robotica-real2sim)

- **AWSM**, Agentic World Simulation and Mapping: grounds agent-written Blender scene programs in camera-pose and depth evidence, then renders and revises them as editable spatial references for mapping and simulation. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://phygital-ai.github.io/agentic-world-simulation-and-mapping/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wentingw/AWSM)

### RL training stacks

- **Dexterous Astra** ([Jianglong Ye](https://github.com/jianglongye)): released artifacts from Astra experiments, not a harness given to the agent. Sharpa Wave pen spinning in Isaac Lab (a zero-shot keyframe planner, then PPO for three turns and a hold) and Wuji-hand Rubik's cube in MuJoCo (a zero-shot two-hand script, then a learned one-hand policy that solves `U F L`). [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/jianglongye/dexterous-astra)

- **Office Real2Sim2Real Cart Push** ([watchtower](https://www.rednote.com/user/profile/5e38ca4e00000000010034fa)): rebuilds an office, estimates contact supervision, trains an RL cart-push policy with SONIC for whole-body motion, then deploys it on the real humanoid. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6ab34cfd0000000018005cab?xsec_token=CBoKOnuhKTqoyv12enaYThxB4L_a-12BnOafHa5vF3aRw=&xsec_source=app_share)

- **Sharpa Hand Pen-spinning RL** ([Wentao Zhu](https://x.com/walterzhu8) / Chengyang Li): autonomous ~1.5-day run that builds the pen mesh, an Isaac Lab Sharpa-hand task, a PPO policy, and a visualization video. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/walterzhu8/status/2100212420840989112)

- **RL-trained Duck Robot** ([拂晓时分_茉莉飘香](https://www.rednote.com/user/profile/5ffbc96d00000000010060ae)): one image and one description become an RL-trained duck locomotion demo. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa347e2000000000b036667?xsec_token=AB1z4k50CvQ0PFZpqtQXWYlVMONqE2yr3ER8jk-hVWI74=&xsec_source=pc_search&source=web_profile_page)

- **Quadruped Locomotion from RL** ([Akira Sasaki](https://x.com/gclue_akira)): co-designs a robot dog, iterates 25 loops in five days, and trains nine simulated motions with RL. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/gclue_akira/status/2098300921658868185)

- **Dexterous In-hand Manipulation RL** ([十一](https://www.rednote.com/user/profile/610bc8f100000000200284e2)): trains in-hand walnut manipulation; the reported run did not enable self-collision. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa3e146000000002b0123dc?xsec_token=AB5n_GSvnshtGoIJqykTNpkWlIS-zHnIYe2n5pAiGLSgw=&xsec_source=pc_like)

- **Office Scan → Newton / G1 Gym** ([Jiarui Xu](https://x.com/Jiarui_X)): rebuilds an office scan in Blender, exports USD, and makes a G1 walking scene in Newton. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/Jiarui_X/status/2098439950991806804)

- **Isaac Sim Environment, PPO Training, and Tuning** ([十一](https://www.rednote.com/user/profile/610bc8f100000000200284e2)): builds an Isaac Sim RL environment, configures PPO, and iterates the run in one workflow. [![Rednote](https://img.shields.io/badge/Rednote-Post-ff2442)](https://www.rednote.com/discovery/item/6aa29087000000002600bb2e?xsec_token=ABupW63bXfa1dAqIk6vaYviNev-xOXuTmePvxk8Su9NK4=&xsec_source=pc_collect)

### Visual programs

- **Claude Animated Shorts**: a coding-agent workflow writes editable Three.js and Remotion scene and shot programs, checks still frames and rendered frames, then renders animated shorts. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/mromidev/claude-animated-shorts)

- **pixelfx**: an editable JavaScript pixel-effects library and agent skill with a draft, render, inspect, and refine loop; contact-sheet review precedes sprite-sheet export. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://patch-gg.github.io/pixelfx/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/patch-gg/pixelfx)

### Scene programs

Coding agents write a scene, CAD model, or playable world as code, then Blender, OpenSCAD, Three.js, or a game engine runs it. The Astra catalog has 1,105 examples in [Awesome Astra 3D](https://github.com/carpentry-liu/awesome-astra-3d) ([gallery](https://carpentry-liu.github.io/awesome-astra-3d/)). Entries below are source-backed starting points, grouped by the program that gets executed. Video-only renders stay in that atlas.

- [⭐️] **Awesome Astra 3D**: Blender, Houdini, Three.js, CAD, VRM, and interactive-game case catalog. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/carpentry-liu/awesome-astra-3d) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://carpentry-liu.github.io/awesome-astra-3d/)

#### Executable scenes

- **Solace**: architectural iteration through Blender, Cycles, and UE5. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://developers.openai.com/blog/architectural-visualization-with-astra)

- **Pelican on a bicycle**: three Blender iterations with editable meshes and recorded conversations. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/simonw/gpt-6-astra-blender-pelican-bicycle)

- **GPTBlender floor plan**: turns a floor plan into a furnished four-bedroom Blender home. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://gptblender.com/turn-floor-plan-into-3d-model-gpt6-astra/)

- **Realsee**: scan to an editable Blender space, with roaming video and prompts. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/realsee-developer/realsee-astra-blender)

- **Orbital Core**: Blender and GLB assets inside an interactive Three.js page. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wangruofeng/orbital-core-showcase)

- **Piața Unirii**: same brief, voxel square, prompt and source kept. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/danmana/piata-unirii)

- **Real2Sim rooms**: photos to editable rooms, with failed reconstructions kept in the repo. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Roboparty/gpt-6-astra-real2sim-workflow)

- **Jetis**: DWG factory walkthrough exported as a native SketchUp model. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/bambssquad/jetis-digital-twin-astra)

- **WorldGen**: three text scenes built in Blender and Unity. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/andyyuyc/WorldGen_Unity)

- **Junya city generator**: JSON road networks become an editable Blender scene, then Unreal renders. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/junya-tashiro/agent-jp-citygen)

- **Renders**: four Blender architecture projects with revision scripts and an archive of older cuts. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/lucas-chu/Renders)

- **Stanford in Blender**: five editable campus scenes, with procedural scripts and standalone `.blend` files. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/minsik-ai/stanford-in-blender)

- **Gulou campus**: a walkable Nanjing University campus in TypeScript, Three.js, and Rapier, with cycling, gliding, and weather. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/wang-jiahao/gulou)

- **Gargantua**: a shader accretion disk and bent light, with an orbit camera. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/pedroaugustonyo/gargantua)

- **BHBench**: Astra’s native black-hole renderer, with the generated C++ / GLSL, ray integration, and a curvature grid. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/SSHdotCodes/bhbench/tree/main/submissions/gpt-6-astra-xhigh)

- **One Equation, Three Worlds**: one Lorenz curve kept as an editable copper sculpture, procedural ink, and moving light. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/davisbuilds/oneshots/tree/main/runs/three-worlds-chatgpt)

- **Gemera**: a public Koenigsegg Gemera Blender scene. Astra handles material logic and asset integration; the geometry comes from existing assets. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ITzNomadic/koenigsegg-gemera-blender)

- **Single-image tabletop**: one RGB photo becomes a Blender scene. Codex and Blender MCP place occluded objects and revise the scene for up to five rounds. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anhao-zhang/gpt6-blender-reconstruction)

- **Hina**: a procedural umbrella character in Three.js, with a four-side inspection viewer and a static GLB. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://ecooxai.github.io/hina-gpt6-astra-pro-chatgpt-threejs/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ecooxai/hina-gpt6-astra-pro-chatgpt-threejs)

- **A Frontier for the Zeros**: a Manim fly-through of a zeta-function surface, kept as editable Python. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HarleyCoops/Math-To-Manim/tree/main/papers/quasi-riemann)

- **teardown**: an agent skill generates a self-contained HTML mechanical model with controls and exploded views, then inspects its renders. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/elvarofficial/teardown)

- **AnyScene**: agents write Blender layout, lighting, camera, and rendering scripts around generated prop assets, with visual review before accepting the scene. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/apekshik/anyscene)

- **ascii-diorama**: an agent skill writes Three.js miniature scenes and material shaders that render them as animated colored characters. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/JDhruv14/ascii-diorama)

- **Leon Lin's procedural scene programs**: agents write architecture, terrain, and ocean programs in Three.js, WebGL2, Python, or GLSL, revising them against reference renders and retaining editable cameras and audiovisual timelines. Sources: [Athenaion](https://github.com/Leonxlnx/athenaion), [Golden Temple](https://github.com/Leonxlnx/golden-temple), [Halo Above the Clouds](https://github.com/Leonxlnx/halo-above-the-clouds), [Na Pali](https://github.com/Leonxlnx/napali), [Open Water](https://github.com/Leonxlnx/open-water), [Procedural Alpine Lake](https://github.com/Leonxlnx/procedural-alpine-lake), [Shanshui](https://github.com/Leonxlnx/shanshui).

#### CAD programs

- **J-hook**: OpenSCAD print design compared across models; strength testing still pending. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/WescheNex1q/status/2104590493191479337)

- **Villa, recursive film, turbine CAD**: three editable 3D projects in one repo. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/az9713/gpt-6-3d-projects)

- **Realitizer**: Swift code-first models of a manta ray and a house. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/koher/realitizer)

- **Aetheris difference engine**: hierarchical CAD of digit wheels, carry gears, and a crank, with STEP export. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yuechen-li-dev/Aetheris/tree/master/demos/Aetheris.DifferenceEngine.Showcase)

- **LDraw Nova**: Python generators emit editable LDraw cathedrals and a tidal observatory. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/anteloc/ldraw-nova)

- **DeepSeek whale**: a logo silhouette becomes an editable single-solid desktop print mesh. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/shyrz/gpt-6-astra-3dp-test)

- **cad-image-to-3d**: a Claude skill converts orthographic drawings into CadQuery, checks rendered views and named features, then exports STEP and a Unity scene. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/skykim/cad-image-to-3d)

- **itwalks**: an agent skill for small walking robots. The agent writes the body as JSON or MJCF and the printed parts as Python; a fixed MuJoCo search looks for a gait, and an exam in 100 varied worlds sends the agent back to the body. Simulation only. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://abdumutalipabay0.github.io/itwalks/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/abdumutalipabay0/itwalks)

#### Playable world programs

- **Living Deep**: extends an existing ocean simulation with underwater ecology. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/emollick/abyssal-living-deep)

- **Smash Karts**: multiplayer client, server, and a public agent trajectory. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/amsminn/gpt-6-astra-smash-karts)

- **Little Flock**: one-shot pasture world, with the goal prompt in the repo. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/songkeys/little-flock)

- **Windfield**: 3D adventure plus a terrain editor. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/fuguai1/status/2104531704740512143)

- **Melon Jelly**: WebGPU soft-body comparison. [![X](https://img.shields.io/badge/X-Post-black)](https://x.com/esrhengwu/status/2104504957173153951)

- **Pelagic**: procedural ocean and sailboat exploration. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/az9713/gpt-6-astra-3D-ocean)

- **H3 Battle Lab**: 3D units wired to native VCMI combat. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/yzh119/h3-battle-lab)

- **Seabright**: Unity coastal city builder with roads, services, and taxes. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/codersusu/game-city-skylines)

- **Octane Arena**: procedural 3D car soccer with source for the physics. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Goofykings/Octane-Arena)

- **Astra Air Combat**: seeded arenas and a 60 Hz dogfight loop. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/FLYING37520/astra-air-combat)

- **Palm Bay**: a preserved one-shot low-poly driving sandbox, with the original prompt and recovered JavaScript. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/nitzangames/PalmBayOneShot)

- **Corner Mart**: an editable convenience store with shopping lists and a three-minute shift, plus the `.blend`, GLB, and generation scripts. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/ericyanpek/game-sample-corner-mart)

- **Hallowmere**: a torchlit village RPG with procedural characters, combat, and co-op. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/miguelsolorio/hallowmere)

- **Morrow**: an interactive moonlit plush ghost in one HTML file, with grab, poke, brush, and color controls. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Kayou-31/moonlit-plush-gallery/blob/main/morrow.html)

- **Moss & Moon**: a procedural fox and woodland ecosystem in Three.js, with a skeleton, foot IK, and need-driven pathfinding. The Astra submission is kept in its own folder. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/hdnng/ai-3d-animal-astra-vs-argon-vs-opus/tree/main/astra)

- **Sunline Archipelago**: a tropical island railway in Blender and a Three.js viewer, with walking and a train-follow camera. [![Website](https://img.shields.io/badge/Website-Link-blue)](https://givros.github.io/sunline-archipelago/) [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/givros/sunline-archipelago)

- **Robot Curling**: Codex-assisted Python and MuJoCo code implements a curling game that estimates ice conditions from motion and simulates endpoints; the player selects the throws. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/MasahitoKumada/physical_ai_last_assignment)

## Related Resources

- **Awesome Physical AI**: broader curated reading list for robot-policy VLMs, coding agents, policy harnesses, and RoboDojo-style scorecards. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/HexaFuture/Awesome-Physical-AI)

- **Awesome Robot Use Agent**: catalog of robot-use agents, harnesses, ROS tool stacks, and social demos. Entries here keep only the ones that use a program as the intermediate representation. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/kairunwen/Awesome-Robot-Use-Agent) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://kairunwen.github.io/Awesome-Robot-Use-Agent/)

- **Awesome RUA & VLA & WAM**: robotics papers, datasets and benchmarks organized by robot-use agents, vision-language-action models, world action models and related topics. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/DravenALG/awesome-rua-vla-wam)

- **Awesome AI for 3D Modeling & Robotics**: source-linked cases for AI 3D modeling, CAD, and robot control, plus benchmark numbers read from the original reports. Social clips stay in that catalog. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/Frank-ZY-Dou/awesome-ai-3d-modeling-robotics) [![Website](https://img.shields.io/badge/Website-Link-blue)](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/)

- **Awesome Multimodal Embodied Agent**: computer-use and robot-use agents, from surveys through benchmarks. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/showlab/Awesome-Multimodal-Embodied-Agent)

- **Awesome Embodied RSI**: embodied recursive self-improvement, grouped by what gets updated: model, memory, skills, or harness. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/cocacola-lab/awesome-embodied-rsi)

- **Awesome Humanoid Robot Learning**: humanoid locomotion, manipulation, teleoperation, and sim-to-real. Most entries are learned policies, not programs. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/YanjieZe/awesome-humanoid-robot-learning)

- **Awesome Embodied Robotics and Agent**: embodied robotics methods and benchmarks. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/zchoi/Awesome-Embodied-Robotics-and-Agent)

- **Awesome Agentic Robotics**: agent, harness, and VLA stacks for robot control. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/w-xb/awesome-agentic-robotics)

- **Awesome Agentic World Modeling**: world models sorted into predictor, simulator, and evolver. [![GitHub](https://img.shields.io/badge/GitHub-Repo-black)](https://github.com/matrix-agent/awesome-agentic-world-modeling)
