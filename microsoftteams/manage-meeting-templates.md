---
source: https://learn.microsoft.com/microsoftteams/manage-meeting-templates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rud8ieSAZCJeuTgfKKLMIXz477E="
last_modified: Fri, 04 Dec 2026 03:14:26 GMT
learn_updated_at: 2025-03-31T22:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-meeting-templates
sha256: 87288b6fa6d7154146082163bf18fe38733c166637b63073499f31f2debcd46d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage meeting templates in Microsoft Teams - Microsoft Teams

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

As an admin, you can use meeting template policies in Microsoft Teams to determine which meeting templates are available to users in your organization.

## Specify which meeting templates are available to users

By default, the **Global (Org-wide default)** meeting template policy allows users to see all available templates, including default templates and any custom templates that you've created. If you want to limit which templates are available for different people or groups, you can create policies specifying this.

To create a meeting template policy, follow these steps:

1. In the Teams admin center, expand **Meetings** and select **Meeting template policies**.
2. Select **Add**.
3. Type a name and description for the policy.
4. In the **Viewable templates** list, select any templates that you don't want users with this policy to see, and then select **Hide**.
5. Select **Save**.

    Once you've created the policy, you need to assign it to users or groups. See [Assign policies to users and groups](assign-policies-users-and-groups) for more information.

## Change which meeting templates are visible to users

You can update a meeting template policy if you want to change which templates are available to the users with that policy.

To edit a meeting template policy, follow these steps:

1. In the Teams admin center, expand **Meetings** and select **Meeting template policies**.
2. Select the policy you want to change, and then select **Edit**.
3. To make a viewable template hidden, select the template in the **Viewable templates** list and then select **Hide**.
4. To make a hidden template viewable, select the template in the **Hidden templates** list and then select **Show**.
5. Select **Save**.
