---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-sample-rle
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7k4S7YvGygnka5uc0ftQyb2NYV4="
last_modified: Fri, 04 Dec 2026 04:21:31 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-sample-rle
sha256: 3a1476515e5c3da8381f2c37ac88c51dab512c8c0dea5af362a97343ab316225
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Try Frontier Tuning with a sample tuning environment

A prebuilt template lets you explore a sample tuning environment and all its artifacts in Frontier Tuning. A tuning environment is also called a reinforcement learning environment (RLE). When you create one from a template, the service adds ready-made skills, evaluation criteria, and samples for a business scenario.

After you enable the template's mock data and tools, you can inspect the artifacts, evaluate initial responses, run tuning, and compare results. Try this workflow before preparing your own business data.

In this tutorial, you:

- Browse the available templates.
- Create your own tuning environment from a template.
- Explore the skills, samples, and models it contains.
- Establish a baseline evaluation.
- Fine-tune a model and compare it with the base model.

Important

Features, limits, and availability can change. Template availability depends on your service configuration.

## Prerequisites

To follow the examples, you need:

- **Access to Frontier Tuning.** Your organization must be a Frontier Public tenant, and you need permission to create a tuning environment. For administrative requirements, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).
- **The Frontier Tuning CLI, installed and signed in.** For installation, updates, version checks, and sign-in, see [Install and set up the Frontier Tuning CLI](copilot-tuning-set-up-cli) and the [Frontier Tuning CLI reference](https://ft-cli-docs.bluebeach-20303fe3.eastus2.azurecontainerapps.io/).

Note

There's no charge for Frontier Tuning during the private preview. Pricing details will be shared before it becomes more broadly available. See the [Frontier Tuning private-preview announcement](https://devblogs.microsoft.com/microsoft365dev/frontier-tuning-opens-to-more-customers-with-new-tools-for-your-teams/).

## What a template includes

Templates are prebuilt and read-only. When you create a tuning environment from one, the tuning environment receives its own editable copy of:

- **Skills** provide instructions that describe what the agent should do for each step of a process.
- **Evaluation criteria** assess the quality of a response, such as completeness or adherence to instructions.
- **Samples** are example requests labeled for Training or Evaluation.

The template's **mock data and tools** provide simulated data and tools for exploring the scenario without connecting production business systems. Discover and enable the corresponding mock tool package after creating your environment.

For example, an employee-onboarding scenario might generate a checklist from fictional employee information and example onboarding requirements. A sample request might be:

>
> Create an onboarding checklist for a new employee, including required training and first-week tasks.

The skill defines how to create the checklist, and the mock data supplies the scenario details. The evaluation criterion checks whether the response includes the required tasks. This scenario is illustrative; check the template list for the scenarios available to you.

## Step 1: Browse the available templates

List the templates. No environment ID is needed.

```console
frontier-tuning environments templates list
```

The list returns each template's ID, name, description, and version. To preview a template's skills before you choose it, get its details:

```console
frontier-tuning environments templates get <template-id>
```

The details include skill names and descriptions, not the full prompts, evaluation criteria, or samples.

## Step 2: Create your own tuning environment from a template

Create an editable tuning environment by using the template ID you selected:

```console
frontier-tuning environments create --name "My tuning sandbox" --template-id <template-id>
```

The service creates the template's skills, evaluation criteria, and samples in your new tuning environment. The CLI saves the new environment ID as your default. Save the returned ID and use it wherever `<env-id>` appears in the commands. If a template isn't available to you, the command reports an error rather than creating an empty tuning environment.

If template setup is interrupted or incomplete, don't create the tuning environment again. Resume setup instead. The service creates only missing items and preserves your edits:

```console
frontier-tuning -e <env-id> environments apply-template
```

Note

Resume template setup in the existing tuning environment rather than creating a duplicate.

Find the mock tool package corresponding to your template, such as Talent acquisition, Marketing Operations, or Product Lifecycle (PLC). Discover the package in the catalog, and enable it in your new environment:

```text
frontier-tuning -e "<environment-id>" -o json tools discover
frontier-tuning -e "<environment-id>" -o json tools enable "<tool ID>"
```

In these two commands, replace `<environment-id>` with the same environment ID used for `<env-id>` elsewhere. Replace `<tool ID>` with the returned ID of the matching mock tool package.

## Step 3: Explore your tuning environment

Inspect the environment and list its skills, samples, and available models:

```console
frontier-tuning -e <env-id> environments get <env-id>
frontier-tuning -e <env-id> skills list
frontier-tuning -e <env-id> samples list
frontier-tuning -e <env-id> models list
```

- The **skill list** shows the domain workflows that the template provides as skills.
- The **sample list** shows example requests labeled **Training** or **Evaluation**. Tuning uses Training samples; evaluation uses Evaluation samples by default. Keep Evaluation samples out of training and refinement to measure performance independently.
- The **model list** shows the models available for evaluation, inferencing, and fine-tuning. Availability can change, so check the list before you start a job.

Optionally, check the quality of the tuning environment's authored assets before you start evaluation. The command starts a service run, not a local-only check. Confirm the target environment and authorize the run before proceeding:

```console
frontier-tuning -e <env-id> health quality check
```

## Step 4: Establish a baseline

Choose a model from the **Models for Evaluation** section, and evaluate it with the `Simple` strategy. For a model-adaptation comparison, use a base model that's also available under **Models for Fine-tuning**.

```console
frontier-tuning -e <env-id> evaluate start --base-model <evaluation-model-id> --strategy Simple
```

Copy the evaluation job ID. Check its status, and view its results after it completes:

```console
frontier-tuning -e <env-id> evaluate status <evaluation-job-id>
frontier-tuning -e <env-id> evaluate results <evaluation-job-id> --samples
```

Responses and scores can vary between runs. Run several evaluations of the same model with the same samples, evaluation criteria, and strategy. Repeated evaluations help distinguish a consistent pattern from a single unusually strong or weak result.

## Step 5: Fine-tune a model

Choose the base model you evaluated from the **Models for Fine-tuning** section, and start a tuning job:

```console
frontier-tuning -e <env-id> tune start --base-model <tuning-base-model> --new-model "my-sample-model"
```

Use the same base model ID for `<tuning-base-model>` and `<evaluation-model-id>` so the comparison measures the effect of fine-tuning.

Two optional settings let you adjust training:

- `--trajectory-graders` grades the full execution trajectory, including tool calls and intermediate steps, rather than only the final response. It applies only to base models that support trajectory grading; other models use final-response graders.
- `--epochs` sets the number of training epochs. Omit it to use the service default. The service enforces its configured maximum.

For example, to request trajectory grading and three epochs:

```console
frontier-tuning -e <env-id> tune start --base-model <tuning-base-model> --new-model "my-sample-model-trajectory" --trajectory-graders --epochs 3
```

These are alternative examples; you don't need to run both. Copy the tuning job ID from the response. Check the tuning job until it's ready for evaluation:

```console
frontier-tuning -e <env-id> tune status <tuning-job-id> -o json
```

The model is ready for evaluation when the JSON output reports `readyForEvaluation: true`. Overall job success alone isn't enough, because training and deployment are separate stages.

## Step 6: Compare the tuned model with the base model

Find the tuned model's ID:

```console
frontier-tuning -e <env-id> models list --fine-tuned
```

A tuned model can be evaluated only in the tuning environment where it was tuned. Evaluate the base model and the tuned model as separate jobs over the same samples, and then compare them:

```console
frontier-tuning -e <env-id> evaluate start --base-model <evaluation-model-id> --base-model <tuned-model-id> --per-model --strategy Simple
frontier-tuning -e <env-id> evaluate compare <base-job-id> <tuned-job-id>
```

The `--per-model` evaluation returns a separate job ID for each model. Save both IDs, and use `evaluate status` to confirm that both jobs complete. Replace `<base-job-id>` and `<tuned-job-id>` with those IDs before running `evaluate compare`.

Keep the skills, evaluation criteria, Evaluation samples, tools, and strategy unchanged between the base-model and tuned-model evaluations. Look for consistent improvements in the criteria that matter to the task. Don't assume that tuning improves every response: it can improve some tasks while reducing performance on others.

Note

Sample artifacts and mock data are intended for learning and experimentation. Results on a prebuilt template don't establish performance on your business scenarios. Evaluate with representative data before you use a tuned model in production. For guidance on reliable comparisons, see Best practices.

## Best practices

Follow these practices to compare results reliably:

- **Establish a repeatable baseline.** Run several evaluations per model. Compare results by using the same tuning environment, Evaluation samples, evaluation criteria, and settings rather than a single score.
- **Check the tuning environment first.** Confirm that the required mock data and tools are available and that each task can be completed. Resolve tool errors before you compare models.
- **Keep evaluation independent.** Reserve Evaluation samples that you don't use to revise skills or evaluation criteria, and use them for the final comparison.
- **Define meaningful evaluation criteria.** Criteria should reward correct outcomes, including appropriate decisions not to act. For tool-based tasks, use trajectory grading where supported.
- **Improve incrementally.** Address recurring failures with clear, general instructions. Change one thing at a time, and validate your evaluation criteria before you increase training epochs.
- **Look beyond the overall score.** Review task completion, errors, and regressions, and prioritize the outcomes that matter to your scenario.

## Clean up resources

To stop serving the tuned model, delete it. Deletion can't be undone; the tuning job and its diagnostics are kept.

```console
frontier-tuning -e <env-id> models delete <tuned-model-id>
```

Deleting the tuning environment is a separate operation. Before deleting it, confirm that `<env-id>` identifies your sample tuning environment and that you no longer need its artifacts or results:

```console
frontier-tuning environments delete <env-id>
```

## Available templates

| Template | Scenario |
| --- | --- |
| **Talent Acquisition** | Requisition to offer: intake and job definition, screening and interviews, offer management, candidate communication, and recruiting reporting. |
| **Content and Campaign Operations** | Brief to market: content production, asset requests, brand and legal governance, localization, customer stories, and campaign launches. |
| **Product Lifecycle** | Intake to sunset: prioritization, feasibility, design and prototyping, build, test and verification, launch and scale, and sunset. |

Use a template as-is, or keep what fits your organization and adapt the rest to your policies and templates.
