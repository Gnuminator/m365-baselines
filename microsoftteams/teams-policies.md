---
source: https://learn.microsoft.com/microsoftteams/teams-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OzKgoLCePEzCOiFcsBQWqSqm/Kc="
last_modified: Wed, 09 Dec 2026 13:19:16 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-policies
sha256: b915dde2c9f86719e4c96a3ca107041ad96c71ab0513e1b226f162e380a1cdd6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage channel policies in Microsoft Teams - Microsoft Teams

As an admin, you can use policies in Microsoft Teams to control what users in your organization can do in teams and channels. For example, you can set whether users are allowed to create private or shared channels.

You manage teams policies by going to **Teams** &gt; **Teams policies** in the Microsoft Teams admin center. You can use the global (Org-wide default) policy or create and assign custom policies. Users in your organization will automatically get the global policy unless you create and assign a custom policy.

You can edit the global policy or create and assign a custom policy. After you edit the global policy or assign a policy, it may take 24 hours for changes to take effect.

Note

To access this policy in the new experience, navigate to Settings & policies -&gt; Custom Policies for users and groups -&gt; Teams. For more details, refer to [Unified policies and settings management](/en-us/microsoftteams/unified-policies-settings-management-teams-admin-center).

## Channel policies

You can refer to the following document to learn about the policies available for Teams - [Allow users to search for private teams](/en-us/microsoftteams/search-private-teams). The following policies are available for channels in Teams:

| Policy | Description |
| --- | --- |
| **Create private channels** | When **On**, team owners and members can create private channels. (Team owners can control if members can create private channels in each team.) |
| **Create shared channels** | When **On**, team owners can create shared channels. Teams apps that are available for your organization are also available in shared channels. |
| **Invite external users to shared channels** | When **On**, owners and members of shared channels can invite external participants from organizations where a cross-organization trust has been configured. Teams policies for your organization apply to these channels. |
| **Join external shared channels** | When **On**, users can participate in shared channels created by other organizations where a cross-organization trust has been configured. Teams policies for the other organization apply to these channels. |

## Create a custom teams policy

1. In the left navigation of the Microsoft Teams admin center, go to **Teams** &gt; **Teams policies**.
2. Click **Add**.
3. Enter a name and description for the policy.

    ![Screenshot of teams policy settings.](media/teams-policies.png)
4. Turn on or turn off the settings that you want, and then click **Save**.
5. Click **Save**.

## Edit a teams policy

You can edit the global policy or any custom policies that you create.

1. In the left navigation of the Microsoft Teams admin center, go to **Teams** &gt; **Teams policies**.
2. Select the policy by clicking to the left of the policy name, and then click **Edit**.
3. Turn on or turn off the settings that you want, and then click **Save**.

## Assign a custom teams policy to users

You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type).

To learn about the different ways that you can assign policies to users, see [Assign policies to your users in Teams](/en-us/microsoftteams/assign-policies-users-and-groups)
