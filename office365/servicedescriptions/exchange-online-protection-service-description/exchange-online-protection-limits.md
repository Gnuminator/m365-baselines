---
source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-protection-service-description/exchange-online-protection-limits
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "m8TvfVvr9HvXp1VxmtrGlkVgq1g="
last_modified: Sat, 05 Dec 2026 08:34:05 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-protection-service-description/exchange-online-protection-limits
sha256: c2d473effbde978df1de6c39af094d325228666bfac21ec2ee2c534d2bdc0e08
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange Online Protection limits - Service Descriptions

Tip

For more information about limits in Exchange Online, see [Exchange Online limits](../exchange-online-service-description/exchange-online-limits). The transport rule restrictions are also applicable when security features are added for on-premises mailbox customers. However, recipient rate and message rate limits for Exchange Online don't apply to add-ons for on-premises mailbox users.

The following limits currently exist for built-in security features for cloud mailboxes. These limits aren’t configurable unless specified otherwise.

- **Accepted domain limit** - You can add up to 5000 accepted domains per tenant. Subdomains can be included in this 5000-limit, or if necessary, as part of a catch-all option, match subdomains. For more information, see [Default email protections for cloud mailboxes](/en-us/defender-office-365/eop-about).
- **Remote domain limit** - You can add up to 200 remote domains per tenant.
- **Message size limit** - For on-premises mailbox users, including attachments, the maximum message size that can be sent to add-ons is 150 MB.
- **Number of outbound messages sent** - The limit for the number of outbound messages sent through built-in security features for cloud mailboxes is high enough to ensure that normal email communication isn’t treated as spam. If you want to send commercial bulk email messages, rather than sending outbound messages through built-in security features, we recommend that:

    - You either use a third-party email service provider (ESP) or,
    - You send them through your on-premises email servers.
- **Recipient limit** - As long as the sending host can split the message into "chunks" of fewer than 500 recipients, no explicit limit is defined. However, each "chunk" is effectively treated as a new message. Too many messages in a short period, messages from a host with a poor reputation, or messages with questionable content could be throttled or blocked.
- **IP Allow or IP Block list limit** - When configuring an IP allowlist or an IP blocklist in the connection filter, you can specify a maximum of 1273 entries, where an entry is either a single IP address or a CIDR (Classless Inter-Domain Routing) range of IP addresses from /24 to /32.
- **Message deferral limit** - Messages in deferral remain in our queues for 24 hours. Message retry attempts are based on the error type received from the recipient's mail system. Messages are retried every 15 minutes.
- **Spam quarantine retention period** - By default, spam messages sent to the quarantine are retained for 30 days. Administrators can lower this value via content filter policies.
- **End-user spam quarantine notifications** - By default, if enabled, end-user spam quarantine notifications are sent every 3 days. They can be configured to be sent every 1 to 15 days.
- **Reporting and message trace limits** - For reporting and message trace limits, see the [Message trace in the Microsoft Defender portal](/en-us/defender-office-365/message-trace-defender-portal?branch=main).

## Limits across EOP options

| Feature | Built-in security features for on-premises mailboxes add-on | Built-in security features for cloud mailboxes | Exchange Enterprise CAL with Services |
| --- | --- | --- | --- |
| Domain limit | 5000 | 5000 | 5000 |
| Remote Domain limit | 200 | 200 | 200 |
| Message size limit (including attachments) | 150 MB | 150 MB | 150 MB |
| Recipient limit | See "Recipient limit" above | 500 recipients when sending from a hosted mailbox; see "Recipient limit" above for other scenarios | See "Recipient limit" above |
| Safe sender limit | 1,024 entries | 1,024 entries |  |
| Blocked sender limit per policy | 1,024 entries | 1,024 entries |  |
| IP allowlist or IP blocklist limit | 1,273 entries | 1,273 entries | 1,273 entries |
| Message deferral limit | 1 day, retried every 15 minutes | 1 day, retried every 15 minutes | 1 day, retried every 15 minutes |
| Spam quarantine retention period | 30 days by default but can be lowered | 30 days by default but can be lowered | 30 days by default but can be lowered |
| End-user spam quarantine notifications | 3 days by default, configurable from 1 to 15 days | 3 days by default, configurable from 1 to 15 days | 3 days by default, configurable from 1 to 15 days |
