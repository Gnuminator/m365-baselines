---
source: https://learn.microsoft.com/purview/purview-trial-roles
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "KWet6fHBkVl4onKmJrHGRttM4JI="
last_modified: Wed, 09 Dec 2026 06:50:21 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/purview-trial-roles
sha256: e83a0f03d7e7aeccec855208753cca1786054f8dbf27b930c68d1f1ffed10604
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User roles for starting Microsoft 365 trials

This article outlines the user roles required in order to enroll your organization in a Microsoft 365 trial.

## Who can start all trials

A user with one of the roles listed below can start any Microsoft 365 trial.

| Role | Role Group | Where to assign |
| --- | --- | --- |
| Global Administrator | Global Administrator | Microsoft Purview portal &gt; Settings &gt; Roles and scopes |
| Billing Administrator | Billing Administrator | Microsoft Purview portal &gt; Settings &gt; Roles and scopes |

Get detailed instructions on [adding users to a Microsoft Purview role group](purview-permissions#add-users-or-groups-to-a-microsoft-purview-built-in-role-group).

Important

Microsoft recommends that you use roles with the fewest permissions. Minimizing the number of users with the Global Administrator role helps improve security for your organization. Learn more about Microsoft Purview [roles and permissions](purview-permissions).

## Roles for starting specific trials

The Microsoft Purview and Defender trials allow users with specific roles aside from Global Administrator and Billing Administrator to start their trials. Refer to the tables below for details.

#### Microsoft Purview trials

Microsoft Purview trials include the **Microsoft Purview Suite** trial and the **Compliance Manager premium assessments** trial.

| Role | Role Group | Where to assign |
| --- | --- | --- |
| Compliance Administrator | Compliance Administrator | Microsoft Purview portal &gt; Settings &gt; Roles and scopes |
| DLP Compliance Management, Information Protection Admin, RecordManagement, Retention Management, and Sensitivity Label Administrator | Compliance Data Administrator | Microsoft Purview portal &gt; Settings &gt; Roles and scopes |

#### Security trials

Security trials include the **Defender Vulnerability Management** trial and the **Defender Vulnerability Management add-on** trial. Users will need a role with one of the permissions listed below in order to start a trial.

| Permission | Where to assign |
| --- | --- |
| Security operations | Microsoft Defender portal &gt; Permissions &gt; Endpoints roles & groups &gt; Roles |
| Threat and vulnerability management | Microsoft Defender portal &gt; Permissions &gt; Endpoints roles & groups &gt; Roles |

## How to assign roles

For more information about how to assign user roles and permissions, see the following articles:

- **Microsoft Purview**: [Permissions in the Microsoft Purview portal](purview-permissions)
- **Microsoft Defender XDR**: [Create and manage roles for role-based access control](/en-us/microsoft-365/security/defender-endpoint/user-roles)
