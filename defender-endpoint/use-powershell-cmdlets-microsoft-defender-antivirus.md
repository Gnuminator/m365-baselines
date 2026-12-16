---
source: https://learn.microsoft.com/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fHB1B4EeB9xVfEnWAFro/Mfe6FI="
last_modified: Sat, 05 Dec 2026 09:22:36 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus
sha256: ecd670e10aa85ac5437206520e7b42e75bd9b7660f0484d460710d364695a76d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use PowerShell cmdlets to configure and run Microsoft Defender Antivirus - Microsoft Defender for Endpoint

You can use PowerShell to perform various functions in Microsoft Defender Antivirus. Similar to the command prompt or command line, PowerShell is a task-based command-line shell and scripting language designed especially for system administration. You can read more about it in the [PowerShell documentation](/en-us/powershell/scripting/overview).

For a list of the cmdlets and their functions and available parameters, see the [Microsoft Defender Antivirus cmdlets](/en-us/powershell/module/defender) topic.

PowerShell cmdlets are most useful in Windows Server environments that don't rely on a graphical user interface (GUI) to configure software.

Note

PowerShell cmdlets should not be used as a replacement for a full network policy management infrastructure, such as [Microsoft Configuration Manager](/en-us/intune/configmgr), [Group Policy Management Console](use-group-policy-microsoft-defender-antivirus), or [Microsoft Defender Antivirus Group Policy ADMX templates](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store).

Changes made with PowerShell will affect local settings on the endpoint where the changes are deployed or made. Because PowerShell changes only local settings on the endpoint, deployments of policy with Microsoft Defender for Endpoint security settings management, Microsoft Intune, Microsoft Configuration Manager Tenant Attach, or Group Policy can overwrite changes made with PowerShell.

You can [configure which settings can be overridden locally with local policy overrides](configure-local-policy-overrides-microsoft-defender-antivirus).

PowerShell is typically installed under the folder `%SystemRoot%\system32\WindowsPowerShell`.

## Prerequisites

### Supported operating systems

The following operating systems are supported:

- Windows

## Use Microsoft Defender Antivirus PowerShell cmdlets

Use the following steps to run Microsoft Defender Antivirus PowerShell cmdlets:

1. In the Windows search bar, type **powershell**.
2. Select **Windows PowerShell** from the results to open the interface.
3. Enter the PowerShell command and any parameters.

Note

You may need to open PowerShell in administrator mode. Right-click the item in the Start menu, click **Run as administrator** and click **Yes** at the permissions prompt.

To view the full online documentation for any Defender PowerShell cmdlet, including additional parameters and examples, use the following command:

```PowerShell
Get-Help <cmdlet> -Online
```

Omit the `-online` parameter to get locally cached help.

### Common Microsoft Defender Antivirus PowerShell cmdlets

Microsoft Defender Antivirus can be configured using PowerShell cmdlets. These are task-based commands for configuration and management. Common cmdlets include:

- [Get-MpComputerStatus](/en-us/powershell/module/defender/get-mpcomputerstatus): Check Microsoft Defender Antivirus status and protection settings.
- [Set-MpPreference](/en-us/powershell/module/defender/set-mppreference): Configure preferences, such as exclusions, scan schedules, and cloud-delivered protection.
- [Update-MpSignature](/en-us/powershell/module/defender/update-mpsignature): Update security intelligence.
- [Start-MpScan](/en-us/powershell/module/defender/start-mpscan): Trigger quick, full, or custom scans.
- [Get-MpThreat](/en-us/powershell/module/defender/get-mpthreat) or [Get-MpThreatDetection](/en-us/powershell/module/defender/get-mpthreatdetection): Review detected and remediated threats.

For full syntax and parameter options, see [Microsoft Defender Antivirus cmdlets](/en-us/powershell/module/defender).

Tip

- If you're looking for Antivirus related information for other platforms, see:

    - [Set preferences for Microsoft Defender for Endpoint on macOS](mac-preferences)
    - [Microsoft Defender for Endpoint on Mac](microsoft-defender-endpoint-mac)
    - [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
    - [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences)
    - [Microsoft Defender for Endpoint on Linux](microsoft-defender-endpoint-linux)
    - [Configure Defender for Endpoint on Android features](android-configure)
    - [Configure Microsoft Defender for Endpoint on iOS features](ios-configure-features)
- **Performance tip**: Due to a variety of factors, anti-virus software (including Microsoft Defender Antivirus) can cause performance issues on endpoint devices. In some cases, you might need to tune the performance of Microsoft Defender Antivirus to alleviate those performance issues. Microsoft's **Performance analyzer** is a PowerShell command-line tool that helps determine which files, file paths, processes, and file extensions might be causing performance issues. For example:

    - Top paths that impact scan time.
    - Top files that impact scan time.
    - Top processes that impact scan time.
    - Top file extensions that impact scan time.
    - Combinations. For example:
        - Top files per extension.
        - Top paths per extension.
        - Top processes per path.
        - Top scans per file.
        - Top scans per file per process.

    You can use this information to better assess performance issues and apply remediation actions. For more information, see [Performance analyzer for Microsoft Defender Antivirus](tune-performance-defender-antivirus).
