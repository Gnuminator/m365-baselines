---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GA/fXV92aiICqT3OegFDPoEOXHk="
last_modified: Fri, 04 Dec 2026 02:51:57 GMT
learn_updated_at: 2026-09-17T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/control-install
sha256: 2926709dafd41914edf7999f896f292abc8b059138a8fe7cdc2264c7cfe15e39
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Control Installing and Using New Outlook

This article provides guidance for administrators who want to control the installation of the new Outlook in an organization and how users access and use the app.

## Prevent users from switching to new Outlook

Some administrators might choose to hide the **Try the new Outlook** toggle from appearing in the classic Outlook for Windows until the organization is ready to migrate the Outlook app.

Hiding the "new Outlook" toggle is available as a cloud policy in the Microsoft 365 Apps admin center. To set up the policy:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com).
2. Under **Customization**, select **Policy Management**.
3. Select **Create**.
4. Search for the **Hide the "Try the new Outlook" toggle in Outlook** policy, and then enable it.

Alternatively, you can use the following Windows registry key to hide the **Try the new Outlook** toggle:

```console
Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Options\General]
"HideNewOutlookToggle"=dword:00000000
```

To later enable the policy, set the registry key to 1:

```console
Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Options\General]
"HideNewOutlookToggle"=dword:00000001
```

For more information about this process, see the [Use the registry to enable or disable the "Try the new Outlook" toggle in classic Outlook](/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook#use-the-registry-to-enable-or-disable-the-new-outlook-toggle-in-outlook-desktop) section of "Enable or disable user access to Outlook for Windows in Exchange Online."

## Block new Outlook preinstallation on Windows

**Windows 11**

Windows 11 builds later than 23H2 have the new Outlook app preinstalled for all users. Currently, there isn't a way to block the new Outlook from being installed in these builds. If you prefer not to have new Outlook show up on your organization's devices, you can remove it after it's installed during the update.

To remove the app package, run the [Remove-AppxProvisionedPackage](/en-us/powershell/module/dism/remove-appxprovisionedpackage) cmdlet by using the *PackageName* parameter value, `Microsoft.OutlookForWindows`. After the package is removed, Windows updates won't reinstall new Outlook.

Run the following command in Windows PowerShell:

```PowerShell
Remove-AppxProvisionedPackage -AllUsers -Online -PackageName (Get-AppxPackage Microsoft.OutlookForWindows).PackageFullName
```

Additionally, remove the following Windows orchestrator registry value:

```console
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\WindowsUpdate\Orchestrator\UScheduler_Oobe\OutlookUpdate
```

For any device that installed the March 2024 Non-Security Preview release (or later cumulative update) for Windows 11, version 23H2, Windows Orchestrator respects the deprovisioning cmdlet. Therefore, it's not necessary to remove this registry value in this case.

**Windows 10**

The new Outlook app is automatically installed on Windows 10 devices as part of the following updates:

- The optional Windows 10 release on January 28, 2025
- The monthly security update release for Windows 10 on February 11, 2025

To prevent the installation of new Outlook on your organization's devices, add the following registry value:

```console
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\WindowsUpdate\Orchestrator\UScheduler_Oobe
```

Then, add a REG\_SZ registry setting that's named **BlockedOobeUpdaters**, and give it a value of `["MS_Outlook"]`.

To remove the app package after it's installed, run the [Remove-AppxProvisionedPackage](/en-us/powershell/module/dism/remove-appxprovisionedpackage) cmdlet by using the *PackageName* parameter value, `Microsoft.OutlookForWindows`.

Run the following command in Windows PowerShell:

```PowerShell
Remove-AppxProvisionedPackage -AllUsers -Online -PackageName (Get-AppxPackage Microsoft.OutlookForWindows).PackageFullName
```

After the package is removed, Windows updates won't reinstall new Outlook.

**User installations**

In cases of user installations (for example, if users use the toggle to install the new Outlook for Windows), run [Remove-AppxPackage](/en-us/powershell/module/appx/remove-appxpackage). The AppxPackage cmdlets are used to manage applications for current users, and AppxProvisionedPackage cmdlets are used to manage default applications for both current and future users of the system.

Run the following Windows PowerShell command to remove the new Outlook for Windows for all users:

```PowerShell
Remove-AppxPackage -AllUsers -Package (Get-AppxPackage Microsoft.OutlookForWindows).PackageFullName
```

Tip

To verify that the app is installed, check whether the logs folder exists under: `%localappdata%\Microsoft\Olk\logs`. In some cases, users might not have the app installed but might see the pinned icon as a placeholder in the Start menu. The new Outlook app is then installed when users select the icon. You can manage Windows Start pins by following the instructions in [Customize the Start layout](/en-us/windows/configuration/start/layout?tabs=intune-10%2Cintune-11&amp;pivots=windows-11). Users might also see the new Outlook app in the **Recommended (Win11)** or **Suggested (Win10)** sections of the Start menu on consumer devices.

## Block new Outlook installation as part of Mail and Calendar deprecation

Users can switch to new Outlook from the Mail and Calendar apps that are included in Windows. Support for Windows Mail and Calendar ended on December 31, 2024. We're automatically switching active users to the new Outlook app.

If you want to block users from getting the new Outlook from Windows Mail and Calendar applications, you can uninstall these apps from the user's devices.

To uninstall the apps, follow the instructions in [Remove-AppxProvisionedPackage](/en-us/powershell/module/dism/remove-appxprovisionedpackage) to remove the app package by using the *PackageName* parameter that has the value, `microsoft.windowscommunicationsapps`.

Run the following Windows PowerShell command:

```PowerShell
Get-AppxProvisionedPackage -Online | Where {$_.DisplayName -match "microsoft.windowscommunicationsapps"} | Remove-AppxProvisionedPackage -Online -PackageName {$_.PackageName}
```

To remove the Mail and Calendar apps for current users, run the following [Remove-AppxPackage](/en-us/powershell/module/appx/remove-appxpackage) command in Windows PowerShell:

```PowerShell
Remove-AppxPackage -AllUsers -Package (Get-AppxPackage microsoft.windowscommunicationsapps).PackageFullName
```

Alternatively, you can remove the apps through Intune or by following the instructions in [Uninstall applications with Configuration Manager](/en-us/mem/configmgr/apps/deploy-use/uninstall-applications).

## Prevent users from acquiring new Outlook from Microsoft Store

The new Outlook for Windows app is also available in the Microsoft Store. To prevent users from downloading the app from the store, you can block store access by following the instructions in [Configure access to the Microsoft Store app](/en-us/windows/configuration/store).

## Opt out of new Outlook migration

Admins can disable the user setting for automatic migration to prevent users from being switched to the new Outlook.

#### Policy: Manage user setting for new Outlook automatic migration

The policy can be configured by using the following values:

- **Not set (Default)**: If you don’t configure this policy, the user setting for automatic migration remains uncontrolled, and users can manage it themselves. By default, this setting is enabled.
- **1 (Enable)**: If you enable this policy, the user setting for automatic migration is enforced. Automatic migration to the new Outlook is allowed, and users can't change the setting.
- **0 (Disable)**: If you disable this policy, the user setting for automatic migration is turned off. Automatic migration to the new Outlook is blocked, and users can't change the setting.

Note

This policy doesn't apply to migrations that are initiated through the "Admin-Controlled Migration to New Outlook" policy. For more information, see: [Admin-Controlled Migration Policy](../manage/admin-controlled-migration-policy#hide-the-toggle-in-new-outlook-for-windows).

#### Configuring the policy using the Windows registry

To disable automatic migration:

```console
[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook\preferences]
"NewOutlookMigrationUserSetting"=dword:00000000
```

To enable automatic migration:

```console
[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook\preferences]
"NewOutlookMigrationUserSetting"=dword:00000001
```

#### Setting in Group Policy

You can download the latest Group Policy Administrative Template file from the [Microsoft Download Center](https://www.microsoft.com/download/details.aspx?id=49030).

#### Setting in Cloud Policy

You can also set this policy through the [Cloud Policy](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy) service from the [Microsoft 365 Apps admin center](https://config.office.com/). For more information about Cloud Policy, see [Overview of Cloud Policy service for Microsoft 365](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy).

Tip

You can manage this setting in Intune using Administrative Template files because it's an ADMX policy. For more information, see [Use Windows 10/11 templates to configure group policy settings in Microsoft Intune](/en-us/mem/intune/configuration/administrative-templates-windows?tabs=template). Download the latest ADMX template from [Microsoft Download Center](https://www.microsoft.com/en-us/download/details.aspx?id=49030&amp;msockid=22d43a6aa2e46c5b0a7c29aea3576d18).

## Conditional access to the new Outlook App

Many organizations have common access concerns that Conditional Access policies can help resolve. For example:

- Requiring multifactor authentication for users
- Blocking or granting access from specific locations
- Blocking risky sign-in behaviors
- Requiring organization-managed devices to be used

A more granular control can be offered by using OWA Mailbox Policies together with the *ConditionalAccessPolicy* parameter. For example, when users are on noncompliant devices, OWA mailbox policies limit their capabilities. For example, restricting attachments.

To learn more about Conditional Access and how to configure it, follow the instructions in [Require compliant, hybrid joined devices, or MFA to grant or block access](/en-us/entra/identity/conditional-access/howto-conditional-access-policy-compliant-device). To configure OWA Mailbox Policies, check [OWA Mailbox Policy - Conditional Access Policy](/en-us/powershell/module/exchange/set-owamailboxpolicy).

## Block mailbox access on new Outlook

Users might acquire the new Outlook app through various flows, as outlined in the previous sections. To prevent mailbox access from the new Outlook, regardless of how users acquire it, use an Exchange mailbox policy to block organization (work or school) mailboxes from being added to the app. This policy serves as the final block, making sure that users can't use their work or school accounts even if they have the app on their device.

Mailbox policies are applied to the work or school email account and not at the device or app level. Therefore, to prevent users from using the app together with other accounts that aren't their work or school email account, we recommend that you block access to the app (as discussed in previous sections).

To manage mailbox access, follow the instructions in [Enable or disable user access to Outlook for Windows in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook#enable-or-disable-the-new-outlook-for-windows-for-an-individual-mailbox).

## How to enable new Outlook for Windows Public Preview in DoD and GCC High

The audience for this article is strictly limited to DoD/DoW and GCC High tenants.

New Outlook for Windows Public Preview gives organizations using the GCC High and DoD sovereign instances an early opportunity to validate the new Outlook experience in their environment, identify blockers, and provide feedback before broader availability. The Microsoft 365 roadmap item [564913](https://www.microsoft.com/en-us/microsoft-365/roadmap?searchterms=564913#Roadmap). identifies the feature as “New Outlook for Windows for GCC-H and DoD,” with GCC High and DoD as the cloud environments.

**1. Identify where you want to test the Public Preview of new Outlook**

New Outlook remains off by default, requires administrative action to enable supported sovereign environments, and does not automatically switch users from classic Outlook. Organizations in both GCC-High and DoD can participate in the Public Preview using policies and by enabling specific devices.

We recommend starting with a test tenant that can exercise realistic scenarios, including sizable mailboxes, shared mailboxes, calendar workflows, attachments, Teams-integrated flows, People, Settings, and Copilot chat.

**2. Install the new Outlook client**

New Outlook is installed with Windows 11. If you had previously removed the app from devices, it will need to be reinstalled. Install new Outlook for Windows using the installer links at [Deployment overview for the new Outlook for Windows | Microsoft Learn](/en-us/microsoft-365-apps/outlook/get-started/deployment-new-outlook).

The classic Outlook toggle will not be available during the initial Public Preview, so users should not expect to access the Preview by toggling from classic Outlook. The toggle is expected to rollout in classic Outlook in August 2026. Once the toggle is available, you will need to ensure that it is enabled in classic Outlook to exercise that migration path. Note the toggle will only display if the classic user has all accounts in the same sovereignty (including the subscription account).

**3. Configure the preview environment**

Once the application is installed on the device, to determine which Preview environment your tenant is using, the goal is to configure the registry key for your cloud as follows:

**GCC High**

[HKEY\_CURRENT\_USER\Software\Microsoft\office\16.0\outlook]

"NewOutlookForWindowsCloudType"=dword:00000003

**DoD**

[HKEY\_CURRENT\_USER\Software\Microsoft\office\16.0\outlook]

"NewOutlookForWindowsCloudType"=dword:00000004

These registry keys are required to point the new Outlook client to the correct sovereign cloud environment. If not set, new Outlook will default to the Worldwide end point and will not find your accounts.

The options available to set up the above are:

- Preferred option: CPS (Cloud Policy Setting)
- Alternative option: GPO (Group Policy)
- Alternatively, you can use any other direct method your organization is currently using to set up Windows registry keys (e.g., via PowerShell script via the console, etc.)

**Policy Setting via CPS:**

To set up the policy:

1. Sign in to the Microsoft 365 App Admin Center:

    - GCC High: https://config.office365.us
    - DoD: https://config.apps.mil
2. Under Customization, select Policy Management.
3. Select Create.
4. Set up the policy: follow the steps in Policy Creation UI as described below.

![Screenshot showing the new Outlook CPS policy configuration settings for GCC High and DoD as it is shown in the M365 Admin Center.](../media/monarch-dod-gcch-admin-guide-final/image.png)

**Policy Setting via GPO:**

To set up the policy:

1. Go to the [Administrative Template files (ADMX/ADML) for Microsoft Office download center](https://www.microsoft.com/en-us/download/details.aspx?id=49030)
2. To download and extract the ADMX/ADML and OPAX/OPAL files:
    - Select the **Download** button and then select either the 32-bit (x86) or 64-bit (x64) files, or both. The ADMX/ADML files are the same for both.
    - Select **Next** and the select a location to save the files.
    - Go to the location where you saved the downloaded files, and double-click the **admintemplates.exe**, and follow the instructions to extract the files. To set up the policy, follow the steps in the policy setup UI.

![Screenshot showing the new Outlook GPO policy configuration settings for GCC High and DoD.](../media/monarch-dod-gcch-admin-guide-final/image2.png)

**4. Controlling access**

Ensure that new Outlook can be used by the user. Your organization may have previously blocked access in your tenant. Instructions to Allow/Block individual user access and shared mailboxes access to new Outlook are available here: [Enable or disable access to Outlook for Windows | Microsoft Learn](/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook). Note that both the shared mailbox and the user accessing the shared mailbox will need to have access to new Outlook.

Set the policies to enable the toggle for users to ensure you can test the toggle experience when the toggle becomes available (est by mid-August 2026 via June fork). Instructions to control migration from classic Outlook to new Outlook are here - [Control Installing and Using New Outlook | Microsoft Learn](/en-us/microsoft-365-apps/outlook/get-started/control-install).

We recommend you also take the time to compare classic Outlook policies to new Outlook policies: [Map Classic Outlook Policies to New Outlook - Outlook | Microsoft Learn](/en-us/troubleshoot/outlook/installation/map-classic-outlook-policies-to-new-outlook).

**5. Add accounts after the tenant is enabled**

With the prerequisites in place (app installed, environment set, mailbox enabled and user can toggle) you are ready to start up the app. When Outlook opens it will request you add an account. Add an enabled account from your tenant. The first account added becomes the default primary account, and additional accounts can be added afterward via the Add account flow at the bottom of the Folder pane. Auto mapped mailboxes will populate if configured.

All accounts must be in the same sovereign cloud environment but not necessarily from the same tenant. Microsoft is working on multi-environmental support (e.g. accounts can be added from Worldwide, GCC-H \*and\* DoD into the same client), but that capability is not yet available. The roadmap will be updated when we have an estimated availability date.

If you would like to block users from adding accounts from different tenants, you can do so with [this policy example](/en-us/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps#example-5).

**6. Exercise real-world scenarios**

Use the Public Preview to validate workflows that matter to your organization. Focus on:

- Adding accounts with sizable mailboxes.
- Accessing and using shared mailbox folders.
- Using Search.
- Sending and receiving attachments with images.
- Scheduling and editing meetings and meeting series.
- Using the People app.
- Using integrated flows with Teams.
- Viewing and changing Settings.
- Using Copilot chat.

Include **pilot** users who can exercise unique workflows. Enroll a **small set of champions** who can help identify issues unique to their business area, such as delegates and users who rely on shared mailboxes or specialized organizational processes.

**7. Toggle Visibility in classic Outlook**

The toggle to switch to new Outlook in classic Outlook will be shown to GCC-H and DoD users if all of the following conditions are satisfied:

1. The user is on prerequisite version:
    - In Current Channel, for builds &gt;= 16.0.20225.20000
    - In Monthly Enterprise Channel, for builds &gt;= 16.0.20326.20000
2. New Outlook cloud selection policy is set, i.e. either the "Select the cloud environment for the new Outlook application" CPS/GPO policy or for the NewOutlookForWindowsCloudType registry value
3. All email accounts in the classic Outlook profile belong to the cloud selected with the policy
4. The signed-in Office user (File -&gt; Office Account) belongs to the cloud selected with the policy

**8. Use classic Outlook side-by-side**

During the Preview and throughout your adoption process, we recommend users run classic Outlook and new Outlook side-by-side to maintain productivity. Users can switch back and forth or run them concurrently. This helps to familiarize users with new Outlook. Pin both apps to the taskbar to simplify access.

Ask pilot users to stay in the new Outlook as much as possible, and when they return to classic Outlook, capture why they needed to do so. This feedback helps identify blockers and helps prioritize product development efforts.

**9. Submit feedback to the right channel**

There are two main types of feedback:

1. **Feature not functioning correctly** — Submit in-app feedback when you encounter product issues. This collects user verbatims that are available in the Microsoft 365 admin center for you and to the Outlook team.
2. **Product does not yet meet your needs** — If a workflow requires functionality that is not available in new Outlook, capture your needs and work with your CSAM/CSA to validate it against [roadmap](https://aka.ms/newoutlookroadmap), [release notes](https://aka.ms/newoutlookreleasenotes), and [feature comparison](https://aka.ms/newoutlookfeaturecomparison) resources to see if it is in development or rolling out.

**10. Prepare for migration**

Use the Preview period to begin migration preparation. Recommended actions include identifying pre-migration work, performing COM add-in inventory, and working with CSAs through the process. COM add-ins are not supported in the new Outlook and organizations should transition to web add-ins. CSAs can help you in this effort. Ensure that you have a plan for user training and change management.
