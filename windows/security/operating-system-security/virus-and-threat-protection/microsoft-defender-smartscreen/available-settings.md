---
source: https://learn.microsoft.com/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/available-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kmZad6MSAhGzPllQn/tHpwonDM4="
last_modified: Fri, 04 Dec 2026 04:53:32 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/available-settings
sha256: 56a18ea5ac33d74ce6980cab4e431b74644d425036b3267a14f80c18626e4350
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Available Microsoft Defender SmartScreen settings

Microsoft Defender SmartScreen respects Intune, Group Policy, and mobile device management (MDM) settings. You can configure Microsoft Defender SmartScreen to block suspicious content entirely, or show users a warning but allow them to continue to load the content.

See [Windows settings to protect devices using Intune](/en-us/mem/intune/protect/endpoint-protection-windows-10#microsoft-defender-smartscreen-settings) for the controls you can use in Intune.

## Group Policy settings

SmartScreen uses registry-based Administrative Template policy settings.

| Setting | Description |
| --- | --- |
| Administrative Templates &gt; Windows Components &gt; Windows Defender SmartScreen &gt; Explorer &gt; Configure Windows Defender SmartScreen | This policy setting controls Microsoft Defender SmartScreen's Application Reputation ("Check apps and files") feature. If you enable this setting, it turns on Microsoft Defender SmartScreen and your users are unable to turn it off. When enabling this feature, you must pick whether users may choose to ignore warnings and run an unknown or malicious program. If you disable this setting, it turns off Microsoft Defender SmartScreen and your users are unable to turn it on.If you don't configure this setting, your users can decide whether to use Microsoft Defender SmartScreen's Application Reputation feature. |
| Administrative Templates &gt; Windows Components &gt; Windows Defender SmartScreen &gt; Explorer &gt; Configure App Install Control | This policy setting allows you to control whether users can install downloaded apps from outside of the Microsoft Store. This setting does not impact opening files from USB devices, local network shares, or other non-internet sources. |
| Administrative Templates &gt; Microsoft Edge &gt; SmartScreen settings &gt; Configure Microsoft Defender SmartScreen | This policy setting lets you configure Microsoft Defender SmartScreen in the Microsoft Edge web browser. Microsoft Defender SmartScreen provides warning messages to help protect your users from potential phishing sites, tech scams, and malicious software. By default, Microsoft Defender SmartScreen is turned on.If you enable this setting, Microsoft Defender SmartScreen is turned on, and users can't turn it off. If you disable this setting, Microsoft Defender SmartScreen is turned off, and users can't turn it on. If you don't configure this setting, users can choose whether to use Microsoft Defender SmartScreen. |
| Administrative Templates &gt; Microsoft Edge &gt; SmartScreen settings &gt; Prevent bypassing Windows Defender SmartScreen prompts for sites | This policy setting lets you decide whether users can override Microsoft Defender SmartScreen warnings about potentially malicious websites. If you enable this setting, users can't ignore Microsoft Defender SmartScreen warnings and will be blocked from continuing to suspicious sites. If you disable or don't configure this setting, users can ignore Microsoft Defender SmartScreen warnings and continue to suspicious sites. |
| Administrative Templates &gt; Microsoft Edge &gt; SmartScreen settings &gt; Prevent bypassing of Microsoft Defender SmartScreen warnings about downloads | This policy setting lets you decide whether users can override Microsoft Defender SmartScreen warnings about unverified (potentially malicious) downloads. If you enable this setting, users can't ignore Microsoft Defender SmartScreen warnings and will be blocked from downloading unverified files. If you disable or don't configure this setting, users can ignore Microsoft Defender SmartScreen warnings and download unverified files. |

Note

To install the Administrative Templates ADMX file for Microsoft Edge browser policies, see [Configure Microsoft Edge](/en-us/deployedge/configure-microsoft-edge).

## MDM settings

If you manage your policies using Microsoft Intune, use these MDM policy settings. All settings support desktop computers running Windows 10/11 Pro or Windows 10/11 Enterprise, enrolled with Microsoft Intune.

- [AllowSmartScreen](/en-us/windows/client-management/mdm/policy-csp-browser#allowsmartscreen)
- [EnableAppInstallControl](/en-us/windows/client-management/mdm/policy-csp-smartscreen#enableappinstallcontrol)
- [EnableSmartScreenInShell](/en-us/windows/client-management/mdm/policy-csp-smartscreen#enablesmartscreeninshell)
- [PreventOverrideForFilesInShell](/en-us/windows/client-management/mdm/policy-csp-smartscreen#preventoverrideforfilesinshell)
- [PreventSmartScreenPromptOverride](/en-us/windows/client-management/mdm/policy-csp-browser#preventsmartscreenpromptoverride)
- [PreventSmartScreenPromptOverrideForFiles](/en-us/windows/client-management/mdm/policy-csp-browser#preventsmartscreenpromptoverrideforfiles)

## Recommended Group Policy and MDM settings for your organization

By default, Microsoft Defender SmartScreen allows users to bypass warnings, which allows users to continue to an unsafe site or run an unsafe file, even after being warned. Because of this possibility, we strongly recommend that you set up Microsoft Defender SmartScreen to block high-risk interactions instead of providing just a warning.

To better help you protect your organization, we recommend turning on and using these specific Microsoft Defender SmartScreen Group Policy and MDM settings.

| Group Policy setting | Recommendation |
| --- | --- |
| Administrative Templates &gt; Windows Components &gt; Explorer &gt; Configure Windows Defender SmartScreen | **Enable with the Warn and prevent bypass option.** Stops users from ignoring warning messages about malicious files downloaded from the Internet. |
| Administrative Templates &gt; Microsoft Edge &gt; SmartScreen settings &gt; Configure Microsoft Defender SmartScreen | **Enable.** Turns on Microsoft Defender SmartScreen. |
| Administrative Templates &gt; Microsoft Edge &gt; Prevent bypassing Windows Defender SmartScreen prompts for sites | **Enable.** Stops users from ignoring warning messages and continuing to a potentially malicious website. |
| Administrative Templates &gt; Microsoft Edge &gt; Prevent bypassing of Microsoft Defender SmartScreen warnings about downloads | **Enable.** Stops users from ignoring warning messages and downloading an unverified file. |

| MDM setting | Recommendation |
| --- | --- |
| Browser/AllowSmartScreen | **1.** Turns on Microsoft Defender SmartScreen. |
| Browser/PreventSmartScreenPromptOverride | **1.** Stops users from ignoring warning messages and continuing to a potentially malicious website. |
| Browser/PreventSmartScreenPromptOverrideForFiles | **1.** Stops users from ignoring warning messages and continuing to download potentially malicious files. |
| SmartScreen/EnableSmartScreenInShell | **1.** Turns on Microsoft Defender SmartScreen in Windows. Requires at least Windows 10, version 1703. |
| SmartScreen/PreventOverrideForFilesInShell | **1.** Stops users from ignoring warning messages about malicious files downloaded from the Internet. Requires at least Windows 10, version 1703. |

Note

For a list of settings available for Enhanced phishing protection, see [Enhanced phishing protection](enhanced-phishing-protection#configure-enhanced-phishing-protection-for-your-organization).
