# Week 2 | Session 2: AI Alignment and Evaluations

**Microsoft Club GIKI | AI Safety & Governance Stream**

**Session date:** 5 December 2026  
**Instructor:** Shajia Ali Anwar  
**Slides covered:** 1 to 56

## Session overview

This session built upon the alignment foundations introduced in Week 1. We explored how alignment failures can arise despite correctly specified objectives, how AI systems are evaluated and how methodological choices can influence evaluation outcomes.

## Topics covered

### 1. Inner and outer alignment (Slides 5 to 11)

- Human intentions, specified training objectives and learned behaviour.
- Outer alignment failures.
- Introductory understanding of inner alignment.
- Why successful training does not guarantee intended behaviour during deployment.

### 2. Goal misgeneralisation (Slides 12 to 23)

- Capability failures versus goal misgeneralisation.
- Shah et al.'s expert and anti-expert experiment.
- Langosco et al.'s CoinRun experiment.
- The relationship between shortcut learning and goal misgeneralisation.
- Distinguishing misalignment, specification gaming, reward hacking and goal misgeneralisation.

### 3. AI evaluations and benchmarks (Slides 24 to 51)

- Differences between evaluations and benchmarks.
- Components of an evaluation: datasets, target models, solvers, scorers, metrics and logs.
- Capability and safety evaluations.
- Appropriate refusals, over-refusal and under-refusal.
- Limitations of individual evaluation metrics.
- LLM-as-a-Judge.
- Position bias, verbosity bias, self-enhancement bias and judge reasoning limitations.
- Single-turn and multi-turn evaluations.
- Red teaming.
- Introduction to XSTest, HarmBench and SORRY-Bench.

## Collaborative research discussion

We discussed potential outcomes of our collaborative research project, including the possibility of developing open-source evaluation tools and contributing to the Inspect AI ecosystem.

Our provisional research interest concerns the reliability and robustness of AI safety evaluations. The specific research question, benchmark and methodology remain open pending further investigation.

## Suggested readings

- [Goal Misgeneralization: Why Correct Specifications Aren't Enough for Correct Goals](https://arxiv.org/abs/2210.01790)
- [Goal Misgeneralization in Deep Reinforcement Learning](https://proceedings.mlr.press/v162/langosco22a.html)
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685)
- [XSTest](https://aclanthology.org/2024.naacl-long.301/)
- [Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design](https://arxiv.org/abs/2310.11324)

## Next session

We will cover evaluator sensitivity, benchmark contamination, benchmark coverage, reliability, validity and robustness.
