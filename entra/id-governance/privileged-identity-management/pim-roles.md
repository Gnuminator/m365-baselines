---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-roles
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Kk03IxOFYlqP6O5O5WQ8R97w3xA="
last_modified: Sat, 05 Dec 2026 09:51:23 GMT
learn_updated_at: 2026-04-24T05:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-roles
sha256: 9f75456b71cb0f3ef7e186baf92214135bee788569998a08a8b1bbd34e53a662
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Roles you can't manage in Privileged Identity Management - Microsoft Entra ID Governance

## Overview

You can manage just-in-time assignments to all [Microsoft Entra roles](../../identity/role-based-access-control/permissions-reference) and all [Azure roles](/en-us/azure/role-based-access-control/built-in-roles) using Privileged Identity Management (PIM) in Microsoft Entra ID. Azure roles include built-in and custom roles attached to your management groups, subscriptions, resource groups, and resources. However, there are a few roles that you can't manage. This article describes the roles you can't manage in Privileged Identity Management.

## Classic subscription administrator roles

You can't manage the following classic subscription administrator roles in Privileged Identity Management:

- Account Administrator
- Service Administrator
- Co-Administrator

For more information about the classic subscription administrator roles, see [Azure roles, Microsoft Entra roles, and classic subscription administrator roles](/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles).

## What about Microsoft 365 admin roles?

PIM supports all Microsoft 365 roles in the Microsoft Entra roles and Administrators portal experience, such as Exchange Administrator and SharePoint Administrator, but PIM doesn't support specific roles within Exchange RBAC or SharePoint RBAC. For more information about these Microsoft 365 services, see [Microsoft 365 admin roles](/en-us/microsoft-365/admin/add-users/about-admin-roles).

Note

For information about delays activating the Microsoft Entra Joined Device Local Administrator role, see [How to manage the local administrators group on Microsoft Entra joined devices](../../identity/devices/assign-local-admin#manage-the-microsoft-entra-joined-device-local-administrator-role).

Note

Use [PIM for Microsoft Entra roles](pim-how-to-add-role-to-user) instead of PIM for Groups to provide just-in-time access to SharePoint, Exchange, or Microsoft Purview portal. For more information, see [Privileged Identity Management (PIM) for Groups](concept-pim-for-groups#make-a-group-of-users-eligible-for-a-microsoft-entra-role).
