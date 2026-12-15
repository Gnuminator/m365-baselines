---
source: https://learn.microsoft.com/sharepoint/agent-access-heatmap-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dUXazc1SguE1L8BZoFFGht5BYpI="
last_modified: Fri, 04 Dec 2026 19:27:01 GMT
learn_updated_at: 2026-11-17T16:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/agent-access-heatmap-overview
sha256: 0ec56896473f9c51330ce720885c8eb3e44aefe6fb88eeb84920fcf707468338
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent access heatmap overview (preview) - SharePoint in Microsoft 365

Important

The agent access heatmap is in preview. Features and terminology described in this article might change before general availability.

An agent is only as useful, and as risky, as the content it can reach. As agents become part of everyday work, you need a clear picture of which content they use, so you can keep useful access in place, govern the rest, and scale agents with confidence.

The agent access heatmap gives you that picture. It's a content-first view of agent activity across your Microsoft 365 content, available in the new [Agent governance](agent-governance-overview) node in the SharePoint admin center. For a period you choose, the heatmap shows which SharePoint sites, OneDrive accounts, and Teams-connected sites agents accessed, which business group owns that content, how sensitive it is, and whether agents only read it or also create and update it. From there, you can drill into a specific site, see which agents use it, and act without leaving the report.

Note

The business group and sensitivity views rely on two features that not every organization uses: business groups (departments) in catalog management and sensitivity labels applied to sites. Organizations that use both get the full heatmap experience. If your organization uses only one, the heatmap shows the view for that one.

## Questions the heatmap helps you answer

Admins tend to start with the same four questions. The heatmap is organized so that each one has a direct answer.

| **Question** | **Where the heatmap answers it** |
| --- | --- |
| Which content are agents using? | The dashboard and the heatmap show which SharePoint sites, OneDrive accounts, and Teams-connected sites agents accessed, and which kinds of agents accessed them. |
| Whose content is it? | The business group view groups activity by the business group that owns the content. The site view shows who owns each site. |
| How sensitive is it? | The sensitivity view groups activity by the sensitivity label applied to each site. |
| Do agents only read it, or also update it? | Actions show the operations agents performed, such as reading, modifying, or uploading files. |

## How the heatmap fits with Microsoft Agent 365

Microsoft Agent 365 is the control plane for agents. It helps you observe, govern, and secure the agents in your organization. The Agent 365 registry tells you which agents you have. The agent access heatmap tells you what content those agents use. Together, they give you an agent-first view and a content-first view of the same activity. You can open the heatmap from the Agent 365 experience or directly from the SharePoint admin center.

The heatmap is one part of [agent governance](agent-governance-overview) in the SharePoint admin center:

| **Capability** | **What it helps you do** |
| --- | --- |
| Overview | Get a summary of agent activity across your content and go to the reports and settings you need. |
| Agent access heatmap | Find where agents access your content, broken down by agent platform, business group, sensitivity, and action. |
| Settings | Set content guardrails once, on an agent blueprint, so every agent created from that blueprint follows them, including agents created in the future. |

A common pattern is to observe activity with the heatmap, act on a specific site when a finding calls for it, and then set content guardrails so the same intent applies to every agent in scope. Learn more in [View agent activity in the agent governance overview](agent-governance-overview).

## Key concepts

These are the main ideas behind the heatmap. Learn more about report contents and how to work with reports in Generate a report and explore the agent access heatmap.

| **Concept** | **What it means** |
| --- | --- |
| Report | A snapshot of agent activity across your Microsoft 365 content for a period you choose. Everything you see in the heatmap comes from a report. Each report reflects your organization's settings at the time it was generated, so you generate a new report to see how activity changes. |
| Dashboard | Where you explore a report. It summarizes agent activity across your content and contains the heatmap. |
| Heatmap | A grid with agent platforms as rows and business groups or sensitivity labels as columns. Each cell shows how many sites, OneDrive accounts, and Teams-connected sites agents from that platform accessed. Darker cells mean more. |
| Agent platform | The kind of agent, such as Copilot Studio agents, agents in SharePoint, or third-party agents. |
| Views | The business group view shows whose content agents use, based on departments in catalog management. The sensitivity view shows how sensitive that content is, based on the sensitivity labels applied to sites. |
| Actions | What agents did with the content, such as reading, modifying, or uploading files. |
| Site view | A single site, with its owner, the agents that use it, and what they did there. |
| Governance actions | Actions you can take on a site directly from the heatmap, such as restricting content discovery or restricting site access. |
| Detailed report | A download of the full data behind a report, for analysis outside the SharePoint admin center. |

## Basic scenarios

The following scenarios are a good place to start. Each one takes a few selections from the dashboard.

| **Scenario** | **Where to look** | **Typical next step** |
| --- | --- | --- |
| Find the content agents use most | The dashboard summary, and the heatmap cells with the most resources. | Drill into a site to see which agents use it and what they do there. |
| Find out whose content agents use | Business group view. | Bring that group's site owners into the review. |
| Check whether agents use your most sensitive content | Sensitivity view, filtered to your highest labels. | Review the sites and agents with the site owners. Restrict content discovery or site access where agent use isn't expected. |
| See whether agents only read content or also update it | Actions for each site, in the details pane and the site view. | Confirm with the site owner whether that activity is expected. |
| Confirm that activity matches what you expect | Rows for agents you expect to be active, such as broadly deployed Copilot agents. | If it matches, no action is needed. Generate reports regularly to see how activity changes. |

Learn more about generating and exploring reports in Generate a report and explore the agent access heatmap.

## Prerequisites

Before you start using the heatmap report, make sure you have:

- Microsoft Agent 365 or Microsoft 365 E7 license. For licensing questions, see [Microsoft Product Terms](https://go.microsoft.com/fwlink/?linkid=2309718) or contact your Microsoft account representative.
- The [SharePoint Administrator role](sharepoint-admin-role) or the AI Administrator role.

## Get started

You can generate your first heatmap report within a few hours. The steps are:

1. For the full heatmap experience, apply sensitivity labels to your sites and set up business groups in catalog management.
2. In the SharePoint admin center, expand **Agent governance**, select **Agent access heatmap**, and turn on data collection if it isn't already on.
3. After data is available, generate a report for the reporting period you want, and then open it to explore the heatmap.

Learn more about each step in Generate a report and explore the agent access heatmap.

## What the heatmap covers

The heatmap shows agent activity on SharePoint sites, OneDrive accounts, and Teams-connected sites. It includes declarative agents, Agent 365 agents, and Microsoft and third-party agents registered in Microsoft Entra ID.

Keep these points in mind as you use it:

- The heatmap reports on a period you choose. It isn't real-time monitoring.
- The heatmap is a governance visibility tool. It doesn't replace audit log analysis, per-file diagnostics, or security investigations, and it doesn't show end-user identities.
- If you use the agent access insights report under **Reports** &gt; **Agent insights**, that report remains available. The heatmap, the business group and sensitivity views, and actions are available in **Agent governance**.

## Related information

- [Agent governance in SharePoint and OneDrive overview](agent-governance-overview)
- [Monitor agent access to SharePoint and OneDrive](insights-on-agent-access)
- [Catalog management in SharePoint Advanced Management](catalog-management)
- [Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites](/en-us/purview/sensitivity-labels-teams-groups-sites)
- [Microsoft Agent 365 documentation](/en-us/microsoft-agent-365/)
