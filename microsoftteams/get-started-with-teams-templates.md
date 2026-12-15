---
source: https://learn.microsoft.com/microsoftteams/get-started-with-teams-templates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "psY+2CUrIhBwriN3mjhDXkiYAj0="
last_modified: Wed, 09 Dec 2026 13:20:27 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/get-started-with-teams-templates
sha256: e8b33601a0e34c36117459210da793a112d56f969938a02e96251d95e184c92c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started with team templates using Microsoft Graph - Microsoft Teams

Note

Team templates don't support creating private channels. Private channel creation isn't included in template definitions.

A team template in Microsoft Teams is a definition of a team's structure designed around a business need or project. With team templates, you can quickly and easily create rich collaboration spaces with predefined settings, channels, and apps. Team templates can help you to deploy consistent teams across your organization.

With Microsoft Graph, you can [create your own templates](/en-us/graph/api/resources/teamtemplate?view=graph-rest-beta&amp;preserve-view=true) or use the prebuilt team templates that are included with Teams to create teams. In this article, you'll learn about the properties that can be defined in templates and the prebuilt templates that are available only with Microsoft Graph.

This article is for you if you're:

- Responsible for planning, deploying, and managing multiple teams across your organization.
- A developer wanting to programmatically create a team with predefined channels and apps.

## Team template capabilities

Most properties in a team are included and supported by templates. But there are a few properties and features that aren't currently supported. Here's a quick summary of what's included and what's not included in team templates.

| Team properties supported by team templates | Team properties not yet supported by team templates |
| --- | --- |
| Template type | Team membership |
| Team name | Team picture |
| Team description | Channel settings |
| Add channels | Pin tabs |
| Show channel by default | Files and content |
| Add apps | Team settings (for example, member, guest, @ mentions) |

## Prebuilt templates

Prebuilt team templates are templates that we created for specific industries. Here are the prebuilt templates available only with Microsoft Graph.

| Template type | TemplateId | Properties that come with this template |
| --- | --- | --- |
| Standard | `https://graph.microsoft.com/v1.0/` `teamsTemplates('standard')` | No extra apps and properties |
| Education - Class Team | `https://graph.microsoft.com/v1.0/` `teamsTemplates('educationClass')` | Apps:<br>- OneNote Class Notebook (pinned to the **General** tab)<br>- Assignments app (pinned to the **General** tab)<br><br> Team properties:<br>- Team visibility set to **HiddenMembership** (can't be overridden) |
| Education - Staff Team | `https://graph.microsoft.com/v1.0/` `teamsTemplates('educationStaff')` | Apps:<br>- OneNote Staff Notebook (pinned to the **General** tab) |
| Education -PLC team | `https://graph.microsoft.com/v1.0/` `teamsTemplates('educationProfessionalLearningCommunity')` | Apps:<br>- OneNote PLC Notebook (pinned to the **General** tab) |

Note

For a list of prebuilt templates that you can use in the Teams client and with Microsoft Graph, see [Get started with team templates in the Teams admin center](get-started-with-teams-templates-in-the-admin-console).
