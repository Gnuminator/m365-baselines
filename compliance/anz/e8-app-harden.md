---
source: https://learn.microsoft.com/compliance/anz/e8-app-harden
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FBp1Rrz/U72chBnAQU33Toim7qE="
last_modified: Sat, 05 Dec 2026 08:22:52 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-app-harden
sha256: 66efe2a6b2ac594c686ad5b64449b1ed0d40f652998ff8fedb3356ecf757a76a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Essential Eight user application hardening - Essential Eight

Adversaries often target workstations using malicious websites, emails, or removable media in an attempt to extract sensitive information. Hardening applications on workstations is an important part of reducing this risk. Due to its effectiveness, User App Hardening is one of the Essential 8 from the ACSC's [Strategies to Mitigate Cyber Security Incidents](https://www.cyber.gov.au/acsc/view-all-content/strategies-to-mitigate-cyber-security-incidents).

Adversaries frequently attempt to exploit vulnerabilities found in older, unsupported versions of applications. Newer versions of Microsoft products offer significant improvements in security features, functionality, and provide increased stability. It's often the lack of improved security features that allows an adversary to easily compromise older versions of applications. To reduce this risk, the latest supported version of Microsoft products should be used.

## Resources and references

For ease of reference, Intune requires the following policies are deployed for the associated control:

- [OfficeMacroHardening-PreventActivationofOLE.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE.ps1)
    - This PowerShell script is used to meet the following controls:
        - Microsoft Office is configured to prevent activation of OLE packages.
- [UserApplicationHardening-RemoveFeatures.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/scripts/UserApplicationHardening-RemoveFeatures.ps1)
    - This PowerShell script is used to meet the following controls:
        - Internet Explorer is disabled or removed.
        - .NET Framework 3.5 (includes .NET 2.0 and 3.0) is disabled or removed.
        - Windows PowerShell 2.0 is disabled or removed.
- [ACSC Microsoft Edge Hardening Guidelines](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/tree/main/edge)
    - This Intune Device Configuration profile is used to meet the following controls:
        - Web browsers don't process web advertisements from the internet.
        - ACSC or vendor hardening guidance for web browsers is implemented.
- [ACSC Windows Hardening Guidelines – Attack Surface Reduction Rules](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/policies/ACSC%20Windows%20Hardening%20Guidelines-Attack%20Surface%20Reduction.json)
    - This Intune Endpoint Security Attack Surface Reduction rule profile is used to meet the following controls:
        - Microsoft Office is blocked from creating child processes.
        - Microsoft Office is blocked from creating executable content.
        - Microsoft Office is blocked from injecting code into other processes.

## Web Browsers don't Process Java from the internet

Java isn't installed by default on Windows 10 or Windows 11.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1486 | Java isn't installed by default on Windows 10 or Windows 11. |

## Web browsers don't process web advertisements from the internet

All available configuration options for disabling advertisements in Microsoft Edge are configured when deploying the Microsoft Edge Security Baseline and ACSC hardening for Microsoft Edge.

More blocking can be achieved using third party extensions for Microsoft Edge, network filtering at the gateway or use of a Protected DNS service. However, implementing these items is outside the scope of this document.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1485 | The policy '*Ads setting for sites with intrusive ads*' has been configured to *Enable*. |

## Internet Explorer 11 is disabled or removed

Internet Explorer 11 isn't present on Windows 11.

On the 15 June 2022, Microsoft [retired Internet Explorer 11](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/internet-explorer-11-desktop-app-retirement-faq/ba-p/2366549). For an organization that still requires Internet Explorer for legacy compatibility, Internet Explorer mode (IE mode) in Microsoft Edge provides a seamless, single browser experience. Users can access legacy applications from within Microsoft Edge without having to switch back to Internet Explorer 11.

After the admin has configured IE mode, organizations can disable Internet Explorer 11 as a standalone browser. The Internet Explorer 11 icons in the Start Menu and on the Task Bar are removed. Users are redirected to Microsoft Edge when attempting to launch shortcuts or file associations that use Internet Explorer 11 or when directly invoking the iexplore.exe binary.

To configure Internet Explorer to open directly within Microsoft Edge for specific websites, configure IE mode policies. For more information, see [Configure IE mode Policies](/en-us/deployedge/edge-ie-mode-policies#configure-sites-on-the-enterprise-site-list).

### Implementation details for disabling Internet Explorer 11

To use Intune to disable Internet Explorer 11 as a standalone browser for Windows 10 devices:

1. Create a new Settings Catalog policy.
2. Browse by category, and search for: *Disable Internet Explorer 11 as a standalone browser (User)*.
3. Go to \*Administrative Templates\Windows Components\Internet Explorer and select the setting: *Disable Internet Explorer 11 as a standalone browser (User)*.
4. Enable the setting *Disable Internet Explorer 11 as a standalone browser (User)*.
5. Deploy the policy to a set of devices or users.

In addition, to completely remove Internet Explorer 11:

1. Add the [UserApplicationHardening-RemoveFeatures.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/scripts/UserApplicationHardening-RemoveFeatures.ps1)as a PowerShell script with the following options:

- Run this script using the logged on credentials: **No**
- Enforce script signature check: **No**
- Run script in 64-bit PowerShell Host: **No**

1. Assign the script to a deployment group.

Note

This script also disables .NET Framework 3.5 (includes .NET 2.0 and 3.0) and Windows PowerShell 2.0.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1666 | The policy '*Configure the Enterprise Mode Site List*' is configured with a list of organization specific websites. Internet Explorer 11 has been removed by either the policy '*Disable Internet Explorer 11 as a standalone browser*' configured as *Enable*, or removed by use of a script. |

## Microsoft Office is blocked from creating child processes

Blocking Microsoft Office from creating child processes can be accomplished via an Attack Surface Reduction (ASR) Endpoint Security policy, deployed via Intune.

Microsoft has made available an Intune implementation of the [ACSC Windows Hardening Guidance on GitHub](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines).The[ASR rule to block Microsoft Office from creating child processes](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/policies/ACSC%20Windows%20Hardening%20Guidelines-Attack%20Surface%20Reduction.json) is contained within this guidance.

### Implementation details for blocking creation of child processes

To implement blocking creation of child processes:

1. Navigate to [Graph Explorer](https://aka.ms/ge) and authenticate.
2. Create a *POST* request, using the *beta* schema to the Attack Surface Reduction policy endpoint: https://graph.microsoft.com/beta/deviceManagement/templates/0e237410-1367-4844-bd7f-15fb0f08943b/createInstance.
3. Copy the JSON in the [ACSC Windows Hardening Guidelines-Attack Surface Reduction](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/policies/ACSC%20Windows%20Hardening%20Guidelines-Attack%20Surface%20Reduction.json) policy and paste it in the request body.
4. (Optional) modify the *name* value if necessary.

This ASR Endpoint Security policy contains the specific ASR rule: Block all Office applications from creating child processes (D4F940AB-401B-4EFC-AADC-AD5F3C50688A).

Note

By importing this ASR Rule profile, Microsoft Office is blocked from creating executable content (3B576869-A4EC-4529-8536-B80A7769E899) and injecting code into other process (75668C1F-73B5-4CF0-BB93-3ECF5CB7CC84).

Note

This Attack Surface Reduction (ASR) policy configures each of the ASR rules recommended by the ACSC in audit mode. [ASR rules should be tested](/en-us/defender-endpoint/attack-surface-reduction-rules-deployment-test) for compatibility issues in any environment before enforcement.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1667 | The ASR rule '*Block all Office applications from creating child processes*' has been enabled. |

## Microsoft Office is blocked from creating executable content

Blocking Microsoft Office from creating child processes (3B576869-A4EC-4529-8536-B80A7769E899) can be accomplished via an Attack Surface Reduction (ASR) Endpoint Security policy, deployed via Intune.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1668 | The ASR rule '*Block Office applications from creating executable content*' has been enabled. |

## Microsoft Office is blocked from injecting code into other processes

Blocking Microsoft Office from creating child processes (75668C1F-73B5-4CF0-BB93-3ECF5CB7CC84) can be accomplished via an Attack Surface Reduction (ASR) Endpoint Security policy, deployed via Intune.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1669 | The ASR rule '*Block Office applications from injecting code into other processes*' has been enabled. |

## Microsoft Office is configured to prevent activation of OLE packages

Deploy the [OfficeMacroHardening-PreventActivationofOLE.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE.ps1)PowerShell script to import the registry keys that block the activation of OLE packages in Excel, PowerPoint, and Word.

### Implementation Details to prevent activation of OLE packages

To implement prevention of activation of OLE packages:

1. Add [OfficeMacroHardening-PreventActivationofOLE.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE.ps1)as a PowerShell script with the following options:

- Run this script using the logged on credentials: **Yes**
- Enforce script signature check: **No**
- Run script in 64-bit PowerShell Host: **No**

1. Assign the script to a deployment group.

Note

This PowerShell script is specifically for Office 2016 and later. A script to prevent the activation of OLE for Office 2013 is provided here: [OfficeMacroHardening-PreventActivationofOLE-Office2013.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE-Office2013.ps1).

The script is unsigned. If you have required script signing, review the following documentation to sign the script so that it can be executed on your Windows devices: [Methods of signing scripts](/en-us/powershell/module/microsoft.powershell.core/about/about_signing) and change the *Enforce script signature check* to: Yes

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1542 | Activation of OLE packages has been prevented via a script. |

## PDF software is blocked from creating child processes

Microsoft Edge is configured as the default PDF viewer on Windows 10 and Windows 11. PDF viewing can be further hardened with the policies included for ACSC or vendor hardening guidance for web browsers.

Alternatively, if your organization is using Adobe Reader as the default PDF software, configure the appropriate Attack Surface Reduction rule to block Adobe Reader from creating child processes, using the following steps:

1. In Intune, navigate to **Endpoint Security** &gt; **Attack Surface Reduction**.
2. Create (or modify) a new Attack Surface Reduction Endpoint Security Policy.
3. Set *Block Adobe Reader* from creating child processes to *Enable*.
4. Assign the Attack Surface Reduction Rule policy to a group.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1670 | The ASR rule 'Block Adobe Reader from creating child processes' has been enabled. |

## Hardening guidance for web browsers, Microsoft Office and PDF software

### Web browser and PDF software with Microsoft Edge

Microsoft Edge is installed by default on Windows 10 and Windows 11 and is the recommended web browser. Microsoft Edge is both the default browser and PDF viewer unless otherwise configured.

Microsoft and ACSC have provided guidance and specific policies to harden Microsoft Edge. Both sets of guidance should be deployed concurrently.

### Implementation details using Microsoft Edge Security Baseline

To implement the security baseline:

1. Navigate to **Endpoint Security** &gt; **Security Baselines** &gt; **Microsoft Edge Baseline**.
2. Create a new Microsoft Edge Baseline by selecting *Create Profile*.
3. Review the configuration, and assign the Security Baseline to a group.

### Implementation details for Microsoft Edge hardening guidance

To implement hardening guidance:

1. Save the [ACSC Microsoft Edge Hardening Guidelines](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/edge/policies/ACSC%20Edge%20Hardening%20Guidelines.json) policy to your local device.
2. Navigate to the [Microsoft Intune console.](https://aka.ms/in)
3. Import a policy, under *Devices &gt; Windows &gt; Configuration profiles &gt; Create &gt; Import Policy*
4. Name the policy, select Browse for files under Policy file and navigate to the saved policy from step 1.
5. Select Save

Note

Microsoft has also released [Intune policies that were put together to help organizations comply with the Australian Cyber Security Centre's (ACSC) Windows Hardening Guidelines](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines). The ACSC recommended hardening policies for Microsoft Edge are also contained within these policies.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1412, 1860 | - Deploy the Microsoft Edge Security Baseline - Deploy the ACSC Microsoft Edge Hardening Guidance. |

### Microsoft Office: Microsoft Apps for Enterprise

Microsoft Apps for Enterprise hardened with the recommended settings for [hardening Microsoft 365, Office 2021, Office 2019 and Office 2016 from the ACSC](https://www.cyber.gov.au/acsc/view-all-content/publications/hardening-microsoft-365-office-2021-office-2019-and-office-2016), as a part of the Essential 8 Configure Microsoft Office macro settings pillar.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1859 | Deploy the ACSC Office hardening guidelines. |

## Web browser, Microsoft Office and PDF software security settings can't be changed by users

When policies provided in this document are deployed via Intune, the settings that the policies contain are enforced and can't be changed by standard users.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1585 | When policies provided in this document are deployed via Intune, the settings that the policies contain are enforced and can't be changed by standard users. |

## .NET Framework 3.5 (includes .NET 2.0 and 3.0) is disabled or removed

Deploying the [*UserApplicationHardening-RemoveFeatures.ps1*](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/scripts/UserApplicationHardening-RemoveFeatures.ps1) PowerShell script turns off the .NET Framework 3.5 (includes .NET 2.0 and 3.0) feature, if installed.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| ISM-1655 | .NET Framework 3.5 (includes .NET 2.0 and 3.0) is disabled or removed. |

## Windows PowerShell 2.0 is Disabled or Removed

Deploying the [*UserApplicationHardening-RemoveFeatures.ps1*](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/scripts/UserApplicationHardening-RemoveFeatures.ps1) PowerShell script turns off the Windows PowerShell 2.0 feature, if installed.

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1612 | Windows PowerShell 2.0 is disabled or removed using the supplied script. |

## PowerShell is configured to use Constrained Language Mode

Constrained Language Mode is enabled as a part of the Essential Eight Application Control mitigation strategy document.

## Blocked PowerShell script executions are centrally logged and protected from unauthorized modification and deletion, monitored for signs of compromise, and actioned when cyber security events are detected

Microsoft Defender for Endpoint (MDE) can be used to obtain and retain logs from endpoints that can be used for detection of cyber security events.

Script execution can be audited natively in Microsoft Defender for Endpoint Advanced Hunting. Microsoft Defender for Endpoint Advanced Hunting capability logs multiple Application Control events, including event ID 8029, which reports on blocked scripts or scripts enforced to run on Constrained Language Mode.

Alternatively, Event Forwarding of WDAC events can be used to monitor them in a third-party monitoring solution.

References:

[Understanding Application Control event IDs (Windows) - Windows security](/en-us/windows/security/threat-protection/windows-defender-application-control/event-id-explanations#windows-applocker-msi-and-script-log) | [Query Application Control events with Advanced Hunting (Windows) - Windows security](/en-us/windows/security/threat-protection/windows-defender-application-control/querying-application-control-events-centrally-using-advanced-hunting#action-types)

Intune can be used to seamlessly onboard devices into MDE.

## Command line process creation events are centrally logged

As with blocked PowerShell script executions, command line process creation events that are precursors for indications of compromise are collected when a device is enrolled into Defender for Endpoint. Events can be viewed in the Defender for Endpoint portal, on the **device page** under **Timeline**.

## Implementation details for onboarding endpoints into Microsoft Defender for Endpoint

To implement onboarding endpoints into MDE:

1. Create a new Windows Configuration Profile with a type of **Template** &gt; **Microsoft Defender for Endpoint (desktop devices running Windows 10 or later)**.
2. Set *Expedite telemetry reporting frequency* to *Enable*.
3. Assign the policy to a deployment group.

Once devices are onboarded to MDE, PowerShell executions are captured for review and action can be taken if necessary. For more information, see [Take response actions on a device in Microsoft Defender for Endpoint](/en-us/defender-endpoint/respond-machine-alerts).

| **ISM control Mar 2025** | **Mitigation** |
| --- | --- |
| 1664, 1665, 1405 | Application Control event IDs are captured by Defender for Endpoint when devices are enrolled into Defender for Endpoint. |
| 1899 | Command line process creation events that are precursors for indications of compromise are captured by Defender for Endpoint when devices are enrolled into Defender for Endpoint. |
