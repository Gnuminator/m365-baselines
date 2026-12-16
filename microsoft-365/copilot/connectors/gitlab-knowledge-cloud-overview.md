---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "U6O1KLShHO0gTXQufq6hs31ksqo="
last_modified: Sat, 05 Dec 2026 08:29:29 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-overview
sha256: 8560b231595737857d9b2ea16ee2d269a704fde185b87cb280851473ba709d69
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# GitLab Knowledge Cloud connector overview - Microsoft 365 Copilot connectors

The GitLab Knowledge Cloud Microsoft 365 Copilot connector indexes documentation and knowledge artifacts stored in GitLab projects on GitLab.com. These assets typically include project wikis, readme files, architecture and design documents, onboarding guides, runbooks, and other Markdown‑based knowledge used to document processes, systems, and best practices. These artifacts capture institutional knowledge and provide long‑term reference for engineering, operations, and cross‑functional teams.

## Why use the GitLab Knowledge Cloud connector to index your data?

The GitLab Knowledge Cloud connector enables organizations to index GitLab‑hosted documentation and make it available in Microsoft 365 Copilot and Microsoft Search. This indexing allows users to discover, summarize, and reuse engineering and operational knowledge directly within their Microsoft 365 workflows.

Common scenarios include:

- **Developer productivity:** Enable developers to quickly find architecture decisions, API documentation, and contribution guidelines from GitLab without leaving Teams or Copilot.
- **Onboarding and enablement:** Help new engineers or support staff discover onboarding guides, runbooks, and team standards stored in GitLab.
- **Operational excellence:** Allow site reliability engineering (SRE) and IT teams to retrieve troubleshooting guides, incident runbooks, and postmortem documentation during live investigations.
- **Project and technical alignment:** Support engineering leads and architects by summarizing design documents and technical proposals across multiple GitLab projects.
- **Enterprise knowledge discovery:** Make GitLab‑hosted documentation discoverable through Microsoft Search for improved cross‑team and cross‑function collaboration.

## Build agents with the GitLab Knowledge Cloud connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that agent builders can use to help their users retrieve information from GitLab Knowledge Cloud.

| Role | Example prompt |
| --- | --- |
| Developer | Find GitLab documentation that explains the authentication flow for our API. |
| Project manager | Summarize GitLab wiki pages related to the current project's architecture and scope. |
| Support agent | Look up GitLab runbooks related to handling API timeout issues and summarize the recommended steps. |
| Engineering manager | Give me a summary of design documents in GitLab related to the new billing platform. |
| SRE/Ops | Find GitLab documentation related to production incident response and outage recovery procedures. |

## GitLab Knowledge Cloud connector capabilities and limitations

The GitLab Knowledge Cloud connector enables users to:

- Retrieve GitLab knowledge assets such as wikis, README files, design documents, and runbooks through natural‑language queries in Copilot.
- Discover and summarize authoritative engineering and operational documentation preserved in GitLab repositories.
- Surface project‑owned knowledge in Microsoft Search for cross‑team collaboration.

The connector has the following limitations:

- Indexing speed varies based on item volume and GitLab rate‑limiting constraints.
- Full crawl and incremental crawl intervals depend on GitLab API availability and organizational settings.

## Data types indexed from GitLab Knowledge Cloud

The connector indexes Markdown‑based knowledge artifacts stored in GitLab projects, including:

- Wiki pages
- README files
- Architecture and design documents
- Onboarding guides
- Runbooks and operational documentation

Indexed content is surfaced in Microsoft 365 Copilot responses and Microsoft Search results, enabling summarization, reasoning, and retrieval across all connected GitLab knowledge.

## Permissions model and access control

To ensure correct access control, GitLab user identities can be mapped to Microsoft Entra ID using:

- Email
- Login
- Name
- Regex transformations, when required

Visibility options include:

- **Only people with access to this data source** (default)
- **Everyone**

Mapped permissions ensure that only users with matching entitlement in GitLab can access the corresponding indexed knowledge in Copilot.
