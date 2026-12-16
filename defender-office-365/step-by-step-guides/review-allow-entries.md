---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/review-allow-entries
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kMpKVpk9wCm5Xe7GVpywNDnsucw="
last_modified: Sat, 05 Dec 2026 09:23:12 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/review-allow-entries
sha256: e34ebd98253ce23697674bc9ad1984b584313e6d3258f4d4c79f92fb51c224f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review and Remove Unnecessary Allowlist Entries with Advanced Hunting in Microsoft Defender for Office 365 - Microsoft Defender for Office 365

Allowlists let Microsoft 365 organizations with cloud mailboxes ignore signals that an email is malicious. Vendors often ask for IPs, domains, and sender addresses to be overridden when it isn't needed. Attackers exploit these gaps, so unused allowlist entries are a serious security risk. This guide shows you how to use advanced hunting to find these overrides and remove them.

## Prerequisites

Before you run these queries, make sure you meet the following prerequisites:

- Microsoft Defender for Office 365 Plan 2 (Included in E5 plans, or trial available at aka.ms/trymdo)
- Sufficient permissions (Security reader role)
- 5-10 minutes to do the following procedures.

## Common steps for all the below queries

Use the following steps to run each query in this section.

1. [Sign in to the security portal and navigate to advanced hunting](https://security.microsoft.com/advanced-hunting)
2. Enter the KQL query into the query box, and press **Run Query**.
3. In the results, select the **NetworkMessageId** link for an email to open a flyout. The flyout shows the email entity page. Select the **analysis** tab to see details such as the transport rules that the email matched.
4. The results can also be exported by pressing **Export** for manipulation / analysis offline.

Tip

Changing **OrgLevelAction** to **UserLevelAction** will allow you to search for email warnings that were overridden by users rather than administrators, and can also be a useful insight.

## Override analysis queries

The following queries help you identify different types of unnecessary overrides. Each query filters the **EmailEvents** table by the **OrgLevelAction** field, which indicates an organization-level override action applied to a message.

### Top override source

Use the following query to find where the most unnecessary overrides are located. It looks for emails that were overridden without any detection that needed an override.

```kusto
EmailEvents
| where OrgLevelAction == "Allow"
| summarize count() by OrgLevelPolicy, ThreatTypes
```

### Top overridden threat type

Use the following DetectionMethods query to find the most overridden threat types. It looks for emails that had the detected threat overridden. Because DMARC and Spoof detections indicate email authentication issues, fixing those issues can remove the *need* for the override.

```kusto
EmailEvents
| where OrgLevelAction == "Allow" and ThreatTypes != ""
|summarize count() by DetectionMethods
```

### Top overridden IPs

The following IP summary query looks for emails that were overridden by IP, without any detection that called for an override.

```kusto
EmailEvents
| where OrgLevelAction == "Allow" and ThreatTypes == ""
|summarize count() by SenderIPv4
| top 10 by count_
```

### Top overridden domains

The following domain summary query looks for emails that were overridden by sending domain without any detection that called for an override. **(Change to SenderMailFromDomain to check the 5321.MailFrom)**

```kusto
EmailEvents
| where OrgLevelAction == "Allow" and ThreatTypes == ""
|summarize count() by SenderFromDomain
| top 10 by count_
```

### Top overridden senders

The following sender address query looks for emails that were overridden by sending address without any detection that requires an override. **(Change to SenderMailFromAddress to check the 5321.MailFrom)**

```kusto
EmailEvents
| where OrgLevelAction == "Allow" and ThreatTypes == ""
|summarize count() by SenderFromAddress
| top 10 by count_
```
