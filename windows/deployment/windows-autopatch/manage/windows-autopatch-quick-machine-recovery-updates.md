---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-quick-machine-recovery-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LVEjYYmN7UyhEubEwqCQTUR0vos="
last_modified: Fri, 04 Dec 2026 08:59:07 GMT
learn_updated_at: 2026-11-14T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-quick-machine-recovery-updates
sha256: bba5804f053dcaaa69dfd6958bb9ae15f9dfb1fbba10ef238fd5941ce5cca3a1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quick machine recovery updates in Windows Autopatch

Quick machine recovery is a feature that automatically repairs Windows devices that can't boot because of critical large-scale failures or mass outages. If a device can't boot into the main operating system two times in a row, it tries to recover through Windows Recovery Environment (WinRE). When this event occurs, Windows enters the Windows Recovery Environment. If Microsoft provides a Quick machine recovery remediation for the outage, Windows downloads and applies it to restore the affected devices.

Windows Autopatch enables administrators to manage and deploy Quick machine recovery updates. You can choose to automatically approve these updates or require manual review and approval before deployment, so you can control the rollout process.

To learn more about Quick machine recovery, visit [Microsoft Learn Quick machine recovery docs](/en-us/windows/configuration/quick-machine-recovery/?tabs=intune).

## Default setting

To customize how you manage Quick machine recovery updates, set the approval method and deferral period within your Quality update policy. When you create a new Quality update policy, the default approval method is manual. The devices in the policy receive available Quick machine recovery fixes based on the approval method and applicability.

Note

You don't need to deploy Recovery CSP policies to enable **EnableCloudRemediation** or **EnableAutoRemediation** on Windows Autopatch-enrolled devices.

Windows Autopatch settings take precedence over device-side settings that you deploy through mobile device management (MDM) (such as Microsoft Intune and custom OMA-URI policies), Group Policy, or scripts. You can't use these methods to disable cloud remediation or automatic remediation, nor to keep cloud remediation enabled while disabling automatic remediation.

Remediations apply only after you approve them in the device's Windows quality update policy. Use **Manual approval** or **Pause** to control which remediations reach devices.

## Manage Quick machine recovery updates

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).

1. Navigate to **Windows Updates**.

1. Select **Devices** &gt; **Manage updates** &gt; **Windows updates** &gt; **Quality updates**.

1. Select **Create** and select **Windows quality update policy**.

1. Under the **Basics** section, enter a name for your new policy and select **Next**.

1. Under **Settings**, choose your approval method for Quick machine recovery updates.

1. If you choose automatic approval, select **Make updates available after** **days** to specify number days to wait before offering updates to devices.

1. Select the appropriate **Scope tags** or leave as **Default**. Then, select **Next**.

1. **Assign** the devices to the policy and select **Next**.

1. **Review** the policy and select **Create**.

Note

You can't change the approval method in an existing policy. If you need to use a different approval method, you must create a new policy.

## Approve and deploy Quick machine recovery updates

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).

1. Navigate to **Devices** &gt; **Manage updates** &gt; **Windows updates** &gt; **Quality updates**.

1. Select **Manage updates**.

1. On the **Manage quality updates** blade, locate the available Quick machine recovery update under **Release** column.

1. Select a **Release** name to see details, such as included KBs. Use this information to review the payload before manual approval. The **Approved policies** column displays the number of policies that are approved and those policies that require manual approval.

1. Select the **X of Y** under **Approved policies** to see which policies are approved or not (marked as **Needs review**).

1. Select the desired policies and select **Approve**.

You can also manually approve a single policy:

1. Navigate to **Devices** &gt; **Manage updates** &gt; **Windows updates** &gt; **Quality updates**.

1. Select an individual policy.

1. Select the **horizontal ellipses (...)** across a **Release**.

1. Select **Approve**.

Note

If a policy is set to automatic approval with a deferral period, you can manually override the deferral period and approve the update immediately, whenever needed.

## Pause a release

You can pause an approved Quick machine recovery update at any time. When paused, Windows Autopatch revokes the approval of the update, and no new devices receive it. Devices that already installed the update aren't rolled back (that is, pausing doesn't uninstall the update). To resume deployment, simply re-approve the update. Windows Autopatch then offers it again to devices that still need it, and offers it again as a newly approved update.

Important

Devices can take up to eight hours to apply new update pause settings.

**To pause a cloud-based Quality update deployment:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).

1. Navigate to **Devices** &gt; **Manage updates** &gt; **Windows updates** &gt; **Quality updates**.

1. Select **Manage updates**.

1. On the **Manage quality updates** blade, select a **Release** name to manage it. It contains details such as severity and included KBs. Use this information to review the payload before manual approval. The **Approved policies** column displays the number of polices that have been approved and those that require manual approval.

1. Select the **X of Y** under **Approved policies** to see which policies are approved.

1. Select the policies you want to pause.

1. Select **Pause**.

Consult frequently asked questions about Quick machine recovery in [Windows quality updates and .NET Framework updates](/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview).
