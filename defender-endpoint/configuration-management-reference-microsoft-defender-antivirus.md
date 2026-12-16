---
source: https://learn.microsoft.com/defender-endpoint/configuration-management-reference-microsoft-defender-antivirus
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "D4H0OxdGPTHkpeglxgEDeqdGnlo="
last_modified: Sat, 05 Dec 2026 09:21:42 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/configuration-management-reference-microsoft-defender-antivirus
sha256: eda57d806ea7d8d6fe53dff31839801c740313349f24dda57dc34a1ce60d76a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Microsoft Defender Antivirus in your business - Microsoft Defender for Endpoint

Tip

For the best experience, please choose 1 method for configuring the Microsoft Defender Antivirus policies.

Important

Group Policy (GPO) wins over Microsoft Configuration Manager wins over Microsoft Intune wins over Microsoft Defender for Endpoint Security Configuration Management, Powershell, WMI, or MpCmdRun. You can manage and configure Microsoft Defender Antivirus with the following tools:

- [Microsoft Defender for Endpoint Security Configuration Management](/en-us/intune/intune-service/protect/mde-security-integration)
- [Microsoft Intune](/en-us/intune/intune-service/protect/endpoint-security-antivirus-policy)
- [Microsoft Configuration Manager](/en-us/intune/configmgr/protect/deploy-use/endpoint-protection-configure)
- [Group Policy](use-group-policy-microsoft-defender-antivirus)
- [PowerShell cmdlets](use-powershell-cmdlets-microsoft-defender-antivirus)
- [Windows Management Instrumentation (WMI)](use-wmi-microsoft-defender-antivirus)
- The [Microsoft Malware Protection Command Line Utility](command-line-arguments-microsoft-defender-antivirus) (MpCmdRun.exe)

## Prerequisites

### Supported operating systems

- Windows
- Windows Server

The following articles provide further information, links, and resources for using these tools to manage and configure Microsoft Defender Antivirus.

| Article | Description |
| --- | --- |
| [Manage Microsoft Defender Antivirus with Microsoft Defender for Endpoint Security Configuration Management](/en-us/intune/intune-service/protect/mde-security-integration) | Information about using the Microsoft Defender for Endpoint Security Configuration Management to configure, manage, and report, Microsoft Defender Antivirus |
| [Manage Microsoft Defender Antivirus with Microsoft Intune and Microsoft Configuration Manager](use-intune-config-manager-microsoft-defender-antivirus) | Information about using Intune and Configuration Manager to deploy, manage, report, and configure Microsoft Defender Antivirus |
| [Manage Microsoft Defender Antivirus with Group Policy settings](use-group-policy-microsoft-defender-antivirus) | List of all Group Policy settings located in ADMX templates |
| [Manage Microsoft Defender Antivirus with PowerShell cmdlets](use-powershell-cmdlets-microsoft-defender-antivirus) | Instructions for using PowerShell cmdlets to manage Microsoft Defender Antivirus, plus links to documentation for all cmdlets and allowed parameters |
| [Manage Microsoft Defender Antivirus with Windows Management Instrumentation (WMI)](use-wmi-microsoft-defender-antivirus) | Instructions for using WMI to manage Microsoft Defender Antivirus, plus links to documentation for the WMIv2 APIs (including all classes, methods, and properties) |
| [Configure and manage Microsoft Defender Antivirus with the MpCmdRun command-line tool](command-line-arguments-microsoft-defender-antivirus) | Instructions on using the dedicated command-line tool to manage and use Microsoft Defender Antivirus |

If you experience high CPU utilization in Antimalware Service Executable | Microsoft Defender Antivirus Service | MsMpEng.exe, see [Performance analyzer for Microsoft Defender Antivirus](tune-performance-defender-antivirus)

Tip

If you're looking for Antivirus related information for other platforms, see the following articles:

- [Set preferences for Microsoft Defender for Endpoint on macOS](mac-preferences)
- [Microsoft Defender for Endpoint on Mac](microsoft-defender-endpoint-mac)
- [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
- [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences)
- [Microsoft Defender for Endpoint on Linux](microsoft-defender-endpoint-linux)
- [Configure Defender for Endpoint on Android features](android-configure)
- [Configure Microsoft Defender for Endpoint on iOS features](ios-configure-features)
