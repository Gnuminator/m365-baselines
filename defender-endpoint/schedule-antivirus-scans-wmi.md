---
source: https://learn.microsoft.com/defender-endpoint/schedule-antivirus-scans-wmi
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "S0xeLh5Q5xQ3RdgsFOpNKUGz5Y0="
last_modified: Sat, 05 Dec 2026 09:22:28 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/schedule-antivirus-scans-wmi
sha256: 40a5a580f8e5d3f63eadfcb82797f63801897dff4823d77fdbd062925e7104c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Schedule antivirus scans using Windows Management Instrumentation - Microsoft Defender for Endpoint

This article describes how to configure scheduled Microsoft Defender Antivirus scans using Windows Management Instrumentation (WMI). WMI is useful for administrators who manage scan schedules programmatically or in environments where Group Policy isn't available. You'll learn how to set scan timing, configure idle-only scans, schedule remediation, and define daily quick scan times. To learn more about scheduling scans and about scan types, see [Configure scheduled quick or full Microsoft Defender Antivirus scans](schedule-antivirus-scans).

## Prerequisites

### Supported operating systems

WMI-based scan scheduling is supported on the following operating systems:

- Windows
- Windows Server

## Use Windows Management Instrumentation (WMI) to schedule scans

**MSFT\_MpPreference** is the WMI class used to configure Microsoft Defender Antivirus preferences. Use the [**Set** method of the **MSFT\_MpPreference**](/en-us/previous-versions/windows/desktop/legacy/dn455323%28v=vs.85%29) class for the following properties:

The following WMI properties control scan scheduling and behavior in the Defender configuration class:

```WMI
ScanParameters
ScanScheduleDay
ScanScheduleTime
RandomizeScheduleTaskTimes
```

For more information and allowed parameters, see [Windows Defender WMIv2 APIs](/en-us/previous-versions/windows/desktop/defender/windows-defender-wmiv2-apis-portal)

## WMI for scheduling scans when an endpoint isn't in use

Caution

When you schedule scans for times when endpoints aren't in use, scans don't honor the CPU throttling configuration and will take full advantage of the resources available to complete the scan as fast as possible.

Use the [Set method of the MSFT_MpPreference class](/en-us/previous-versions/windows/desktop/legacy/dn455323%28v=vs.85%29) for the following properties:

The following WMI property controls whether scans run only when the device is idle:

```WMI
ScanOnlyIfIdleEnabled
```

For more information about APIs and allowed parameters, see [Windows Defender WMIv2 APIs](/en-us/previous-versions/windows/desktop/defender/windows-defender-wmiv2-apis-portal).

## WMI for scheduling scans to complete remediation

Remediation is the follow-up action that Microsoft Defender Antivirus takes to address detected threats after a scan, such as quarantining or removing malicious files. You can schedule when remediation occurs by using the [**Set** method of the **MSFT\_MpPreference**](/en-us/previous-versions/windows/desktop/legacy/dn455323%28v=vs.85%29) class for the following properties:

The following WMI properties define the remediation schedule day and time:

```WMI
RemediationScheduleDay
RemediationScheduleTime
```

For more information and allowed parameters, see [Windows Defender WMIv2 APIs](/en-us/previous-versions/windows/desktop/defender/windows-defender-wmiv2-apis-portal).

## WMI for scheduling daily scans

Use the [**Set** method of the **MSFT\_MpPreference**](/en-us/previous-versions/windows/desktop/legacy/dn455323%28v=vs.85%29) class for the following properties:

Use this WMI property to specify the scheduled daily quick scan time:

```WMI
ScanScheduleQuickScanTime
```

For more information and allowed parameters, see [Windows Defender WMIv2 APIs](/en-us/previous-versions/windows/desktop/defender/windows-defender-wmiv2-apis-portal).

Tip

If you're looking for Antivirus related information for other platforms, see:

- [Set preferences for Microsoft Defender for Endpoint on macOS](mac-preferences)
- [Microsoft Defender for Endpoint on Mac](microsoft-defender-endpoint-mac)
- [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
- [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences)
- [Microsoft Defender for Endpoint on Linux](microsoft-defender-endpoint-linux)
- [Configure Defender for Endpoint on Android features](android-configure)
- [Configure Microsoft Defender for Endpoint on iOS features](ios-configure-features)
