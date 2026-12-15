---
source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UmoAqygD7F+bQ0PZMari+UBZk4I="
last_modified: Fri, 04 Dec 2026 02:50:04 GMT
learn_updated_at: 2026-08-03T14:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing
sha256: 9044e848a15af204029afac5df56574f62be98936161acd9f079eb973fbd996a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign user licenses and manage access - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

This article is written for tenant administrators. If you want to sign up for Copilot Studio as an individual, see [Get access to Copilot Studio](requirements-licensing-subscriptions).

Important

- For the most complete and up-to-date Copilot Studio licensing and billing information, refer to the [Microsoft Copilot Studio Licensing Guide](https://go.microsoft.com/fwlink/?linkid=2320995).
- For the most complete and up-to-date Copilot Credits licensing and billing information, refer to the [Copilot Credits Guide](https://go.microsoft.com/fwlink/?linkid=2368800).
- Forecast your [agent's Copilot Credits](agent-usage-estimator) volume using the [Microsoft Copilot Studio agent usage estimator](https://microsoft.github.io/copilot-studio-estimator/). Create estimates and potential consumption impacts by selecting from agent type, traffic, orchestration, knowledge, and tools.

To create and manage agents with Copilot Studio, you need:

- A license for each user, also known as a *per user license* (or *Copilot Studio User License* as referred to on the [Microsoft 365 admin center](https://admin.microsoft.com)). Assign this license to individual users who need access to create and manage agents.
- A license for your organization, also known as a *tenant license* (or *Copilot Studio* as referred to on the [Microsoft 365 admin center](https://admin.microsoft.com)). The tenant administrator acquires this license. You can't assign this license to individual users.

Note

- Users of your agents don't need a special license. After you publish your agent, anyone who can access the published agent can interact with it.
- Guest users of your tenant can't access Copilot Studio.

For more information, see [Copilot Studio licensing](billing-licensing).

Important

If you purchase a Copilot Studio license through volume licensing or any channel other than the [Microsoft 365 admin center](https://admin.microsoft.com/admin/default.aspx), you need to acquire both a tenant license and user licenses through that channel, preferably as part of a single transaction.

## Buy a tenant license

Purchase licenses for your organization by going to the [Microsoft 365 admin center](https://admin.microsoft.com/admin/default.aspx). You must sign in with an admin account to buy licenses.

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/admin/default.aspx) and sign in with your administrator account.
2. On the side pane, expand the **Billing** menu, and then select **Purchase services**.
3. Search for **Copilot Studio**, and complete the checkout process.

## Acquire user licenses

After you purchase a Copilot Studio license from the Microsoft 365 admin center, purchase user licenses to give users access to the product.

1. In the Microsoft 365 admin center, go to **Billing**, then select **Purchase services**.
2. Scroll down to the **Add-ons** section.
3. Look for **Copilot Studio User License**.
4. Select the number of licenses you need and complete the checkout process.

Important

If you purchased a Copilot Studio license through volume licensing or any channel other than the [Microsoft 365 admin center](https://admin.microsoft.com/admin/default.aspx), you must acquire both a tenant license and user licenses through that channel, preferably as part of a single transaction.

## Assign licenses to users

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/admin/default.aspx) and sign in with your administrator account.
2. On the side pane, expand the **Users** menu, and then select **Active users**.

    ![Expand Users, and then select Active users.](media/requirements-licensing/licensing-menu-users.png)
3. Select a name, and then select **Manage product licenses**.
4. On the flyout pane, select the check box next to **Copilot Studio user license**, and then select **Save changes**.

Repeat these steps to add more users, or exit the Microsoft 365 admin center if you're finished.

Users can now sign in to [Copilot Studio](https://copilotstudio.microsoft.com).

Note

To simplify user license management, assign licenses to a Microsoft Entra ID security group. For more information, see [Assign licenses to users by group membership in Microsoft Entra ID](/en-us/azure/active-directory/users-groups-roles/licensing-groups-assign).

## How to differentiate between tenant and user licenses

If you're unsure whether you have both of the required licenses, on the [Microsoft 365 admin center](https://admin.microsoft.com) go to **Billing** and then **Subscriptions** to see the list of active licenses. For Copilot Studio, you should see two licenses:

- Copilot Studio
- Copilot Studio User License

You can only assign the *Copilot Studio User License* to specific users. You don't need to assign the *Copilot Studio* license.

## Teams plan

To create and manage agents that use classic orchestration and only publish them to Teams, you need:

- [A license to use Teams](/en-us/MicrosoftTeams/user-access)
- A [Teams plan](requirements-licensing-subscriptions#copilot-studio-for-microsoft-teams-plan) license to use Copilot Studio

You might see indicators for features that require a different type of license. You're prompted about upgrading if you try to use those features. For example, generative AI features or channels that aren't covered by your license.

## Trial plans

Users in your organization can try Copilot Studio for a limited time.

You can [disable or enable the ability for users to sign up for a trial themselves](/en-us/azure/active-directory/users-groups-roles/directory-self-service-signup) by modifying the **AllowAdHocSubscriptions** flag in your organization settings.

Note

The trial license gives you access to Copilot Studio to create agents. You can test your agents using the test chat panel. However, you can't publish the agent.

## Subscription capacity

When you purchase a license, you gain capacity for the specified number of billed sessions. Copilot Studio pools this capacity across the entire tenant.

The consumption of the capacity isn't reported at the tenant level, but [can be seen for each individual agent](requirements-messages-management).

Learn more in [Quotas and limits](requirements-quotas).
