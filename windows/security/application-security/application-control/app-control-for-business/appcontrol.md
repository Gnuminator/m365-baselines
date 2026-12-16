---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/appcontrol
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "j/HOLIkgMKsuTkvtIESJAJu7lhU="
last_modified: Fri, 04 Dec 2026 02:38:47 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol
sha256: b693379b26c5fbaab0be81e3914478cc47f52141e2e0c4aeb36e165973755ad1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# App Control for Business

## App Control for Business at a glance

Your organization is only as secure as the applications that run on your devices. With *application control*, apps must earn trust to run, in contrast to an application trust model where all code is assumed trustworthy. By helping prevent unwanted or malicious code from running, application control is an important part of an effective security strategy. Many organizations cite application control as one of the most effective means of defending against executable file-based malware.

App Control for Business (previously called *Windows Defender Application Control*) is included in Windows. App Control for Business is the next-generation app control solution for Windows and provides powerful control over what runs in your environment.

Microsoft Intune^[\[3\]](../../../overview#references)^ can configure App Control for Business in the admin console, including setting up Intune as a managed installer. Intune includes built-in options for App Control for Business and the possibility to upload policies as an XML file for Intune to package and deploy. App Control for Business helps ensure only verified apps and drivers run on your device — giving IT peace of mind and reducing risk. With Intune as a managed installer, allowing line of business apps to run is simplified. Controlling what apps and drivers run on your device helps eliminate attacks from malicious attachments or social engineered malware, so even if you click on that wrong thing, you're better protected.

### Learn more

- [App Control for Business](/en-us/windows/security/application-security/application-control/windows-defender-application-control/wdac)
- [Automatically allow apps deployed by a managed installer with App Control for Business](/en-us/windows/security/application-security/application-control/app-control-for-business/design/configure-authorized-apps-deployed-with-a-managed-installer)

## App Control for Business in depth

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](feature-availability).

Your organization's data is one of its most valuable assets... and threat actors want it. No matter what security controls you apply over your data, there are no controls to fully protect your most vulnerable target: the trusted user sitting at the keyboard. When a user runs a process, that process shares the same access to your data that the user has. So your sensitive information is easily transmitted, modified, deleted, or encrypted when a user, intentionally or not, runs malicious software. And with thousands of new malicious files created every day, relying solely on traditional methods like antivirus (AV) solutions gives you an inadequate defense against new attacks.

Application control changes Windows from a place where all code runs unless your AV solution confidently predicts it's bad, to one where code runs only if your policy says so. The cyber threats you face change rapidly, and your defenses need to change too. Government and security organizations, like the Australian Signals Directorate, frequently cite application control as one of the most effective ways to address the threat of executable file-based malware (.exe, .dll, etc.). It works alongside your AV solution to help mitigate security threats by restricting the apps that users can run and even what code runs in the System Core (kernel).

Important

Although application control can significantly harden your computers against malicious code, it's not a replacement for antivirus. You should continue to maintain an active antivirus solution alongside App Control for a well-rounded enterprise security portfolio.

Although we call it application control, the code running on your system isn't always an app. Application control extends beyond apps to also cover scripts and Microsoft installers (MSI), command-line batch files, and even interactive sessions of Windows PowerShell, which run in [Constrained Language Mode](/en-us/powershell/module/microsoft.powershell.core/about/about_language_modes).

Windows includes two application control technologies you can use depending on your organization's specific scenarios and requirements:

- **App Control for Business (App Control)**; and
- **AppLocker**

## App Control and Smart App Control

Starting in Windows 11 version 22H2, [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) brings robust application control to consumers and to some small businesses with simpler app portfolios. Smart App Control ensures only signed code runs or code predicted to be safe by our intelligent cloud-powered security service. When code is unsigned and the service is unable to predict with confidence that it's safe to run, then we block it. Over time, the code's reputation might change as the service processes new signals it receives. Meanwhile, code determined to be unsafe is always blocked.

While Smart App Control is designed for consumers, we believe it's the ideal starting point for most organizations. And since we built it entirely upon App Control for Business, you can create a policy with the same security and compatibility as Smart App Control that also trusts the line-of-business (LOB) apps your organization needs. The service Smart App Control uses to predict what code is safe to run is also available in App Control for Business and called the Intelligent Security Graph (ISG).

Smart App Control starts in evaluation mode and switches off within 48 hours for enterprise managed devices unless the user turns it on first. If you want to proactively turn off Smart App Control across your organization's endpoints, set the **VerifiedAndReputablePolicyState** (DWORD) registry value under `HKLM\SYSTEM\CurrentControlSet\Control\CI\Policy` as shown in the following table. After you change the registry value, you must run [CiTool.exe -r](operations/citool-commands#refresh-the-app-control-policies-on-the-system) for the change to take effect.

| Value | Description |
| --- | --- |
| 0 | Off |
| 1 | Enforce |
| 2 | Evaluation |

The App Control policy used for Smart App Control comes bundled with the [App Control Wizard](design/appcontrol-wizard) policy authoring tool and is also found as an [example policy](design/example-appcontrol-base-policies) at *%windir%/schemas/CodeIntegrity/ExamplePolicies/SmartAppControl.xml*. To use this example policy as a starting point for your own policy, see [Use the Smart App Control Policy to build your own base policy](design/create-appcontrol-policy-for-lightly-managed-devices#use-the-smart-app-control-policy-to-build-your-starter-policy). When using the Smart App Control example policy as the basis for your own custom policy, you must remove the option **Enabled:Conditional Windows Lockdown Policy** so it's ready for use as an App Control for Business policy.

### Microsoft Defender Antivirus and App Control

When Smart App Control is turned on, or you enable App Control with the ISG, Microsoft Defender Antivirus is set to passive or hybrid mode on systems that use a non-Microsoft antivirus solution for real-time protection. This state is expected behavior, not a bug or a sign of misconfiguration. In this state, Defender AV handles reputation checks for App Control or Smart App Control but leaves real-time protection to your chosen antivirus solution. To confirm the state and understand when it warrants investigation, see [Debugging and troubleshooting App Control](operations/appcontrol-debugging-and-troubleshooting).

## Windows edition and licensing requirements

The following table lists the Windows editions that support App Control for Business:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

App Control license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## What you should read next

- To learn more about the two application control technologies available in Windows, read [App Control for Business and AppLocker Overview](appcontrol-and-applocker-overview).
- To jump right in and get started creating policies, go revisit Smart App Control and [Use the Smart App Control policy to build your own starter policy](design/create-appcontrol-policy-for-lightly-managed-devices).
