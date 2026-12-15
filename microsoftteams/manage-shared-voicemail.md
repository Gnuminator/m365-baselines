---
source: https://learn.microsoft.com/microsoftteams/manage-shared-voicemail
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "orH6co1cKnd68tj/BYHBrYu/ej0="
last_modified: Fri, 04 Dec 2026 03:54:45 GMT
learn_updated_at: 2026-08-17T22:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-shared-voicemail
sha256: 68fc92bff508c3faa6684ddde2e7114088a6e02a3c7d84de608686ba85e31fd0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Shared Voicemail - Microsoft Teams

This article describes how to configure and manage Shared Voicemail for Auto Attendants and Call Queues. **Shared Voicemail** is a specialized type of voicemail that allows multiple users to access a single voicemail inbox. Shared Voicemail is delivered to a group, enabling any member of that group to access the message, whereas personal voicemail is sent to a single user, allowing only that individual to access the message automatically.

Shared Voicemail integrates with Microsoft 365 Groups and can be accessed in Outlook or through the Calls section in a Microsoft Teams channel associated with a group. Shared Voicemail can also connect to a distribution list or a mail-enabled security group. For a comparison of the available options, refer to the following table:

| Shared Voicemail | Microsoft 365 Groups | Distribution groups | Mail-enabled security groups |
| --- | --- | --- | --- |
| **Visible in Outlook/Exchange** | Yes | Yes | Yes |
| **Visible in Teams** | Yes^1^ | No | No |
| **Visible in Teams - [Queues App](/en-us/microsoftteams/manage-queues-app)** | Yes | Yes | Yes |
| **Apply Outlook rules** | No | Yes | Yes |

^1^ Only if Microsoft 365 group is connected to a Call Queue via a Microsoft 365 group associated channel.

With a Microsoft 365 group, Shared Voicemails are delivered to the group's associated folder. In contrast, when using a distribution list or a mail-enabled security group, each user receives a copy of the voicemail in their individual Outlook Inbox.

Your users can receive Shared Voicemail only through the redirection logic from Auto Attendants or Call Queues. For more information about Auto Attendants and Call Queues, see [Plan for Teams Auto attendants and Call queues](aa-cq-plan-overview).

For information about personal voicemail, see [Set up Cloud Voicemail](set-up-phone-system-voicemail).

## Prerequisites

To manage Shared Voicemail, you must configure one of the following: a Microsoft 365 group, a distribution list, or a mail-enabled security group. Both private and public groups support Shared Voicemail. However, if you choose to use a public group, every member of your organization can get access the group and its associated data, including voicemails.

Although creating a new distribution list or mail-enabled security group is a straightforward process, configuring a Microsoft 365 group can involve additional specifications. This following information focuses on configuring Shared Voicemail with Microsoft 365 groups.

If your organization plans to view and manage Shared Voicemails in Microsoft Teams chats or other applications, make sure the Microsoft 365 group you're using has Teams support. Shared Voicemails that are stored in Teams-supported groups are accessible via Microsoft Teams.

There are several ways to create Microsoft 365 groups. We recommend one of the following methods:

- **Create a Microsoft 365 group in the Microsoft 365 admin center** - Ensure that the group has both a mailbox and Teams support enabled.
- **Create a Microsoft 365 group in Outlook** - Outlook groups have a mailbox enabled by default, but they might lack Teams support. For more information, see [Create a group in Outlook](https://support.microsoft.com/office/04d0c9cf-6864-423c-a380-4fa858f27102).
- **Create a Microsoft 365 group in Microsoft Teams** - Teams-based groups might have their mailbox hidden by default. To make the mailbox visible, use the [Set-UnifiedGroup](/en-us/powershell/module/exchange/set-unifiedgroup) cmdlet with the `-HiddenFromExchangeClientsEnabled` parameter to make a mailbox visible.

    ```powershell
    Set-UnifiedGroup -Identity <GUID> -HiddenFromExchangeClientsEnabled:$false
    ```

    For more information about creating a group in Teams, see [Microsoft 365 Groups and Microsoft Teams](/en-us/microsoftteams/office-365-groups).

If you select a non-Teams supported Microsoft 365 group, then your organization can only manage voicemails addressed to this group in Outlook.

For more information about Microsoft 365 groups, see [Overview of Microsoft 365 Groups for administrators](/en-us/microsoft-365/admin/create-groups/office-365-groups)

## Configure Shared Voicemail

As an administrator, you can configure Shared Voicemail for both Auto Attendants and Call Queues.

Only members of the designated Microsoft 365 group, distribution list, or mail-enabled security group can access their associated Shared Voicemail. Each Shared Voicemail is linked to a single group.

To prevent the oversharing of information, each specific Call Queue or Auto Attendant should have its own group for Shared Voicemail. If you configure call redirection so that multiple Call Queues with different agents share a common Shared Voicemail group, every user in that group has permission to manage voicemails. This configuration can inadvertently lead to oversharing sensitive information. For this reason, we recommend creating a separate Shared Voicemail group for each individual Call Queue or Auto Attendant.

For more information, see [Manage your call queue and auto attendant settings in Microsoft Teams](https://support.microsoft.com/office/52c741c6-8577-4faf-aa5a-c7853e0ab8f8).

### Auto Attendants

For Auto Attendants, you can set up redirection rules to forward calls to a Shared Voicemail. For example, you might want to configure a rule to forward out-of-office hours calls to Shared Voicemail or to forward calls within a certain category directly to Shared Voicemail.

For Auto Attendant calls that are sent to Shared Voicemail, you can enable or suppress a system greeting. Custom greetings aren't available yet for Auto Attendants.

For more information about Auto Attendants, see [Set up a Microsoft Teams Auto attendant](aa-cq-setup-auto-attendant).

### Call Queues

Administrators or [Authorized users](aa-cq-setup-call-queue#step-8-authorized-users) of a Call Queue can set up custom Shared Voicemail greetings for the following features:

- Call overflow
- Call timeout
- No agents

You can also turn off custom greetings for Call Queues. Avoid including any special characters in the greeting messages of Shared Voicemail.

For more information about creating greetings for Call Queues, see [manage-voice-applications-policies](aa-cq-manage-voice-applications-policies).

For more information about redirecting Call Queues to Shared Voicemail, see [Step 6: Exception handling for Call queue calls](aa-cq-setup-call-queue#step-6-exception-handling)

## Location of Shared Voicemails

Shared Voicemails are accessible in Microsoft Outlook, Microsoft Teams [Queues App](/en-us/microsoftteams/manage-queues-app). The regular Microsoft Teams interface currently offers a limited user experience.

### Microsoft Outlook

In Outlook, Shared Voicemails are stored either in the **Microsoft 365 group's folder** or in the **Inbox**, depending on the group type. For a Microsoft 365 group, users can find Shared Voicemails in the group's folder. For a distribution list or mail-enabled security group, a copy of each Shared Voicemail is delivered to every user's **Inbox**. Personal voicemails are typically found in user's **Inbox** or, in older versions of Outlook, under the **Voice mail** Search Folder.

Voicemails in Outlook are essentially regular emails that contain specific voicemail data - an audio file attachment with the recorded message and message transcription. All voicemails are categorized with the type *Voicemail*, which enables you to apply Outlook rules specifically to this message type. For example, you can create a rule to move all emails with the *Voicemail* type to a separate folder. The standard functionalities available for regular emails—such as deleting, marking as read or unread, applying message protection settings, categorizing, and flagging—are also available for voicemails. Although you can't apply mail rules to Microsoft 365 group folders, you can configure **Group settings** to send a copy of the message from the group inbox to a user's inbox and then each user can apply a mail rule within their own Inbox.

For a more accurate automatic summary of voicemails using **Outlook Copilot**, consider organizing all voicemails in a separate folder so that you can prompt Copilot to summarize only new messages in that specific folder.

For more information about organizing emails, setting rules, categories, flags, or reminders in Outlook, see the following articles:

- [Set categories, flags, or reminders](https://support.microsoft.com/office/a894348d-b308-4185-840f-aff63063d076)
- [Organize email by using folders in Outlook](https://support.microsoft.com/office/0616c259-4bc1-4f35-807d-61eb59ac79c1)
- [Set up rules in Outlook](https://support.microsoft.com/office/75ab719a-2ce8-49a7-a214-6d62b67cbd41)

### Microsoft Teams

In Microsoft Teams, Shared Voicemails are located under the **Calls** section of the Microsoft 365 group's associated Teams channel, while personal voicemails appear in your personal **Calls** tab. You can only view Shared Voicemails that are forwarded by a Call Queue connected to the Microsoft 365 Group channel, and the Call Queue's Microsoft 365 group must match the Shared Voicemail's Microsoft 365 group.

### Microsoft Teams Queues App

In [Microsoft Teams Queues App](/en-us/microsoftteams/manage-queues-app), shared voicemails are visible under the associated missed call record in the shared call history. Shared voicemails sent to an Auto Attendant will become available in a future update.
