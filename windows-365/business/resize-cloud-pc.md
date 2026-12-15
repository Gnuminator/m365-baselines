---
source: https://learn.microsoft.com/windows-365/business/resize-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jLe2E/L+eQIZV2PsaVUelYi83mY="
last_modified: Sat, 05 Dec 2026 08:15:53 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/resize-cloud-pc
sha256: f94035a747fd7aaa934a2de87ba2af75ff9cd4b2c07dba832ae387a20c2b5d56
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resize a Windows 365 Business Cloud PC

The **Resize** remote action, which preserves user and disk data, lets you:

- Upgrade the RAM, CPU, and storage size of a Cloud PC.
- Downgrade the RAM and CPU of a Cloud PC. Resizing doesn't let you downsize disk space.
- [Resize a single Cloud PC](/en-us/windows-365/enterprise/resize-cloud-pc-single).
- [Resize multiple Cloud PCs in bulk](/en-us/windows-365/enterprise/resize-cloud-pc-bulk).

These operations don't require reprovisioning of the Cloud PC.

You might consider resizing a Cloud PC when a user needs:

- Higher RAM and vCPU cores to run CPU intensive applications.
- More disk space for file storing.
- Less RAM and vCPU cores to run their current workload applications.

Resizing supports:

- Direct and group-based licenses.
- Paid, preview, and trial licenses.
- Bulk and single device operations.

Resizing doesn't support:

- GPU Cloud PCs. GPU Cloud PCs might show up in the resize flow, but trying to resize a GPU Cloud PC results in an error.

Resizing automatically disconnects the user from their session and any unsaved work might be lost. Therefore, it's best to coordinate any resizing with the user before you begin. Contact your end users and have them save their work and sign out before you begin resizing.

## Requirements

### Role requirements

To resize a Cloud PC, the admin must have certain built-in Microsoft Entra roles.

For a Cloud PC provisioned with a direct assigned license, at least one of the following roles:

- Windows 365 Administrator

Alternatively, you can assign a custom role that includes the permissions of this built-in role.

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

## Resize a Windows 365 Cloud PC

When resizing Windows 365 Cloud PCs, the Windows 365 service automatically takes care of:

- Unassigning the original license.
- Assigning the new license on behalf of the admin.

1. Sign in to the windows365.microsoft.com, select **Your organization's Cloud PCs** &gt; choose a device &gt; **Devices** &gt; **Resize**. ![Screenshot of resize Cloud PC](media/resize-cloud-pc/resize-cloud-pc.png)
2. Under **Resize**, there's a list of the sizes that you can upgrade or downsize to based on the licenses available in your inventory. You can upgrade a Cloud PC’s **Processor** and **RAM**. **Storage** can only be upgraded. Select one of the available options. ![Screenshot of resize options](media/resize-cloud-pc/resize-options.png)
3. Select **Resize**.

If there are available licenses, the resizing starts.

If there are no licenses available, then you can purchase a new license at the Windows 365 Market place. The newly purchased license will be available for upgrade soon.

## Resizing details

When resizing starts, the user is automatically disconnected from their Cloud PC and any unsaved work might be lost.

Resizing can take from 15 to 20 minutes before the user can access their Cloud PC again. You can monitor the status in the Windows 365 provisioning blade. Users can see their Cloud PC status at https://windows365.microsoft.com.

If there are no licenses in your inventory, the resizing fails. To request more licenses, contact your procurement admin. After you purchase the license and added to the inventory in the Microsoft 365 admin center, you can retry the resize operation. Licenses can be purchased from various channels: EA, CSP, MCA, and Web Direct.

Devices with a state of **Resize not supported** aren't resized. The status message and details can help you identify the issue. You can still proceed with a bulk resize even if you have devices in the list that are marked as **Resize not supported**.
