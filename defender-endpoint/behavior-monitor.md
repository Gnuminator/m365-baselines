---
source: https://learn.microsoft.com/defender-endpoint/behavior-monitor
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "K2d5EIj6j/mAlNsLB48eCwQoqhw="
last_modified: Sat, 05 Dec 2026 09:21:40 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/behavior-monitor
sha256: 963d632385db879918fc852d75eb39267cd46fd9f780c1d21c1c17bd0fafb4e5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Behavior monitoring in Microsoft Defender Antivirus - Microsoft Defender for Endpoint

Behavior monitoring is a critical Microsoft Defender Antivirus detection and protection capability. It observes process, file, and service activity in real time and detects threats from suspicious behavior, including threats that don't match known malware signatures.

## How behavior monitoring works

Behavior monitoring uses these approaches to identify and stop suspicious activity:

- **Real-time threat detection**: Continuously observes processes, file system activity, and interactions on the device. For example, Microsoft Defender Antivirus can detect unusual file changes or attempts to create or modify autostart extensibility point (ASEP) registry keys.
- **Dynamic analysis**: Uses known behavior patterns and anomaly detection to identify new and evolving threats while software runs.
- **Response and remediation**: Takes action when a program behaves suspiciously, such as attempting to modify critical system files.

Behavior monitoring is required for the following features:

- **Antimalware**: File hash allow and block indicators.
- **Network protection**: IP address and URL allow and block indicators, and web content filtering.

Important

Behavior monitoring is enabled by default and is protected by tamper protection. Keep behavior monitoring enabled except during a controlled, temporary troubleshooting test.

## Change the behavior monitoring policy

Use one of the following management tools to configure behavior monitoring.

| Management tool | Setting | Documentation |
| --- | --- | --- |
| Defender for Endpoint security settings management | Allow behavior monitoring | [Manage Microsoft Defender Antivirus through security settings management](/en-us/intune/intune-service/protect/mde-security-integration) |
| Microsoft Intune | Allow behavior monitoring | [Microsoft Defender Antivirus policy settings for Windows](/en-us/intune/device-configuration/endpoint-security/ref-antivirus-defender-settings-windows#real-time-protection) |
| Configuration service provider (CSP) | AllowBehaviorMonitoring | [Defender Policy CSP](/en-us/windows/client-management/mdm/policy-csp-defender#allowbehaviormonitoring) |
| Configuration Manager tenant attach | Turn on behavior monitoring | [Microsoft Defender Antivirus policy settings for tenant-attached devices](/en-us/intune/device-configuration/endpoint-security/ref-antivirus-defender-settings-windows-tenant-attach#real-time-protection) |
| Group Policy | Turn on behavior monitoring | [Configure Microsoft Defender Antivirus with Group Policy](use-group-policy-microsoft-defender-antivirus) |
| PowerShell | **Set-MpPreference** *DisableBehaviorMonitoring* | [Set-MpPreference](/en-us/powershell/module/defender/set-mppreference#-disablebehaviormonitoring) |
| Windows Management Instrumentation (WMI) | DisableBehaviorMonitoring | [MSFT_MpPreference class](/en-us/previous-versions/windows/desktop/defender/msft-mppreference) |

If you use Microsoft Defender for Business, see [Review or edit your next-generation protection policies in Microsoft Defender for Business](/en-us/defender-business/mdb-next-generation-protection).

## Modify the behavior monitoring settings by using PowerShell

To enable behavior monitoring, run the following command in an elevated PowerShell session (a PowerShell window you opened by selecting **Run as administrator**):

```powershell
Set-MpPreference -DisableBehaviorMonitoring $false
```

To temporarily disable behavior monitoring for troubleshooting, run the following command in an elevated PowerShell session:

```powershell
Set-MpPreference -DisableBehaviorMonitoring $true
```

Changes made with PowerShell affect the local device. Policies deployed through Defender for Endpoint security settings management, Microsoft Intune, Configuration Manager tenant attach, or Group Policy can overwrite local changes.

For more information, see [Set-MpPreference](/en-us/powershell/module/defender/set-mppreference#-disablebehaviormonitoring).

## Query the behavior monitoring status from PowerShell

Run the following command to display the current behavior monitoring status:

```powershell
Get-MpComputerStatus | Format-Table BehaviorMonitorEnabled
```

If the command returns `True`, behavior monitoring is enabled.

## Query the behavior monitoring status by using Advanced Hunting

Organizations with Microsoft Defender for Endpoint Plan 2 or Microsoft Defender for Business can use advanced hunting to query behavior monitoring status. The query uses the `DeviceTvmSecureConfigurationAssessment` table in Defender advanced hunting. This method doesn't apply to Defender for Endpoint Plan 1 or Microsoft Defender for Individuals.

```kusto
let EvalTable = DeviceTvmSecureConfigurationAssessment
| where ConfigurationId in ("scid-91")
| summarize arg_max(Timestamp,IsCompliant, IsApplicable) by DeviceId, ConfigurationId,tostring(Context)
| extend Test = case(
ConfigurationId == "scid-91" , "BehaviorMonitoring",
"N/A"),
Result = case(IsApplicable == 0,"N/A",IsCompliant == 1 , "Enabled", "Disabled")
| extend packed = pack(Test,Result)
| summarize Tests = make_bag(packed) by DeviceId
| evaluate bag_unpack(Tests);
let DefUpdate = DeviceTvmSecureConfigurationAssessment
| where ConfigurationId == "scid-2011"
// | where isnotnull(Context)
| extend Definition = parse_json(Context[0][0])
| extend LastUpdated = parse_json(Context[0][2])
| project DeviceId,Definition,LastUpdated;
let DeviceInformation = DeviceInfo
| where isnotempty(OSPlatform)
| summarize arg_max(Timestamp,*) by DeviceId, DeviceName
| project DeviceId, DeviceName, MachineGroup;
let withNames = EvalTable
| join kind = inner DeviceInformation on DeviceId
| project-away DeviceId1
| project-reorder DeviceName, MachineGroup;
withNames | join kind = fullouter DefUpdate on DeviceId
| project-away DeviceId1
| sort by BehaviorMonitoring asc
```

## Troubleshooting high CPU usage

Behavior monitoring detections use the [`Behavior` malware naming type](/en-us/defender-xdr/malware-naming#type).

Use the [Microsoft Defender Antivirus Performance Analyzer](tune-performance-defender-antivirus) to identify files, file extensions, and processes that contribute to high CPU usage in `MsMpEng.exe`. Start a recording with **New-MpPerformanceRecording**, reproduce the issue, and analyze the recording with **Get-MpPerformanceReport**.

If the results indicate that behavior monitoring might contribute to the issue, use a controlled test to confirm the cause:

1. For eligible enterprise devices, [enable troubleshooting mode](troubleshooting-mode-enable) to temporarily change tamper-protected settings.
2. Temporarily turn off tamper protection, and then disable behavior monitoring.
3. Reproduce the performance issue for the shortest practical period.
4. Re-enable behavior monitoring and tamper protection immediately after the test.

Troubleshooting mode is a Defender for Endpoint enterprise feature and doesn't apply to Microsoft Defender for Individuals.

If disabling behavior monitoring resolves the issue, use the Performance Analyzer results to isolate the affected path, file, or process. If the issue started after a Microsoft Defender Antivirus update, follow the documented procedures to [roll back platform, engine, or security intelligence updates](microsoft-defender-antivirus-updates#how-to-roll-back-an-update). Roll back only the component suspected of causing the issue, and re-enable behavior monitoring after each test.

Warning

Antivirus exclusions reduce protection. Add a [contextual file or folder exclusion](microsoft-defender-antivirus-exclusions-overview#contextual-exclusions) only after you validate that the excluded activity is trusted and that a narrower exclusion can't resolve the issue.

If you can't isolate the cause, use the [Microsoft Defender for Endpoint Client Analyzer](data-collection-analyzer) with the `MDEClientAnalyzer.cmd -a` option to collect Defender Antivirus high-CPU tracing data, and then contact Microsoft Support.
