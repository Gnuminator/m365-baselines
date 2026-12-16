---
source: https://learn.microsoft.com/defender-cloud-apps/accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jXPqKYrUBxUyVMeCKjZan1NV83k="
last_modified: Mon, 14 Dec 2026 11:20:16 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/accounts
sha256: 0a6bee1c434addc9e8ea3fc0a824a7fa207ee37a8aba466f4ae8e8a8d3ada7a3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate accounts from connected apps - Microsoft Defender for Cloud Apps

Microsoft Defender for Cloud Apps shows you account information from your connected applications. This article explains how to view and use the Cloud application accounts inventory to investigate accounts, filter by account type, and take actions on accounts from connected apps.

After you connect an app using the [App connector](/en-us/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps), Defender for Cloud Apps reads account data including permissions, group memberships, aliases, and app usage.

When Defender for Cloud Apps detects a new account in a connected app, for example through activities or file sharing, it adds the account to the accounts list. This lets you see activity from people outside the organization in your cloud apps.

You can view the **Cloud application accounts** inventory from the tile at the top of the [Identity Inventory page](/en-us/defender-for-identity/identity-inventory).

Tip

If the [Identity inventory integration](/en-us/defender-cloud-apps/general-setup#enable-identity-inventory-integration) is enabled, cloud application accounts also appear in the **Human identities** tab on the Identity inventory page, providing a centralized view of all identities across your environment.

## Cloud application accounts page

The **Cloud application accounts** page shows details about accounts from connected cloud applications, including activity history and security alerts.

You can filter the tab to find specific accounts or narrow down to specific account types. For example, you can filter for all external accounts that haven't been accessed since last year.

Use the **Cloud application accounts** page to:

- Check for accounts that are inactive in a particular service and consider revoking their license.
- Filter for accounts with admin permissions.
- Search for accounts that belong to people who left your organization but might still be active.
- Take actions on accounts, such as suspending an app or opening the account settings page.
- View which accounts are included in each user group.
- See which apps are accessed by each account and which apps are deleted for specific accounts.

[![Screenshot of the Cloud application accounts tab showing account details, filters, and available actions.](media/accounts/cloud-application-accounts.png)](media/accounts/cloud-application-accounts.png#lightbox)

### Use account filters

The **Cloud application accounts** tab includes predefined filters for common scenarios. You can also turn on the **Advanced filters** toggle to filter by additional attributes or create conditions such as "does not equal".

Predefined filters include:

- **Account name**: Filter by specific accounts.
- **Affiliation**: Internal or external. Set internal accounts under **Settings** by defining the **IP address range of your organization**. Admin accounts are marked with a red tie icon.

    ![Icon indicating an admin account, shown as a red tie.](media/accounts-admin-icon.png)
- **App**: Filter by any connected app used by accounts in your organization.
- **Groups**: Filter by members of user groups in Defender for Cloud Apps, both built-in and imported user groups.
- **Show Admins only**: Filter for admin accounts only.

### Additional actions for cloud application accounts

You can take additional actions from the **Cloud application accounts** tab. Select the three dots at the end of an account's row to view options such as viewing related activities and incidents. Select the account row to see other accounts related to the same user.
