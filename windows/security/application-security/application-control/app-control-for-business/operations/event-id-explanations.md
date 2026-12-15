---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/operations/event-id-explanations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jxnqt5+oR+IJYDWX+pGgfgs/7lw="
last_modified: Fri, 04 Dec 2026 02:51:24 GMT
learn_updated_at: 2026-11-17T12:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/operations/event-id-explanations
sha256: 1778186f39c51ae9875f23a81867379e92dfdf90a014ad654a9d0571e62f8b24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding App Control event IDs

## App Control Events Overview

App Control logs events when a policy is loaded, when a file is blocked, or when a file would be blocked if in audit mode. These block events include information that identifies the policy and gives more details about the block. App Control doesn't log every successful executable policy evaluation by default. However, you can turn on diagnostic events for policies that enable managed installer or the Intelligent Security Graph (ISG), as described later in this article.

### Core App Control event logs

App Control events are generated under two locations in the Windows Event Viewer:

- **Applications and Services logs - Microsoft - Windows - CodeIntegrity - Operational** includes events about App Control policy activation and the control of executables, dlls, and drivers.
- **Applications and Services logs - Microsoft - Windows - AppLocker - MSI and Script** includes events about the control of MSI installers, scripts, and COM objects.

Most app and script failures that occur when App Control is active can be diagnosed using these two event logs. This article describes in greater detail the events that exist in these logs. To understand the meaning of different data elements, or tags, found in the details of these events, see [Understanding App Control event tags](event-tag-explanations).

Note

**Applications and Services logs - Microsoft - Windows - AppLocker - MSI and Script** events are not included on Windows Server Core edition.

## App Control block events for executables, dlls, and drivers

These events are found in the **CodeIntegrity - Operational** event log.

| Event ID | Explanation |
| --- | --- |
| 3004 | This event isn't common and may occur with or without an App Control policy present. It typically indicates a kernel driver tried to load with an invalid signature. For example, the file may not be WHQL-signed on a system where WHQL is required.  This event is also seen for kernel- or user-mode code that the developer opted-in to [/INTEGRITYCHECK](/en-us/cpp/build/reference/integritycheck-require-signature-check) but isn't signed correctly. |
| 3033 | This event may occur with or without an App Control policy present and should occur alongside a 3077 event if caused by App Control policy. It often means the file's signature is revoked or a signature with the Lifetime Signing EKU has expired. Presence of the Lifetime Signing EKU is the only case where App Control blocks files due to an expired signature. Try using option `20 Enabled:Revoked Expired As Unsigned` in your policy along with a rule (for example, hash) that doesn't rely on the revoked or expired cert.  This event also occurs if code compiled with [Code Integrity Guard (CIG)](/en-us/microsoft-365/security/defender-endpoint/exploit-protection-reference#code-integrity-guard) tries to load other code that doesn't meet the CIG requirements. |
| 3034 | This event isn't common. It's the audit mode equivalent of event 3033. |
| 3076 | This event is the main App Control block event for audit mode policies. It indicates that the file would have been blocked if the policy was enforced. |
| 3077 | This event is the main App Control block event for enforced policies. It indicates that the file didn't pass your policy and was blocked. |
| 3089 | This event contains signature information for files that were blocked or audit blocked by App Control. One of these events is created for each signature of a file. Each event shows the total number of signatures found and an index value to identify the current signature. Unsigned files generate a single one of these events with TotalSignatureCount of 0. These events are correlated with 3004, 3033, 3034, 3076 and 3077 events. You can match the events using the `Correlation ActivityID` found in the **System** portion of the event. |

## App Control block events for packaged apps, MSI installers, scripts, and COM objects

These events are found in the **AppLocker - MSI and Script** event log.

| Event ID | Explanation |
| --- | --- |
| 8028 | This event indicates that a script host, such as PowerShell, queried App Control about a file the script host was about to run. Since the policy was in audit mode, the script or MSI file should have run, but wouldn't have passed the App Control policy if it was enforced. Some script hosts may have additional information in their logs. Note: Most third-party script hosts don't integrate with App Control. Consider the risks from unverified scripts when choosing which script hosts you allow to run. |
| 8029 | This event is the enforcement mode equivalent of event 8028. Note: While this event says that a script was blocked, the script hosts control the actual script enforcement behavior. The script host may allow the file to run with restrictions and not block the file outright. For example, PowerShell runs script not allowed by your App Control policy in [Constrained Language Mode](/en-us/powershell/module/microsoft.powershell.core/about/about_language_modes). |
| 8036 | COM object was blocked. To learn more about COM object authorization, see [Allow COM object registration in an App Control for Business policy](../design/allow-com-object-registration-in-appcontrol-policy). |
| 8037 | This event indicates that a script host checked whether to allow a script to run, and the file passed the App Control policy. |
| 8038 | Signing information event correlated with either an 8028 or 8029 event. One 8038 event is generated for each signature of a script file. Contains the total number of signatures on a script file and an index as to which signature it is. Unsigned script files generate a single 8038 event with TotalSignatureCount 0. These events are correlated with 8028 and 8029 events and can be matched using the `Correlation ActivityID` found in the **System** portion of the event. |
| 8039 | This event indicates that a packaged app (MSIX/AppX) was allowed to install or run because the App Control policy is in audit mode. But, it would have been blocked if the policy was enforced. |
| 8040 | This event indicates that a packaged app was prevented from installing or running due to the App Control policy. |

## App Control policy activation events

These events are found in the **CodeIntegrity - Operational** event log.

| Event ID | Explanation |
| --- | --- |
| 3095 | The App Control policy can't be refreshed and must be rebooted instead. |
| 3096 | The App Control policy wasn't refreshed since it's already up-to-date. This event's Details includes useful information about the policy, such as its policy options. |
| 3097 | The App Control policy can't be refreshed. |
| 3099 | Indicates that a policy has been loaded. This event's Details includes useful information about the App Control policy, such as its policy options. |
| 3100 | The App Control policy was refreshed but was unsuccessfully activated. Retry. |
| 3101 | App Control policy refresh started for *N* policies. |
| 3102 | App Control policy refresh finished for *N* policies. |
| 3103 | The system is ignoring the App Control policy refresh. For example, an inbox Windows policy that doesn't meet the conditions for activation. |
| 3105 | The system is attempting to refresh the App Control policy with the specified ID. |

## Diagnostic events for Intelligent Security Graph (ISG) and Managed Installer (MI)

Note

ISG and managed installer diagnostic logging can generate many events. If you collect these events in Log Analytics or another service, consider the event volume and collection costs.

The following events provide diagnostic information when an App Control policy includes the ISG or MI option. Use them to investigate policy evaluations and the ISG or managed installer trust claims available during those evaluations.

These events aren't a record of every application launch or a definitive indication of the file's final allow or block outcome. A file can generate a failed evaluation event and then pass policy on a later evaluation, such as when Windows checks another signature. Review related 3076 or 3077 events to determine whether the file would be blocked in audit mode or was blocked in enforcement mode. Use the `Correlation ActivityID` in the **System** portion of the events to correlate related events.

Event 3090 is written to **CodeIntegrity - Operational** when enabled. On Windows versions with the updated diagnostic logging behavior, events 3088, 3091, and 3092 are written to **CodeIntegrity - Verbose**, which is disabled by default. Older Windows versions can write events 3091 and 3092 to **CodeIntegrity - Operational**.

| Event ID | Explanation |
| --- | --- |
| 3088 | A policy evaluation succeeded for a policy that enables ISG or managed installer. This event is written to the Verbose log when 3090 success logging isn't enabled. |
| 3090 | *Optional.* A policy evaluation succeeded for a policy that enables ISG or managed installer. This event alone doesn't establish that ISG or managed installer was the only reason for success. |
| 3091 | A policy evaluation failed for a policy that enables ISG or managed installer and is in audit mode. This event alone doesn't establish that the file would ultimately be blocked. |
| 3092 | The enforcement mode equivalent of 3091. This event alone doesn't establish that the file was ultimately blocked. |
| 8002 | This event is found in the **AppLocker - EXE and DLL** event log. When a process launches that matches a managed installer rule, this event is raised with PolicyName = MANAGEDINSTALLER found in the event Details. Events with PolicyName = EXE or DLL aren't related to App Control. |

Events 3088, 3090, 3091, and 3092 are reported for individual file policy evaluations when the policy enables ISG or managed installer. You might see multiple events for the same file, including multiple evaluations for the same policy. These events aren't guaranteed for every policy or every application launch.

### ISG and MI diagnostic event details

The following information is found in the details for 3088, 3090, 3091, and 3092 events. The trust claim fields describe the claims available at the time of the evaluation, not necessarily the file's final authorization outcome.

| Name | Explanation |
| --- | --- |
| StatusCode | The status of the policy evaluation recorded by the event. |
| ManagedInstallerEnabled | Indicates whether the specified policy enables managed installer trust. |
| PassesManagedInstaller | Indicates whether a managed installer trust claim was available for the file during this evaluation. |
| SmartlockerEnabled | Indicates whether the specified policy enables ISG trust. |
| PassesSmartlocker | Indicates whether an ISG trust claim was available for the file during this evaluation. |
| AuditEnabled | True if the App Control policy is in audit mode. Otherwise, it's in enforcement mode. |
| PolicyName | The name of the App Control policy to which the event applies. |
| PolicyID | The identifier of the App Control policy to which the event applies. |

### Enable ISG and MI diagnostic events

To enable optional 3090 success events in the Operational log, run the following commands from an elevated PowerShell window. These commands create the `TestFlags` DWORD registry value with `0x300` if it doesn't exist, or enable the required flags while preserving any existing flags if it does. The `0x300` value includes the `0x200` success-logging flag.

```powershell
$ciPath = 'HKLM:\SYSTEM\CurrentControlSet\Control\CI'
$testFlags = (Get-Item -LiteralPath $ciPath -ErrorAction Stop).GetValue('TestFlags', 0)
New-ItemProperty -LiteralPath $ciPath -Name TestFlags -PropertyType DWord -Value ($testFlags -bor 0x300) -Force -ErrorAction Stop
```

Restart your computer for the registry change to take effect.

Setting `TestFlags` doesn't enable the Verbose channel. To collect events 3091 and 3092 on Windows versions that write them to Verbose, enable that channel separately:

1. Open Event Viewer as an administrator.
2. Select **View** &gt; **Show Analytic and Debug Logs**.
3. Expand **Applications and Services Logs** &gt; **Microsoft** &gt; **Windows** &gt; **CodeIntegrity**.
4. Right-click **Verbose**, and select **Properties**.
5. On the **General** tab, select **Enable Logging**, and then select **OK**.
6. Restart your computer, reproduce the behavior that you're investigating, and review the **CodeIntegrity - Verbose** log.

If 3090 success logging isn't enabled, successful evaluations use event 3088 in the Verbose log instead. When you finish troubleshooting, disable Verbose logging if you no longer need it.

## Appendix

A list of other relevant event IDs and their corresponding description.

| Event ID | Description |
| --- | --- |
| 3001 | An unsigned driver was attempted to load on the system. |
| 3002 | Code Integrity couldn't verify the boot image as the page hash couldn't be found. |
| 3004 | Code Integrity couldn't verify the file as the page hash couldn't be found. |
| 3010 | The catalog containing the signature for the file under validation is invalid. |
| 3011 | Code Integrity finished loading the signature catalog. |
| 3012 | Code Integrity started loading the signature catalog. |
| 3023 | The driver file under validation didn't meet the requirements to pass the App Control policy. |
| 3024 | Windows App Control was unable to refresh the boot catalog file. |
| 3026 | Microsoft or the certificate issuing authority revoked the certificate that signed the catalog. |
| 3032 | The file under validation is revoked or the file has a signature that is revoked. |
| 3033 | The file under validation didn't meet the requirements to pass the App Control policy. |
| 3034 | The file under validation wouldn't meet the requirements to pass the App Control policy if it was enforced. The file was allowed since the policy is in audit mode. |
| 3036 | Microsoft or the certificate issuing authority revoked the certificate that signed the file being validated. |
| 3064 | If the App Control policy was enforced, a user mode DLL under validation wouldn't meet the requirements to pass the App Control policy. The DLL was allowed since the policy is in audit mode. |
| 3065 | If the App Control policy was enforced, a user mode DLL under validation wouldn't meet the requirements to pass the App Control policy. |
| 3074 | Page hash failure while hypervisor-protected code integrity was enabled. |
| 3075 | This event measures the performance of the App Control policy check during file validation. |
| 3076 | This event is the main App Control block event for audit mode policies. It indicates that the file would have been blocked if the policy was enforced. |
| 3077 | This event is the main App Control block event for enforced policies. It indicates that the file didn't pass your policy and was blocked. |
| 3079 | The file under validation didn't meet the requirements to pass the App Control policy. |
| 3080 | If the App Control policy was in enforced mode, the file under validation wouldn't have met the requirements to pass the App Control policy. |
| 3081 | The file under validation didn't meet the requirements to pass the App Control policy. |
| 3082 | If the App Control policy was enforced, the policy would have blocked this non-WHQL driver. |
| 3084 | Code Integrity is enforcing WHQL driver signing requirements on this boot session. |
| 3085 | Code Integrity isn't enforcing WHQL driver signing requirements on this boot session. |
| 3086 | The file under validation doesn't meet the signing requirements for an isolated user mode (IUM) process. |
| 3088 | A policy evaluation succeeded for a policy that enables ISG or managed installer. This event is written to the Verbose log when 3090 success logging isn't enabled. |
| 3089 | This event contains signature information for files that were blocked or audit blocked by App Control. One 3089 event is created for each signature of a file. |
| 3090 | *Optional.* A policy evaluation succeeded for a policy that enables ISG or managed installer. This event alone doesn't establish that ISG or managed installer was the only reason for success. |
| 3091 | A policy evaluation failed for a policy that enables ISG or managed installer and is in audit mode. This event alone doesn't establish that the file would ultimately be blocked. |
| 3092 | The enforcement mode equivalent of 3091. This event alone doesn't establish that the file was ultimately blocked. |
| 3095 | The App Control policy can't be refreshed and must be rebooted instead. |
| 3096 | The App Control policy wasn't refreshed since it's already up-to-date. |
| 3097 | The App Control policy can't be refreshed. |
| 3099 | Indicates that a policy has been loaded. This event also includes information about the options set by the App Control policy. |
| 3100 | The App Control policy was refreshed but was unsuccessfully activated. Retry. |
| 3101 | The system started refreshing the App Control policy. |
| 3102 | The system finished refreshing the App Control policy. |
| 3103 | The system is ignoring the App Control policy refresh. |
| 3104 | The file under validation doesn't meet the signing requirements for a PPL (protected process light) process. |
| 3105 | The system is attempting to refresh the App Control policy. |
| 3108 | Windows mode change event was successful. |
| 3110 | Windows mode change event was unsuccessful. |
| 3111 | The file under validation didn't meet the hypervisor-protected code integrity (HVCI) policy. |
| 3112 | Windows has revoked the certificate that signed the file being validated. |
| 3114 | Dynamic Code Security opted the .NET app or DLL into App Control policy validation. The file under validation didn't pass your policy and was blocked. |
