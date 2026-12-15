---
source: https://learn.microsoft.com/microsoftteams/expand-teams-across-your-org/healthcare/healthcare-templates-admin-console
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "p5TyweRhLh1pVYoJgVLMczSBvps="
last_modified: Wed, 09 Dec 2026 13:20:27 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/expand-teams-across-your-org/healthcare/healthcare-templates-admin-console
sha256: a1e76a0d9f94ff977d8fd57495176be93b06ea36337b191885284a5ee83ecb2c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use healthcare team templates - Microsoft Teams

Team templates in Microsoft Teams allow you to quickly and easily create teams by providing a predefined team structure of settings, channels, and pre-installed apps.

For healthcare organizations, team templates can be especially powerful, as they help you to quickly deploy consistent teams across your organization. Templates also help staff to get oriented with how to effectively use Teams.

Teams includes templates designed specifically for healthcare organizations. Use these pre-built templates to quickly create teams for staff to communicate and collaborate on patient care or operational needs. In this article, we introduce you to each of these templates and recommend how to use them.

How you manage and work with team templates depends on whether you're an admin or developer.

| If you're: | Then, you: |
| --- | --- |
| An admin or IT pro | Manage team templates in the Teams admin center. View team templates and apply templates policies to control which templates your staff can use in Teams for creating teams. |
| A developer | Use Microsoft Graph to create teams from team templates. |

## Manage team templates in the Teams admin center

As an admin, you can manage team templates in the Microsoft Teams admin center. Here, you can view details about each template. You can also [create and assign templates policies](../../templates-policies) to your staff to control which templates they see in Teams for [creating teams](https://support.microsoft.com/teams/teams-channels/create-a-team-from-a-template-in-microsoft-teams).

To learn more about team templates in general, see [Get started with team templates in the Teams admin center](../../get-started-with-teams-templates-in-the-admin-console).

We currently offer the following pre-built healthcare team templates. To view them, in the left navigation of the Teams admin center, go to **Teams** &gt; **Team templates**.

### Patient Care

Streamline healthcare communication and collaboration within a ward, pod, or department. Use this template to facilitate patient management and the operational needs of a ward. For example, post ward announcements in the *Announcements* channel and manage shifts in the *Staffing* channel.

| Template type | TemplateId | Properties that come with this template |
| --- | --- | --- |
| Patient Care | `healthcareWard` | Channels:<br>- General<br>- Announcements<br>- Huddles<br>- Rounds<br>- Staffing<br>- Training<br><br> Apps: <br>- Approvals<br>- Bulletins<br>- Inspection<br>- Lists<br>- Shifts<br>- Planner<br>- Wiki |

### Hospital

Streamline communication and collaboration between multiple wards, pods, and departments within a hospital. This template includes a set of channels for hospital operations, and can be extended for further customization.

| Template type | TemplateId | Properties that come with this template |
| --- | --- | --- |
| Hospital | `healthcareHospital` | Channels: <br>- General<br>- Announcements<br>- Compliance<br>- Custodial<br>- Human Resources<br>- Pharmacy<br><br> Apps: <br>- Approvals<br>- Bulletins<br>- Employee ideas<br>- Inspection<br>- Lists<br>- Shifts<br>- Planner<br>- Wiki |

## Use team templates with Microsoft Graph

Developers can use Microsoft Graph to create teams from pre-built team templates. To learn more about using team templates with Microsoft Graph, see [Get started with team templates using Microsoft Graph](../../get-started-with-teams-templates), [Microsoft Teams API overview](/en-us/graph/teams-concept-overview), and [teamsTemplate resource type](/en-us/graph/api/resources/teamstemplate).

Here are the pre-built healthcare team templates.

### Patient Care

This template is meant for communication and collaboration within a ward, pod, or department. Use this template to facilitate patient management and the operational needs of a ward. For example, ward announcements can be posted in the *Announcements* channel and shifts can be managed in *Staffing*. If you're looking to streamline your ward operations, then this template is for you.

| Template Type | TemplateId | Template channels |
| --- | --- | --- |
| Healthcare - Ward | `https://graph.microsoft.com/beta/teamsTemplates('healthcareWard')` | General Announcements²  Huddles²  Rounds²  Staffing²  Training² |

²Auto-favorited channels

### Hospital

This template is meant for communication and collaboration between multiple wards, pods, and departments within a hospital. It includes several operational channels such as *Announcements*, *Custodial*, and *Pharmacy*. We also provide a script that you can use to extend the template with more departments or specialty channels. You can edit it to fit your needs.

For example, if you have an *Endocrinology* department, but don't need a channel for *Ophthalmology*, you can adapt the script to include an *Endocrinology* channel and remove the *Ophthalmology* channel. We recommend that these specialty or ward-modeled channels not be auto-favorited to avoid notification saturation. Users generally favorite any channels that they find relevant.

| Template type | TemplateId | Template channels |
| --- | --- | --- |
| Healthcare - Hospital | `https://graph.microsoft.com/beta/teamsTemplates('healthcareHospital')` | General Announcements²  Compliance²  Custodial  Human Resources  Pharmacy |

²Auto-favorited channels

### How to use team templates with Microsoft Graph

To use these templates, change the 'template@odata.bind' property in the request body from 'standard' to the TemplateIds above. For more information on how to deploy team templates, see the Microsoft Graph article on how to [create a team](/en-us/graph/api/team-post).

Note

The channels in the template will be automatically created under the **General** tab.

#### Example: Hospital template extension script

```Powershell
{
          "template@odata.bind": "https://graph.microsoft.com/beta/teamsTemplates('healthcareHospital')",
          "DisplayName": "Contoso Hospital",
          "Description": "Team for all staff in Contoso Hospital",
          "Channels": [
            {
              "displayName": "Ambulatory",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Anesthesiology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Cardiology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "CCU",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Ear, Nose, and Throat",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Emergency Care",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Family Medicine",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Gynecology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "ICU",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Mother-Baby",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Neonatal",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Neurology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Oncology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Ophthalmology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "PACU",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Psychiatric",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Radiology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Rehabilitation",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Surgical",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Urology",
              "IsFavoriteByDefault": false
            },
            {
              "displayName": "Women's Health",
              "IsFavoriteByDefault": false
            }
          ],
          "Apps": [
            {
              "Id": "1542629c-01b3-4a6d-8f76-1938b779e48d"
            }
          ]
          }

```

### Related articles

- [Create a team from a template](https://support.microsoft.com/teams/teams-channels/create-a-team-from-a-template-in-microsoft-teams)
- [Get started with team templates in the Teams admin center](../../get-started-with-teams-templates-in-the-admin-console)
- [Get started with team templates using Microsoft Graph](../../get-started-with-teams-templates)
- [Get started with Teams for Healthcare organizations](/en-us/microsoft-365/frontline/teams-in-hc?bc=%2fmicrosoftteams%2fbreadcrumb%2ftoc.json&amp;toc=%2fmicrosoftteams%2ftoc.json)
