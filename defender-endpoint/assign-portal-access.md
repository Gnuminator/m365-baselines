---
source: https://learn.microsoft.com/defender-endpoint/assign-portal-access
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "qVhQD24RZ4LbN/4L3+stT9wmdoE="
last_modified: Mon, 14 Dec 2026 10:35:34 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/assign-portal-access
sha256: c05b90a057aa000d818dc779892e7a64a85e2cdca18f20fb934885c348370eb5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage portal access permissions in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

This article helps you understand the available permission models for Microsoft Defender for Endpoint portal access and how to switch between them. Defender for Endpoint supports two ways to manage permissions:

- **Basic permissions management**: Set permissions to either full access or read-only. See [Use basic permissions to access the portal](basic-permissions).
- **Role-based access control (RBAC)**: Set granular permissions by defining roles, assigning Microsoft Entra user groups to the roles, and granting the user groups access to device groups. For more information on RBAC, see [Manage portal access using role-based access control](rbac).

Important

Starting February 16, 2025, new Microsoft Defender for Endpoint customers will only have access to the Unified Role-Based Access Control (URBAC). Existing customers keep their current roles and permissions. For more information, see URBAC [Unified Role-Based Access Control (URBAC) for Microsoft Defender for Endpoint](/en-us/defender-xdr/manage-rbac).

## Change from basic permissions to RBAC

Important

Switching to RBAC is irreversible. After you switch, you can't return to basic permissions management.

If you have basic permissions, you can switch to Role-based access control (RBAC) anytime. Consider the following before making the switch:

- Users who have full access are automatically assigned the default Defender for Endpoint administrator role.
- Other Microsoft Entra user groups can be assigned to the Defender for Endpoint administrator role after switching to RBAC.
- Only users who are assigned the Defender for Endpoint administrator role can manage permissions using RBAC.
- Users who have read-only access (Security Readers) lose access to the portal until they're assigned a role. Only Microsoft Entra user groups can be assigned a role under RBAC.

Important

Microsoft recommends that you use roles with the fewest permissions as it helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.
