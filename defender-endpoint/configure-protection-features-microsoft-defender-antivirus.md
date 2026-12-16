---
source: https://learn.microsoft.com/defender-endpoint/configure-protection-features-microsoft-defender-antivirus
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3Ly8HpxFvNm/ZYjgS1J7WCb9HsM="
last_modified: Sat, 05 Dec 2026 09:21:46 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/configure-protection-features-microsoft-defender-antivirus
sha256: a9f3ed3b83bc9956a164ac3ed27ef9219376236994f306685f29dfed85370624
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable and configure Microsoft Defender Antivirus protection features - Microsoft Defender for Endpoint

Microsoft Defender Antivirus uses several methods to provide threat protection:

- Cloud protection for near-instant detection and blocking of new and emerging threats
- Always-on scanning, using file and process behavior monitoring and other heuristics (also known as "real-time protection")
- Dedicated protection updates based on machine learning, human and automated big-data analysis, and in-depth threat resistance research

You can configure how Microsoft Defender Antivirus uses these methods with [Microsoft Defender for Endpoint Security Configuration Management](/en-us/intune/intune-service/protect/mde-security-integration), [Microsoft Intune](use-intune-config-manager-microsoft-defender-antivirus), Microsoft Configuration Manager, [Group Policy](use-group-policy-microsoft-defender-antivirus), [PowerShell cmdlets](use-powershell-cmdlets-microsoft-defender-antivirus), and [Windows Management Instrumentation (WMI)](use-wmi-microsoft-defender-antivirus).

This section covers configuration for always-on scanning, including how to detect and block apps that are deemed unsafe, but might not be detected as malware.

See [Use next-gen Microsoft Defender Antivirus technologies through cloud protection](cloud-protection-microsoft-defender-antivirus) for how to enable and configure Microsoft Defender Antivirus cloud protection.

## Prerequisites

### Supported operating systems

- Windows
