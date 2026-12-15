---
source: https://learn.microsoft.com/windows-365/enterprise/resize-cloud-pc-single
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RgSnZQRV5NxCTk8akl7EODJq4iw="
last_modified: Fri, 04 Dec 2026 17:41:42 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/resize-cloud-pc-single
sha256: 19b11cf7cdf0abe78b438128f60c65dc2aa36b05e865b116594b2e6c27d57ea1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resize a single Cloud PC

You can use the **Resize** remote action to resize a single Cloud PC that was provisioned with a directly assigned license or a group-based license.

For more information about resizing Cloud PCs in bulk, see [Resize Cloud PCs in bulk](resize-cloud-pc-bulk).

For more information about resizing, see [Cloud PC resizing overview](resize-cloud-pc).

## Requirements

### Role requirements

To resize a Cloud PC, the admin must have certain built-in Microsoft Entra roles.

- For a Cloud PC provisioned with a direct assigned license, at least one of the following roles
    - Intune Service Administrator
    - Intune Reader + Cloud PC Admin roles
    - Intune Reader + Windows 365 Administrator
- For a Cloud PC provisioned with a group-based license, at least one of the following roles
    - Intune Service Administrator
    - Intune Reader + Windows 365 Administrator
    - In addition to one of the previous three roles, a role with Microsoft Entra group read/write membership and licensing permissions, like the Windows 365 Admin role.

Alternatively, you can assign a custom role that includes the permissions of these built-in roles.

### IP address requirements

When you resize a Microsoft Entra hybrid join bring-your-own-network Cloud PC, a second IP address must be available in the subnet for the Cloud PC to be resized.

During the resizing operation, a second IP address is used when moving to the new size. This precaution makes sure that the Cloud PC can be rolled back to the original should an issue occur. The second address is released a few minutes after the resize completes.

If you use Windows 365 Disaster Recovery Plus with an Azure network connection as the backup network, the resize also rebuilds the Cloud PC’s backup, which needs a free IP address in the backup network’s subnet.

To account for this precaution, you can:

- Make sure that adequate IP addresses are available in the vNET for all Cloud PCs to be resized, including the backup network’s subnet if you use Disaster Recovery Plus, or
- Stagger your resize operations to make sure that the address scope is maintained.

If inadequate addresses are available, resize failures can occur.

### Other requirements

In order to use **Resize** there must be available licenses in the inventory for the resized Cloud PC configuration.

To **Resize** a Cloud PC, it must have a status of **Provisioned** in the Windows 365 provisioning node.

Important

Before triggering a resize for Windows 365 Enterprise Cloud PCs, ensure that you are following best license assignment practices. Resizing Cloud PCs is simpler when using discrete Entra groups for licensing that are different from the Entra groups used for provisioning policy targeting. For more information, follow [Provisioning in Windows 365 | Microsoft Learn](/en-us/windows-365/enterprise/provisioning)

## Resize a single Cloud PC provisioned with a direct assigned license

When resizing Cloud PCs provisioned through direct assigned licenses the Windows 365 service automatically takes care of:

- Unassigning the original license.
- Assigning the new license on behalf of the admin.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **All Devices** &gt; choose a device &gt; **Resize**. ![Screenshot of resize a Cloud PC.](media/resize-cloud-pc/resize.png)
2. Under **Resize**, there's a list of the sizes that you can upgrade or downsize to based on the licenses available in your inventory. You can upgrade/downgrade a Cloud PC’s RAM and vCPU. You can only upgrade the OS disk storage. If you're downgrading a user’s Cloud PC, options with lower storage are grayed out. Select one of the available options.
3. Select **Resize**.

If there are available licenses, the resizing starts.

## Resize a single Cloud PC provisioned with a group-based license

1. Create a new target Microsoft Entra group. Add the users from the source Microsoft Entra group that you want to resize. Alternately, you can use existing Microsoft Entra groups if you're mapping the groups to individual Windows 365 license types.
2. Assign the existing provisioning policy targeting the original source Microsoft Entra group to the new target Microsoft Entra group. You only need to do this step if you don't have a discrete Microsoft Entra group for your provisioning policy assignment. If you have discrete Microsoft Entra groups to manage your provisioning policy assignments, you can omit this step.
3. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **All Devices** &gt; choose the device that you want added to the Microsoft Entra target group &gt; **Resize**. ![Screenshot of resize a Cloud PC.](media/resize-cloud-pc/resize.png)
4. A list is displayed with all the possible SKUs that you can upgrade or downsize to based on the licenses that you have available in your inventory. You can upgrade/downgrade a Cloud PC’s RAM and vCPU. You can only upgrade the OS disk storage. If you're downsizing a user’s Cloud PC, options with lower storage are grayed out. Select one of the available options.
5. Select **Resize**.
6. The user’s Cloud PC is placed in the **Resize pending license** state as can be seen in the Windows 365 provisioning blade.
7. Select **Users** &gt; search for the user name assigned to the Cloud PC and select it &gt; **Groups**.
8. To complete the resize, the following two licensing actions must be completed:

    - The original (source) license must be removed.
    - The new (target) license must be assigned. The order in which these licensing actions occur **does not matter**. The resize begins only after both conditions are satisfied.

    Select **Groups** &gt; select the group that you’re changing &gt; **Licenses** &gt; select the old license &gt; **Remove license** &gt; **Yes** &gt; **Save**.

    - If the original license is removed but the target license isn’t assigned within **48 hours**, the Cloud PCs go into a **grace period**.

        - If the original license isn’t removed and the target license isn’t assigned within **48 hours**, the Cloud PCs return to the **Provisioned** state.

        Select **Assignments** &gt; select the license that you want to resize the Cloud PCs to &gt; **Save**. Once both the source license is removed and the target license is assigned, the resizing process begins. You can monitor progress in the Windows 365 provisioning blade.

        If the wrong target license is assigned, the Cloud PCs are provisioned matching the configuration of that license.
