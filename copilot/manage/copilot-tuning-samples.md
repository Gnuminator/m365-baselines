---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-samples
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RqgE8VaMnh2Z4BhqWh8AqcV8Yhw="
last_modified: Fri, 04 Dec 2026 04:21:34 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-samples
sha256: bd3b30de78b9b53087f531d535a780af710dd5de7aef191e8d7064f298ce5403
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create sample prompts in Frontier Tuning environments (Frontier)

In Frontier Tuning, a *sample* is an example prompt used for evaluation and fine-tuning. Each sample belongs to exactly one skill and is graded with that skill's current evaluation criteria. Samples can also reference files. For example, a prompt can ask the agent to summarize a SharePoint document. This article shows how to create, label, and manage samples.

Important

Frontier Tuning is in private preview. Features, limits, and availability can change, and some capabilities are enabled per tenant or per environment.

## Prerequisites

- You need a skill in a tuning environment and the contributor or owner role in that environment. For skill commands, see [Skills and evaluation criteria](copilot-tuning-command-reference#skills-and-evaluation-criteria).

## Training and Evaluation samples

| Label | Used for | Notes |
| --- | --- | --- |
| **Evaluation** | Scoring with `evaluate start` | Evaluation is the default when you don't specify `--type`. By default, an evaluation uses every Evaluation sample in the tuning environment. |
| **Training** | Fine-tuning, and skill or evaluation criteria refinement | Refinement uses the skill's Training samples by default. |

Keep a held-out set of Evaluation samples that you never use for generation, refinement, or training. Your scores then show how the tuning environment handles new requests rather than familiar ones. Results from evaluations that include Training samples aren't held-out evidence.

## How many samples you need

The number of samples you need depends on the operation:

- **Explore and try inference strategies.** You can try the inference harness flow with a skill and evaluation criteria before you have samples. To get scores, you need Evaluation samples.
- **Run a smoke test.** You can run a smoke test with one sample by using `frontier-tuning evaluate start --skill-id <skill-id> --limit 1`.
- **Refine a skill or its evaluation criteria.** A refinement run stages a small set of Training samples. The default is 10 samples; you can change the number with `--limit`.
- **Fine-tune a model.** You need at least 11 Training samples, plus a separate set of Evaluation samples for comparison. The minimum isn't a quality target; don't invent filler to reach it.

## Add your own samples

You can create samples individually or upload them from a file.

### Create one sample

Create a sample for a skill and label it as Training or Evaluation:

```console
frontier-tuning samples create --prompt "Summarize the Q3 report" --skill-id <skill-id> --type Evaluation
frontier-tuning samples create --prompt "Draft a training reply" --skill-id <skill-id> --type Training
```

### Upload samples from a file

Upload a JSONL or JSON file. Each JSONL line is a JSON object with at least a `Prompt` field, and it can reference OneDrive or SharePoint files by URL:

```json
{"Prompt": "Summarize the attached report.", "References": [{"fileUrl": "<file-url>", "type": "file"}]}
```

Upload the file and label its samples as Training:

```console
frontier-tuning samples upload samples.jsonl --skill-id <skill-id> --type Training
```

The CLI validates every line and resolves every file URL before it uploads anything. Your signed-in account must be able to access each referenced file. If items are rejected, the CLI writes them to a retry file and prints the command to resubmit them.

Items with an unknown outcome go to a separate review file. Check whether those items were saved by using `samples list` and `samples get` before you retry.

## Let Frontier Tuning propose samples

Frontier Tuning can provide samples in three ways. Synthetic candidates and suggestions returned without `--create` aren't saved samples. Review proposed prompts before saving them with an explicit `--type`. Prebuilt templates create saved samples together with their other assets.

| Method | Source | What you get |
| --- | --- | --- |
| `samples suggest` | Your Microsoft 365 work patterns and how the agent is used | The command proposes up to five suggestions per skill. Save the ones you want with `--create --type`. |
| `samples generations` | A skill's existing seed samples | An asynchronous run produces synthetic candidates, capped at 500 items by default. Sample generation must be enabled for your tuning environment. |
| Prebuilt templates | The template's own dataset | The service creates samples together with the template's skills and evaluation criteria. |

### Suggest samples from Microsoft 365 work patterns

Before using `--create`, check your terminal mode. In an interactive terminal, `--create` lets you choose which suggestions to save. In JSON or noninteractive mode, it saves every suggestion.

Request sample suggestions, or choose suggestions to save as Evaluation samples:

```console
frontier-tuning samples suggest --skill-id <skill-id> --count 3
frontier-tuning samples suggest --skill-id <skill-id> --create --type Evaluation
```

Saved suggestions default to Evaluation unless you pass `--type Training`.

The first request starts preparing suggestions, which can take several minutes. If your work patterns aren't relevant enough to the skill, the command explains why no suggestions were returned.

### Generate synthetic samples from seed samples

Generation runs are asynchronous and must be enabled for your tuning environment. Review the seed samples before you start. Use these commands to start a run, check its status, and retrieve candidates:

```console
frontier-tuning samples generations start --skill-id <skill-id>
frontier-tuning samples generations status <run-id>
frontier-tuning samples generations items <run-id>
```

To choose seeds, repeat `--sample-id`. Keep held-out final validation cases out of the generation seeds. After the run succeeds, review the candidates. Save approved prompts with `samples create`, or upload a reviewed JSONL file through `samples upload`.

## Best practices for samples

- Cover the real mix of requests, including hard cases, exceptions, and requests that the skill should decline.
- Label every sample explicitly as Training or Evaluation.
- Keep final validation cases out of generation seeds and training data.
- Have a subject-matter expert review generated and suggested samples before you save them.
- Avoid personal or sensitive data in prompts. Exported tuning environment bundles contain prompts and should be stored as sensitive project data.
- Refresh samples when the business process changes.

## Manage samples

Before deleting samples, confirm the target tuning environment, skill, and sample IDs. Review the samples first; bulk deletion removes every sample for the selected skill.

| Task | Command |
| --- | --- |
| List samples with their labels and owning skill | `frontier-tuning samples list` |
| Show one sample | `frontier-tuning samples get <sample-id>` |
| Change a sample's label | `frontier-tuning samples update <sample-id> --type Training` |
| Move a sample to another skill | `frontier-tuning samples update <sample-id> --skill-id <skill-id>` |
| Delete a sample | `frontier-tuning samples delete <sample-id>` |
| Delete all of a skill's samples | `frontier-tuning samples delete-by-skill <skill-id>` |

Samples are stored with the tuning environment's other artifacts in its governed storage container. Contributors and owners can browse them with `frontier-tuning environments artifacts list Samples`.

To reuse samples in another tuning environment, export and import the tuning environment. Unlabeled samples aren't imported, and file references still point to the original content. For export and import commands, see [Tuning environment commands](copilot-tuning-command-reference#tuning-environments-environments).
