---
source: https://learn.microsoft.com/entra/global-secure-access/reference-role-based-permissions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Me079KMDTk5bYG1PvTwSR47JJQc="
last_modified: Sat, 05 Dec 2026 09:50:53 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/reference-role-based-permissions
sha256: 3dacbfa5acde29c32a206fe87cd9beea76ad2d1cb93704104775bcaa808b9cbc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Global Secure Access built-in roles - Global Secure Access

## Overview

Global Secure Access uses Role-Based Access Control (RBAC) to effectively manage administrative access. By default, Microsoft Entra ID requires specific administrator roles for accessing Global Secure Access.

This article details the built-in Microsoft Entra roles you can assign for managing Global Secure Access.

Important

It's highly recommended to use the least privileged role required to administer the service. For more information about least privileged, see [Least privileged roles by task in Microsoft Entra ID](../identity/role-based-access-control/delegate-by-task). For more information about least privilege in Microsoft Entra ID Governance, see [The principle of least privilege with Microsoft Entra ID Governance](../id-governance/scenarios/least-privileged).

### Security Administrator

**Limited access**: This role grants permissions to perform specific tasks, such as configuring remote networks, setting up security profiles, managing traffic forwarding profiles, and viewing traffic logs and alerts. However, security admins can't configure Private Access.

### Global Secure Access Administrator

**Limited access**: This role grants permissions to perform specific tasks, such as configuring remote networks, setting up security profiles, managing traffic forwarding profiles, and viewing traffic logs and alerts. However, Global Secure Access admins can't configure Private Access, create or manage Conditional Access policies, or manage user and group assignments.

Note

To perform additional Microsoft Entra tasks, such as editing Conditional Access policies, you need to be both a Global Secure Access Administrator and have at least one other administrator role assigned to you. Consult the Role-based permissions table above.

### Conditional Access Administrator

**Conditional Access management**: This role can create and manage Conditional Access policies for Global Secure Access, such as managing all compliant network locations and utilizing Global Secure Access security profiles.

### Application Administrator

**Private Access configuration**: This role can configure Private Access, including Quick Access, private network connectors, application segments, and enterprise applications.

### Global Secure Access Log Reader

**Read-only access**: This role is primarily intended for security and network personnel who need read-only visibility into traffic logs and related insights to effectively monitor and analyze network activity without the ability to make changes to the environment. Users with this role can view detailed Global Secure Access traffic logs, including session, connection, and transaction data, as well as access and review alerts and reports in the Global Secure Access area of the Microsoft Entra admin center.

### Security Reader and Global Reader

**Read-only access**: These roles have full read-only access to all aspects of Global Secure Access, except traffic logs. They can't change any settings or perform any actions.

## Role-based permissions

The following Microsoft Entra ID admin roles have access to Global Secure Access:

| Permissions | Global Admin | Security Admin | Global Secure Access Admin | CA Admin | Apps Admin | Global Reader | Security Reader | Global Secure Access Log Reader |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Configure Private Access (Quick Access, private network connectors, application segments, and enterprise apps) | ✅ |  |  |  | ✅ |  |  |  |
| Create and interact with Conditional Access policies | ✅ | ✅ |  | ✅ |  |  |  |  |
| Manage traffic forwarding profiles | ✅ | ✅ | ✅ |  |  |  |  |  |
| User and group assignments | ✅ |  |  |  | ✅ |  |  |  |
| Configure remote networks | ✅ | ✅ | ✅ |  |  |  |  |  |
| Security profiles | ✅ | ✅ | ✅ |  |  |  |  |  |
| View traffic logs and alerts | ✅ | ✅ | ✅ |  |  |  |  | ✅ |
| View all other logs and dashboards | ✅ | ✅ | ✅ |  |  | ✅ | ✅ | ✅ |
| Configure universal tenant restrictions and Global Secure Access signaling for Conditional Access | ✅ | ✅ | ✅ |  |  |  |  |  |
| Read-only access to product settings | ✅ | ✅ | ✅ |  |  | ✅ | ✅ | ✅ |
