---
source: https://learn.microsoft.com/microsoftteams/rooms/resource-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1bRQrOCQmSkqm+sMJyv6IItg4Tg="
last_modified: Fri, 04 Dec 2026 08:59:34 GMT
learn_updated_at: 2026-04-29T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/resource-accounts
sha256: 638613c9af02f5d9d6c7981e49a9eff273467657f2a94d617054ada46d7d06c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams Rooms Resource Accounts - Microsoft Teams

Resource accounts is a feature that enables you to see the status of your resource accounts for Teams Rooms; and the information pertaining to mailbox settings, location, and license.

Important

If you're setting up your Pro Management Portal for the first time, you need to open Planning &gt; Inventory and select the **Get Data** button to connect the Pro Management Portal to your resource accounts in Microsoft 365. Allow 15 minutes for replication once you select the **Get Data** button to see your resource accounts in the portal.

Important

The option of managing resource accounts isn't available for GCC tenants.

## View resource accounts

The **Resource Accounts** page shows you all the resource accounts that your organization created for your Teams Rooms. You can see the account name, user principal name (UPN), and location in different columns for each resource account.

The **Resource Accounts** page also has a **Refresh** option on the command bar to fetch newly created resource accounts from Entra.

Note

Resource accounts with their Exchange property set to "Hide from Global Address List (GAL)" won't be shown in the inventory. Disable "Hide from GAL" to ensure the rooms are visible in your inventory.

### View settings for each resource account

Select a resource account; you're taken to the page showing its settings and other details. In this page, you can see the settings of the account and its mailbox; and information pertaining to the resource account's location and license.

[![Screenshot that shows the Account Configuration tab.](../media/account-configuration-tab.png)](../media/account-configuration-tab.png#lightbox)

To know more about the settings of the account or its mailbox, hover over the setting with the cursor, as shown in the following screenshot:

[![Screenshot that shows the information of a setting displayed on a mouse-hover over the setting.](../media/viewing-information-of-setting-by-mouse-hover.png)](../media/viewing-information-of-setting-by-mouse-hover.png#lightbox)

On the same page, that is, the page containing the settings and other details, you can also see the status of the resource account. The **Status** label at the top shows whether a resource account is correctly set up to be used with Teams Rooms.

[![Screenshot that shows the status of a resource account.](../media/status-of-resource-account.png)](../media/status-of-resource-account.png#lightbox)

The following statuses are supported for resource account settings:

- **No Action Needed**: This status implies that the account and mailbox settings have been configured as required for Teams rooms.
- **Needs Action**: This status implies that the account hasn't been configured correctly, and that we must review our account information.
- **N/A**: This status implies that the account information isn't available.

## Configure resource accounts

To configure the settings of a resource account and its mailbox, perform the following steps:

1. Select a resource account to navigate to the page containing the resource account's settings and other details.
2. Enable the settings under the **Account settings** and **Mailbox settings** panes.

Once you've configured the settings of the account and its other associated settings, you can navigate to the page displaying the settings and other details to verify the status. You can see that the status has been updated (to **No action needed**), under the **Status** label.

[![Screenshot that shows the updated status of a resource account whose settings and that of its mailbox has just been configured.](../media/status-updated-on-configuration-completion.png)](../media/status-updated-on-configuration-completion.png#lightbox)

### View licenses

To view the licenses assigned to a resource account, perform the following steps:

1. Select a resource account and navigate to the page displaying its settings and other details.
2. Select **Licenses** tab. You can view the Teams Rooms licenses that have been assigned to the chosen resource account.

    [![Screenshot that shows the page displaying details of licenses assigned to a resource account.](../media/licenses-assigned-to-resource-account.png)](../media/licenses-assigned-to-resource-account.png#lightbox)

### Other information

This section lists crucial alert messages and their descriptions:

| Message | Description |
| --- | --- |
| Mailbox settings aren't available. You need to be a admin to get this information. Contact your administrator to get access. | This message appears if the users don't have permissions. Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role. |
| An error occurred while loading resource account(s). If the problem persists please contact support. | This message appears when an error has occurred while loading accounts. |
| An error occurred while loading summary, please try again later. If the problem persists please contact support. | This message appears when an error has occurred while loading stats. |
| An error occurred while exporting file, please try again later. If the problem persists, please contact support. | This message appears when an error has occurred while exporting resource accounts. |
| An error occurred while saving your request, please try again later. If the problem persists, please contact support. | This message appears when an error has occurred while saving mailbox settings. |
| Your changes have been saved successfully. | This message appears when the mailbox settings have been saved successfully. |
| An error occurred while applying recommended config. Please try again later. If the problem persists, please contact support. | This message appears when an error has occurred while applying recommended configuration to resource accounts. |
