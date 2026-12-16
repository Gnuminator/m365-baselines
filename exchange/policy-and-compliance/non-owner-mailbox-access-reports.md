---
source: https://learn.microsoft.com/exchange/policy-and-compliance/non-owner-mailbox-access-reports
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "WQMxM9yjTB2VA/mNLbRalQabbD4="
last_modified: Wed, 09 Dec 2026 22:29:38 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/non-owner-mailbox-access-reports
sha256: d09f130d15c1eda267cfe1b3dafb238e9bb5926cb9809b1ded0ea680c99775ce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run a non-owner mailbox access report

**APPLIES TO:**![yes-img-16](../exchangeserver/media/yes.png)2016 ![yes-img-19](../exchangeserver/media/yes.png)2019 ![yes-img-se](../exchangeserver/media/yes.png)Subscription Edition

The **Non-Owner Mailbox Access Report** in the Exchange admin center (EAC) lists the mailboxes that are accessed by someone other than the person who owns the mailbox. When a non-owner accesses a mailbox, Exchange logs information about this action. Exchange stores this mailbox audit log as an email message in a hidden folder in the audited mailbox. The report displays entries from this log as search results and includes any mailboxes accessed by a non-owner, who accessed each mailbox and when, the actions performed by non-owners, and whether or not the actions were successful.

Exchange logs specific actions by non-owners, which includes administrators and users who are assigned permissions to a mailbox (who are called *delegated users*). You can also narrow the search to users inside or outside your organization. By default, Exchange retains entries in the mailbox audit log for 90 days.

You enable mailbox audit logging in the Exchange Management Shell.

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes.
- To open the EAC, see [Exchange admin center in Exchange Server](../architecture/client-access/exchange-admin-center). To open the Exchange Management Shell, see [Open the Exchange Management Shell](/en-us/powershell/exchange/open-the-exchange-management-shell).
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Mailbox audit logging" entry in the [Messaging policy and compliance permissions in Exchange Server](../permissions/feature-permissions/policy-and-compliance-permissions) article.
- For information about keyboard shortcuts that apply to the procedures in this article, see [Keyboard shortcuts in the Exchange admin center](../about-documentation/exchange-admin-center-keyboard-shortcuts).

Tip

Having problems? Ask for help in the Exchange Server forum at [Exchange | Exchange Server | Management](/en-us/answers/tags/342/office-exchange-office-exchange-server-management).

## Step 1: Use the Exchange Management Shell to enable mailbox audit logging

You have to enable mailbox audit logging for each mailbox that you want to include in a non-owner mailbox access report. If you don't enable mailbox audit logging, you won't get any results when you run a report.

To enable mailbox audit logging for a single mailbox, run the following command in the Exchange Management Shell:

```PowerShell
Set-Mailbox <Identity> -AuditEnabled $true
```

For example, to enable mailbox auditing for a user named Florence Flipo, run the following command.

```PowerShell
Set-Mailbox "Florence Flipo" -AuditEnabled $true
```

To enable mailbox auditing for all user mailboxes in your organization, run the following commands:

```PowerShell
$UserMailboxes = Get-mailbox -Filter "RecipientTypeDetails -eq 'UserMailbox'"
```

```PowerShell
$UserMailboxes | ForEach {Set-Mailbox $_.Identity -AuditEnabled $true}
```

### How do you know this worked?

Run the following command to verify that you successfully configured mailbox audit logging.

```PowerShell
Get-Mailbox | Format-List Name,AuditEnabled
```

A value of `True` for the *AuditEnabled* property verifies that audit logging is enabled.

## Step 2: Use the EAC to run a non-owner mailbox access report

1. In the EAC, navigate to **Compliance Management** &gt; **Auditing**.
2. Select **Run a non-owner mailbox access report**.

    By default, Exchange runs the report for non-owner access to any mailboxes in the organization over the past two weeks. Audit logging was enabled for the mailboxes listed in the search results.
3. To view non-owner access for a specific mailbox, select the mailbox from the list of mailboxes. View the search results in the details pane.

**Notes**:

- Want to narrow the search results? Select the start date, end date, or both, and select specific mailboxes to search. Select **Search** to rerun the report.
- You can also specify that you want to search for the non-owner access type, also called the logon type. Here are your options:

    - **All non-owners**: Search for access by administrators and delegated users inside your organization. Also includes access user outside of your organization.
    - **External users**: Search for access by users outside of your organization.
    - **Administrators and delegated users**: Search for access by administrators and delegated users inside your organization.
    - **Administrators**: Search for access by administrators in your organization.

### How do you know this worked?

To verify that you've successfully run a non-owner mailbox access report, check the search results pane. The results pane displays the mailboxes that you ran the report for, whether an individual user or a group of mailboxes. If there are no results for a specific mailbox, it's possible there was no non-owner access or there was no non-owner access in the specified date range. As we previously recommended, be sure to verify that you enabled audit logging for the mailboxes you want to search for access by non-owners.

## What gets logged in the mailbox audit log?

When you run a non-owner mailbox access report, the EAC search results display entries from the mailbox audit log. Each report entry contains this information:

- Who accessed the mailbox and when.
- The actions performed by the non-owner.
- The affected message and its folder location.
- Whether the action was successful

The following table describes the types of actions logged, and whether these actions are logged by default for access by administrators and for access by delegated users. If you want to track actions that aren't logged by default, you have to use the Exchange Management Shell to enable logging of those actions.

| Action | Description | Administrators | Delegated users |
| --- | --- | --- | --- |
| **Update** | A message was changed. | Yes | Yes |
| **Copy** | A message was copied to another folder. | No | No |
| **Move** | A message was moved to another folder. | Yes | No |
| **Move To Deleted Items** | A message was moved to the Deleted Items folder. | Yes | No |
| **Soft-delete** | A message was deleted from the Deleted Items folder. | Yes | Yes |
| **Hard-delete** | A message was purged from the Recoverable Items folder. | Yes | Yes |
| **FolderBind** | A mailbox folder was accessed. | Yes | No |
| **Send as** | A message was sent using SendAs permission. This means another user sent the message as though it came from the mailbox owner. | Yes | Yes |
| **Send on behalf of** | A message was sent using SendOnBehalf permission. This means another user sent the message on behalf of the mailbox owner. The message indicates to the recipient who the message was sent on behalf of and who actually sent the message. | Yes | No |
| **MessageBind** | A message was viewed in the preview pane or opened. | No | No |
