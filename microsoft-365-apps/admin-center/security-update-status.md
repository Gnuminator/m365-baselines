---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/security-update-status
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "64hh21zf5giMgj8YobbIpgOcSwY="
last_modified: Sat, 05 Dec 2026 09:59:54 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/security-update-status
sha256: 61f8e0d1620197877896f937eb3b435cc16cb750a7f4b9cde8a6cb5ac72128b3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of the security update status report in the Microsoft 365 Apps admin center - Microsoft 365 Apps

The **Security Update Status** page in the [Microsoft 365 Apps admin center](https://config.office.com) offers insights into the security updates for Microsoft 365 Apps across devices. It helps administrators understand and maintain the security posture of their devices by tracking the installation of the latest security updates. This feature is essential for ensuring a secure and protected environment for Microsoft 365 Apps users.

## Requirements

### Supported built-in admin roles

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

### Licensing requirements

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

### Product version requirements

You can manage Microsoft 365 Apps on Windows with the following version requirements:

- [Supported version of Microsoft 365 Apps](/en-us/officeupdates/update-history-microsoft365-apps-by-date)
- [Supported version of Microsoft Windows 10/11](/en-us/windows/release-health/supported-versions-windows-client)
- [Supported version of Windows Server that supports Microsoft 365 Apps](../end-of-support/windows-server-support)

### Network requirements

Devices running Microsoft 365 Apps require access to the following endpoints:

| Environment | Microsoft service | URLs required on allowlist |
| --- | --- | --- |
| Commercial and GCC | Microsoft 365 Apps admin center | - login.live.com<br>- `*.office.com`<br>- `*.office.net`<br>- `*.config.office.com`<br>- `*.config.office.net` |
| GCC High | Microsoft 365 Apps admin center | - `*.office365.us` |
| DoD | Microsoft 365 Apps admin center | - `*.apps.mil`<br>- `*.office365.us` |

Source: [Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges)

## Accumulated Vulnerabilities and Update Schedule

The admin center displays both the accumulated vulnerabilities and the count of devices lagging in updates. A device that wasn't updated misses at least one security patch, making it a potential risk. All channels receive security builds on the second Tuesday of every month, and for those using Monthly Enterprise Channel, this security build is incorporated as part of the new monthly version. Each installation version receives a monthly security update for the duration of its support.

## How to View Security Update Status

To view the security update status for the devices in your inventory, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with your admin account, and then go to **Health** &gt; **Security Update Status** in the navigation pane.
2. Complete the setup wizard if viewing security update status for the first time.
3. Insights about active devices start to appear on the page within two hours.

## Update Status Insight and Security Vulnerability Details

The **Update status** on the **Security Update Status** page shows what percentage of your devices installed the most recent security update. The date of the most recent security update is listed at the top of the page for reference. For a list of security updates, see [Release notes for Microsoft Office security updates](/en-us/officeupdates/microsoft365-apps-security-updates).

Your devices in inventory are evaluated against the most recent security update, depending on the assigned update channel. Devices can be in one of the following three categories:

- **Up to date** - Installed the most recent security update.
- **Not up to date** - The most recent security update isn't installed.
- **Unknown** - Security update status couldn't be retrieved.

You can also drill down to view a list of all devices or a filtered view of the devices that aren't up to date.

In the security vulnerability details, each monthly security release is listed, meaning the device list displays devices from every channel.

## Goal Insight

The **Goal** insight helps track progress in updating devices with each security update. Setting a goal involves specifying the percentage of devices you want to update within a timeframe.

Setting a goal doesn't create any policies or changes to your devices. The goal is used only for your personal reporting on the Security Update Status page.

## Update Status by Channel Insight and Updating Devices

The **Update status by channel** insight shows the update status of devices based on their update channel. Admins should anticipate up to a week to ensure all devices are updated. Devices lagging by more than two security builds should be prioritized. The recommended method for updating devices is with a cloud update for automated cloud management.
