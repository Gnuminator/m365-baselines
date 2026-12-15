---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/overview/windows-autopatch-faq
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "gBH89sxVa7MuBJj0sR1R8WdXSFA="
last_modified: Fri, 04 Dec 2026 08:03:41 GMT
learn_updated_at: 2026-05-28T23:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-faq
sha256: a183f2b28533ac6d2b23e298ea26bd56c1b5f645ca14931f83192de62a73a337
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopatch - Frequently Asked Questions (FAQ)

This article answers frequently asked questions about Windows Autopatch.

## General

### How do I access Windows Autopatch?

You can access Windows Autopatch through both Microsoft Intune and as a standalone Graph API, which is currently in beta. See [Start using Windows Autopatch](../prepare/windows-autopatch-start-using-autopatch#use-microsoft-intune-for-windows-autopatch) to learn more about the service and how best to use it in your environment.

### What are the licensing requirements for Windows Autopatch?

Windows Autopatch is a cloud service included in Windows volume licensing. There are different features available as a part of different licenses. See the [Prerequisites](../prepare/windows-autopatch-prerequisites) to get the specifics for your subscription.

### Is Windows Autopatch available for state and local government customers?

Windows Autopatch is available to US government organizations as part of Microsoft 365 Government. Windows Autopatch is included automatically for Government Community Cloud (GCC) customers using Microsoft 365 G3 GCC, Microsoft 365 GCC G5, or Microsoft 365 GCC G5 without WDATP/CAS Unified. The $0 Windows Enterprise (OLS) activation SKU is no longer required.

Windows Autopatch is not currently supported in US Government Community Cloud High (GCC High) or Department of Defense (DoD) environments.

### How does Windows Autopatch work with Windows Update?

Windows Autopatch controls which content is approved for deployment through Windows Update based on content type. When a device is a member of a policy, then only approved content reaches that device. For example:

- If a device isn’t assigned to a feature update policy, it is offered the newest applicable version of Windows available in Windows Update.
- If that device is assigned to a feature update policy targeting Windows 11, version 25H2 then Windows Update only offers that version of Windows to that device.

### Does Windows Autopatch support co-managed devices?

Yes, co-managed devices are supported with Windows Autopatch. There are [additional prerequisites](../prepare/windows-autopatch-prerequisites#configuration-manager-co-management-requirements) for devices managed by Configuration Manager.

### What are the identity requirements to use Windows Autopatch?

Windows Autopatch supports [Microsoft Entra hybrid joined devices](/en-us/entra/identity/devices/concept-hybrid-join) and [Microsoft Entra joined devices](/en-us/entra/identity/devices/concept-directory-join). Windows Autopatch doesn't support local (on-premises) domain joined devices.

### Are there hardware requirements for Windows Autopatch?

No, Windows Autopatch doesn't require any specific hardware. However, general hardware requirements for updates are still applicable. For example, to deliver Windows 11 to your Windows Autopatch devices, they must meet [specific hardware requirements](/en-us/windows/whats-new/windows-11-requirements). Windows devices must be supported by your hardware OEM.

### Does Windows Autopatch support Dual Scan for Windows Update?

Dual Scan for Windows has been deprecated and replaced with the [scan source policy](/en-us/windows/deployment/update/wufb-wsus). Windows Autopatch supports the scan source policy if the feature updates and Windows quality updates workloads are configured for Windows Update. If feature and Windows updates are configured for WSUS, it could cause disruptions to the service and your release schedules.

## Windows Autopatch in Microsoft Intune

### Which Microsoft Intune policies use Windows Autopatch?

Microsoft Intune is dependent on Windows Autopatch deployment service for the following policies:

1. [Quality update policies](../manage/windows-autopatch-windows-quality-update-overview)
2. [Expedited update policies](/en-us/mem/intune/protect/windows-10-expedite-updates)
3. [Feature update policies](../manage/windows-autopatch-windows-feature-update-overview)
4. [Driver update policies](../manage/windows-autopatch-manage-driver-and-firmware-updates)

These policies control which content is deployed by Windows Update to your devices.

### Should I use Windows Autopatch groups or policies to manage updates?

Windows Autopatch groups are the easiest way to set up the safe rollout of updates for your devices in Microsoft Intune. They help you distribute devices into groups and automate the creation of multiple update policies based on your settings. For more information, see [Windows Autopatch groups overview](../deploy/windows-autopatch-groups-overview) and [Manage Windows Autopatch groups](../manage/windows-autopatch-manage-autopatch-groups).

Since Windows Autopatch groups create and manage update policies, the set of capabilities are the same. However, with update policies you are required to manage all configuration and policy assignments yourself.

### Can I configure when to deploy update content to the next ring with Windows Autopatch groups?

Yes; you're in control over ringed or phased deployment of updates to device groups. Windows Autopatch groups recommend intelligent defaults, but you can fully customize them to achieve your desired rollout.

### Can you change the policies and configurations created by Windows Autopatch groups?

It’s recommended to make changes using the Windows Autopatch group edit flow. Changes made to policies directly should be reflected in the Windows Autopatch group.

### Do I need to register devices with Windows Autopatch in Microsoft Intune?

There isn’t a special registration flow for Windows Autopatch in Microsoft Intune. It’s handled as a part of policy assignment. When a device is assigned to a policy, it’s registered with the Windows Autopatch deployment service for a content type (e.g. feature updates). Once registered, only approved content for that content type is deployed by Windows Update to that device.

When a device gets added to a Windows Autopatch group, it gets added to an associated Microsoft Entra group based on your configured settings. These Microsoft Entra groups are assigned to a policy that enrolls the devices into Windows Autopatch for the selected content types. Learn more about [Windows Autopatch group registration](../deploy/windows-autopatch-device-registration-overview).

### What are the Microsoft Intune permissions needed to operate Windows Autopatch?

To manage update policies and Windows Update reports, Device Configuration permission is required. This permission is available in built-in roles such as the Policy and Profile Manager roles. The permissions defined in Windows Autopatch administrator or Windows Autopatch reader roles are used to manage Windows Autopatch groups, support requests, Windows Autopatch messages, and Windows Autopatch reports. Learn more about [Role-based access control](../prepare/windows-autopatch-role-based-access-control).

### What happens if there's an issue with an update?

When there's an issue with an update, Windows Autopatch provides tools in Microsoft Intune to help you act to address it:

- [Pause](/en-us/intune/device-updates/windows/update-rings#pause), [resume](/en-us/intune/device-updates/windows/update-rings#resume), or [roll back](/en-us/intune/device-updates/windows/update-rings#uninstall) quality and feature updates using [update rings](/en-us/intune/device-updates/windows/update-rings).
- Pause or resume specific driver updates using [Windows Driver update policies](/en-us/intune/device-updates/windows/driver-updates-policy).

For more information about Microsoft 365 Apps for enterprise, see [Update controls for Microsoft 365 Apps for enterprise](../manage/windows-autopatch-microsoft-365-apps-enterprise#microsoft-365-apps-for-enterprise-update-controls).

## Hotpatch updates

### What are the eligibility requirements for hotpatch updates?

Windows 11 Enterprise E3 or E5, Windows 11 Enterprise F3, Windows 11 Education A3 or A5, Microsoft 365 Business Premium, or a Windows 365 Enterprise license. Additionally, devices must have the following in order to receive hotpatch updates: Windows 11, version 24H2 (Build 26100.2033 or later) and on the current baseline (e.g., April 2025 security update baseline (KB5055523)); an x64 (AMD/Intel) CPU; Microsoft Intune for managing the deployment of hotpatch updates with a hotpatch-enabled Windows quality update policy; Virtualization-based Security (VBS) enabled. For more information, see [Prerequisites](../prepare/windows-autopatch-prerequisites).

### Can I still restart devices as often as I want?

Yes, devices that install hotpatch updates are protected the moment the update is installed. However, if a user or your IT admin wishes to restart the PC you can do it anytime. The device stays on the hotpatch update KB/OS version even after a restart. It won't receive any new features as part of the regular servicing track until the next quarterly cumulative baseline update.

### Can I use hotpatch updates on Arm64 devices?

Yes, hotpatch updates are available for Arm64 devices. For more information, see [Arm 64 devices must disable compiled hybrid PE usage (CHPE) (Arm 64 CPU Only)](../manage/windows-autopatch-hotpatch-updates#arm-64-devices-must-disable-compiled-hybrid-pe-usage-chpe-arm-64-cpu-only).

### How do I enroll devices to receive hotpatch updates?

For more information, see [Enroll devices to receive hotpatch updates](../manage/windows-autopatch-hotpatch-updates#enroll-devices-to-receive-hotpatch-updates).

### What if some devices in my hotpatch policy aren't eligible for hotpatch updates?

The Windows quality update policy can auto-detect if your targeted devices are eligible for hotpatch updates. Ineligible devices will continue to receive the standard monthly security updates, helping ensure that your ecosystem stays protected and productive. Devices might be temporarily ineligible because the devices don't have Virtualization-based Security (VBS) enabled and running. Also, devices must have the latest baseline release installed to receive hotpatch updates. Consult the [troubleshooting guide](../manage/windows-autopatch-hotpatch-updates#troubleshoot-hotpatch-updates) to investigate ways to ensure that all your Windows 11, version 24H2 devices are configured properly for hotpatch updates. For more information on eligibility, see [Prerequisites](../prepare/windows-autopatch-prerequisites) and [ineligible devices](../manage/windows-autopatch-hotpatch-updates#ineligible-devices).

### How is hotpatching different for Windows 11 Enterprise and Windows Server 2025?

The key difference is how hotpatch updates are managed. Windows 11 Enterprise updates are managed by Windows Autopatch. Windows Server 2025 Datacenter Azure Edition is managed by Azure Update Manager (AUM). Azure Arc connected subscriptions for Windows Server 2025 Datacenter/Standard Editions can be managed through the Azure Arc Portal, AUM, or programmatically. For more information, see [Hotpatch on Windows 11 Enterprise or Windows Server 2025](../manage/windows-autopatch-hotpatch-updates#hotpatch-on-windows-11-enterprise-or-windows-server-2025).

### How can I tell which of my devices installed a hotpatch update?

Devices receiving the hotpatch update have a different KB number tracking the release and a different OS version than devices receiving the standard update that requires a restart. The monthly KB release articles indicate if the KB installed is hotpatch capable and the corresponding OS version. The following Windows Update message appears “Great news! The latest security update was installed without a restart.” Note: You'll only see this message after the first few hotpatch update installations.

### Do hotpatch updates only update common system binaries loaded in third-party processes or only Microsoft processes?

Hotpatch updates aren't limited to Microsoft processes. All Windows OS binaries that are used by third-party processes are also hotpatched. Hotpatch updates are only created for Windows OS binaries. Any process loading Windows OS binaries that have hotpatch updates installed are updated in memory before the application or operating system uses the binaries. This includes common system dynamic link libraries (DLLs) like ntdll.dll.

### How can I find out if a hotpatch update was applied to the specific DLL?

One of the ways to see the hotpatch modules is in the memory dump. Symbols for hotpatched DLLs depend on the function that receives the update. Some code that is hotpatch-updated could be public (symbols), while other functions could be private (no symbols).

### Are there kernel-mode hotpatch updates?

Yes, there are kernel-mode hotpatch updates. To understand more about hotpatch engineering, visit [Hotpatching on Windows](https://techcommunity.microsoft.com/blog/windowsosplatform/hotpatching-on-windows/2959541).

### What does a failure to apply a hotpatch update look like?

Hotpatch failures are the same as component-based servicing (CBS) failures when installing other KBs (not enough disk space or download errors for example). In addition, hotpatch update errors are recorded in the event logs. Search the system log for the keyword “hotpatch” to see if your system encountered any errors.

### Can users switch from hotpatch updates to the standard Windows monthly updates?

Yes, users can manually download the standard Windows monthly update from the Microsoft Update Catalog. In this case, the device stops receiving hotpatch updates and receives standard Windows updates until the month after the next baseline month. Since the device is still enrolled in hotpatching, the device automatically rejoins the hotpatch cadence of updates after the update is released on the baseline month.

### What does hotpatching look like from a forensic perspective?

Hotpatch update events show up in the audit logs. Using Process explorer, search for "\_hotpatch." The results display the hotpatch binaries loaded in memory. The hotpatch update KB includes a link to the CSV file listing the update payload.

### Can I get security alerts through Event Tracing for Windows (ETW) about hotpatch updates?

Hotpatch events are captured in the audit log. Search for “hotpatch” to find related errors if any were captured. For more information, see [Event Tracing for Windows (ETW)](/en-us/windows/win32/etw/event-tracing-portal).

### Do I need to test hotpatch updates if I already test monthly updates?

You should test hotpatch updates when they're released eight times a year (according to plan) and the monthly standard updates 12 times a year. There are no hotpatch updates for you to test in January, April, July, or October.

## Windows 365 Cloud PCs with Windows Autopatch

### Does Windows Autopatch support Windows 365 Cloud PCs?

Yes. If your cloud PC meets the [prerequisites](../prepare/windows-autopatch-prerequisites) for Windows Autopatch, then it is supported. For more information, see [Virtual devices](../deploy/windows-autopatch-register-devices#windows-autopatch-on-azure-virtual-desktop-workloads).

### Does Windows Autopatch on Windows 365 Cloud PCs have any feature difference from a physical device?

No. Windows 365 Enterprise Cloud PCs support all features of Windows Autopatch. For more information, see [Virtual devices](../deploy/windows-autopatch-register-devices#windows-autopatch-on-azure-virtual-desktop-workloads).

### How do my Cloud PCs appear in the Windows Autopatch admin center?

Cloud PC displays the model as the license type you've provisioned. For more information, see [Windows Autopatch on Windows 365 Enterprise Workloads](../deploy/windows-autopatch-register-devices#windows-autopatch-on-windows-365-enterprise-workloads).

## Additional Content

[Provide feedback](https://go.microsoft.com/fwlink/?linkid=2195593) or start a discussion in our [Windows Autopatch Tech Community](https://aka.ms/Community/WindowsAutopatch).
