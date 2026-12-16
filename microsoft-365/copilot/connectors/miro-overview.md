---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "eenkK9H4sSqNgOidTVBjIhXVqZU="
last_modified: Sat, 05 Dec 2026 05:11:46 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/miro-overview
sha256: 4f90aa33902d6ecb7b21219788138432d7341e9cfe2460c205d57b64ae24a8e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Miro connector overview - Microsoft 365 Copilot connectors

The Miro Microsoft 365 Copilot connector allows your organization to index Miro boards so users can discover, access, and use Miro content directly within Microsoft 365 experiences. By integrating Miro with Microsoft 365 Copilot and Microsoft Search, users can find boards from designated Miro teams without leaving the apps they use every day, including Teams, Outlook, and SharePoint. The connector preserves Miro permissions, supports secure access, and makes Miro knowledge available in Copilot responses and search results.

## Why use the Miro connector to index your data?

Organizations use Miro to collaborate, brainstorm, plan projects, and capture team knowledge. Indexing Miro boards with the Miro connector helps organizations:

- Surface Miro content in Microsoft 365 Copilot responses and Microsoft Search.
- Enable semantic search across indexed boards without duplicating content.
- Maintain Miro's permission model for secure access.
- Improve productivity by integrating Miro into daily workflows.
- Build custom workflows that combine Miro data with other enterprise systems.

Common use cases include:

- Find team boards stored in Miro from within Microsoft 365 apps.
- Retrieve action items or planning artifacts stored on Miro boards.
- Combine Miro data with other indexed sources in custom agents or workflows.

## Build agents with the Miro connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that agent builders can use to help their users retrieve information from Miro:

- Summarize the content in the board for &lt;project&gt;.
- List all action items on the board for CY26 planning.

## Miro connector capabilities and limitations

The Miro connector enables users to:

- List boards available to the user in a given Miro team.
- Fetch board metadata and textual content.
- List team members for identity and permissions mapping.
- Customize crawl frequency for full refresh.
- Use Miro content in Microsoft Copilot Studio workflows.
- Perform semantic search across supported Miro board content.

The Miro connector has the following limitations:

- Only content within sticky notes, shapes, frames, text, and embedded documents on a board is indexed.
- Comments and replies aren't indexed.
- Objects outside supported item types aren't included.

## Data types indexed from Miro

The connector indexes Miro board content and metadata, including textual elements, shapes, sticky notes, and frames. Indexed content is available to Copilot and Microsoft Search. The content is filtered according to Miro's permission model so that users only see content they have access to.

## Permissions model and access control

The connector preserves Miro’s permission model. Only users who have access to a board in Miro can see that board in Microsoft 365 Copilot and Microsoft Search.

Identity mapping uses Microsoft Entra ID. If the email address of a Miro user matches the user’s Microsoft Entra user principal name (UPN) or email, default mappings apply. Organizations can configure custom mappings if needed.
