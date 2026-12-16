---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-all-accounts-view
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Z6fPP8wgReC8bH2bFBh9Vc1RPAk="
last_modified: Sat, 05 Dec 2026 21:20:30 GMT
learn_updated_at: 2026-11-19T00:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/manage/manage-all-accounts-view
sha256: e51b4aea4befdc273f1b7ffce9440a670e3f433c6be5f8c026f7cae3b9fb9ac7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage All Accounts view in new Outlook for Windows

**Applies to:** new Outlook for Windows

Use Cloud Policy to choose whether All Accounts is shown by default in new Outlook for Windows and whether users can change that behavior. All Accounts brings email from connected accounts into one view; the individual mailboxes remain separate.

This article covers All Accounts in new Outlook for Windows, not Outlook on the web or classic Outlook. No admin action is required unless you want to manage this experience for your users.

## Before you begin

Use an administrator account with permission to manage Cloud Policy, and identify the Microsoft Entra group you want to target. Review the [Cloud Policy service requirements](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy#requirements) for supported administrator roles, licensing, group targeting, and network access. Use the least-privileged suitable role.

All Accounts requires at least two eligible connected accounts with offline access enabled. Configuring this policy doesn't remove those feature prerequisites.

## Configure the policy

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com).
2. Under **Customization**, select **Policy Management**.
3. Create a policy configuration, or edit an existing one, and target the group of users you want to manage.
4. On **Configure Settings**, search for **Show All Accounts view for users with multiple accounts in Outlook for Windows**.
5. Open the policy and set **Configuration setting** to **Enabled**. This activates the policy; the additional settings below determine the view and whether users can change it.
6. Set **Configure the unified inbox view** and **Allow user to override this setting** using the behavior table below.
7. Review the configuration. Select **Create** for a new configuration, or **Update** on **Review and publish** when editing an existing configuration.

## Choose the default and whether users can change it

The following combinations apply when **Configuration setting** is **Enabled**. The first column is **Configure the unified inbox view**; the second is **Allow user to override this setting**.

| Unified inbox view | Allow user override | Result |
| --- | --- | --- |
| Enabled | Enabled | Show All Accounts by default. Users can change it. |
| Enabled | Disabled | Show All Accounts and prevent users from changing it. |
| Disabled | Enabled | Hide All Accounts by default. Users can change it. |
| Disabled | Disabled | Hide All Accounts and prevent users from changing it. |

If this policy isn't configured, users can choose their preferred inbox view. Don't confuse **Configuration setting** with **Configure the unified inbox view**: the view can be **Disabled** while the policy itself remains **Enabled**.

## What users see

When user override is enabled, users can show or hide All Accounts from the **View** tab or under **Settings** &gt; **Mail** &gt; **Folder pane**. When user override is disabled, the policy controls the view and users can't change the configured behavior.

For example, when the unified inbox view is **Enabled** and user override is **Disabled**, All Accounts is shown and the **See emails from all your accounts in one place** checkbox is selected and unavailable.

## Verify and maintain the configuration

1. Confirm the intended user is included in the targeted group and has the required access to the feature.
2. In new Outlook for Windows, confirm that at least two eligible accounts are connected and offline access is enabled.
3. Compare the All Accounts view and the ability to change it with the behavior table above.
4. To change the configured behavior, edit the policy configuration in **Policy Management**, change the relevant settings, and select **Update** on **Review and publish**.

If the result differs from the intended configuration, check the targeted user, group membership, and policy configuration. Refer to the [Cloud Policy guidance](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy) for configuration priority and general troubleshooting.

## What this policy doesn't control

- It doesn't control whether users can add secondary accounts.
- It doesn't merge mailboxes, move messages between accounts, or delete email.
- It doesn't change the offline sync window or make locally saved mail a complete copy of every mailbox.

## Related information

- [Cloud Policy service requirements and configuration](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy)
