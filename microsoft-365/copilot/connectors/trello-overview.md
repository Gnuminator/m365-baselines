---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "AhvyP76u/kEZHU6QCJKx321ILZQ="
last_modified: Sat, 05 Dec 2026 08:29:47 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/trello-overview
sha256: fbe0362cf0c3f7848a6582ea9163fbdaf802a3980319ffd5f16594e680b94de7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Trello connector overview - Microsoft 365 Copilot connectors

The Trello Microsoft 365 Copilot connector enables your organization to index Trello cards so users can discover, access, and use Trello content directly within Microsoft 365 experiences. By integrating Trello with Microsoft 365 Copilot and Microsoft Search, users can find cards from designated Trello workspaces without leaving the apps they use every day, including Teams, Outlook, and SharePoint.

## Why use the Trello connector to index your data?

Organizations use Trello to collaborate, plan, and manage projects. Indexing Trello cards by using the Trello connector helps organizations:

- Surface Trello content in Microsoft 365 Copilot responses and Microsoft Search.
- Enable semantic search across indexed cards without duplicating content.
- Maintain Trello's permission model for secure access.
- Improve productivity by integrating Trello into daily workflows.
- Build custom workflows that combine Trello data with other enterprise systems.

Common use cases include:

- Finding cards stored in Trello within Microsoft 365 apps.
- Retrieving action items or planning artifacts stored on Trello cards.
- Combining Trello data with other indexed sources in custom agents or workflows.

## Build agents with the Trello connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365-copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that users can use to retrieve information from Trello:

- Summarize the content in the brainstorm for &lt;project&gt;.
- List all action items on the board for CY26 planning.

## Trello connector capabilities and limitations

The connector enables users to:

- Index public cards from Trello workspaces.
- Perform semantic search across Trello card content in Copilot and Microsoft Search.
- Discover relevant Trello content within Microsoft 365 experiences.
- Create workflows by using Trello data in Copilot Studio agents.
- Customize crawl frequency for indexed Trello data.

The connector has the following limitations:

- It doesn't index comments.
- Copilot returns only card URLs in search results and chat responses. Workspace or board URLs aren't supported.

## Data types indexed from Trello

The Trello connector indexes card-based content from Trello workspaces, including:

- Card titles
- Card descriptions
- Due dates
- Assigned members
- Board names
- Labels or tags
- Creation and last modified dates
- Card URLs

## Permissions model and access control

The connector preserves Trello’s permission model. Only users who have access to a card in Trello can see that card in Microsoft 365 Copilot and Microsoft Search.

Identity mapping uses Microsoft Entra ID. If the email address of a Trello user matches the user’s Microsoft Entra user principal name (UPN) or email, default mappings apply. Organizations can configure custom mappings if needed.
