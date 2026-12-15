---
source: https://learn.microsoft.com/microsoftteams/set-up-call-analytics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MjbLPVvXJaUsVbcmBOr14IRaZWM="
last_modified: Fri, 04 Dec 2026 08:59:41 GMT
learn_updated_at: 2026-03-24T17:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-up-call-analytics
sha256: be246d2f37595e10e7b09575f15cab5ddbf5d243606ce9a84e706c1fde07ee2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up call analytics for Microsoft Teams - Microsoft Teams

Note

This article describes an earlier meeting and call quality troubleshooting experience in the Teams admin center. The experience has been updated and enhanced. For the latest experience and guidance, see [Monitor and troubleshoot Teams meetings and calls from the Teams admin center](monitor-troubleshoot-teams-meetings-calls).

As a Microsoft Teams admin, you can use per-user call analytics to troubleshoot Teams call quality and connection problems for **individual users**. To take full advantage of call analytics, set up the following:

- Assign specialized support roles to people, such as helpdesk agents, to let them view call analytics for users. These support roles can't access the rest of the Teams admin center.
- Add building, site, and tenant information to per-user call analytics by uploading a .tsv or .csv data file.

When you're ready to start using per-user call analytics, read [Use per-user call analytics to troubleshoot poor call quality](use-call-analytics-to-troubleshoot-poor-call-quality).

## Give permission to support and helpdesk staff

As the Teams admin, you have full access to call analytics information for all users. We've created some specialized Microsoft Entra roles that you can assign to support staff and helpdesk agents so they can also access per-user call analytics (without having access to the rest of the Teams admin center). Assign the **Teams communications support specialist** role to users who should have a limited view of per-user call analytics (Tier 1 support). Assign the **Teams communications support engineer** role to users who need full access to per-user call analytics (Tier 2 support). Neither role has access to the rest of the Teams admin center.

To learn what each of these roles does, read [What does each Teams Support role do](use-call-analytics-to-troubleshoot-poor-call-quality#what-does-each-teams-support-role-do)?

For more information about Teams admin roles, see [Use Teams admin roles to manage Teams](using-admin-roles). To learn how to assign admin roles in Microsoft Entra ID, see [View and assign roles in Microsoft Entra ID](/en-us/Azure/active-directory/users-groups-roles/directory-manage-roles-portal).

To learn how to assign administrative roles in Microsoft Entra ID, see [View and assign roles in Microsoft Entra ID](/en-us/azure/active-directory/users-groups-roles/directory-manage-roles-portal).

## Upload a .tsv or .csv file to add building, site, and tenant information

You can add building, site, and tenant information to per-user call analytics by uploading a .csv or .tsv file. With this information, call analytics can map IP addresses to physical locations. Admins and helpdesk agents can use this information to help spot trends in call problems. For example, *why are users in the same building having similar call quality problems?*

You can view and manage your building files with the [Building and endpoint data](cqd-upload-tenant-building-data) page in Teams admin center.
