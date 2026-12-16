---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-flows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PyzQo/5Di3Ay4u+l2e/HGPlLNIQ="
last_modified: Fri, 04 Dec 2026 04:21:37 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-flows
sha256: bfcb1f59eee86148bc54c2db432d4e8a6e6ed7f98eccc9477420508d6220d79a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frontier Tuning flow choices

A tuning flow in Frontier Tuning is an optional workflow for improving the inference harness, skills, or model. As a tuning environment creator, choose the kind of change that addresses the gap in your evaluation results. Then compare its results against your requirements.

Inference harness, skill tuning, and model tuning describe different improvement choices, not a mandatory progression or single commands. If the current behavior meets your requirements, you don't need to make a change.

## Compare tuning flows

The flows differ in what they change and what evidence supports the decision.

| Flow and target | What changes | What stays fixed for the test | When to consider it and useful evidence |
| --- | --- | --- | --- |
| Inference harness. | The strategy used to run the skill changes. | Keep skill instructions, the model, and established evaluation criteria fixed. | Alternative answers might help. Compare strategies on the same samples. |
| Skill tuning. | Instructions, evaluation criteria, or both change. | Keep the model and other controls outside the chosen artifact change fixed. | Instructions or grading need revision. Use reviewed development samples and inspect the proposed result. |
| Model tuning. | The model is fine-tuned. | Keep instructions, evaluation criteria, samples, and strategy fixed in the model comparison. | Reviewed, eligible Training inputs support adaptation. Compare the tuned model with its base model on held-out samples. |

## Choose from evaluation evidence

Choose a flow based on the gap you observe, not the flow's name or size.

| Evidence | Improvement to investigate |
| --- | --- |
| Instructions are missing, or a procedure is misunderstood. | Refine the skill or edit its instructions directly. |
| Grading is incorrect or unclear. | Revise the evaluation criteria. |
| Alternative answers might improve the result. | Compare inference strategies. |
| You have suitable training samples and a task-specific quality goal. | Test model fine-tuning. |
| Access, data, or a tool capability is missing. | Investigate the operational gap before attributing failure to response quality. |
| Current behavior meets requirements. | Keep it unchanged. |

An access or tool failure isn't the same as an inadequate answer. Model training isn't a substitute for fixing missing access, data, or capabilities.

## Inference harness

The inference harness flow tests whether a different strategy helps without changing instructions or tuning the model. `Simple` runs a single execution; `BestOfN` selects among candidate responses; `TreeSearch` explores alternatives.

Establish and review evaluation criteria before comparing strategies. When you authorize criteria generation, the generated criteria are saved immediately rather than left as an unsaved proposal. Inspect the saved criteria before using them to score responses.

Trying an individual request can help you explore behavior without saved samples. A sample-based evaluation is different: it needs selected samples. Compare one model across strategies, or one strategy across models. Don't change both and attribute the difference to just one.

## Skill tuning

Skill tuning uses reviewed, eligible Training samples to propose changes to skills, evaluation criteria, or both. Skill instructions guide the response; evaluation criteria define how it's assessed. A skill-only refinement doesn't also revise the criteria.

Before applying a refinement, review the completed run and the mode selected for it. Applying the refinement saves the entire run's result, not individually selected suggestions. Criteria refinement replaces the entire criterion set. Inspect the saved instructions and criteria afterward.

Reviewed refinement differs from criteria generation, which saves results immediately. When criteria change, scores measured under the old set aren't directly comparable. Evaluate both the baseline and the candidate under the revised set.

## Model tuning

Model tuning fine-tunes a base model using reviewed, eligible Training inputs. Apply intended skill, evaluation criterion, and sample changes before training. Reviewing and stabilizing those artifacts helps you interpret the experiment.

Keep final validation samples and their derivatives out of generation, refinement, and training inputs. Sample labels alone don't enforce that separation.

A successful training job alone doesn't confirm that the model is ready for evaluation. Evaluation readiness requires both job completion and successful completion of the model deployment stage. A model being ready for evaluation doesn't mean it's published to users. Later artifact edits don't retrain a model that's already been produced.

## Quality, cost, and latency

Compare measured quality with latency and consumption rather than assuming a change will help. `BestOfN` and `TreeSearch` can use more tokens and time without improving quality. Consider refinement runs, training, evaluation, runtime traffic, and model availability separately when planning costs, where those categories apply.

Larger criteria can take longer to grade. Evaluation token totals can include grading and orchestration. They don't measure only the target model's usage, total environment consumption, or monetary cost. Report latency for the operation and cases you measured, not as a promise of response times for every request. If usage isn't reported, treat it as unmeasured rather than free.

## Fair comparisons

A useful comparison changes only the variable you're testing.

- Keep prompts, instructions, evaluation criteria and graders, and source and tool state fixed except for the variable you're testing.
- Keep sample IDs and content, the model and its version, strategy options, and repeat conditions fixed except for the variable you're testing.
- Record drift or controls you can't hold fixed.
- Compare base `Simple` with tuned `Simple` to test the model change. Compare tuned `Simple` with tuned `TreeSearch` to test search. These comparisons don't reveal every interaction between models and strategies.
- Reserve untouched final samples for the final evaluation. Evidence you used to choose improvements isn't independent final evidence.
- Record the exact job IDs and content used for each run. Inspect actual outputs, tool failures, and the responses that were graded alongside scores. Job completion doesn't confirm that every response was graded.
