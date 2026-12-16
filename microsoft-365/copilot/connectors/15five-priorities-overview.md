---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hekBGehOY9GnIs8awXvk/vco9cE="
last_modified: Sat, 05 Dec 2026 08:29:07 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/15five-priorities-overview
sha256: 179377211dcab7d0f21e43f80c3815e23fbf122fed50d36a2f2630b4e496efd9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# 15Five Priorities connector overview - Microsoft 365 Copilot connectors

The 15Five Priorities Microsoft 365 Copilot connector enables your organization to index 15Five priority data so the data surfaces in Microsoft 365 Copilot and Microsoft Search experiences.

## Why use the 15Five Priorities connector

The 15Five Priorities Microsoft 365 Copilot connector enables your organization to index 15Five priority data so the data surfaces in Microsoft 365 Copilot and Microsoft Search experiences.

Organizations can use this connector to support the following scenarios:

- Enable users to discover employee priorities by using semantic search in Microsoft 365 Copilot.
- Surface priority status and ownership information in Microsoft Search results.
- Create workflows that use priority data by integrating with Microsoft Copilot Studio plugins.

## Build agents with the 15Five Priorities connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that users can use to retrieve information from 15Five Priorities:

| Department | Example prompt |
| --- | --- |
| Dynamics 365 Human Resources | What priorities has my team submitted? |
| Management | Show the current status of priorities for my direct reports. |
| Leadership | Summarize employee priorities across my organization. |

## 15Five Priorities connector capabilities and limitations

This connector enables users to:

- Access 15Five priorities by using semantic search.
- Retrieve priority descriptions and status information in Copilot responses.
- Use indexed priority data in workflows created with Microsoft Copilot Studio plugins.

This connector has the following limitation:

- Only the employee and their direct manager can access the priority data by using Microsoft 365 Copilot and Microsoft Search.

## Data types indexed from 15Five Priorities

The following properties are indexed from the 15Five Priorities data source.

| Source property | Label | Description |
| --- | --- | --- |
| Text | Not applicable | Description of the priority. |
| Status | Not applicable | Status of the priority. |
| UserEmail | Not applicable | Email of the priority submitter. |
| ManagerEmail | Not applicable | Email of the manager of the submitter. |
| CreateTime | createdDateTime | The time at which the priority was created. |
| UpdateTime | lastModifiedDateTime | The last time the priority was modified. |

## Permissions model and access control

The source system determines access permissions for indexed priority data. You can choose whether indexed data is visible to everyone in the organization or only to users who have access to the data source.
