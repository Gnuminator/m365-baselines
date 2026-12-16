---
source: https://learn.microsoft.com/defender-endpoint/address-unwanted-behaviors-mde
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RjoUavRbMgXatnTjjTkG02EGlS8="
last_modified: Mon, 14 Dec 2026 13:38:13 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/address-unwanted-behaviors-mde
sha256: 23cb1da5e35a53195a8c7e3882a5b0a2e3ebc8b0537f0369d465adaae41d6ce3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Address Unwanted Behaviors in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Microsoft Defender for Endpoint helps prevent and detect malicious processes and files. It protects your organization from threats while keeping productivity intact. Sometimes, unwanted behaviors can occur, such as:

- **False positives**: A file or process is flagged as malicious even though it isn't a threat
- **Poor performance**: Apps run slower when certain Defender for Endpoint features are active
- **Application incompatibility**: Apps don't work correctly when certain Defender for Endpoint features are active

This article explains how to address these unwanted behaviors and includes example scenarios.

Note

Create an indicator or an exclusion only after thoroughly understanding the root cause of the unexpected behavior.

## General process for addressing unwanted behaviors

At a high level, the process for addressing an unwanted behavior in Defender for Endpoint is as follows:

1. Identify which capability is causing the unwanted behavior. Determine if there's a misconfiguration with Microsoft Defender Antivirus, endpoint detection and response, attack surface reduction (ASR) rules, or controlled folder access (CFA). Use information in the Microsoft Defender portal or on the device.

    | Location | What to do |
    | --- | --- |
    | The [Microsoft Defender portal](https://security.microsoft.com) | To help identify what's happening, take one or more of the following actions: - [Investigate alerts](alerts-queue) - [Use advanced hunting](/en-us/defender-xdr/advanced-hunting-overview) - [View reports](threat-protection-reports) |
    | On the device | To identify the issue, take one or more of the following steps: - [Use performance analyzer tools](tune-performance-defender-antivirus) - [Review event logs and error codes](troubleshoot-microsoft-defender-antivirus) - [Check your protection history](microsoft-defender-security-center-antivirus) |
2. Depending on your findings about which capability is causing the unwanted behavior, take one or more of the following actions:

    - [Suppress alerts in the Microsoft Defender portal](manage-suppression-rules)
    - [Define custom remediation actions](configure-remediation-microsoft-defender-antivirus)
    - [Submit a file to Microsoft for analysis](admin-submissions-mde)
    - [Define exclusions for Microsoft Defender Antivirus](microsoft-defender-antivirus-exclusions-configure)
    - [Create indicators for Defender for Endpoint](indicator-manage)

    Tamper protection affects whether you can modify or add exclusions. See [What happens when tamper protection is turned on](tamper-protection-overview#what-happens-when-tamper-protection-is-turned-on).
3. Verify that your changes addressed the issue.

## Examples of unwanted behaviors

The following example scenarios show cases that can be addressed by using exclusions and indicators. For more information about exclusions, see [Exclusions overview](defender-endpoint-exclusions-overview).

### An app is detected by Microsoft Defender Antivirus when the application runs

In this scenario, whenever a user runs a certain application, Defender Antivirus detects the application as a potential threat.

**How to address**: Create an *allow* indicator for Microsoft Defender for Endpoint. For example, you can create an *allow* indicator for a file, such as an executable. See [Create indicators for files](indicator-file).

### A custom, self-signed app is detected by Microsoft Defender Antivirus when the application runs

In this scenario, Microsoft Defender Antivirus detects a custom app as a potential threat. The app is updated periodically and is self-signed.

**How to address**: Create *allow* indicators for certificates or files. See the following articles:

- [Create indicators based on certificates](indicator-certificates)
- [Create indicators for files](indicator-file)

### A custom app accesses a set of file types that is detected as malicious when the application runs

In this scenario, a custom app accesses a set of file types, and Defender Antivirus detects the set as malicious whenever the application runs.

**How to observe**: When the application is running, behavior monitoring in Microsoft Defender Antivirus detects it.

**How to address**: Define exclusions for Microsoft Defender Antivirus, such as a file or path exclusion that might include wildcards. Or define a custom file path exclusion. See the following articles:

- [Address false positives/negatives in Microsoft Defender for Endpoint](defender-endpoint-false-positives-negatives)
- [Configure and validate exclusions based on file extension and folder location](microsoft-defender-antivirus-exclusions-configure)

### An application is detected by Microsoft Defender Antivirus as a "behavior" detection

In this scenario, Microsoft Defender Antivirus detects an application because of certain behavior, even though the application isn't a threat.

**How to address**: Define a process exclusion. See the following articles:

- [Configure and validate exclusions based on file extension and folder location](microsoft-defender-antivirus-exclusions-configure)
- [Configure exclusions for files opened by processes](microsoft-defender-antivirus-exclusions-configure)

### An app is considered a potentially unwanted application

In this scenario, an app is detected as a potentially unwanted application (PUA), and you want to allow it to run.

**How to address**: Define an exclusion for the app. See the following articles:

- [Exclude files from PUA protection](detect-block-potentially-unwanted-apps-microsoft-defender-antivirus#exclude-files-from-pua-protection)
- [Configure and validate exclusions based on file extension and folder location](microsoft-defender-antivirus-exclusions-configure)

### An app is blocked from writing to a protected folder

In this scenario, a legitimate app is blocked from writing to folders that are protected by controlled folder access.

**How to address**: Add the app to the *allowed* list for controlled folder access. See [Allow apps to modify files in protected folders](controlled-folder-access-configure#allow-apps-to-modify-files-in-protected-folders-in-the-windows-security-app).

### A third-party app is detected as malicious by Microsoft Defender Antivirus

In this scenario, Defender Antivirus detects a third-party app that isn't a threat as malicious.

**How to address**: Submit the app to Microsoft for analysis. See [How do I submit a file to Microsoft for analysis?](/en-us/defender-xdr/submission-guide#how-do-i-submit-a-file-to-microsoft-for-analysis)

### An app is incorrectly detected and identified as malicious by Defender for Endpoint

In this scenario, an [attack surface reduction (ASR) rule](attack-surface-reduction-rules-overview) in Defender Antivirus detects a legitimate app as malicious. The ASR rule [Block JavaScript or VBScript from launching downloaded executable content](attack-surface-reduction-rules-reference#block-javascript-or-vbscript-from-launching-downloaded-executable-content) blocks any downloaded content when the user tries to use the app.

To learn how to view ASR rule detections in Defender for Endpoint, see [Monitor attack surface reduction (ASR) rule activity](attack-surface-reduction-rules-monitor).

**How to address**: Use the **Attack surface reduction rules** report to see the detections, affected devices, and affected files. You can download the full file and path information for the affected files to exclude from the ASR rule on the [Add exclusions tab](attack-surface-reduction-rules-report#manage-exclusions-on-the-add-exclusions-tab) of the report.

To learn how to configure ASR rule exclusions, see [File and folder exclusions for ASR rules](attack-surface-reduction-rules-overview#file-and-folder-exclusions-for-asr-rules).

### Word templates that contain macros that launch other apps are blocked

In this scenario, the ASR rule [Block Win32 API calls from Office macros](attack-surface-reduction-rules-reference#block-win32-api-calls-from-office-macros) blocks Microsoft Word when a user opens documents created from Microsoft Word templates that contain macros, and those macros launch other applications.

To learn how to view ASR rule detections in Defender for Endpoint, see [Monitor attack surface reduction (ASR) rule activity](attack-surface-reduction-rules-monitor).

**How to address**: Use the **Attack surface reduction rules** report to see the detections, affected devices, and affected files. You can download the full file and path information for the affected files to exclude from the ASR rule on the [Add exclusions tab](attack-surface-reduction-rules-report#manage-exclusions-on-the-add-exclusions-tab) of the report.

To learn how to configure ASR rule exclusions, see [File and folder exclusions for ASR rules](attack-surface-reduction-rules-overview#file-and-folder-exclusions-for-asr-rules).
