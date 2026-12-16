---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "J5iGHVFVscY5hKawE7vIMoLW9Qs="
last_modified: Fri, 04 Dec 2026 07:12:34 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-requirements
sha256: 4c23a1b5e7a8724bb4824b6620db153d831c5ad89702cc0ea809912f257ec5a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements for cloud update in the Microsoft 365 Apps admin center - Microsoft 365 Apps

As you prepare to implement cloud update for your organization, refer to the following list of requirements.

## Supported built-in admin roles

You can use the following built-in Microsoft Entra roles for accessing and managing the feature:

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

| Role | Description |
| --- | --- |
| Office Apps Administrator (**Recommended**) | This role can manage Office apps cloud services, including policy and settings management, and manage the ability to select, unselect, and publish 'what's new' feature content to end-user's devices. |
| Security Administrator | This role can read security information and reports and manage configuration in Microsoft Entra ID and Office 365. |
| Global Administrator | This role can manage all aspects of Microsoft Entra ID and Microsoft services that use Microsoft Entra identities. |

Note

Global Reader is another built-in role supported by the Microsoft 365 Apps admin center, but it does not support some features like cloud update or the Modern App Settings page.

## Licensing requirements

Your user must be assigned to one of the following subscription plans:

| Type | Subscription Plan |
| --- | --- |
| Education | - Microsoft 365 A3<br>- Microsoft 365 A5 |
| Business | - Microsoft 365 Business Standard<br>- Microsoft 365 Business Premium |
| Enterprise | - Office 365 E3<br>- Office 365 E5<br>- Microsoft 365 E3<br>- Microsoft 365 E5 |

Important

The following plans are not supported:

- Microsoft 365 operated by 21Vianet
- Microsoft 365 GCC
- Microsoft 365 GCC High and DoD

## Product version requirements

You can manage Microsoft 365 Apps on Windows with the following version requirements:

- [Supported version of Microsoft 365 Apps](/en-us/officeupdates/update-history-microsoft365-apps-by-date)
- [Supported version of Microsoft Windows 10/11](/en-us/windows/release-health/supported-versions-windows-client)
- [Supported version of Windows Server that supports Microsoft 365 Apps](../end-of-support/windows-server-support)

## Network requirements

Devices running Microsoft 365 Apps require access to the following endpoints:

| Environment | Microsoft service | URLs required on allowlist |
| --- | --- | --- |
| Commercial and GCC | Microsoft 365 Apps admin center | - login.live.com<br>- `*.office.com`<br>- `*.office.net`<br>- `*.config.office.com`<br>- `*.config.office.net` |
| GCC High | Microsoft 365 Apps admin center | - `*.office365.us` |
| DoD | Microsoft 365 Apps admin center | - `*.apps.mil`<br>- `*.office365.us` |

Source: [Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges)

## Microsoft Entra groups requirements

Using [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups) is supported under the following conditions:

- Both **device objects** and **user objects** can be used and also added to the same group.
- **Device objects** must be Microsoft Entra joined or hybrid joined.
- **User objects** must be present in Microsoft Entra ID and have a supported license assigned.
- Multiple groups can be used, but a single group should contain no more than 20,000 objects.
- Nested groups support up to three levels deep.
