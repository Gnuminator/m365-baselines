---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/do-i-need-to-create-a-connector
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "heSLya8C+prRUpsz7iaPc+I7sOo="
last_modified: Thu, 10 Dec 2026 01:10:03 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/do-i-need-to-create-a-connector
sha256: aefc5f6f8a11da920d8345bb098c7b830351f69ffbcf8d00c783f2bf88084b56
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Do I need to create a connector in Exchange Online? in Exchange Online

Find your mail flow scenario to see if you need to create a connector for your cloud-based organization.

| Scenario | Description | Connector required? | Connector settings |
| --- | --- | --- | --- |
| You have licenses for the Built-in security add-on for on-premises mailboxes. | You have your own on-premises email servers, and you use built-in security features in the cloud for your on-premises mailboxes (and you have no cloud mailboxes).  For more information, see [Built-in security add-on for on-premises mailboxes](/en-us/exchange/standalone-eop/standalone-eop) and [How connectors work with my on-premises email servers](use-connectors-to-configure-mail-flow#how-connectors-work-with-my-on-premises-email-servers). | Yes | **Connector for incoming email:**<br>- **From**: Your on-premises email server<br>- **To**: Office 365<br><br>**Connector for outgoing email**: <br>- **From**: Office 365<br>- **To**: Your on-premises mail server |
| Some of your mailboxes are on your on-premises email servers, and some are in Exchange Online. | Before you manually configure connectors, check whether an Exchange hybrid deployment better meets your business needs.  For details, see [I have my own email servers](use-connectors-to-configure-mail-flow#i-have-my-own-email-servers) and [Exchange Server Hybrid Deployments](../../exchange-hybrid). | Yes | **Connector for incoming email:**<br>- **From**: Your on-premises email server<br>- **To**: Office 365<br><br>**Connector for outgoing email:**<br>- **From**: Office 365<br>- **To**: Your on-premises email server |
| All of your mailboxes are in Exchange Online, but you need to send email from sources in your on-premises organization. | You don't have your own email servers, but you need to send email from non-mailboxes: printers, fax machines, apps, or other devices.  For details, see [SMTP relay: Configure a connector to relay email from your device or application through Microsoft 365 or Office 365](../how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365#smtp-relay-configure-a-connector-to-relay-email-from-your-device-or-application-through-microsoft-365-or-office-365) | Optional | **Only one connector for incoming email:**<br>- **From**: Your organization's email server<br>- **To**: Office 365 |
| You frequently exchange sensitive information with business partners, and you want to apply security restrictions. | You want to use Transport Layer Security (TLS) to encrypt sensitive information or you want to limit the source (IP addresses) for email from the partner domain.  For details, see [Set up connectors for secure mail flow with a partner organization](set-up-connectors-for-secure-mail-flow-with-a-partner). | Optional | **Connector for incoming email:**<br>- **From**: Partner organization<br>- **To**: Office 365<br><br>**Connector for outgoing email:**<br>- **From**: Office 365<br>- **To**: Partner organization |

Note

For more information about these scenarios, see [Configure mail flow using connectors in Office 365](use-connectors-to-configure-mail-flow).
