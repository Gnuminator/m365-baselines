---
source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ryT4gIYm9M4iAAKSVJ72hpze8JA="
last_modified: Fri, 04 Dec 2026 13:30:58 GMT
learn_updated_at: 2026-12-04T12:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/permissions-exo/feature-permissions
sha256: b599ece109ccb81d286f520fa32f43c24a51f40d23fd488b1c2df5ea8ee3088d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Feature permissions in Exchange Online

The permissions required to perform tasks to manage Microsoft Exchange Online vary depending on the procedure being performed or the cmdlet you want to run.

To find out what permissions you need so as to perform the procedure or run the cmdlet, do the following:

1. In the table below, find the feature that's most related to the procedure you want to perform or the cmdlet you want to run.
2. Next, look at the permissions required for the feature. You must be assigned one of those role groups, an equivalent custom role group, or an equivalent management role. You can also select a role group to see its management roles. If a feature lists more than one role group, you only need to be assigned one of the role groups to use the feature. For more information about role groups and management roles, see [Understanding Role Based Access Control](../understanding-role-based-access-control-exchange-2013-help).
3. Now, run the **Get-ManagementRoleAssignment** cmdlet to look at the role groups or management roles assigned to you to see if you have the permissions that are necessary to manage the feature.

    Note

    You must be assigned the Role Management management role to run the **Get-ManagementRoleAssignment** cmdlet. If you don't have permissions to run the **Get-ManagementRoleAssignment** cmdlet, ask your Exchange administrator to retrieve the role groups or management roles assigned to you.

If you want to delegate the ability to manage a feature to another user, see [Delegate role assignments](../delegate-role-assignments-exchange-2013-help).

## Exchange Online permissions

You can use the features in the following table to manage your Exchange Online organization and recipients. Users who are assigned the View-Only Management role group can view the configuration of the features in the following table. For more information about these role groups, see [Role groups](permissions-exo#role-groups-in-exchange-online).

| Feature | Permissions required |
| --- | --- |
| Anti-malware | Organization Management <br> Hygiene Management |
| Anti-spam | Organization Management <br> Hygiene Management |
| Arbitration | Organization Management |
| Client Access user settings | Organization Management |
| Data loss prevention (DLP) | Organization Management <br> Compliance Management |
| Discovery mailboxes - Create | Organization Management <br> Recipient Management |
| Distribution groups | Organization Management <br> Recipient Management |
| Domains | Organization Management |
| Microsoft 365 or Office 365 connectors | Organization Management |
| Journal archiving | Organization Management <br> Recipient Management |
| Journaling | Organization Management <br> Records Management |
| Linked user | Organization Management <br> Recipient Management |
| Mail flow | Organization Management |
| Mail flow rules | Organization Management |
| Mailbox settings | Organization Management <br> Recipient Management |
| Message Encryption | Organization Management <br> Compliance Management <br><br> Records Management |
| Message trace | Organization Management <br> Compliance Management <br><br> Help Desk |
| Messaging records management | Compliance Management <br> Organization Management <br><br> Records Management |
| Mobile devices | Organization Management <br> Recipient Management |
| Organization configuration | Organization Management |
| Outlook on thew web mailbox policies | Organization Management <br> Recipient Management |
| Permissions and delegation | Organization Management |
| Public folders | Organization Management <br> Public Folder Management <br><br> Mail-enabled public folders require Recipient Management |
| POP3 and IMAP4 permissions | Organization Management |
| Quarantine | Organization Management <br> Hygiene Management |
| Recipients | Organization Management <br> Recipient Management |
| Retention policies | Organization Management <br> Recipient Management <br><br> Records Management |
| Role assignments | Organization Management |
| Supervision | Organization Management |
| View-only administrator audit logging | Organization Management <br> Records Management |
| View reports | Organization Management: Users have access to mailbox reports and mail protection reports. <br> View-Only Organization Management: Users have access to mailbox reports. <br><br> View-Only Recipients: Users have access to mail protection reports. <br><br> Compliance Management: Users have access to mail protection reports and data loss prevention (DLP) reports (if their subscription has DLP capabilities). |

Note

To find the permissions that are required to run any Exchange Online cmdlet, see [Find the permissions required to run any Exchange cmdlet](/en-us/powershell/exchange/find-exchange-cmdlet-permissions).
