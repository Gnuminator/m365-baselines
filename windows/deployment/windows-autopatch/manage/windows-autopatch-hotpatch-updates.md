---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "8JVCQkxY+yjoK8BJDC5IyXlX5tQ="
last_modified: Fri, 04 Dec 2026 05:54:40 GMT
learn_updated_at: 2026-06-02T03:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates
sha256: 571f0257c55d91829869bfc21c4a3e0f70cc9b9e803af2bf0ea08f561a3257fa
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Hotpatch updates

With hotpatch updates, you can quickly take measures to help protect your organization from the evolving landscape of cyberattacks, while minimizing user disruptions. Hotpatch updates are [Monthly B release security updates](/en-us/windows/deployment/update/release-cycle#monthly-security-update-release) that install and take effect without requiring you to restart the device. By minimizing the need to restart, these updates help ensure faster compliance, making it easier for organizations to maintain security while keeping workflows uninterrupted.

Hotpatch is an extension of Windows Update and requires Windows Autopatch to create and deploy hotpatch updates to devices enrolled in the Windows Autopatch quality update policy.

## Key benefits

- Hotpatch updates streamline the installation process and enhance compliance efficiency.
- No changes are required to your existing update ring configurations. Your existing ring configurations are honored alongside hotpatch update policies.
- The [Hotpatch quality update report](../monitor/windows-autopatch-hotpatch-quality-update-report) provides a per-policy level view of the current update statuses for all devices that receive hotpatch updates.
- Hotpatch update package size is significantly smaller than the standard cumulative updates. Therefore, hotpatch updates are installed faster and consume less network bandwidth. Find additional details in [Hotpatch efficiency unlocked: Smaller update size](https://techcommunity.microsoft.com/blog/windows-itpro-blog/hotpatch-efficiency-unlocked-smaller-update-size/4460681).

## Prerequisites

To benefit from hotpatch updates, devices must meet the following prerequisites:

- One of the eligible licenses: Windows 11 Enterprise E3 or E5, Microsoft 365 F3, Windows 11 Education A3 or A5, Microsoft 365 Business Premium, or Windows 365 Enterprise
- Windows 11, version 24H2 or later
- Devices must be on the latest baseline release version to qualify for hotpatch updates. Microsoft releases baseline updates quarterly\* as standard cumulative updates. For more information on the latest schedule for these releases, see [Release notes for hotpatch](https://support.microsoft.com/topic/release-notes-for-hotpatch-in-azure-automanage-for-windows-server-2022-4e234525-5bd5-4171-9886-b475dabe0ce8).
- Microsoft Intune to manage hotpatch update deployment with the Windows quality update policy with hotpatch turned on

## Operating system configuration prerequisites

To prepare a device to receive hotpatch updates, configure the following operating system settings on the device. You must configure these settings for the device to receive the hotpatch update and to apply all hotpatch updates.

### Virtualization based security (VBS)

VBS must be turned on for a device to be offered hotpatch updates. For information on how to set and detect if VBS is enabled, see [Virtualization-based Security (VBS)](/en-us/windows/security/hardware-security/enable-virtualization-based-protection-of-code-integrity?tabs=security).

VBS is required for the hotpatch update installer to function. To enable VBS, you can use the CSP VirtualizationBasedTechnology. For more information, see [VirtualizationBasedTechnology](/en-us/windows/client-management/mdm/policy-csp-virtualizationbasedtechnology).

Note

Devices might be temporarily ineligible because they don’t have VBS enabled or aren’t currently on the latest baseline update. To ensure that all your Windows devices are eligible for hotpatch updates, configure them properly using Troubleshoot hotpatch updates. You can also find VBS status in [Autopatch alerts and remediation](/en-us/windows/deployment/windows-autopatch/monitor/alerts-remediations) with the alert 'Hotpatch – VBS not running.'

### Arm 64 devices must disable compiled hybrid PE usage (CHPE) (Arm 64 CPU Only)

CHPE (Compiled Hybrid Portable Executable) is a type of binary that improves the performance of 32‑bit (x86) applications running on Arm64 devices. CHPE binaries include both native Arm64 and x86 code, allowing Windows to run x86 applications more efficiently on Arm‑based PCs.

This requirement only applies to Arm64 CPU devices when using hotpatch updates. Hotpatch updates are not compatible with servicing CHPE OS binaries located in the `%SystemRoot%\SyChpe32` folder.

Note

CHPE is only relevant for environments where 32-bit x86 Microsoft Office or other legacy x86 applications are required on Arm64 devices.

If you're not sure what edition of applications you're running and whether they might fail when disabling CHPE, see [Choose between the 64-bit or 32-bit version of Office](https://support.microsoft.com/office/choose-between-the-64-bit-or-32-bit-version-of-office-2dee7807-8f95-4d0c-b5fe-6c6f49b8d261).

Application failure or performance issues can arise from disabling CHPE binaries. This can happen if you run a 32-bit program, such as VBA code using Declare statements or 32-bit COM Add-ins with no 64-bit alternative. To avoid these issues, update the program to 64-bit. Alternatively, identify the devices that must run these programs and exclude them from your hotpatch quality update policies.

For guidance on how to update 32-bit applications to 64-bit, see [Update app architecture from Arm32 to Arm64](/en-us/windows/arm/arm32-to-arm64).

To help ensure that all the hotpatch updates are applied, you must disable CHPE usage. Set the CHPE disable flag and restart the device. You only need to set this flag one time. The registry setting remains applied through updates.

To disable CHPE binaries, you can use the [DisableCHPE system policy CSP](/en-us/windows/client-management/mdm/policy-csp-system#disablechpe).

You can also create and/or set the following DWORD registry key: Path: `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management` DWORD key value: HotPatchRestrictions=1

Important

**Support for the 32-bit edition of Microsoft 365 Apps on Windows Arm-based devices is ending.** New feature updates stopped in October 2025, and security updates end in December 2026. If your organization is still using 32‑bit Microsoft 365 Apps on Windows Arm‑based PCs, review [End of Support for 32-bit Microsoft 365 Apps on Windows Arm-based PCs](/en-us/microsoft-365-apps/end-of-support/end-of-support-32bit-arm). There are no plans to support hotpatch updates on Arm64 devices with CHPE enabled. Disabling CHPE is only applicable to Arm64 devices.

If you choose to no longer use hotpatch updates, clear the CHPE disable flag (`HotPatchRestrictions=0`), then restart the device to turn on CHPE usage.

## Ineligible devices

Devices that don't meet one or more prerequisites automatically receive the standard Latest Cumulative Update (LCU) instead. LCUs contain monthly updates that supersede the previous month's updates containing both security and nonsecurity releases.

LCUs requires you to restart the device. LCUs are designed to help keep devices secure and compliant from month to month.

Note

If devices aren't eligible for hotpatch updates, they're offered the LCU. The LCU keeps your configured update ring settings; it doesn't change the settings.

## Release cycles

For more information about the release calendar for hotpatch updates, see [Release notes for hotpatch](https://support.microsoft.com/topic/release-notes-for-hotpatch-on-windows-11-enterprise-version-25h2-0bbaa1c7-5070-41ca-a7c9-4ead79602dbf).

- Baseline: Includes the latest security fixes, cumulative new features, and enhancements. Restart required.
- Hotpatch: Includes security updates. No restart required.

    | Quarter | Baseline updates\* (requires restart) | Hotpatch\*\* (no restart required) |
    | --- | --- | --- |
    | 1 | January | February and March |
    | 2 | April | May and June |
    | 3 | July | August and September |
    | 4 | October | November and December |

Note

- \*Occasionally, for security reasons, there can be baseline updates that require a restart outside of the planned quarterly schedule. If this happens, the existing planned baseline update cadence does not change. For example, if June becomes a baseline update, July will still also be a baseline update.
- \*\*During a hotpatch month, if a device has hotpatch updates enabled but isn't on the latest baseline update, the device will receive both the latest baseline update (restart required) and the latest hotpatch update.
- Consider when to upgrade a hotpatch-enrolled device to the latest Windows version (for example, from Windows 11, version 24H2 to version 25H2). If you upgrade devices during a baseline month, they remain on the hotpatch cycle and keep receiving the hotpatch updates seamlessly. If you upgrade a device to the latest Windows version in a hotpatch month, it switches to standard updates. In this case, you must restart the device to apply the update. Hotpatch updates resume after the following baseline update.

## Hotpatch on Windows 11 Enterprise or Windows Server 2025

Note

Hotpatch updates are also available on Windows Server and Windows 365. For more information, see [Hotpatch for Windows Server Azure Edition](/en-us/windows-server/get-started/enable-hotpatch-azure-edition).

Hotpatch updates are similar between Windows 11 and Windows Server 2025.

- Windows Autopatch manages Windows 11 updates.
- Azure Update Manager and optional Azure Arc subscription for Windows 2025 Datacenter/Standard Editions (on-premises) manages Windows Server 2025 Datacenter Azure Edition. For more information, on Windows Server and Windows 365, see [Hotpatch for Windows Server Azure Edition](/en-us/windows-server/get-started/enable-hotpatch-azure-edition).

The calendar dates, eight hotpatch months, and four baseline months, planned each year are the same for all the hotpatch-supported operating systems (OS). There can be additional baseline months for one OS (for example, Windows Server 2022), while there are hotpatch months for another OS, such as Server 2025 or Windows 11, version 24H2. Review the release notes from [Windows release health](/en-us/windows/release-health/) to keep up to date.

## Enroll devices to receive hotpatch updates

Note

If you're using Windows Autopatch groups and want your devices to receive hotpatch updates, create a hotpatch update policy and assign devices to it. Turning on hotpatch updates doesn't change the deferral setting applied to devices within a Windows Autopatch group.

**To enroll devices to receive hotpatch updates:**

1. Go to the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** from the left navigation menu.
3. Under the **Manage updates** section, select **Windows updates**.
4. Go to the **Quality updates** tab.
5. Select **Create** and select **Windows quality update policy**.
6. Under the **Basics** section, enter a name for your new policy and select **Next**.
7. Under the **Settings** section, set the option **"When available, apply without restarting the device ("Hotpatch")** to **Allow**. Then, select **Next**.
8. Select the appropriate **Scope tags** or leave as **Default**. Then, select **Next**.
9. Assign the devices to the policy and select **Next**.
10. Review the policy and select **Create**.
11. You can also **Edit** the existing **Windows quality update policy** and set the **"When available, apply without restarting the device ("Hotpatch")** to **Allow**.

These steps help ensure that targeted devices that are eligible to receive hotpatch updates, are configured properly. Ineligible devices are offered the latest cumulative updates (LCU).

Note

Turning on hotpatch updates doesn't change the existing deadline-driven or scheduled installation configurations on your managed devices. Deferral and active hour settings still apply.

## Roll back a hotpatch update

Automatic rollback of a hotpatch update isn’t supported but you can uninstall them. If you experience an unexpected issue with hotpatch updates, you can investigate by uninstalling the hotpatch update and installing the LCU and restart. Uninstalling a hotpatch update is quick; however, it does require a device restart.

## Troubleshoot hotpatch updates

### Step 1: Verify the device is eligible for hotpatch updates and on a hotpatch baseline before the hotpatch update is installed

Hotpatch updates follow the hotpatch release cycle. Review the prerequisites to help ensure that the device is eligible for hotpatch updates. For information on devices that don’t meet the prerequisites, see Ineligible devices.

For the latest release schedule, see the [hotpatch release notes](https://support.microsoft.com/topic/release-notes-for-hotpatch-on-windows-11-enterprise-version-25h2-0bbaa1c7-5070-41ca-a7c9-4ead79602dbf). For information on Windows update history, see [Windows 11, version 24H2 update history](https://support.microsoft.com/topic/windows-11-version-25h2-update-history-99c7f493-df2a-4832-bd2d-6706baa0dec0).

### Step 2: Verify the device has Virtualization-based security (VBS) turned on

1. Select **Start** and enter `System information` in the **Search**.
2. Select **System information** from the results.
3. Under **System summary**, under the **Item column**, find **Virtualization-based security**.
4. Under the **Value column**, ensure that it states **Running**.

### Step 3: Verify the device is properly configured to turn on hotpatch updates

1. In Microsoft Intune, review your configured policies within Windows Autopatch. See which groups of devices are targeted with a hotpatch policy by going to the **Windows Update** &gt; **Quality Updates** page.
2. Ensure that the hotpatch update policy is set to **Allow**.
3. On the device, select **Start** &gt; **Settings** &gt; **Windows Update** &gt; **Advanced options** &gt; **Configured update policies**.
4. Find **Enable hotpatching when available**. This setting indicates that the device is enrolled in hotpatch updates as configured by Windows Autopatch.

### Step 4: Disable compiled hybrid PE usage (CHPE) (Arm64 CPU only)

For more information, see Arm 64 devices must disable compiled hybrid PE usage (CHPE) (Arm 64 CPU Only).

### Step 5: Use Event viewer to verify the device has hotpatch updates turned on

1. Right-click on the **Start** menu and select **Event viewer**.
2. Search for **AllowRebootlessUpdates** in the filter. If AllowRebootlessUpdates is set to `1`, the device is enrolled in the Windows Autopatch update policy and has hotpatch updates turned on:

    `"data": { "payload": "{\"Orchestrator\":{\"UpdatePolicy\":{\"Update/AllowRebootlessUpdates\":true}}}", "isEnrolled": 1, "isCached": 1, "vbsState": 2,`

### Step 6: Check Windows Logs for any hotpatch errors

Hotpatch updates provide an inbox monitor service that checks for the health of the updates installed on the device. If the monitor service detects an error, the service logs an event in the Windows Application Logs. If there's a critical error, the device installs the standard (LCU) update to help ensure that the device is fully secure.

1. Right-click on the **Start** menu and select **Event viewer**.
2. Search for **hotpatch** in the filter to view the logs.
