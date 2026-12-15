---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-license
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QdiIhVOSTAzv+SshJev5i4ojbag="
last_modified: Thu, 10 Dec 2026 21:48:53 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-license
sha256: 7c0baf7bce6e6cb056b0a438c22ee7710b1f6434990e53655d6634e23e87d322
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Flex licensing

You can purchase Windows 365 Flex licenses through the Microsoft 365 admin center. To check your license quantities, go to **Billing - Your Products**.

Windows 365 Flex licenses are purchased for your tenant and aren't assigned directly to individual users. The Microsoft 365 admin center therefore shows these licenses as assigned to zero users. To monitor license usage, see the Windows 365 [utilization report](report-cloud-pc-utilization).

## What each license provides

You can use Windows 365 Flex licenses in Dedicated mode or Shared mode.

| Entitlement | Dedicated mode | Shared mode |
| --- | --- | --- |
| Cloud PCs per license | Up to three Cloud PCs, each assigned to an individual user. | One Cloud PC shared by a group of users. |
| Concurrent sessions per license | One. The dedicated Cloud PCs use the license nonconcurrently. | Only one user can connect to the shared Cloud PC at a time. |
| User access | Each user accesses their own dedicated Cloud PC. | Users in the assigned group access an available shared Cloud PC in the provisioned pool. |

For example, one license in Dedicated mode can provide three users with their own Cloud PCs, provided they use them at different times. In Shared mode, one license provides a single Cloud PC that users in a group take turns using.

For more information about user experiences, data persistence, and other differences, see [Compare planning factors for Dedicated and Shared modes](introduction-windows-365-flex#compare-planning-factors-for-dedicated-and-shared-modes).

## How concurrency works

In **Dedicated mode**, you can [reserve concurrent connections for specific groups](create-provisioning-policy#create-assignments). Assignments without reserved connections share the remaining unallocated concurrency limit for the same Cloud PC size, excluding licences reserved for other Flex assignments, including Shared-mode allocations. Reserved concurrency isn't available to other groups. For details, see [Concurrency management](introduction-windows-365-flex#concurrency-management).

In **Shared mode**, each shared Cloud PC requires one license and supports one connected user at a time. The provisioning policy assignment determines who can access the Cloud PCs provisioned through that policy. Users can connect after provisioning is complete and a Cloud PC is available. Idle Cloud PCs in another provisioning policy that the user doesn't have access to can't be used.

For configuration steps, see [Create provisioning policies](create-provisioning-policy#create-assignments).

To monitor concurrent usage, see the [Connected Windows 365 Flex Cloud PCs report](report-connected-windows-365-flex-cloud-pcs).

## License requirements

In addition to Windows 365 Flex license entitlement, each user must be licensed for:

- Windows 11 Enterprise or Windows 10 Enterprise
- Microsoft Intune
- Microsoft Entra ID P1.

In addition to being available independently, Windows Enterprise, Intune, and Microsoft Entra ID licenses are included in:

- Microsoft 365 E3
- Microsoft 365 E5
- Microsoft 365 F3
- Microsoft 365 A3
- Microsoft 365 A5
- Microsoft 365 Business Premium
- Microsoft 365 Education Student Use Benefit subscriptions

Windows 365 Flex is a separate product and isn't governed by the Microsoft 365 F1/F3 license eligibility conditions.
