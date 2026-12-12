---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-email-threats
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "n6bDsqgZdQhC79uVEzxKZzTiASQ="
last_modified: Sat, 05 Dec 2026 09:23:28 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-email-threats
sha256: 9c76fdbe8d4aa5e9d736f96665e16ed9d3894c52aba4f685a8d1f200b11b4654
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Advanced hunting example for Microsoft Defender for Office 365 - Microsoft Defender XDR

Want to get started searching for email threats using advanced hunting? Try these steps:

The [Microsoft Defender for Office 365 deployment guide](/en-us/defender-office-365/mdo-deployment-guide) explains how to jump right in and get configuration going on Day 1.

Depending on your [preset security policy vs. custom policy choices](/en-us/defender-office-365/mdo-deployment-guide#determine-your-protection-policy-strategy), **Zero-Hour auto purge** (ZAP) settings are important to know if a malicious message was removed from a mailbox after delivery.

Quickly navigating to Kusto query language to hunt for issues is an advantage of converging these two security centers. Security teams can monitor ZAP misses by taking their next steps in the Microsoft Defender portal at https://security.microsoft.com &gt; **Hunting** &gt; **Advanced Hunting**.

1. On the **Advanced Hunting page** at https://security.microsoft.com/v2/advanced-hunting, verify the **New Query** tab is selected.
2. Copy the following query into the **Query** box:

    ```kusto
    EmailPostDeliveryEvents
    | where Timestamp > ago(7d)
    //List malicious emails that were not zapped successfully
    | where ActionType has "ZAP" and ActionResult == "Error"
    | project ZapTime = Timestamp, ActionType, NetworkMessageId , RecipientEmailAddress
    //Get logon activity of recipients using RecipientEmailAddress and AccountUpn
    | join kind=inner IdentityLogonEvents on $left.RecipientEmailAddress == $right.AccountUpn
    | where Timestamp between ((ZapTime-24h) .. (ZapTime+24h))
    //Show only pertinent info, such as account name, the app or service, protocol, the target device, and type of logon
    | project ZapTime, ActionType, NetworkMessageId , RecipientEmailAddress, AccountUpn,
    LogonTime = Timestamp, AccountDisplayName, Application, Protocol, DeviceName, LogonType
    ```
3. Select **Run query**.

    [![The Advanced hunting page (under Hunting) with Query selected at the top of the query panel, and running a Kusto query to capture ZAP actions over the last seven days.](media/advanced-hunting-email-threats/ah-query-example-new.png)](/en-us/defender/media/ah-query-example-new.png#lightbox)

    The data from this query appears in the **Results** panel below the query itself. Results include information like `DeviceName`, `AccountDisplayName`, and `ZapTime` in a customizable result set. Results can also be exported for your records. To save the query for reuse, select **Save** &gt; **Save As** to add the query to your list of queries, shared, or community queries.

## Related information

- [Advanced hunting best practices](advanced-hunting-best-practices)
- [Overview - Advanced hunting](advanced-hunting-overview)

Tip

Do you want to learn more? Engage with the Microsoft Security community in our Tech Community: [Microsoft Defender XDR Tech Community](https://techcommunity.microsoft.com/t5/microsoft-365-defender/bd-p/MicrosoftThreatProtection).
