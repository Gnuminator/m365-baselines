---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-github-copilot-plugin
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4JBzy1Ncpn6mk0sBB6bhZ+2RRfQ="
last_modified: Fri, 04 Dec 2026 04:21:29 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-github-copilot-plugin
sha256: d6e3490fa87c6c8758500eff07c137a5442241285450043caf3c920ecc26f2bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frontier Tuning plugin for GitHub Copilot

Use the Frontier Tuning plugin for GitHub Copilot to turn a workflow into reviewed skills, samples, and evaluation criteria in a tuning environment. Then evaluate a baseline and inspect the answers and scores to decide whether anything needs to change. You can stop at a satisfactory baseline; tuning skills, tuning a model, and publication are optional.

GitHub Copilot hosts the conversation, the plugin supplies tuning guidance, and the Frontier Tuning CLI performs service operations. Use this workflow to build and evaluate agents and skills in GitHub Copilot. Contributing expertise through Microsoft 365 Copilot Cowork is a separate workflow. For context on tuning environments and artifacts, see the [tuning process](copilot-tuning-process).

Before you begin, confirm access to GitHub Copilot and Frontier Tuning. Review the software and authorization requirements in Prerequisites.

## Prerequisites

- Ensure you have GitHub Copilot CLI access, including the required entitlement and access under your organization's policies. Complete installation and host sign-in as described in [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli). The GitHub Copilot app is an alternate host.
- Use an account with Frontier Tuning service access that's authorized for the actions you intend to take.
- Install Frontier Tuning CLI version 1.0.17 or later, and sign in from your terminal. Complete [Install and set up the Frontier Tuning CLI](copilot-tuning-set-up-cli) before running service operations.
- Prepare a workflow to describe and representative examples of requests, expected answers, edge cases, and requests the agent should decline.

## Install and verify the plugin

Use GitHub marketplace installation as the primary route. For marketplace and repository installation, listing, updates, and removal, see GitHub's [Finding and installing plugins for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing). Use that guidance to set up the host and marketplaces.

### Use the GitHub marketplace route (primary)

After you confirm that the marketplace listing is available to you, install and check the plugin:

1. Install the Frontier Tuning plugin from the marketplace.

    ```bash
    copilot plugin install frontier-tuning@awesome-copilot
    ```
2. List installed plugins, and check that `frontier-tuning` is installed and enabled.

    ```bash
    copilot plugin list
    ```
3. Start a new GitHub Copilot session.

### Use an alternate installation route

Confirm that an alternate route is supported for your access before using it. After installation, check the installed plugin and start a new session. Then check the Frontier Tuning CLI setup and evaluate a baseline as described in this article.

- **GitHub Copilot app:** If your build supports app installation, select **Customize** in the left navigation. Go to **Plugins**, search for `frontier-tuning`, and install the Frontier Tuning plugin.
- **Direct repository:** If you confirm that the repository route is supported for your access, install the plugin:

    ```bash
    copilot plugin install microsoft/frontier-tuning-ghcp-plugin
    ```

## Set up and check the Frontier Tuning CLI

Use [Install and set up the Frontier Tuning CLI](copilot-tuning-set-up-cli) for installation, sign-in, and access checks. GitHub Copilot host sign-in and Frontier Tuning service sign-in are separate. Complete interactive sign-in from your own terminal before asking the plugin to run service operations.

If access is denied, follow the check command's guidance. Confirm the specific consent or access grant needed. An authentication check doesn't establish authorization for later changes.

For plugin-assisted setup, review the proposed installation and its effects before approving it. Complete interactive sign-in yourself; don't delegate account selection or acceptance of terms to Copilot.

## Create or select a tuning environment

Use the support-ticket example to create a tuning environment, or describe your own workflow. The proposed artifacts depend on the conversation, not on a fixed template.

1. In the new GitHub Copilot session, describe the workflow you want to build:

    ```text
    Create a tuning environment for triaging support tickets.
    ```
2. Check whether an existing tuning environment fits the task before creating another one. Confirm the target environment and skill using the actual identity returned by the service.
3. For a new environment, describe the request and what a good answer includes. Review the proposed name, description, skill instructions, first evaluation criterion, and example prompts before approving creation.
4. Review representative samples, including edge cases and requests the agent should decline. Check which samples are for evaluation and which are for training.
5. Correct the chat-authored drafts, and accept only the content you want saved. Ask Copilot to save the accepted artifacts and read them back from the target environment.

Review chat proposals before saving them. Service-generated quality checks save immediately. Before you request them, see Review quality checks before evaluation.

To resume existing work, you can enter "Continue tuning my support ticket skill". Confirm the target and current saved content again; an earlier chat isn't evidence of the environment's current state.

## Review quality checks before evaluation

Evaluation criteria define what makes an answer good. For ticket triage, examples include assigning the right priority and routing to the correct team. To review the checks before evaluation:

1. Review the proposed checks against the workflow. Correct unclear wording or checks that reward the wrong behavior.
2. If you choose service-generated quality checks, approve the operation and immediate save before generation. Unlike chat-authored proposals, generated checks are saved right away.
3. Inspect the saved checks and their enabled state before including them in the baseline. Accept their wording before use; don't assume that generation left them disabled.
4. Decide whether to request the optional readiness assessment or go directly to the baseline. Review the proposed assessment separately.

If expert review would help, arrange it before evaluation. Before adding an expert as a Contributor, confirm the person, the access grant, and your authority to grant that role. Content approval alone doesn't grant access.

## Evaluate and inspect a baseline

Use a small first evaluation to understand current performance before changing the agent.

1. Ask Copilot to propose a baseline evaluation for the saved environment.
2. Review the target, samples, enabled quality checks, model, number of repeats, and jobs. For example, use three repeats to examine variation. Three isn't a required minimum.
3. Approve the evaluation's scope before starting it. Approval to run a command doesn't approve unrelated resource changes.
4. Inspect the returned job and result identities for the intended environment. Ask about progress while the service jobs run, and confirm their final outcome before interpreting results.
5. Review each sample's actual answer, score, and grading. Examine unscored runs separately from low-scoring answers. You can ask "Explain my latest evaluation results".
6. Decide whether the baseline meets your needs. If it does, stop without making a change.

You can also ask Copilot to write an evaluation report file. Confirm its destination, format, and the data it includes before saving or sharing the report.

## Make one change and compare

Continue only if the baseline reveals a problem worth addressing.

1. Ask Copilot to investigate failures before proposing a fix. Check whether each failure comes from the answer, the workflow instructions, or an unclear quality check.
2. Review one focused proposed change in full. Start with an instruction edit if it addresses the problem. Identify what should improve and what should stay unchanged.
3. Approve the change, then inspect the saved content after Copilot applies and reads it back.
4. Review and separately approve a matched reevaluation. Keep the samples, quality checks, and repeats unchanged. Keep the model and inference strategy unchanged unless one of them is the variable you're testing.
5. Compare answers and scores sample by sample against the baseline. Decide whether to keep the change, restore the previous version, try another change, or stop.

If you change the measurement, such as the samples or quality checks, establish a new baseline before claiming improvement. Confirm comparison and restore support for your installed version before relying on those operations. After you keep or restore a version, confirm the saved state.

Other improvements are optional and have different effects:

| Option | Decision before proceeding |
| --- | --- |
| Instruction refinement | Review proposed instruction edits before saving them. Refinement is a service job, not model-weight training. |
| Inference strategy | Consider BestOfN or TreeSearch when answers vary. Review model eligibility and measured resource use; inference search isn't weight training. |
| Model-weight training | Consider model-weight training only when instruction changes stop helping. The CLI reference specifies at least 11 Training samples for model tuning, not for the initial baseline. Confirm the applicable counting scope and keep evaluation samples distinct. |

## Publish only after a separate decision

Publication isn't required to finish building and evaluating your agent or skill. If you choose to publish, review the current saved version, exact destination, and audience or scope. Then give separate publication approval. Inspect the actual service result. A successful publication doesn't by itself verify availability to the intended users.

A maker publishes an environment as a Microsoft 365 agent or an individual skill as a Microsoft 365 skill or Copilot Cowork plugin. Use the [Frontier Tuning CLI reference](https://ft-cli-docs.bluebeach-20303fe3.eastus2.azurecontainerapps.io/) for applicable service publication operations. [Use plugins with Copilot Cowork](/en-us/copilot/cowork/cowork-plugins) covers the generic Cowork lifecycle. Changing an inference model is a separate action, not publication.

## Understand approvals, usage, and data

Keep these decisions separate throughout the conversation:

- Approve command execution in the host.
- Accept proposed content and saved-state changes.
- Approve the scope of each service operation.
- Authorize access grants or connected-service access.
- Approve publication to a specific destination and scope.

There's no charge for Frontier Tuning during the private preview. Pricing details will be shared before it becomes more broadly available. This statement applies to the Frontier Tuning service, not GitHub Copilot host usage. See the [Frontier Tuning private-preview announcement](https://devblogs.microsoft.com/microsoft365dev/frontier-tuning-opens-to-more-customers-with-new-tools-for-your-teams/).

Saved environment artifacts let you resume work from the content saved in the service. That ability doesn't establish that chats, prompts, tool output, reports, or diagnostics are absent from host or service storage.

## Update or remove the plugin

Follow GitHub's [plugin maintenance guidance](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing), subject to your organization's plugin policy. To check and update the installed plugin:

1. Confirm the installed plugin name with `copilot plugin list`.
2. Update the plugin:

    ```bash
    copilot plugin update frontier-tuning
    ```
3. Start a new Copilot session after updating.

For removal, GitHub documents `copilot plugin uninstall NAME`. If the confirmed installed name is `frontier-tuning` and policy permits removal, the corresponding command is:

```bash
copilot plugin uninstall frontier-tuning
```

For the app route, use **Customize** &gt; **Plugins** to update or remove the plugin. Confirm that navigation for your supported app build.

## Check setup problems

Start with the symptom rather than a new installation or service job.

1. Ask Copilot to "diagnose my Frontier Tuning setup." Review its proposed checks and the smallest fix before approving changes.
2. If Copilot doesn't recognize the plugin, run `copilot plugin list`, check whether `frontier-tuning` is enabled, and start a new session.
3. If sign-in fails or expires, run `frontier-tuning auth login --interactive` yourself in your terminal, then check access again.

Check the version, authentication, and jobs first. Confirm the effects of those checks for the installed CLI build. Diagnostic commands aren't guaranteed to leave local files unchanged: the CLI reference describes automatic updates during normal commands.
