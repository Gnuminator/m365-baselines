---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-configure-logging
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4POUWYLDvkiZNhY4U0BCkNCb4Wo="
last_modified: Sat, 05 Dec 2026 08:22:53 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-configure-logging
sha256: 342b579e2ee4867f84056845037535bc4b3c13701eca30124dbdac9220162d0b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Essential Eight MFA sign in logs - Essential Eight

## Maturity Level 1

Maturity level 1 doesn't require logging to be implemented. However, Microsoft Entra ID provides automatic logging of sign in and audit logs ranging from 7 to 30 days depending on the license. See [How long does Microsoft Entra ID store reporting data?](/en-us/azure/active-directory/reports-monitoring/reference-reports-data-retention).

Microsoft recommendation: Enable exporting and long-term archival of audit and sign-in logs. See the next for details.

## Maturity Levels 2 & 3

The out of the box Microsoft Entra configuration is sufficient to meet the event logging requirements for maturity levels 2 & 3. Microsoft recommends enabling exporting and long-term archival of audit and sign-in logs.

Follow this guide to enable archiving of Microsoft Entra logs:

- [Tutorial - Archive directory logs to a storage account](/en-us/azure/active-directory/reports-monitoring/quickstart-azure-monitor-route-logs-to-storage-account)

In addition to enabling logging, maturity levels 2 & 3 require active monitoring and investigation of cyber security events identified in the logs.

Microsoft Entra [Identity Protection](/en-us/azure/active-directory/identity-protection/overview-identity-protection) capability allows organizations to automate the detection and remediation of identity based risks. ID Protection frees up security operations teams and provides them with a strong signal to noise ratio to investigate.

Follow these guides to enable Identity Protection conditional access policies:

- [Sign-in risk-based Conditional Access - Microsoft Entra](/en-us/azure/active-directory/conditional-access/howto-conditional-access-policy-risk)
- [User risk-based Conditional Access - Microsoft Entra](/en-us/azure/active-directory/conditional-access/howto-conditional-access-policy-risk-user)
