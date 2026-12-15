---
source: https://learn.microsoft.com/windows-365/enterprise/resize-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fe1B//wdIzhYxRtb/XXRwelcTko="
last_modified: Fri, 04 Dec 2026 17:41:30 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/resize-cloud-pc
sha256: 2e95de6bb689491951bbab9e1d208c5ef8a67dd82a25d364da39a64a3133834c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resize a Cloud PC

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

Downsizing may impact support for nested virtualization. For more information, see [Set up virtualization-based workloads support](nested-virtualization).

## Resizing details

Important

Before triggering a resize for Windows 365 Enterprise Cloud PCs, ensure that you are following best license assignment practices. Resizing Cloud PCs is simpler when using discrete Entra groups for licensing that are different from the Entra groups used for provisioning policy targeting. For more information, follow [Provisioning in Windows 365 | Microsoft Learn](/en-us/windows-365/enterprise/provisioning).

For Windows 365 Enterprise, the Cloud PC size is tied to the license assigned to its user. When resizing Cloud PCs that have been provisioned with direct assigned licenses, the Windows 365 service will do the license reassignment on behalf of the admin. When resizing Cloud PCs that have been provisioned with group-based licenses (assigned through Entra group membership), the Cloud PC will enter the **Resize pending license** state. Once in this state, the admin needs to assign the appropriate target license to trigger the resize.

The **Resize pending license** state:

- Has a duration of **48 hours**. During this time, the Cloud PC remains in the Resize pending license state while the service waits for the required licensing changes to be completed.
- The resize begins only after **both** of the following conditions are met:
- The original (source) license is removed.

    - The new (target) license is assigned.
    - The order in which these licensing actions occur **does not matter**. The resize doesn’t start until both conditions are satisfied.
- If the original license is removed but the new license isn’t assigned within 48 hours, the device goes into a [grace period](device-management-overview).
- If the original license isn’t removed and the target license isn’t assigned within 48 hours, the device returns to the **Provisioned** state.
- If the wrong target license is chosen, the Cloud PC is provisioned matching the configuration of that wrong license.

If you have a combination of paid and trial licenses, the resize feature uses your paid licenses first. After these licenses run out, the resize operation uses your trial licenses.

When resizing starts, the user is automatically disconnected from their Cloud PC and any unsaved work might be lost.

Resizing can take from 15 to 20 minutes before the user can access their Cloud PC again. You can monitor the status in the Windows 365 provisioning blade. Users can see their Cloud PC status at https://windows365.microsoft.com.

If there are no licenses in your inventory, the resizing fails. To request more licenses, contact your procurement admin. After you purchase the license and added to the inventory in the Microsoft 365 admin center, you can retry the resize operation. Licenses can be purchased from various channels: EA, CSP, MCA, and Web Direct.

Devices with a state of **Resize not supported** aren't resized. The status message and details can help you identify the issue. You can still proceed with a bulk resize even if you have devices in the list that are marked as **Resize not supported**.

## Resize with Step-up Licenses

The Windows 365 step-up licenses are lead status licenses available for Enterprise admins that have a direct Enterprise Agreement. A step-up SKU makes it easier for admins to migrate users from a lower-configuration license to a higher-configuration license without incurring the full cost of licensing two separate subscriptions of the product. For Windows 365, step-ups are available for compute (RAM/CPU) and storage and scoped to upgrades and not downgrades of licenses.

If you converted a Windows 365 Enterprise license subscription by purchasing Microsoft Step-up Licenses, you can migrate your users to the new license and preserve all user data by performing a bulk resize for those users.

For example, let's say that you used a Step-up purchase to convert licenses from a Windows 365 Enterprise 2vCPU/4 GB/128 GB subscription to a Windows 365 Enterprise 4vCPU/16GB/128 GB subscription. In this case, follow the steps under [Bulk resize Cloud PCs originally provisioned with group-based licenses](resize-cloud-pc-bulk#bulk-resize-cloud-pcs-originally-provisioned-with-group-based-licenses). The Windows 365 2vCPU, 4 GB, 128 GB is your base license, and the Windows 365 4vCPU/16GB/128 GB is your target license.

When a Step-up conversion takes place, the stepped-up licenses show up in your inventory equaling the number of old licenses you chose to convert. If you Step-up 10 licenses of Windows 365 Enterprise 2vCPU/4GB/128 GB to 4vCPU/16 GB/128 GB, you end up with 10 more licenses of 4vCPU/16 GB/128 GB and 10 fewer licenses of 2vCPU/4GB/128 GB. These changes appear on the **Your Products** page in the Microsoft admin center.

When you step up a license subscription, you must make sure that you're ready to migrate or resize the users to the new license subscription that you're stepping up to. If you step up all licenses within your subscription, you have 90 days to migrate your users to the new licenses before they lose access to the Cloud PC provisioned with the original license. However, if you only step up a subset of licenses within a subscription, you must migrate your users immediately to avoid any service disruption. To ensure uninterrupted access for your users, plan the migration of your users promptly after purchasing step-up licenses.

## Resize after upgrading licenses purchased through a Microsoft Customer Agreement

If you have a Microsoft Customer Agreement (MCA), you can upgrade your license as explained in [Upgrade or change to a different Microsoft 365 for business plan](/en-us/microsoft-365/commerce/subscriptions/upgrade-to-different-plan). After upgrading, you can resize Cloud PCs as explained in this article.

## Resize a Cloud PC flow diagram

![Flow diagram showing the Cloud PC resize workflow and decision points that determine whether the resize operation proceeds or requires user action.](media/resize-cloud-pc/resize-flow-cropped2.png)

Next steps

[Resize a single Cloud PC](resize-cloud-pc-single).

[Resize multiple Cloud PCs in bulk](resize-cloud-pc-bulk).

For more information on Cloud PC sizes, see [Cloud PC size recommendations](cloud-pc-size-recommendations).
