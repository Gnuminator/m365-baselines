---
source: https://learn.microsoft.com/exchange/mailbox-migration/completion-gspace-migration-batch-neweac
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ev1ozFhxL1bLLaciMjuODxWrJRw="
last_modified: Thu, 10 Dec 2026 01:10:16 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/completion-gspace-migration-batch-neweac
sha256: c3795840eaa38067a530db3e0edd8adca7b6b073c296f0a777b77f668325506a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Completion of migration batch in EAC in Exchange Online

In EAC, when the migration batch has reached the state of **Synced**, it needs to be completed.

Note

When the batch starts, all the users to be migrated will be converted from MailUsers to Mailboxes. The Microsoft 365 or Office 365 Exchange license must be assigned only after this moment. You have 30 days to assign the license

To complete the batch in the Exchange admin center:

1. Go to **Migration**, and select the migration batch.
2. Click **Complete migration batch**
3. In the **Details** pane on the right, click **Confirm** to begin the completion of the migration batch.

The batch status will then be **Completed**.

During completion, another incremental sync is run to copy any changes that have been made to the Google Workspace mailbox. Additionally, during completion, the forwarding address that routes mail from Microsoft 365 or Office 365 to Google Workspace is removed, and a forwarding address that routes mail from Google Workspace to Microsoft 365 or Office 365 is added. This ensures that any messages received by migrated users at their Google Workspace mailboxes will be sent to their new Microsoft 365 or Office 365 address. Similarly, if any user who hasn't yet been migrated receives a message at their Microsoft 365 or Office 365 address, the message gets routed to their Google Workspace mailbox.
