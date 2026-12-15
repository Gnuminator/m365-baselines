---
source: https://learn.microsoft.com/windows-365/enterprise/resize-windows-365-flex-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+FMShEcEj7Bz5C3NbhhFJxlelKM="
last_modified: Fri, 04 Dec 2026 08:55:05 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/resize-windows-365-flex-cloud-pc
sha256: 7282924ba02bdd40337d81c8668d3050a096b10fbf33e1f10e27e0f95becc370
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resize Windows 365 Flex Cloud PCs in Dedicated mode

You can use a provisioning policy to resize Windows 365 Flex Cloud PCs in Dedicated mode.

Windows 365 Flex Cloud PCs in Shared mode can't be resized.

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

## Use a provisioning policy to resize Windows 365 Flex Cloud PCs in Dedicated mode

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Windows 365** &gt; **Provisioning policies**.
2. Select a provisioning policy that includes an assignment with the Windows 365 Flex Cloud PCs in Dedicated mode that you want to resize.
3. On the policy page, select **Edit** next to **Assignments**.
4. On the **Assignments** tab, in the **Cloud PC size** column, select the Windows 365 Cloud PC Flex entry that you want to resize. All Cloud PCs in the assignment will be resized.
5. In the **Select Cloud PC size** pane, under **Available sizes**, select the new Cloud PC size &gt; **Next**.
6. On the **Assignments** page, select **Next**.
7. On the **Review + save** tab, select **Update** to initiate the resize.

You can monitor the progress of the resize on the **All Cloud PCs** page and the [**Cloud PC actions** report](report-cloud-pc-actions).
