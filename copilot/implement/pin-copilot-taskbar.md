---
source: https://learn.microsoft.com/copilot/implement/pin-copilot-taskbar
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eeO2zrx/6Qc+ekF8NWs96uX34N0="
last_modified: Tue, 08 Dec 2026 04:45:16 GMT
learn_updated_at: 2026-12-08T03:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/pin-copilot-taskbar
sha256: 5a2b8b99a346d5178e601c9fe291ab7e81417838fb2b576b7186514d0b1766c2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Pin Microsoft Copilot to the Windows taskbar

As an admin, you can pin the Microsoft Copilot app to the Windows 11 taskbar on Intune-managed devices. This action gives users quick access to Copilot features such as Chat, Search, and Agents. The setting is off by default. If you choose to pin the Copilot app, you can also schedule a notification to notify your users that the app is pinned to their taskbar.

Note

The information in this article is specific to the Microsoft Copilot app and the Windows taskbar. You can also [pin the Copilot Chat experience in the Microsoft 365 apps](pin-copilot-chat-navbar).

## Before you begin

To configure Copilot taskbar pinning in the Microsoft 365 admin center, you need to be assigned the Intune Administrator role. To configure and manage OM notifications for taskbar pinning, you must have a Global Administrator or OM Writer role for message creation.

Important

Use roles with the fewest permissions. Accounts with lower permissions improve security for your organization. Global Administrator is a highly privileged role. Limit its use to emergency scenarios when you can't use an existing role. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

Note

If your devices are on-premises and domain managed, use Group Policy to pin the Copilot app to the taskbar. For more information, see [Pin Microsoft Copilot to the Windows taskbar using Group Policy](pin-copilot-app-windows-taskbar-group-policy).

## Step 1 - Install the Microsoft Copilot app

**Microsoft Copilot** is a standalone application that provides access to Chat, Search, Agents (if enabled), Notebooks, and Create.

Install the Microsoft Copilot app before you configure this policy. For more information, see the [Deployment overview for the Microsoft Copilot app](deploy-microsoft-365-copilot-app). If the app isn't installed for the users in the tenant, this policy has no effect.

## Step 2 - Configure Copilot app pinning policy

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com/).
2. Go to **Copilot** &gt; **Settings** &gt; **View all**.
3. Select **Pin Microsoft Copilot to the Windows taskbar**.
4. Choose one of the following options and then select **Save**:

    - **Pin for all devices**

        Select this option to automatically pin the Microsoft Copilot app to the Windows taskbar for all devices in the tenant. When you enable this setting, the Copilot app appears to the right of other apps that are already pinned on the taskbar. The user isn't notified when this action is applied on the device, unless you choose to notify users when the app is pinned.

        If the user previously pinned the app to their taskbar, this policy doesn't change their configuration. The user can manually unpin the app from the taskbar. Their preference is respected during future policy refreshes on the following versions of Windows 11 or later:

        - Windows 11, version 24H2 with [KB5058499](https://support.microsoft.com/topic/e31ba7c2-ff65-4863-a462-a66e30840b1a)
        - Windows 11, version 23H2 with [KB5058502](https://support.microsoft.com/topic/65d38dd2-e149-4462-9699-e2482f60b16b)

        ![Screenshot that shows the Windows taskbar with the Microsoft Copilot app pinned.](media/pin-copilot/pin-copilot-taskbar.png)
    - **Pin for all users with a paid Copilot license**

        Select this option to automatically pin the Copilot app for users who have a paid Copilot license. When you select and save this option, the Microsoft 365 admin center creates a license-based dynamic membership group in Microsoft Entra on your behalf. This group is used to target pinning to Windows taskbar for Copilot licensed users. As users are assigned the Copilot license, they are automatically included for taskbar pinning. If you want to target a custom segment of users in your organization, you can use **Pin for Specific groups** in addition to this option.
    - **Pin for selected groups**

        Use the group picker to select one or more existing user groups. The Microsoft Copilot app is pinned to the taskbar on devices used by members of those groups. Use this option to roll out the app in phases - from a pilot or champions group to broader groups - or to target departments, leadership teams, or pilot champions groups.

        ![Screenshot that shows the Microsoft Copilot app pinned for specific groups.](media/pin-copilot/pin-copilot-groups.png)
    - **Do not pin for anyone**

        Managed policy stops pinning the Microsoft Copilot app to the Windows taskbar. Users can still pin and unpin these apps manually. You can change these settings at any time.

On devices running Windows 11 or later, changes take up to eight hours to apply and don't require a restart. Changes to devices running older versions of Windows take up to 48 hours to apply and might require a restart.

Note

To configure this setting in the Microsoft 365 admin center, your tenant must have at least one active Intune license. If you don't have an Intune license, you can pin the app by using an XML configuration file. For more information, see [Configure the Windows Taskbar Pinned Apps with Policy Settings](/en-us/windows/configuration/taskbar/pinned-apps?tabs=intune&amp;pivots=windows-11).

## Step 3 - Choose to notify users

When you pin the Microsoft Copilot app, you can also send users a notification so they know the app is available and approved by your organization. This notification helps users find Copilot and reduces confusion about a new taskbar icon. Notifying users at the moment Copilot is pinned increases the likelihood they’ll open and keep using it. Pinning paired with a clear notification is one of the most reliable ways to turn deployment into actual usage.

To configure the notification:

1. After you choose your pinning policy groups for selected groups, select **Notify users** to notify users when the Copilot app is pinned. This option is selected by default. You can view the preview of the message that users see inline.
2. Perform one of the following actions:
    - Keep the default standard notification.
    - Customize or create the message yourself by going to **Organizational messages** to configure the notification for the same audience.
    - Turn off the notify users when the Copilot app is pinned.
3. Select **Save** to update your changes.

When the pin is successfully applied, eligible users see a taskbar notification similar to the following: **You now have access to Copilot – Your organization gave you access to Microsoft 365 Copilot for everyday work.** They can also select the option to open Copilot now to launch Copilot from their taskbar.

Note

The notification is sent only to users who receive the pin and who have the Microsoft Copilot app installed. If the app isn't installed, no pin and no notification appear.

The notification can only be scheduled for **Pin for selected groups**.

### Notification behavior

The following notification behavior applies when you pin Microsoft Copilot to the Windows taskbar:

- **Sent once every 30 days:** Each user receives the notification only once per configuration. Saving the configuration again when a notification is already active without changing it doesn't resend the notification. After 30 days, you can reenable the notification from either the **Pin Microsoft Copilot app to the Windows Taskbar** setting or **Organizational messages**. If you want to send another notification during the 30 days active period, you can do so within **Organizational messages**.
- **Respect user choice:** Users can dismiss the notification, and they can unpin the app at any time. The system respects their preference on supported Windows builds.
- **Turn notification off:** You can cancel your scheduled message from **Organizational messages**. If you turn off the setting (or unpin) after a notification was scheduled, the pending message is canceled.

    ![Screenshot that shows how organizational message for your tenant.](media/pin-copilot/pin-copilot-org-messages.png)

### Confirmation message upon configurating the notification

When you select **Save**, you see a confirmation message based on your selected pinning action.

| Pinning selection for selected groups | Confirmation message |
| --- | --- |
| Changes saved and notification sent for first time | Changes saved. The notification has been scheduled for users. Message can only be sent every 30 days. |
| Admin changes from pin to unpin and notification is cancelled | Changes saved. Any messages that were scheduled to notify users about pinning were cancelled. |
| Admin updates pinning groups from pin to all devices to pin to selected groups & notification is sent to those new members | Changes saved. Notification has been updated and will be sent to the selected users and groups only. |
| Admin changes from pin to unpin but can’t identify if there is an existing scheduled message | Changes saved. If you previously scheduled a message, you need to manage that in **Organizational messages**. |
| When admin modifies pin for selected groups and notification was previously enabled. | All of the selected groups already have an active notification and the system doesn't schedule a new one. |
| When admin modifies pin for selected groups and notification is enabled for new groups | Changes saved. The system updates the notification and sends it to the added users and groups. |
| Notification scheduled for selected groups and active (appears as persistent banner below notification) | Notification was last sent `date`. You can resend this message again or manage it in organizational messages. ![Screenshot that pinning selection for selected groups.](media/pin-copilot/pin-copilot-notification-schedule.png) |

## Troubleshooting

The following table provides troubleshooting details about this setting.

| Issue | Details |
| --- | --- |
| The setting isn't available | This behavior assigns a Start layout policy to Intune-managed devices. Intune is a prerequisite to manage this setting. If the setting isn't available, you likely don't have any Intune licenses assigned. For more information, see [Microsoft Intune licensing](/en-us/intune/fundamentals/licensing). |
| The options to configure the setting are unavailable | You can't change the configuration of the setting in the Microsoft 365 admin center in several instances:<br>- Manage this policy in Intune. You used the Intune admin center to configure a policy for Start layout, so you can't now manage it in the Microsoft 365 admin center. To configure this policy, go to the Intune admin center. For more information about how to add or edit the Microsoft Copilot app to your existing policy, see [Deploy the taskbar configuration](/en-us/windows/configuration/taskbar/pinned-apps?tabs=intune&amp;pivots=windows-11&amp;branch=main#deploy-the-taskbar-configuration).<br>- The policy's filter was removed and you can't make changes.<br>- Your organization has a large number of device policies. The Microsoft 365 admin center can't determine your current Start layout configuration. |
| Users weren't notified | Confirm the **Notify users** option was selected at save time, the Copilot app is installed on the target devices, and the device is Intune-managed. Notifications aren't sent where the app is absent. |
| I want to notify users who were already pinned | This setting only notifies users who receive the pin from this action. A separate Microsoft-led awareness campaign reaches users who already had the app pinned, not this setting. |
| The **Organizational Messages** link shows an error | For information about organizational messages, see [Organizational messages in Microsoft 365 FAQ](/en-us/microsoft-365/admin/misc/organizational-messages-microsoft-365-faq). |
