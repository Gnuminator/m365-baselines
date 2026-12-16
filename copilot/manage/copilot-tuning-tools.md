---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-tools
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0oE0zNGYTplKNJ5XK6F6Xa0afG0="
last_modified: Fri, 04 Dec 2026 04:21:36 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-tools
sha256: 45effb5f101a53091530ecbdc852eb58de51ec012f002a4e6748c91f9c7e4b45
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tools and connectors in Frontier Tuning

A tool in Frontier Tuning is an action an agent can take in a tuning environment. Examples include searching mail, reading a SharePoint file, or looking up an issue. A connector groups tools for a service. You add, connect, and configure tools one connector at a time.

As an agent creator, consider the data tools use and the changes they can make. Tool behavior also varies across inference, evaluation, and training.

## Why tool choice matters

A tuning environment uses tools in three stages:

| Stage | What happens |
| --- | --- |
| Inference | The agent or tuned model handles requests, for example in chat. |
| Evaluation | The agent completes sample tasks, and responses are assessed against your evaluation criteria. |
| Training | The model calls tools as it learns to complete your tasks. |

The model learns to work with the tools it encounters during training, including their names, inputs, results, and errors. If tool details differ during inference, model behavior can change.

Training can also call tools far more often than inference. When you choose a connector, consider service capacity and the effect of changes the tools make.

## Real, virtualized, and mock tools

The tool type determines whether calls use real services and how writes behave:

| Tool type | Data and behavior |
| --- | --- |
| Real tool | Calls the actual service and uses its data, for example Outlook Mail or SharePoint. |
| Virtualized tool | Reads real service data, but intercepts writes during evaluation and training. Reads after an intercepted write return the updated data. The result might differ from what the real service would return. |
| Mock tool | Uses its own Microsoft-provided data instead of calling your services or using your data. |

A read operation retrieves information. A write operation creates, changes, or deletes something, such as sending a message or updating a record.

## Choose tools for each stage

Use real tools at inference for your business scenario. For evaluation and training, consider service capacity, your privacy requirements for using the data, and the side effects of operations. For example, reading a message might mark it as read.

Tool behavior differs by stage. The table describes that behavior, not which connectors are supported.

| Tool behavior | Inference | Evaluation and training |
| --- | --- | --- |
| Real tools with virtualization support | Calls the real service, including write operations. | Reads real data and intercepts supported writes. |
| Real tools restricted to read-only evaluation and training | Calls the real service, including write operations. | Runs tools marked as read-only. Calls to write tools, including tools without the read-only marking, fail. |
| Microsoft-provided mock tools | Supported. To use a mock connector at inference, include the `Inference` stage in its labels. | Uses supplied mock data for the sample scenario. Mock connectors never touch your services or your data. Choose mocks that mirror the connectors you'll use at inference, with the same tool names and inputs. |

Mock connectors use sample data, not your data, so write samples and evaluation criteria that fit the sample data.

## Connector connection lifecycle

Discovery, connector and tool enablement, authorization, stage selection, and runtime verification serve different purposes:

| Activity | Purpose |
| --- | --- |
| Discover a connector | Identify connectors available to your tenant, environment, and shared access. |
| Enable a connector | Enable its tools for use, subject to individual tool settings and catalog policy. |
| Enable an individual tool | Change one tool's setting in a supported Environment Connector. Both the connector and the tool must be enabled. |
| Authorize a connection | Connect to the service when the connector requires sign-in. Signing in to the service's website alone doesn't connect the connector. |
| Check the connector | Review saved enablement, sign-in state, tools, and stage labels. Saved settings and reported sign-in state aren't evidence of a successful tool call. |
| Choose stages | Select connector-wide labels: `Inference`, `Evaluation`, and `Finetuning`. |
| Verify a tool call | Inspect the selected tool's execution trace and result, not just a completed chat response. |

In the current v1 CLI, a label update replaces the previous selection. Real connectors start with all three stages. Mock connectors start with `Evaluation` and `Finetuning`. An explicitly empty selection excludes the catalog connector from all three stages. Saved updates don't necessarily take effect immediately. Wait five minutes before starting a new training job. Running jobs keep the connector settings they started with.

When a connection flow provides a sign-in link, open it in your regular browser and authorize access there.

Direct custom MCP sources outside the connector catalog don't appear in catalog discovery or connector details in the current v1 CLI. For an already configured custom host, check service reachability, authentication, and behavior after restarts and under expected load. Execution traces and host logs provide evidence of its tool calls.

## Mock tools and sample environments

Microsoft provides mock connectors with their own data. In the current v1 CLI, service-owned catalog mocks use the same discovery, inspection, and enablement commands as other catalog connectors. Mock connectors don't require sign-in to a real service.

The first enable saves a mock package for the environment. Disabling keeps the saved package and settings; deleting removes the environment's registration and settings, not the saved package. Deleting a registration isn't confirmation that test data was erased or the mock was reset.

A sample tuning environment can include skills, evaluation criteria, samples, and mock data for a scenario. Its contents depend on the template you choose. To explore the workflow, see [Try Frontier Tuning with a sample tuning environment](copilot-tuning-sample-rle).

## Check readiness and start small

Before evaluation or training, review these conditions:

- The selected tools and data fit the tasks and evaluation criteria.
- The service can handle the expected tool-call load.
- Using real service data meets your privacy requirements.
- Read and write operations have the expected side effects for the selected stage.

Saved settings and a `connected` sign-in state don't prove that a tool can run. The current v1 quality check scores authored assets and starts or joins a service run. Its report doesn't prove that a selected tool can run successfully, and the CLI doesn't estimate the quality check's cost. Before larger runs, run an authorized, harmless short execution and inspect the intended tool's trace and result.

Start with a small evaluation and inspect the results for failed tool calls before running larger evaluations or training. Throttling and timeouts can affect evaluation scores and what the model learns.

## Limitations

Connector settings and mock-data restrictions apply at different levels:

- Stage labels apply to the whole catalog connector, including its tools and instances, subject to catalog policy and enablement.
- The current v1 CLI supports individual tool toggles for supported Environment Connectors, not individual actions within built-in sources. Enabling a tool doesn't enable a disabled connector.
- Whole-connector toggles aren't supported for connectors managed through instance configuration.
- The current v1 CLI doesn't provide custom mock authoring or generation.
