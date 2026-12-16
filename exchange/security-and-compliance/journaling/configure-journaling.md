---
source: https://learn.microsoft.com/exchange/security-and-compliance/journaling/configure-journaling
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "i+6tx2cDdtomBc5WyBVFI5FUpqM="
last_modified: Thu, 10 Dec 2026 01:11:56 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/security-and-compliance/journaling/configure-journaling
sha256: 18e072d953b20651e82d19b53b7ab22f2cd05da56b4802c5b94e2d4ce5ef23c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Journaling in Exchange Online

Journaling is an older compliance feature of Exchange that allows you to meet your organization's archiving requirements when you must store emails outside Exchange Online.

You can create journal rules and have messages matching the rule's conditions delivered to the journaling address specified in the rule. For more information about journaling, including the limitations and considerations for using this older feature, see [Journaling in Exchange Online](journaling).

Here are two things you need to know before you start creating journal rules.

## Specify a journaling mailbox

A journaling mailbox is the mailbox or recipient that receives journal reports for messages that match a journal rule's conditions. You can specify different journaling mailboxes for different journal rules. For example, you can create a journal rule to journal messages sent or received by users in Europe and another one to journal messages sent or received by users in North America, and configures each rule to deliver journal reports to an address in their own geography. Or configure different journal rules for users in the Finance and Legal departments and similarly, have the journal reports delivered to different addresses.

Exchange Online doesn't support delivering journal reports to an Exchange Online mailbox. You must specify the email address of an on-premises archiving system or a third-party archiving service as the journaling mailbox.

Important

If you've configured a journaling rule to send the journal reports to a journaling mailbox that doesn't exist or is an invalid destination, the journal report remains in the transport queue on Microsoft datacenter servers; delivery of queued items is periodically retried. If this happens, Microsoft datacenter personnel will attempt to contact your organization and ask you to fix the problem so that the journal reports can be successfully delivered to a journaling mailbox. If you haven't resolved the issue after two days of being contacted, Microsoft will disable the problematic journaling rule.

## Specify an alternate journaling mailbox for undeliverable journal reports

As previously explained, undeliverable journal reports are queued on Microsoft datacenter servers and will be retried periodically until the MessageExpirationTimeout. After expiration, undeliverable journal reports can't be returned to the sender in a non-delivery report (also known as an NDR or bounce message) because the sender is the Exchange Online service. To handle the NDRs for undelivered journal reports, you must specify an alternate journaling mailbox that accepts the NDRs for all undeliverable journal reports. Like the journaling mailbox, the alternate journaling mailbox can't be an Exchange Online mailbox.

![Select an alternative journaling mailbox to receive NDRs for undeliverable journal reports.](../../exchangeonline/media/23408455-a7d2-454b-8375-45be81563c36.png)

The original journal report is an attachment in the NDR. When the journaling mailbox for an undelivered journal report becomes available again, you can use the **Send Again** feature in Outlook on the NDRs in the alternate journaling mailbox to send the unaltered delivery report to the journaling mailbox.

![use the Send Again feature in Outlook on the NDRs in the alternate journaling mailbox.](../../exchangeonline/media/f0101a6f-280a-41a8-84c2-a5718fd1ab9c.png)
