---
source: https://learn.microsoft.com/microsoftteams/upgrade-from-teams-exploratory
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qP6yo2O+34gXC50aSH4KxbLmItU="
last_modified: Wed, 09 Dec 2026 13:21:05 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/upgrade-from-teams-exploratory
sha256: 98e6945423f10776f6578a2ea71870475bf0b592a200cd6044e285b465c8b410
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade from the Teams Exploratory trial - Microsoft Teams

This article provides an overview of how to upgrade your users from a Teams Exploratory trial to paid Teams licenses.

- Step 1: When to upgrade
- Step 2: Choose an upgrade path
- Step 3: Assign paid licenses

Note

Currently, only self-service Teams Exploratory trials are available.

To see if you have users with a Teams Exploratory license, you can go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) &gt; **Billing** &gt; **Licenses** &gt; and scroll to see if **Microsoft Teams Exploratory** is listed. If it's listed, you have users with a Teams Exploratory license.

## Step 1: When to upgrade

To check when your organization’s Teams Exploratory trial is expiring and how many active users it has, sign into the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) and go to **Billing** &gt; [**Your products**](https://go.microsoft.com/fwlink/p/?linkid=842054). You're also notified before the Teams Exploratory trial expires.

Caution

You should make a plan to upgrade your users to paid licenses before the expiration date, so users don’t lose access to Teams.

If a user doesn't have separate SharePoint or OneDrive licenses and their Teams Exploratory license ends, they lose access to Teams, OneDrive, and SharePoint until a Teams license is assigned. If a OneDrive or SharePoint license is assigned after the Teams Exploratory trial ends, they will still have access to their data, even if a Teams license is not assigned. After 30 days, associated Teams, OneDrive, and SharePoint data will be deleted if appropriate licenses are not assigned. The user will still exist in Microsoft Entra ID. If users are assigned an appropriate license within the 30 days, their content will still exist and will be available to them.

For more information, see [What happens to my data and access when my subscription ends?](/en-us/microsoft-365/commerce/subscriptions/what-if-my-subscription-expires).

## Step 2: Choose an upgrade path

Tip

We recommend Teams Essentials as the primary option for customers looking to upgrade their expiring Teams Exploratory trials. For more information, see [Compare Microsoft Teams Essentials to other plans](get-started-with-teams-essentials#how-does-microsoft-teams-essentials-compare-to-other-microsoft-teams-plans).

Depending on the subscriptions your organization currently has, there are several ways to upgrade from a Microsoft Teams Exploratory trial to a paid license:

- **Upgrade an existing Microsoft 365 subscription.** Use this option if your organization has subscriptions to other Office products that don’t include Teams. For more information, see [Upgrade to a different business plan](/en-us/microsoft-365/commerce/subscriptions/upgrade-to-different-plan).

    - To see active users for an existing subscription, sign into the [Microsoft admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) and go to **Users** &gt; [**Active users**](https://go.microsoft.com/fwlink/p/?linkid=834822).
- **Add users to an existing Microsoft 365 subscription.** Use this option if your organization doesn’t have enough paid Teams licenses to cover the Teams Exploratory users. For more information, see [Buy or remove licenses](/en-us/microsoft-365/commerce/licenses/buy-licenses).

    - To add users to an existing subscription that already has enough available licenses, see [Move users to a different subscription](/en-us/microsoft-365/commerce/subscriptions/move-users-different-subscription).
    - To see active users for an existing subscription, sign into the [Microsoft admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) and go to **Users** [**Active users**](https://go.microsoft.com/fwlink/p/?linkid=834822).
- **Buy a new Microsoft 365 subscription.** Use this option if your organization doesn’t have any existing subscriptions to Office products, or if your organization wants to buy a subscription that’s different from their existing subscription to cover Teams Exploratory users. For more information, see [Buy a different Microsoft 365 for business subscription](/en-us/microsoft-365/commerce/try-or-buy-microsoft-365#buy-a-different-subscription).
- **Move users to a new license.** Only customers who have users with the self-service Teams Exploratory trial can use this method.

    - Sign in to the [Microsoft admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) and go to **Billing** &gt; **Your products** &gt; **Microsoft Teams Exploratory Trial**. Choose the users you need to move. Select the **Move** button in the actions bar, and then select a subscription to move those users to.

If you’re not sure which Microsoft 365 subscription to upgrade to, see [Microsoft 365 for Business](https://www.microsoft.com/microsoft-365/business#coreui-heading-hiatrep). If you need more help choosing a subscription, or if your organization needs more than 300 licenses, contact your [Microsoft partner](https://www.microsoft.com/solution-providers/home) or Microsoft account representative.

## Step 3: Assign paid licenses

Important

Before you unassign any Teams Exploratory licenses, assign the new licenses to all the users you’re upgrading. Otherwise, they lose access to Teams until you assign a paid license.

To assign your newly acquired licenses, see [Assign licenses to users](/en-us/microsoft-365/admin/manage/assign-licenses-to-users).

After you assign the new licenses, unassign the Teams Exploratory licenses. For more information, see [Unassign licenses from users](/en-us/microsoft-365/admin/manage/remove-licenses-from-users).

### Auto-claim policies

Next time you upgrade, use auto-claim policies to automatically assign licenses from paid subscriptions to new users without a Teams license. For more information, see [Manage auto-claim policies](/en-us/microsoft-365/commerce/licenses/manage-auto-claim-policies).
