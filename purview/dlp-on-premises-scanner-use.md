---
source: https://learn.microsoft.com/purview/dlp-on-premises-scanner-use
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3XVYAGMIdXi6rbRuPG01OowVgmk="
last_modified: Wed, 09 Dec 2026 06:49:25 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/dlp-on-premises-scanner-use
sha256: 6b7837862f9f672fa4f8811cc617260a3de3bfaeee3c536b8ee6850ae1a76690
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use data loss prevention with on-premises repositories

To help familiarize you with Microsoft Purview Data Loss Prevention on-premises features and how they surface in DLP policies, we've put together a couple of scenarios for you to follow. These scenarios show you how to discover files that match DLP rules across Activity Explorer, the audit log, and the information protection scanner, and how to enforce protective actions on on-premises file shares and SharePoint document libraries. Specifically, the first scenario covers where DLP rule-match data appears when scanning on-premises repositories, and the second scenario walks through enabling policy enforcement so that protective actions are applied to scanned files.

Important

These DLP on-premises scenarios are not the official procedures for creating and tuning DLP policies. Refer to the following topics when you need to work with DLP policies in general situations:

- [Learn about data loss prevention](dlp-learn-about-dlp)
- [Create and Deploy data loss prevention policies](dlp-create-deploy-policy)

## Scenario: Discover files matching DLP rules

Data from DLP surfaces in several areas:

### View on-premises repository events in Activity Explorer

DLP reports rule matches are available in [Activity Explorer](https://compliance.microsoft.com/dataclassification?viewid=activitiesexplorer).

### View on-premises repository events in the Microsoft 365 audit log

The DLP rule matches are also available in the Audit log UI (see [Search the audit log](audit-search)) and are accessible via PowerShell through the[Search-UnifiedAuditLog](/en-us/powershell/module/exchange/search-unifiedauditlog).

### Use the information protection scanner to inspect matching files

Discovery data is available in a local report in .csv format and is stored under:

**%localappdata%\Microsoft\MSIP\Scanner\Reports\DetailedReport\_%timestamp%.csv report**.

Look for the following columns:

- DLP Mode
- DLP Status
- DLP Comment
- DLP Rule Name
- DLP Actions
- Owner
- Current NTFS Permissions (SDDL)
- Applied NTFS Permissions (SDDL)
- NTFS permissions type

## Scenario: Enforce DLP rule

If you want to enforce DLP rules on scanned files, enforcement must be enabled both on the content scan job and at the policy level in DLP.

### Configure DLP to enforce policy actions

To turn on enforcement for your DLP policy targeting on-premises repositories, complete the following steps:

1. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com)
2. Navigate to **Data loss prevention** &gt; **Policies**.
3. Select the DLP policy that is targeted to the on-premises location repositories you have configured for the scanner.
4. Edit the policy.
5. On the **Policy Mode** page, select **Turn the policy on immediately**.
6. Choose **Next** and then choose **Submit**.
7. Choose **Done**.
