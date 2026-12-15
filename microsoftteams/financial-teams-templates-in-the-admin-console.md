---
source: https://learn.microsoft.com/microsoftteams/financial-teams-templates-in-the-admin-console
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VPfF0XkaeiH+fLxLWCma4R5UYeo="
last_modified: Wed, 09 Dec 2026 13:20:27 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/financial-teams-templates-in-the-admin-console
sha256: c8d030d069b75bd6d6da050f061b31ac21bc9e3a6263d159cc0bc003caa75e37
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use financial team templates - Microsoft Teams

Team templates in Microsoft Teams allow you to quickly and easily create teams by providing a predefined team structure of settings, channels, and preinstalled apps.

For financial services organizations, team templates can be especially powerful, as they help you to quickly deploy consistent teams across your organization. Templates also help staff to get oriented with how to effectively use Teams.

Teams includes templates designed for financial services organizations. Use these prebuilt templates to quickly create teams for staff to communicate and collaborate. In this article, we introduce you to each of these templates and recommend how to use them.

How you manage and work with team templates depends on whether you're an admin or developer.

| If you're: | Then, you: |
| --- | --- |
| An admin or IT pro | Manage team templates in the Teams admin center. View team templates and apply templates policies to control which templates your staff can use in Teams for creating teams. |
| A developer | Use Microsoft Graph to create teams from team templates. |

## Manage team templates in the Teams admin center

As an admin, you can manage team templates in the Microsoft Teams admin center. Here, you can view details about each template. You can also [create and assign templates policies](templates-policies) to your staff to control which templates they see in Teams for [creating teams](https://support.microsoft.com/office/create-a-team-with-team-templates-702a2977-e662-4038-bef5-bdf8ee47b17b).

To learn more about team templates in general, see [Get started with team templates in the Teams admin center](get-started-with-teams-templates-in-the-admin-console).

We currently offer the following prebuilt team templates for financial services organizations. To view them, in the left navigation of the Teams admin center, go to **Teams** &gt; **Team templates**.

### Bank Branch

Centralize collaboration for your bank branch employees across huddles, customer meetings, business processes such as mortgage collaboration, and keep everyone in the loop with announcements and kudos.

| Template type | TemplateId | Properties that come with this template |
| --- | --- | --- |
| Bank Branch | `com.microsoft.teams.template.CollaborateWithinABankBranch` | Channels: <br>- General<br>- Announcements<br>- Huddles<br>- Customer Meetings<br>- Approvals Request<br>- Coaching<br>- Skills Development<br>- Loan Processing<br>- Customer Complaints<br>- Kudos<br>- Fun Stuff<br>- Compliance<br><br>Apps:<br>- Approvals<br>- Bulletins<br>- Channel calendar<br>- Employee ideas<br>- Issue reporting<br>- Praise<br>- Shifts<br>- Wiki |

## Use team templates with Microsoft Graph

Developers can use Microsoft Graph to create teams from prebuilt team templates. To learn more about using team templates with Microsoft Graph, see [Get started with team templates using Microsoft Graph](get-started-with-teams-templates), [Microsoft Teams API overview](/en-us/graph/teams-concept-overview?view=graph-rest-1.0&amp;preserve-view=true), and [teamsTemplate resource type](/en-us/graph/api/resources/teamstemplate?view=graph-rest-1.0&amp;preserve-view=true).

### Bank Branch

Centralize collaboration for your bank branch employees across huddles, customer meetings, business processes such as mortgage collaboration, and keep everyone in the loop with announcements and kudos.

| Template type | TemplateId | Template channels |
| --- | --- | --- |
| Bank Branch | `https://graph.microsoft.com/beta/teamsTemplates('CollaborateWithinABankBranch')` | General Announcements Huddles Customer Meetings Approvals Request Coaching Skills Development Loan Processing Customer Complaints Kudos Fun Stuff Compliance |

Note

For more team templates that apply to financial services organizations, see [Team templates built in Microsoft Graph for small and medium businesses](smb-templates).
