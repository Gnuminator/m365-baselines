---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wRyJBDjfWHq96jVjdnY/my3VYtY="
last_modified: Sat, 05 Dec 2026 08:29:45 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/shortcut-story-overview
sha256: afaabf2e00ea17ed448c7eb6bdf7184a0a90ce410517c3125dbe8500d2cf774b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Shortcut Story connector overview - Microsoft 365 Copilot connectors

The Shortcut Story Microsoft 365 Copilot connector empowers your organization to index and search Shortcut stories across your enterprise. After you configure and deploy the connector, it automatically crawls Shortcut stories, making them easily discoverable through Microsoft 365 Copilot and any Microsoft Search client.

## Why use the Shortcut Story connector to index your data?

Organizations use the Shortcut Story connector to:

- Enable enterprise-wide search and discovery of Shortcut stories.
- Integrate Shortcut story data into Copilot and Microsoft Search experiences.
- Support workflows and plugins built in Microsoft Copilot Studio.
- Enhance semantic search capabilities for Shortcut content.

Common use cases include:

- Project management teams surfacing Shortcut stories for status updates.
- Engineering teams retrieving story details for sprint planning.
- Support teams accessing Shortcut stories for troubleshooting and knowledge sharing.

## Build agents with the Shortcut Story connector

Developers can use the Shortcut Story connector as a knowledge source in declarative agents built with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

Agent builders can use the following prompts to help users retrieve information from Shortcut stories by department or role:

| Department | Example prompt |
| --- | --- |
| Project Management | Show all Shortcut stories assigned to my team this month. |
| Engineering | List stories with the 'Blocked' label in the current sprint. |
| Support | Find Shortcut stories updated in the last week for product X. |

## Shortcut Story connector capabilities and limitations

The Shortcut Story connector enables users to:

- Index stories from your Shortcut workspace.
- Customize crawl frequency for story updates.
- Create workflows using this connection and plugins from Microsoft Copilot Studio.
- Use semantic search in Microsoft 365 Copilot to find relevant Shortcut content.

The connector has the following limitations:

- Only stories from the most recent two-year period are crawled.
- Comments and customized fields in Shortcut are not indexed.

## Data types indexed from Shortcut

The connector indexes the following Shortcut story properties:

- Blocked
- CreatedBy
- CreatedOn
- Description
- DueDate
- EpicId
- EpicName
- Estimate
- Id
- IterationId
- IterationName
- Labels
- Name
- Owners
- StoryType
- TeamName
- Url
- UpdatedBy
- UpdatedOn
- Workspace

The connector doesn't index comments or customized fields.

## Permissions model and access control

Access to indexed Shortcut stories is controlled as follows:

- Only users with access to content in the Shortcut data source can view indexed stories.
- Data source identities are mapped using Microsoft Entra IDs.
- Admins can configure access permissions and map identities during connector setup.
