---
source: https://learn.microsoft.com/defender-for-identity/zero-trust
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4+L0ruOI02A3J3gu9PBDDVydfOk="
last_modified: Sat, 05 Dec 2026 09:22:49 GMT
learn_updated_at: 2026-06-30T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/zero-trust
sha256: ff38f5216ba8abfd401b82d83cde32ac198e733b4c511bc85f0aa7fc0dc08d1b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Zero Trust with Microsoft Defender for Identity - Microsoft Defender for Identity

[Zero Trust](/en-us/security/zero-trust/zero-trust-overview) is a security strategy for designing and implementing the following sets of security principles:

| Verify explicitly | Use least privilege access | Assume breach |
| --- | --- | --- |
| Always authenticate and authorize based on all available data points. | Limit user access with Just-In-Time and Just-Enough-Access (JIT/JEA), risk-based adaptive policies, and data protection. | Minimize blast radius and segment access. Verify end-to-end encryption and use analytics to get visibility, drive threat detection, and improve defenses. |

Defender for Identity is a primary component of a Zero Trust strategy and your deployment with Microsoft Defender. Defender for Identity uses Active Directory signals to detect sudden account changes like privilege escalation or high-risk lateral movement, and reports on easily exploited identity issues like unconstrained Kerberos delegation, for correction by the security team.

## Monitoring for Zero Trust

When monitoring for Zero Trust, make sure review and mitigate open alerts from Defender for Identity together with your other security operations. You may also want to use [advanced hunting queries in Microsoft Defender](/en-us/microsoft-365/security/defender/advanced-hunting-overview) to look for threats in identities, devices, and cloud apps.

Tip

Ingest your alerts into [Microsoft Sentinel with Microsoft Defender](/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration), a cloud-native, security information event management (SIEM) and security orchestration automated response (SOAR) solution to provide your Security Operations Center (SOC) with a single pane of glass for monitoring security events in your enterprise.
