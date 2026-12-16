---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-add-connectors
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3X5bmgsGLqmCzfKlTv7JrXkZC1U="
last_modified: Sat, 05 Dec 2026 12:00:45 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-add-connectors
sha256: a30ad937dc037221cc0f1b4d44599b1fa7b26a3aa62c9fe5432018b9901d04a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add and configure connectors in Frontier Tuning

As an agent creator, use this guide to configure a catalog connector in an existing Frontier Tuning environment. Check the connector's saved settings and inspect evidence from an authorized tool call before larger runs. Before you begin, check the CLI, environment access, and test-scenario requirements in Prerequisites.

The primary procedure uses a visible, non-instance, service-owned catalog mock in an approved test environment. Alternatively, you can use a real, non-instance catalog connector, which can require service sign-in. Direct custom MCP sources outside the catalog aren't part of this procedure. For tool types and stage behavior, see [Tools and connectors in Frontier Tuning](copilot-tuning-tools).

## Prerequisites

- Install a Frontier Tuning CLI version supported for your environment. Follow [Install and set up the Frontier Tuning CLI](copilot-tuning-set-up-cli) for installation and sign-in.
- Confirm that you have an approved existing test environment, its exact ID, and permission to configure its connectors with your intended account. For real connectors, also confirm permission to access the service data and perform the intended action.
- Select a visible, non-instance catalog connector and an existing skill, harmless query, and data that match its tools. For the primary procedure, confirm that the service-owned mock supports that scenario.
- Confirm authorization to use the selected data and tools, and agree on the scope of service operations before verification.

## Select and check the tuning environment

The connector commands in this guide don't include an environment flag. Select the intended environment in the same terminal session before running the commands. Don't create or import an environment just to select one.

1. Set the session default in PowerShell. Replace `<environment-id>` with the approved existing environment's exact ID. The CLI reference documents the `FRONTIER_TUNING_ENV_ID` default; setting it doesn't change a saved profile.

    ```powershell
    $env:FRONTIER_TUNING_ENV_ID = "<environment-id>"
    ```

    An explicit `-e` option overrides the session default. Check the assignment whenever you open another terminal or change environments. A configuration profile selects settings, not an identity. Don't change a shared profile without notifying other users when switching accounts.
2. Check the signed-in account and access to the selected environment with these commands from the CLI reference.

    ```console
    frontier-tuning auth whoami
    frontier-tuning auth check
    frontier-tuning auth probe
    ```

    `auth probe` verifies sign-in and selected-environment access. If the account is wrong, follow the CLI reference's interactive account-selection guidance in a terminal, then repeat the checks. If access or authentication fails, stop and ask the resource owner or administrator to resolve the failure. Don't copy or share tokens or credential caches.
3. Review the environment's existing reachable tools and the proposed query with its owner before enabling a connector. A mock selection or catalog label isn't a mock-only isolation boundary. If you can't establish a safe matching skill, query, and data context, stop before runtime testing.

## Add a catalog connector

Use the mock procedure unless a real connector and its test actions have separate authorization. Replace `<connector-id>` in each example with the exact identifier returned by discovery. Don't use a tool name, source prefix, or package-derived value.

1. **Find the connector.** List the catalog connectors visible to the selected environment.

    ```console
    frontier-tuning tools discover
    ```

    Visibility depends on tenant, environment, and shared access. `Available` doesn't mean enabled, even if the reported sign-in state is `connected`.
2. **Inspect the connector.** Check its category, required instance parameter, member tools, enabled settings, and reported sign-in state.

    ```console
    frontier-tuning tools get <connector-id>
    ```

    If the connector advertises an instance parameter, stop the generic enable procedure. Review Account for connector category differences for guidance on instance-managed connectors. When tools report optional `Mock` or `Live` kind metadata, inspect each tool. A connector can contain mixed kinds; if a tool's kind is omitted, its kind is unknown.

    A mock's tool details can be empty before you first enable it. Inspecting a previously saved mock can prepare its tools for use.
3. **Enable the connector.** Enable the selected non-instance connector only after confirming the approved scenario.

    ```console
    frontier-tuning tools enable <connector-id>
    ```

    Both the connector and the individual tool must be enabled for the agent to use the tool. Enabling a service-owned mock for the first time saves a package copy for the environment. Later enables reuse the copy when it matches the catalog version. If tool details were empty before enablement, check them again after enabling the connector.
4. **Sign in, if required.** Skip this step for the service-owned mock. If you're using a real connector, run the command only if the enabled connector reports a sign-in requirement. Then complete the displayed flow in your browser.

    ```console
    frontier-tuning tools connect <connector-id>
    ```

    Signing in to the service's website alone doesn't connect the connector. The command uses table output, doesn't enable the connector, and can report a request failure or timeout. If you're unsure whether the connection succeeded, inspect the connector's state before retrying.
5. **Check the connector.** Review the saved connector state.

    ```console
    frontier-tuning tools status <connector-id>
    ```

    Use `tools get` again to inspect member settings. Neither command tests whether tools can run. Status JSON reports `observedCallableCount` as `null` and `discoveryStatus` as `unverified`. A saved setting or `connected` sign-in state isn't proof of a successful tool call.

## Choose connector stages

Choose the connector's stages according to your authorized scenario. The two commands are **alternatives**, not a batch. Use the first to select inference and evaluation, or the second to select all three stages. Replace `<connector-id>` in the chosen command.

```console
# Use a connector only for inference and evaluation
frontier-tuning tools update <connector-id> --label Inference --label Evaluation

# Restore all three stages
frontier-tuning tools update <connector-id> --label Inference --label Evaluation --label Finetuning
```

1. Run only the alternative that matches your intended selection. Each update **replaces**, rather than appends to, the previous selection. Use `Finetuning` in command inputs and JSON, even when human-readable output displays `Tuning`.

    To exclude the catalog connector from all three stages instead, use `tools update <connector-id> --clear-labels` by itself. The command saves an explicit empty selection; it doesn't remove registration or restore defaults. If no selection is stored, the default is all three stages. An empty array or `none` means no labels are selected; an absent field doesn't mean empty.
2. Review the saved connector settings with `tools get` or `tools status`. Labels apply to the whole connector, including tools and instances, subject to catalog policy and enablement. An update doesn't change connector or member-tool enablement.

    Label support depends on the selected environment. If the service rejects or doesn't confirm the selection, inspect the saved settings before retrying. Configuring a previously unregistered connector can register it as enabled under normal environment behavior.
3. Allow time for saved settings to take effect. Wait five minutes after changing labels before starting a new training job in a separately approved workflow. Running jobs keep the connector settings they started with.

Connector labels don't restrict hosted mock bindings or built-in tools. Labels don't establish a mock-only environment or guarantee pairing between real and mock tools.

## Change an individual tool setting

You can optionally change individual tool settings for supported **Environment Connectors**, but not individual actions within built-in sources. Use the connector ID and the exact member ID from `tools[].id` in `tools get` JSON. Don't substitute a member name, source prefix, or direct custom MCP source ID.

The commands are **alternatives**: disable the selected tool or enable it. Don't run both as a sequence.

```console
frontier-tuning tools disable <connector-id> --tool-id <tool-id>
frontier-tuning tools enable <connector-id> --tool-id <tool-id>
```

1. Replace both placeholders and run only the intended action. Avoid concurrent edits to the same connector, which can overwrite another editor's changes.
2. Review the saved connector settings with `tools get` and confirm the selected tool's enabled setting. Other tools retain their settings. If the outcome is uncertain, inspect the settings before retrying.

Enabling a member tool doesn't enable a disabled connector. Don't use whole-connector enable or disable commands for instance-managed connectors.

## Verify tool behavior before larger runs

An authored-asset quality report isn't evidence of a successful tool call. Before running the quality check or test execution, confirm authorization, data handling, and the operation's scope with the environment owner. The quality check runs in the service, not locally. There's no charge for Frontier Tuning during the private preview. See the [Frontier Tuning private-preview announcement](https://devblogs.microsoft.com/microsoft365dev/frontier-tuning-opens-to-more-customers-with-new-tools-for-your-teams/).

1. With approval, run the authored-asset quality check using this command from the CLI reference.

    ```console
    frontier-tuning health quality check
    ```

    The quality check starts or joins a service run, waits, and reports scores, check judgments, and recommendations. Keep the accepted evaluation ID. Retrieve the same run with `health quality status <evaluation-id>` or `health quality result <evaluation-id>` if needed; don't repeatedly start checks.

    Pending, unavailable, partial, or degraded results aren't evidence of success. A quality score doesn't establish whether tools can run or validate real-to-mock behavior.
2. Reconfirm the reachable tools and approve one harmless query that fits the existing skill and selected tool's data. Use this execution command from the CLI reference, replacing the query placeholder with your approved input. No particular sample or template is guaranteed to support your query.

    Run the command in an interactive terminal. The command can pause for approval before returning. Inspect every pending tool name and argument; reject with `n` or Enter if uncertain. Don't use conversation grants (`t` or `a`) or pipe approval.

    ```console
    frontier-tuning executions run -q "<approved-harmless-query>" --wait
    ```

    The environment selects the skill; the execution command doesn't select one by ID. Retain the execution and conversation IDs. If you're unsure whether submission succeeded, inspect execution history before starting another run. If a local wait times out, inspect the same execution; a timeout doesn't cancel the server run.
3. If permission is requested, inspect every pending tool name and argument before deciding. Reject with `n` or Enter if uncertain. `y` approves only the pending tools for this execution. Conversation grants (`t` or `a`) can suppress later prompts; don't use them for this bounded test or pipe approval into the command.

    Approval prompts are conditional, not guaranteed for every action. JSON or redirected input can leave approval pending without a decision. Use this read command to inspect complete details of pending tools before making an interactive decision.

    ```console
    frontier-tuning executions get <execution-id> -o json
    ```
4. Inspect the actual execution trace and result for the intended tool call. Compare the complete tool name, including any returned source prefix, its arguments, and its result with the approved test. A completed chat reply alone doesn't prove that the target skill or tool ran.

    Retrieve status and results with `executions get <execution-id>`. If the execution failed, follow the CLI reference's separate `executions diagnostics <execution-id>` guidance. A missing diagnostic document isn't proof of success. If evidence of the selected tool call is missing, stop rather than conclude that the connector is ready.
5. Record unresolved failures before considering larger runs. For access errors, check account and resource access. For throttling or service failures, retain the service guidance and transaction ID; don't repeatedly retry writes. Redact sensitive arguments, prompts, account details, and responses from support reports, and never include tokens or caches.

A small evaluation requires separate authorization. Use the [tuning process](copilot-tuning-process#evaluate-before-and-after-tuning) to plan the evaluation, rather than adding an evaluation or training run to connector setup.

## Account for connector category differences

The table explains when the generic procedure doesn't apply. It doesn't provide procedures for provisioning instances or registering custom sources.

| Category | Configuration boundary |
| --- | --- |
| Instance-managed connector. | Inspect the advertised parameter name and description with `tools get`. For Dataverse, `orgName` is the organization subdomain, not a URL; don't assume other connectors use that parameter. The first instance enables the connector, and removing the last disables it. Whole-connector enable and disable toggles aren't supported. Use the CLI reference's **tools instances** guidance for a separately approved procedure. |
| Direct custom MCP source outside the catalog. | It doesn't appear in `tools discover` or `tools get`. For an already configured source, inspect execution traces and host logs, not a guessed connector ID. |
| Already configured custom host. | Confirm service-side reachability, the configured authentication audience, and tenant authorization. Check expected behavior after restarts and under the planned load from users and sessions. Don't disable authentication to work around a failure. Confirm that a harmless request reaches a host you control and returns the expected result. |

## Disable or remove a connector

Cleanup is optional. Before removal, confirm the selected environment, exact connector ID, and any dependent instances with the owner. Deletion removes the environment's connector registration, settings, and all its instances. If you want to keep registration, use `tools disable <connector-id>` where whole-connector toggles are supported.

For a mock, disabling keeps the saved package and settings. Deletion doesn't erase the saved package or confirm test-data erasure or reset. Environment export/import isn't a complete connector backup: connector definitions, credentials, tool settings, and instances aren't copied.

Use this command to remove the connector registration only after confirming the environment and connector ID:

```console
frontier-tuning tools delete <connector-id>
```

1. If removal is authorized, recheck the session environment and connector details. Run `frontier-tuning tools delete <connector-id>` in an interactive terminal and review the confirmation. Don't bypass confirmation or use unattended deletion.
2. Inspect the catalog and, if applicable, remaining instance records in the same environment. Removal can take several minutes. If the result is ambiguous, inspect before retrying; don't assume the write failed or delete again to clear a lifecycle conflict.
