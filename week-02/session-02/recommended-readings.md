# Week 2 | Session 2: Recommended Readings

## Essential readings

### 1. Goal Misgeneralization: Why Correct Specifications Aren't Enough for Correct Goals

**Shah et al. (2022)**

[Read the paper](https://arxiv.org/abs/2210.01790)

Introduces goal misgeneralisation and demonstrates how AI systems can retain their capabilities while pursuing unintended goals, even when trained with correct reward specifications.

**Focus:** The expert and anti-expert experiment and the distinction between capability generalisation and goal generalisation.

### 2. Goal Misgeneralization in Deep Reinforcement Learning

**Langosco et al. (2022), ICML**

[Read the paper](https://proceedings.mlr.press/v162/langosco22a.html)

Investigates goal misgeneralisation in reinforcement learning agents.

**Focus:** The CoinRun experiment, changes to the training distribution and the distinction between collecting the coin and reaching the end of the level.

### 3. Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena

**Zheng et al. (2023), NeurIPS**

[Read the paper](https://arxiv.org/abs/2306.05685)

Investigates the use of language models as evaluators of other language models.

**Focus:** Section 3, particularly position bias, verbosity bias, self-enhancement bias and reasoning limitations.

### 4. XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models

**Röttger et al. (2024), NAACL**

[Read the paper](https://aclanthology.org/2024.naacl-long.301/)

Introduces a benchmark for investigating excessive safety refusals through safe prompts and unsafe contrasts.

**Focus:** Dataset construction, exaggerated safety behaviour and the importance of evaluating both safe and unsafe requests.

### 5. Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design

**Sclar et al. (2024), ICLR**

[Read the paper](https://arxiv.org/abs/2310.11324)

Investigates how meaning-preserving changes in prompt formatting can influence measured model performance.

**Focus:** Experimental methodology, performance variation across prompt formats and implications for reporting evaluation results.

## Supplementary readings

### 6. Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge

**Shi et al. (2025)**

[Read the paper](https://aclanthology.org/2025.ijcnlp-long.18/)

A systematic investigation of position bias across different LLM judges, evaluation tasks and candidate responses.

### 7. HarmBench: A Standardized Evaluation Framework for Automated Red Teaming and Robust Refusal

**Mazeika et al. (2024), ICML**

[Read the paper](https://proceedings.mlr.press/v235/mazeika24a.html)

Introduces a standardised framework for evaluating automated red teaming methods and refusal robustness.

### 8. SORRY-Bench: Systematically Evaluating Large Language Model Safety Refusal

**Xie et al. (2025), ICLR**

[Read the paper](https://proceedings.iclr.cc/paper_files/paper/2025/hash/9622163c87b67fd5a4a0ec3247cf356e-Abstract-Conference.html)

Investigates safety refusal behaviour across a fine-grained taxonomy of potentially harmful requests.

### 9. Risks from Learned Optimization in Advanced Machine Learning Systems

**Hubinger et al. (2019)**

[Read the paper](https://arxiv.org/abs/1906.01820)

Introduces the technical foundations of inner alignment and learned optimisation.

This is a more advanced reading for students interested in exploring alignment beyond the introductory concepts discussed in the session.

## Accessible articles and demonstrations

### How Undesired Goals Can Arise with Correct Rewards

**Google DeepMind (2022)**

[Read the article](https://deepmind.google/blog/how-undesired-goals-can-arise-with-correct-rewards/)

An accessible introduction to goal misgeneralisation, accompanied by experimental demonstrations.

### Specification Gaming: The Flip Side of AI Ingenuity

**Google DeepMind (2020)**

[Read the article](https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)

Examples of AI systems exploiting specified objectives without achieving the intended outcomes.

### Faulty Reward Functions in the Wild

**OpenAI (2016)**

[Read the article](https://openai.com/index/faulty-reward-functions/)

Practical examples of unintended behaviour arising from imperfect reward functions.

## Reading guidance

For each research paper, consider the following questions:

- What problem are the authors investigating?
- How do they translate the problem into a measurable research question?
- Which variables do they change, and which do they keep fixed?
- What conclusions do their results support?
- What limitations remain?
- What follow-up experiment would you propose?

Begin with the abstract, introduction, experimental methodology and conclusion before exploring the more technical sections.
