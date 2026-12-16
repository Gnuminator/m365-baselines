---
source: https://learn.microsoft.com/exchange/policy-and-compliance/mailbox-audit-logging/mailbox-audit-logging
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "o0oqRmxy75VnU8jK/I/RCQxWTI4="
last_modified: Wed, 09 Dec 2026 22:29:37 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/mailbox-audit-logging/mailbox-audit-logging
sha256: 6ec9930d818ec5a20722408a467c1ac9ec12f4349c82f74c0c2e6b037cad5157
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Mailbox audit logging in Exchange Server

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

Because mailboxes can contain sensitive, high business impact (HBI) information and personally identifiable information (PII), it's important that you track who logs on to the mailboxes in your organization and what actions are taken. It's especially important to track access to mailboxes by users other than the mailbox owner. These users are referred to as *delegate users*.

By using *mailbox audit logging*, you can log mailbox access by mailbox owners, delegates (including administrators with full access permissions to mailboxes), and administrators.

When you enable audit logging for a mailbox, you can specify which user actions (for example, accessing, moving, or deleting a message) will be logged for a logon type (administrator, delegate user, or owner). Audit log entries also include important information such as the client IP address, host name, and process or client used to access the mailbox. For items that are moved, the entry includes the name of the destination folder.

## Mailbox audit logs

Mailbox audit logs are generated for each mailbox that has mailbox audit logging enabled. Log entries are stored in the Recoverable Items folder in the audited mailbox, in the Audits subfolder. This ensures that all audit log entries are available from a single location, regardless of which client access method was used to access the mailbox or which server or computer an administrator uses to access the mailbox audit log. If you move a mailbox to another Mailbox server, the mailbox audit logs for that mailbox are also moved because they're located in the mailbox.

By default, mailbox audit log entries are retained in the mailbox for 90 days and then deleted. You can modify this retention period by using the *AuditLogAgeLimit* parameter with the [Set-Mailbox](/en-us/powershell/module/exchangepowershell/set-mailbox) cmdlet. If a mailbox is on In-Place Hold or Litigation Hold, audit log entries are only retained until the audit log retention period for the mailbox is reached. To retain audit log entries longer, you have to increase the retention period by changing the value for the *AuditLogAgeLimit* parameter. You can also export audit log entries before the retention period is reached. For more information, see:

- [Export Mailbox Audit Logs](../../export-mailbox-audit-logs-exchange-2013-help)
- [Create a Mailbox Audit Log Search](../../create-a-mailbox-audit-log-search-exchange-2013-help)

## Enabling mailbox audit logging

Mailbox audit logging is enabled per mailbox. Use the **Set-Mailbox** cmdlet to enable or disable mailbox audit logging. For details, see [Enable or disable mailbox audit logging for a mailbox](enable-or-disable).

When you enable mailbox audit logging for a mailbox, access to the mailbox and certain administrator and delegate actions are logged by default. To log actions taken by the mailbox owner, you must specify which owner actions should be audited.

## Mailbox actions logged by mailbox audit logging

The following table lists the actions logged by mailbox audit logging, including the logon types for which the action can be logged. Note that an administrator who has been assigned the Full Access permission to a user's mailbox is considered a delegate user.

If you no longer require certain types of mailbox actions to be audited, you should modify the mailbox's audit logging configuration to disable those actions. Existing log entries aren't purged until the age limit for audit log entries is reached.

| Action | Description | Admin | Delegate | Owner |
| --- | --- | --- | --- | --- |
| Copy | An item is copied to another folder. | Yes | No | No |
| Create | An item is created in the Calendar, Contacts, Notes, or Tasks folder in the mailbox; for example, a new meeting request is created. Note that message or folder creation isn't audited. | Yes^1^ | Yes^1^ | Yes |
| FolderBind | A mailbox folder is accessed. | Yes^1^ | Yes^2^ | No |
| HardDelete | An item is deleted permanently from the Recoverable Items folder. | Yes^1^ | Yes^1^ | Yes |
| MailboxLogin | The user signed in to their mailbox. | No | No | Yes^3^ |
| MessageBind | An item is accessed in the reading pane or opened. | Yes | No | No |
| Move | An item is moved to another folder. | Yes^1^ | Yes | Yes |
| MoveToDeletedItems | An item is moved to the Deleted Items folder. | Yes^1^ | Yes | Yes |
| SendAs | A message is sent using Send As permissions. | Yes^1^ | Yes^1^ | No |
| SendOnBehalf | A message is sent using Send on Behalf permissions. | Yes^1^ | Yes | No |
| SoftDelete | An item is deleted from the Deleted Items folder. | Yes^1^ | Yes^1^ | Yes |
| Update | An item's properties are updated. | Yes^1^ | Yes^1^ | Yes |

^1^ Audited by default if auditing is enabled for a mailbox.

^2^ Entries for folder bind actions performed by delegates are consolidated. One log entry is generated for individual folder access within a time span of 24 hours.

^3^ Auditing for owner logins to a mailbox works only for POP3, IMAP4, or OAuth logins. It doesn't work for NTLM or Kerberos logins to the mailbox.

## Searching the mailbox audit log

You can use the following methods to search mailbox audit log entries:

- **Synchronously search a single mailbox**: You can use the [Search-MailboxAuditLog](/en-us/powershell/module/exchangepowershell/search-mailboxauditlog) cmdlet to synchronously search mailbox audit log entries for a single mailbox. The cmdlet displays search results in the Exchange Management Shell window. For details, see [Search Mailbox Audit Log for a Mailbox](../../search-the-mailbox-audit-log-for-a-mailbox-exchange-2013-help).
- **Asynchronously search one or more mailboxes**: You can create a mailbox audit log search to asynchronously search mailbox audit logs for one or more mailboxes, and then have the search results sent to a specified email address. The search results are sent as an XML attachment. To create the search, use the [New-MailboxAuditLogSearch](/en-us/powershell/module/exchangepowershell/new-mailboxauditlogsearch) cmdlet. For details, see [Create a Mailbox Audit Log Search](../../create-a-mailbox-audit-log-search-exchange-2013-help).
- **Use auditing reports in the Exchange admin center (EAC)**: You can use the **Auditing** tab in the EAC to run a non-owner mailbox access report (contains entries for admin and delete actions) or export non-owner entries from the mailbox audit log. For details, see:

    - [Run a non-owner mailbox access report](../non-owner-mailbox-access-reports)
    - [Export Mailbox Audit Logs](../../security-and-compliance/exchange-auditing-reports/export-mailbox-audit-logs)

## Mailbox audit log entries

The following table describes the fields logged in a mailbox audit log entry.

| Field | Populated with |
| --- | --- |
| **Operation** | One of the following actions:  Copy  Create  FolderBind  HardDelete  MailboxLogin  MessageBind  Move  MoveToDeletedItems  SendAs  SendOnBehalf  SoftDelete  Update |
| **OperationResult** | One of the following results:  Failed  PartiallySucceeded  Succeeded |
| **LogonType** | Logon type of the user who performed the operation. Logon types include:  Owner  Delegate  Admin |
| **DestFolderId** | Destination folder GUID for move operations. |
| **DestFolderPathName** | Destination folder path for move operations. |
| **FolderId** | Folder GUID. |
| **FolderPathName** | Folder path. |
| **ClientInfoString** | Details that identify which client or Exchange component performed the operation. |
| **ClientIPAddress** | Client computer IP address. |
| **ClientMachineName** | Client computer name. |
| **ClientProcessName** | Name of the client application process. |
| **ClientVersion** | Client application version. |
| **InternalLogonType** | The type of internal user (a person in your organization) who performed the operation. The possible values for this field are the same ones as the **LogonType** field. |
| **MailboxOwnerUPN** | Mailbox owner user principal name (UPN). |
| **MailboxOwnerSid** | Mailbox owner security identifier (SID). |
| **DestMailboxOwnerUPN** | Destination mailbox owner UPN, logged for cross-mailbox operations. |
| **DestMailboxOwnerSid** | Destination mailbox owner SID, logged for cross-mailbox operations. |
| **DestMailboxOwnerGuid** | Destination mailbox owner GUID. |
| **CrossMailboxOperation** | Information about whether the operation logged is a cross-mailbox operation (for example, copying or moving messages between mailboxes). |
| **LogonUserDisplayName** | Display name of user who is logged on. |
| **DelegateUserDisplayName** | Delegate user display name. |
| **LogonUserSid** | SID of user who is logged on. |
| **SourceItems** | ItemID of mailbox items on which the logged action is performed (for example, move or delete). For operations performed on a number of items, this field is returned as a collection of items. |
| **SourceFolders** | Source folder GUID. |
| **ItemId** | Item ID. |
| **ItemSubject** | Item subject. |
| **MailboxGuid** | Mailbox GUID. |
| **MailboxResolvedOwnerName** | Mailbox user resolved name in the format *DOMAIN*\ *SamAccountName*. |
| **LastAccessed** | Time when the operation was performed. |
| **Identity** | Audit log entry ID. |

## More information

- **Administrator access to mailboxes**: Mailboxes are considered to be accessed by an administrator only in the following scenarios:

    - In-Place eDiscovery is used to search a mailbox.
    - The [New-MailboxExportRequest](/en-us/powershell/module/exchangepowershell/new-mailboxexportrequest) cmdlet is used to export a mailbox.
    - [Microsoft Exchange Server MAPI Client and Collaboration Data Objects](https://support.microsoft.com/topic/76fca784-5060-5638-8807-86b9ae031a64) is used to access the mailbox.
- **Bypassing mailbox auditing logging**: Mailbox access by authorized automated processes such as accounts used by third-party tools or accounts used for lawful monitoring can create a large number of mailbox audit log entries and may not be of interest to your organization. You can configure such accounts to bypass mailbox audit logging. For details, see [Bypass a User Account From Mailbox Audit Logging](../../bypass-a-user-account-from-mailbox-audit-logging-exchange-2013-help).
- **Logging mailbox owner actions**: For mailboxes such as the Discovery Search Mailbox, which may contain more sensitive information, consider enabling mailbox audit logging for mailbox owner actions such as message deletion.
