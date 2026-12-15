---
source: https://learn.microsoft.com/windows-365/enterprise/assign-licenses
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UFdlGMA2NxUTkAaRb5QrOKJmmtI="
last_modified: Thu, 10 Dec 2026 21:49:02 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/assign-licenses
sha256: c7899cfecfbacfb8658d1887e7d650fd97fb620a1fcdfb7c58ab435b5b71e542
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign licenses for Windows 365

[Windows 365 licenses](https://www.microsoft.com/windows-365/all-pricing) must be assigned before users can use a Cloud PC.

## Windows 365 Enterprise

Before a user can use a Cloud PC, you must assign a [Windows 365 license](https://www.microsoft.com/windows-365/all-pricing) to that user. You can assign the licenses using any of these methods:

- Microsoft 365 admin center for individual users. For steps on how to use admin center to assign licenses, see [Assign licenses to users](/en-us/microsoft-365/admin/manage/assign-licenses-to-users).
- [Microsoft Entra admin center](https://aad.portal.azure.com/) for group license assignments. For more information about group license assignments, see [Assign licenses to users by group membership in Microsoft Entra ID](/en-us/azure/active-directory/enterprise-users/licensing-groups-assign).
- To assign direct licenses to a list of individual users, see [Assign licenses for Windows 365](/en-us/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell) or see [Assign license](/en-us/graph/api/user-assignlicense) to perform through Graph.

## Windows 365 Flex

Windows 365 Flex licenses are purchased for your tenant and aren't assigned directly to individual users. You configure Cloud PC access by assigning Microsoft Entra groups in provisioning policies. The policy's settings determine the Cloud PC size and the mode-specific licensing configuration.

- **Dedicated mode:** Select a Cloud PC size for the assigned Microsoft Entra group. You can optionally reserve concurrent sessions for the group in the policy assignment. Assignments without reserved sessions share the remaining capacity for that size, excluding capacity reserved for other Flex assignments, including Shared-mode allocations. For details, see [Concurrency management](introduction-windows-365-flex#concurrency-management).
- **Shared mode:** Select a Cloud PC size and **Cloud PC number** for the provisioning policy assignment. Each shared Cloud PC requires one license and supports one connected user at a time. The assignment determines who can access the Cloud PCs provisioned through that policy. Users can connect after provisioning is complete and a Cloud PC is available. Idle Cloud PCs in another provisioning policy that the user doesn't have access to can't be used.

For a comparison of the two modes, see [Windows 365 Flex licensing](windows-365-flex-license).
