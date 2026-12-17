---
source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-only-on-teams
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "wCLSvPB3lBvZzLHFTYAUG9HQfEI="
last_modified: Tue, 15 Dec 2026 18:10:59 GMT
learn_updated_at: 2026-08-18T17:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/manage/teams-apps-work-only-on-teams?view=o365-worldwide
sha256: 1695acd5b85e8c26b6abda98eafd4116e23cd628630bb2d87ad52ae06f27b77a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams apps that only work on Teams - Microsoft 365 admin

Some Teams apps cannot be surfaced in Outlook or the Microsoft Copilot application, either because the app wouldn't make sense in those hosts or because they use a manifest version less than 1.13. These apps, which are sometimes called "pure Teams apps" or "Teams only apps" to distinguish them from [cross application apps](teams-apps-work-on-outlook-and-m365), can be identified in the integrated apps portal by the availability status **Some or all users in the organization can install** in the **Available Apps** list. Admins cannot preinstall or remove these apps, but they can block or unblock them.

## Before you begin

- These apps only show up on the Available Apps list based on your settings in Teams admin center. Verify if your settings in the Teams admin center are for non-Microsoft apps.
    - If access to non-Microsoft apps on Teams admin center is turned on, admins can start seeing these apps on the integrated apps portal in the **Available apps** and **Blocked apps** lists based on their setting in Teams admin center.
    - If access to non-Microsoft apps on Teams admin center is turned off, no such apps are visible on the integrated apps portal.
- These apps always have the availability status of **Some or all users in the organization can install**. These apps always have only Teams as the host product. To know more about which users can access this app on Teams, visit the Teams admin center.

Important

Microsoft recommends that you use roles with the fewest permissions. Using roles with the fewest permissions helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin-center/about-admin-roles).

## How to block a Teams app on Teams

1. Sign into Microsoft 365 admin center as a global administrator.
2. Select **Settings**, and then select **Integrated Apps**.
3. Select the **Available Apps** list.
4. Select an app with the status **Some or all users in the organization can install** from the **Available Apps** list to open the overview pane. These apps will always have only Teams listed as host product.
5. Select **Block app**.
6. Consent to blocking the app by selecting **Yes, I'm sure I want to block this app**.
7. Select **Block**. You can now see this app in the **Blocked Apps** list. When the admin blocks such an app, it's blocked for all users in the organization on the Teams client.

## How to unblock a Teams app on Teams?

1. Sign into Microsoft 365 admin center as a global administrator.
2. Select **Settings**, and then select **Integrated Apps**.
3. Select the **Blocked Apps** list.
4. Select an app from the **Blocked Apps** list to open the overview pane.
5. Select **Unblock app**.
6. Read the availability and deployment status that the app will revert to after unblocking. These statutes are the last saved ones of the app before it was blocked.
7. Select **Unblock**. You can now see this app in the **Available Apps** list and/or the **Deployed Apps** list based on the last saved setting.

When the admin unblocks such an app, it's reverted to the last saved setting as set by the admin in Teams admin center. Visit Teams admin center to know the latest status of the app on Teams.

Note

Teams apps with availability status as **Some or all users in the organization can install** can only be blocked on unblocked on the integrated apps portal for the Teams client. For any other management actions on these apps or to view how these apps show up on Teams to users in your organization, please visit the Teams admin center.
