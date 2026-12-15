---
source: https://learn.microsoft.com/windows-365/enterprise/windows-update-windows-365-flex-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ct4Ib41bf29+9nDm5mZ4DF47J6Y="
last_modified: Sat, 05 Dec 2026 08:16:29 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-update-windows-365-flex-cloud-pc
sha256: a6e78c3c4ddc6c7cef6c14061ba268f444e64d2966cae5263f5962680e24b90a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Flex Cloud PCs and Windows Update

Windows 365 Flex Cloud PCs rely on active hours Windows Update policies to make sure that Cloud PCs don't reboot for Windows Update during active usage. The following table lists recommended update configurations for Windows 365 Flex Cloud PCs. Make sure to use the [Filter function](create-filter#create-a-filter-for-all-cloud-pcs) or [create a dynamic device group](create-dynamic-device-group-all-cloudpcs) to target the policies only to your Windows 365 Flex Cloud PCs.

| Windows Update policy setting | Windows 365 Flex recommendation |
| --- | --- |
| Microsoft product updates | Allow |
| Windows drivers | Allow |
| Quality update deferral period | 9 |
| Feature update deferral period | 0 |
| Upgrade Windows 10 to latest Windows 11 release | No |
| Set feature update uninstall period | 30 days |
| Servicing channel | General availability |
| Automatic update behavior | Auto install and restart at maintenance time\* |
| Restart checks | Allow |
| Option to pause updates | Disable |
| Option to check for Windows Updates | Default |
| Change notification update level | Turn off all notifications, including restart warnings |
| Deadline for feature updates | Default (Not configured) |
| Deadline for quality updates | Default (Not configured) |
| Grace Period | 2 |
| Auto-restart before deadline | No |
| [Active hours start](/en-us/windows/client-management/mdm/policy-csp-update) | Defined by IT administrator |
| [Active hours end](/en-us/windows/client-management/mdm/policy-csp-update) | Defined by IT administrator |
| Active hours max range | Defined by IT administrator |

These settings are important to make sure that users aren't disrupted by a Windows Update during their work hours.

### Automatic update sync for inactive Flex Dedicated Cloud PCs

Windows 365 automatically powers on a Flex Cloud PC in Dedicated mode if it hasn't been powered on in the previous seven days. When the Cloud PC is powered on, Windows 365 invokes Windows Update to check for and install applicable updates. All update activity follows the organization's configured Windows Update policies, including update deployment and restart settings. After any required update and restart activity is complete, the Cloud PC returns to its normal powered-off state. This behavior helps keep inactive Cloud PCs up to date and reduces update-related delays when users reconnect.

## Automatic deallocate cancellation during Windows Updates

The Windows 365 service cancels the deallocate action on a Windows 365 Flex Cloud PC in Dedicated mode when it detects that a Windows Update is in progress. This behavior prevents the Cloud PC from being deallocated mid-patch and gives the update time to finish successfully.

When the service starts to deallocate a Cloud PC and a Windows Update is running, the service:

1. Detects the in-progress update.
2. Cancels the deallocate action.
3. Keeps the Cloud PC running until the update completes, including any required reboot.

After the update finishes, the Cloud PC follows its normal deallocation schedule. Users don't need to take any action, and no update progress is lost.
