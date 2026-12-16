---
source: https://learn.microsoft.com/defender-for-identity/security-assessment-deploy-defender-for-identity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KPlBmtEAkkYPSqOs6LypIXtoK+k="
last_modified: Sat, 05 Dec 2026 09:22:46 GMT
learn_updated_at: 2026-08-08T07:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/security-assessment-deploy-defender-for-identity
sha256: a0d46e374979ef7c236324fb8e309b4f2ddb216b8fe443ae95b1502a92361c1d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Start your Defender for Identity deployment security assessment - Microsoft Defender for Identity

This article describes the **Start your Defender for Identity deployment** security assessment, which encourages you to install sensors on domain controllers and other eligible servers. This assessment identifies servers in your environment that lack a Defender for Identity sensor and helps you understand the security risks of incomplete deployment. Use this guide to review the assessment findings in Microsoft Secure Score and take action to deploy sensors across your infrastructure.

## Why is not having Defender for Identity deployed considered a risk?

If you've obtained a Defender for Identity license, but haven't yet deployed Defender for Identity sensors, not only are you not yet using your purchased services, but you may be missing advanced threats in your identity infrastructure.

Defender for Identity uses your on-premises Active Directory signals to identify, detect, and investigate advanced threats, compromised identities, and malicious insider actions directed at your organization.

Defender for Identity is also part of monitoring for Zero Trust. You may also want to use [advanced hunting queries in Microsoft Defender](/en-us/microsoft-365/security/defender/advanced-hunting-overview) to look for threats in identities, devices, and cloud apps.

For more information, see:

- [What is Microsoft Defender for Identity?](what-is)
- [Zero Trust with Defender for Identity](zero-trust)

## How do I use this security assessment?

Use the following steps to review this assessment and remediate it.

1. Review the recommended action at https://security.microsoft.com/securescore?viewid=actions to be alerted if you have a Defender for Identity license, but don't have Defender for Identity deployed.
2. Take appropriate action by deploying Defender for Identity. For more information, see [Deploy Microsoft Defender for Identity with Microsoft Defender XDR](deploy-defender-identity).

Note

While assessments are updated in near real time, scores and statuses are updated every 24 hours. While the list of impacted entities is updated within a few minutes of your implementing the recommendations, the status may still take time until it's marked as **Completed**.
