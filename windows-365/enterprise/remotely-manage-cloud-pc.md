---
source: https://learn.microsoft.com/windows-365/enterprise/remotely-manage-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LLJYdgBq0W6Va5vqfY4kjD6p47k="
last_modified: Fri, 04 Dec 2026 07:43:04 GMT
learn_updated_at: 2026-10-15T20:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/remotely-manage-cloud-pc
sha256: dda5bba20e9f0397f8ad66cbe943b95401e2dc92cfb127067663a2a130c34224
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remotely manage Windows 365 devices

You can remotely manage Cloud PCs in Intune just like any other managed device. For more information, see [Use remote actions to manage devices using Intune](/en-us/mem/intune/remote-actions/device-management).

Cloud PCs support the following remote management actions:

| Remote action | Bulk action support? |
| --- | --- |
| [Collect diagnostics](/en-us/mem/intune/remote-actions/collect-diagnostics) | Yes |
| [Create Cloud PC manual restore point](create-manual-restore-point) | Yes |
| [Deprovision](end-grace-period) | Yes |
| Full Scan | No |
| [Place Cloud PC Under Review](place-cloud-pc-under-review) | Yes |
| Power Off (Windows 365 Flex) (preview) | Yes |
| Power On (Windows 365 Flex) (preview) | Yes |
| Quick Scan | No |
| [Remove Cloud PCs from review](place-cloud-pc-under-review) | Yes |
| Rename Windows app display name | No |
| [Reprovisioning](provisioning#reprovisioning) | Yes |
| [Resize](resize-cloud-pc) | Yes |
| Restart | Yes |
| [Restore](restore-overview) | Yes |
| [Share Cloud PC restore point to storage](share-restore-points-storage) | Yes |
| Sync | Yes |
| [Troubleshoot](health-checks-connectivity) | Yes |
| Update Windows Defender | No |

## Bulk device actions for Cloud PCs

You can perform bulk device actions for Cloud PCs in [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices**&gt; **All devices** &gt; **Bulk device actions**. You can run remote actions for up to 5,000 Cloud PCs at a time. The group used must be a user group, not a device group. For more information about bulk actions, see [Use bulk device actions](/en-us/mem/intune/remote-actions/bulk-device-actions).

You can also perform bulk device actions for Cloud PCs per provisioning policy. In [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices**&gt; **Provision Cloud PCs**, select a provisioning policy. Under **Devices**, you can select devices and the device action you want to take.

## Cloud PC actions report

To view the status of Cloud PC device actions, in the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices**&gt; **Monitor** and select the [Cloud PC actions report](report-cloud-pc-actions).

## Windows 365 Flex Cloud PCs

Windows 365 Flex Cloud PCs support remote actions like Enterprise Cloud PCs.

### End user's power state

One difference is that a Windows 365 Flex Cloud PC power state is determined by the end user. When a Windows 365 Flex Cloud PC is on, remote actions are started immediately. If a Windows 365 Flex Cloud PC is powered off, remote actions start as soon as the Cloud PC is powered on. When a Cloud PC is powered on, it uses a license that others can't use. When the Cloud PC is powered off, the license is freed up so others can use it.

You can view the power state for Windows 365 Flex Cloud PCs in the Intune portal on the devices **Properties** page.

You can remotely power on and off a Windows 365 Flex Cloud PC. When you power on a Windows 365 Flex Cloud PC, a license is automatically consumed. When you power off a Windows 365 Flex Cloud PC:

- Any user currently signed in is signed off.
- Unsaved data on the Cloud PC is lost.

You can also power on and power off Windows 365 Flex Cloud PCs in bulk to help with:

- Run an update.
- Apply an application across all Cloud PCs.
- Make sure Cloud PCs are on for an incoming shift.
- Manage concurrency limits.

### Bulk reprovision Windows 365 Flex Cloud PCs in Shared mode

For Windows 365 Flex Cloud PCs in Shared mode, you can [bulk reprovision](/en-us/windows-365/enterprise/windows-365-flex-shared-bulk-reprovision) all the Cloud PCs in a provisioning policy. Admins can also select the percentage of Cloud PCs that are available for users to connect without being affected by the reprovisioning process.

### Delete user experience storage for Windows 365 Flex Cloud PCs in Shared mode and Cloud Apps

Each policy has a defined limit of user storage based its assignment. When all available user storage has been used, you can reclaim the space by deleting inactive or stale individual user storage. User storage can be deleted as a single action or in bulk.

For more information about deleting user storage, see [User Experience Sync for Windows 365 Flex in Shared mode](windows-365-flex-user-experience-sync).
