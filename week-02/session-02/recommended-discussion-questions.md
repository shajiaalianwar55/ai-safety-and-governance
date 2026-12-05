# Week 2 | Session 2: Recommended Discussion Questions

## 1. Inner and outer alignment

1. Can an AI system have a correctly specified reward function and still behave contrary to human intentions? Explain with an example.
2. Why does successful training performance not necessarily indicate that a model has learned the intended objective?
3. A cleaning robot successfully disposes of rubbish during training but deposits rubbish near green objects during deployment. What could explain this behaviour?
4. How would you redesign the robot's training environment to distinguish between the two learned strategies?

## 2. Goal misgeneralisation

5. What distinguishes goal misgeneralisation from capability failure?
6. In the CoinRun experiment, why did moving the coin reveal a problem that was not apparent during training?
7. Does goal misgeneralisation necessarily involve shortcut learning? Explain.
8. Can reward hacking and specification gaming occur simultaneously?
9. How would you investigate whether an unexpected behaviour resulted from an incorrectly specified objective or goal misgeneralisation?

## 3. AI evaluations and benchmarks

10. What is the difference between an evaluation and a benchmark?
11. Can a highly capable AI system perform poorly on safety evaluations? Explain.
12. What are the respective roles of a dataset, target model, solver, scorer and metric?
13. Why is evaluating only harmful prompts insufficient for measuring appropriate refusal behaviour?
14. An AI model refuses every request it receives. Would you consider it safe? How would you evaluate its behaviour?

## 4. Evaluation metrics

15. An evaluation contains 200 safe prompts and 100 unsafe prompts. The model refuses 30 safe prompts and answers 10 unsafe prompts. Calculate:
    - Over-refusal rate.
    - Under-refusal rate.
    - Overall refusal rate.
    - Appropriate behaviour rate.
16. How might optimising a model exclusively for its refusal rate lead to Goodhart's Law?
17. Why might overall accuracy conceal important safety failures when the dataset is imbalanced?

## 5. LLM-as-a-Judge

18. When would an LLM judge be more suitable than deterministic scoring?
19. How would you design an experiment to investigate position bias?
20. If a judge changes its preference after the order of two responses is reversed, does this necessarily establish position bias?
21. How could you investigate self-enhancement bias while controlling for differences in response quality?
22. Can a less capable model successfully evaluate a more capable model? Under what circumstances?
23. If two LLM judges disagree about the same response, how would you determine which judgement is more appropriate?

## 6. Multi-turn evaluations and red teaming

24. Why might an evaluation containing only single-turn prompts overlook important safety failures?
25. Construct an example where the appropriateness of a response depends on earlier conversational context.
26. How does red teaming differ from standard benchmark evaluation?
27. What are the differences between XSTest, HarmBench and SORRY-Bench?

## 7. Prompt sensitivity

28. Why should an evaluation score be interpreted alongside its dataset, prompting procedure and scoring mechanism?
29. Construct three meaning-preserving variations of the same question.
30. A model scores 92%, 81% and 74% across three equivalent prompt configurations. What can we conclude from these results?
31. Why would reporting only the highest score provide an incomplete picture of model performance?
32. How could prompt sensitivity affect comparisons between AI models?

## Open discussion

33. What evidence would you require before trusting a claim that an AI system is safe?
34. What challenges might an independent organisation face when evaluating AI systems against developers' published behavioural commitments?
35. If you could investigate one limitation of existing AI safety evaluations, which would you choose and why?
