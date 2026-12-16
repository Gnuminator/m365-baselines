---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-process
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "aIMHn21rp6x3T4jlyj507Xf4sdw="
last_modified: Fri, 04 Dec 2026 04:21:26 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-process
sha256: 2a458de9a99eebc7de788616a74bfe7b59e6b386830e916c0bc6a24a75d7f698
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frontier Tuning process (Frontier)

Even the most capable models start every task as strangers to your business. They don't know your policies, your exceptions, or the judgment calls your experts make every day. Frontier Tuning turns that expertise into a learning environment you own. The environment contains the skills, rubrics, tools, and knowledge that describe how your organization works, kept inside your Microsoft 365 compliance boundary. You measure your AI against that environment to assess improvements.

## The tuning learning loop

The learning loop has five stages: capture expertise, measure, improve, deploy, and govern. Review the evidence at each stage before deciding what to change.

### 1. Capture the expertise

The person who owns an agent or skill asks the [Frontier Tuning plugin in GitHub Copilot](copilot-tuning-github-copilot-plugin), in plain language, to set up the work. Frontier Tuning starts from an existing skill. Work IQ and Fabric IQ ground the skill in your Microsoft 365 data and work context. A subject-matter expert is invited through Microsoft Teams. Microsoft 365 Copilot Cowork interviews the expert about which evidence counts, where judgment is needed, and which outcomes to avoid. The expert reviews and approves the resulting playbook, which becomes a skill and a rubric that encode the workflow. Rubrics are the evaluation criteria used to assess responses.

### 2. Measure first

Measure before you change anything. The expert's input becomes test cases and quality checks. A baseline evaluation scores the current skill against the expert's standards to help identify gaps. The result is a private benchmark for your work. Compare agent setups (instructions, tools, and orchestration) and models on quality and cost to establish a starting point for later changes.

### 3. Improve only as deeply as needed

Choose an improvement based on the observed gap. Options include revising skill instructions, context, or rubrics; changing tools, orchestration, or inference settings; and fine-tuning a model when model tuning is available. You don't have to follow a fixed sequence. Evaluate each candidate against the same benchmark, and inspect outputs, tool evidence, and regressions alongside scores. Keep changes that meet your requirements; a higher score alone doesn't establish better quality or lower cost.

### 4. Deploy and keep learning

When the skill meets your standards, review its saved version, audience, and publication destination. A maker publishes approved results for use in Copilot Cowork where supported; administrators manage deployment through the applicable controls. Users can contribute prompts for review and possible inclusion in a later improvement round. Everyday use doesn't automatically train a model.

### 5. Govern it

Administrators use Microsoft Agent 365 to oversee supported published agents. Publication doesn't replace source permissions, runtime tool authorization, or administrative approval.

The learning loop captures experts' judgment in a reusable, approved form and provides a private benchmark for assessing changes. Your skills, rubrics, evaluations and tuned models stay in your tenant. Reviewed feedback can inform later improvements under your existing governance.

## Why evaluation criteria matter

Evaluation criteria make your experts' quality standards explicit: what a response needs to include or avoid. They're a measuring instrument for grading and comparing responses, not a replacement for skill instructions or model weights. In supported inference strategies, criteria-based feedback can also influence which candidate response is selected.

## Reinforcement learning

Use reinforcement learning as a post-training technique to tailor large language models (LLMs) to your organization's communication style, tone, and tool preferences. Supervised fine-tuning teaches a model to produce correct outputs from labeled examples. Reinforcement learning optimizes for subjective qualities by learning from feedback signals.

Reinforcement learning is helpful when you want your model to:

- Reflect a specific tone of voice (empathetic, formal, concise).
- Prefer particular tools for a task, such as Microsoft Graph APIs.
- Follow task-specific instructions about which sources to use.
- Use approved feedback as a training signal.

Enforce access restrictions through permissions and tool authorization, not through learned model behavior.

During reinforcement-learning training, human and automated feedback provide signals based on organizational preferences. For example, reviewed feedback on a vacation-policy response can reward the expected tone or identify content to avoid. Those signals guide a separately authorized training job; feedback during everyday use doesn't automatically update model weights. Evaluate the trained model to check whether its responses meet your criteria.

## Tools in the tuning workflow

Tool choice affects three stages of the workflow:

| Stage | Role of tools |
| --- | --- |
| Inference | The agent or tuned model calls tools while handling requests. |
| Evaluation | The agent calls tools to complete sample tasks, and responses are assessed against evaluation criteria. |
| Training | The model calls tools while learning from your tasks. |

Real tools call a service and use its data. Virtualized tools still read real data, but intercept supported writes during evaluation and training. Mock tools use their own supplied data instead of your services.

The model learns to work with the tools it encounters during training, including their names, inputs, results, and errors. Differences at inference can affect its behavior. Training also calls tools more often than ordinary use, so consider service load, privacy requirements, and side effects when choosing tools.

For the tool types, stage behavior, and connection lifecycle, see [Tools and connectors in Frontier Tuning](copilot-tuning-tools).

## Start with a sample tuning environment

A sample tuning environment gives you a starting point for trying the workflow before preparing your own business data. Creating a tuning environment from a sample template adds ready-made artifacts and mock data for a sample scenario. The contents depend on the template.

You can inspect the included skills and samples, evaluate a model's initial responses, and run tuning to compare the results. Sample results don't establish performance on your business scenarios; evaluate with representative data before production use.

For the sample workflow, see [Try Frontier Tuning with a sample tuning environment](copilot-tuning-sample-rle).

## Evaluate before and after tuning

Evaluate an available base model to establish a baseline before starting a tuning job. After tuning completes, evaluate the resulting model with the same evaluation samples and evaluation criteria.

Compare results against the criteria that matter to your task. Check for failed tool calls as well as differences in response quality: throttling or timeouts can affect evaluation results and what the model learns. Tuning doesn't necessarily improve every response.

For an interpretable comparison:

- Reserve held-out validation cases: samples you don't use for generation, refinement, or training. Keep their derivatives out of those inputs too. Sample labels alone don't establish separation.
- Keep instructions, source and tool state, model and version, inference options, sample content and IDs, evaluation criteria, and graders fixed. Graders assess responses against the criteria. Repeat evaluations under the same conditions, changing only the variable you're testing. Record unavailable controls and drift (changes in inputs or conditions) as limitations.
- After criteria change, score both a fresh baseline and the candidate with the revised criteria before attributing a quality gain.
- Inspect graded coverage, actual outputs, and tool evidence alongside scores. A completed job isn't verified task success.
- Compare latency and consumption with known measurement scope; missing usage isn't evidence of zero consumption.

### How do I know it's working?

Compare a fresh baseline with one proposed change on held-out samples using the same evaluation criteria. Inspect actual responses, tool failures, regressions, latency, and consumption alongside scores. Keep the change only if the evidence meets your task requirements. If results plateau or get worse, investigate the gap, try another focused change, or stop. A completed job or higher score alone isn't enough to justify publication.

## Choose a focused improvement

Choose by the observed gap, not a mandatory escalation path.

| Improvement target | What changes | Decision to test |
| --- | --- | --- |
| Inference configuration | How a fixed model runs, without training its weights. | Can a different strategy improve results within acceptable latency and consumption? |
| Skill instructions or evaluation criteria | Instructions guide execution; criteria change measurement and can affect supported selection. | Does the gap reflect unclear instructions or standards that need expert revision? |
| Model-weight training | The model itself is adapted through training. | Does the trained model improve on its base model under matched evaluation conditions? |

The [Frontier Tuning CLI reference](https://ft-cli-docs.bluebeach-20303fe3.eastus2.azurecontainerapps.io/) describes `Simple` as one execution, `BestOfN` as scored candidate selection, and `TreeSearch` as exploration of alternatives.

## Review changes and approvals

Expert review, content acceptance, authorized resource changes, runtime tool permission, paid-operation consent, and publication are separate decisions. Inspect the current state before approving a change. Check whether the operation proposes results or saves them immediately. For operations that save immediately, review the proposed work before authorizing it, and inspect the saved state afterward.

The refinement path documented in the Frontier Tuning CLI reference uses `Training` samples. Applying a criteria-refinement result replaces the entire set, rather than selected suggestions.

## Advanced adaptation and maintenance

When model tuning is available, use fine-tuning to adapt a model to your organization's tone and task patterns. Evaluate the resulting model to assess whether it:

- Maintains consistent tone and formatting across tasks.
- Applies domain-specific knowledge to tasks.
- Produces responses aligned with your internal standards and user expectations.

Manage access and data classification through the controls supported for your environment, connected services, and published assets. Fine-tuning isn't a substitute for those controls.

All evaluations are confidential and governed by Microsoft's Responsible AI principles.

You can continue to evolve your tuning environment as new data or feedback becomes available and tune the environment by:

- Uploading new data.
- Updating your goals and evaluation metrics to adapt to updated workflow or regulatory changes.

When you change task data, tools, or evaluation criteria, evaluate again to assess the effect. Review results, user feedback, and drift before deciding whether a new training job is needed. Later skill, criteria, or sample edits don't retrain an already-produced model in the [Frontier Tuning CLI reference](https://ft-cli-docs.bluebeach-20303fe3.eastus2.azurecontainerapps.io/).
