---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "pnRl7HMQMVN8m5S3iwhBNRD6i28="
last_modified: Fri, 04 Dec 2026 04:11:47 GMT
learn_updated_at: 2026-12-01T21:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/overview
sha256: 28ec6ecbf9fdc42553b11ba9614ffa850416d24fd6920496a8a69aae24d038c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of the Microsoft 365 Apps admin center - Microsoft 365 Apps

The [Microsoft 365 Apps admin center](https://config.office.com/) provides modern management in the cloud for admins who deploy and manage Microsoft 365 Apps in the enterprise. This article lists the features and services available in the admin center.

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

### Microsoft Entra groups requirements

Using [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups) is supported under the following conditions:

- Both **device objects** and **user objects** can be used and also added to the same group.
- **Device objects** must be Microsoft Entra joined or hybrid joined.
- **User objects** must be present in Microsoft Entra ID and have a supported license assigned.
- Multiple groups can be used, but a single group should contain no more than 20,000 objects.
- Nested groups support up to three levels deep.

Note

The Cloud Policy Service only supports user objects as the policies set apply on a user level, not device level.

## Cloud Policy service for Microsoft 365

Note

"Office cloud policy service" has been renamed to "Cloud Policy service for Microsoft 365." In most cases, we'll just refer to it as Cloud Policy.

Cloud Policy lets you enforce policy settings for Microsoft 365 Apps for enterprise on a user's device, even if the device isn't domain joined or otherwise managed. When a user signs into Microsoft 365 Apps for enterprise on a device, the policy settings roam to that device. You can also enforce some policy settings for Office for the web, both for users who are signed in and for users who access documents anonymously.

For more information, see [Overview of Cloud Policy service for Microsoft 365](overview-cloud-policy).

## Office Customization Tool

The Office Customization Tool creates the configuration files that are used to deploy Office in large organizations. These configuration files give you more control over an Office installation: you can define which applications and languages are installed, how those applications should be updated, and application preferences. After creating the configuration files, you can use them with the [Office Deployment Tool](../deploy/overview-office-deployment-tool) to deploy a customized version of Office.

Note

- If you don't sign in to the Microsoft 365 Apps admin center, you can still use the Office Customization Tool regardless of which plan you have.
- Office 365 GCC customers can sign in and use the Office Customization Tool.

For more information, see [Overview of the Office Customization Tool](overview-office-customization-tool).

## Inventory

You can use the inventory page to see information about the devices in your organization, including hardware, operating system, and the Office software running on that device. Insights about channel, version, build, and even last signed in user are available. For more information, see [Overview of inventory](inventory).

## Security update status

You can use the security update status page in the Microsoft 365 Apps admin center to see which devices have installed the latest security updates for Office. Additionally, set a goal for your organization to achieve. For more information, see [Overview of the security update status](security-update-status).

## Microsoft 365 Apps Update Recovery

Microsoft 365 Apps Update Recovery identifies devices running outdated Microsoft 365 Apps builds and performs recovery actions designed to return them to a current, supported version. You can opt out if your organization uses alternative methods to identify and remediate devices that aren't staying current with updates. For more information, see [Microsoft 365 Apps Update Recovery](microsoft-365-apps-update-recovery).

## Cloud update

With cloud update, you can automatically deliver monthly Microsoft 365 Apps updates to devices on Current Channel or Monthly Enterprise Channel. The updates are automated and sourced from the Office Content Delivery Network (CDN) on the internet, which allows for maximum uptime and minimizing end user impact and interruption. For more information, see [Overview of cloud update](cloud-update).

## OneDrive sync health

You can use the OneDrive sync health dashboard to check the sync status and sync app version of individual devices, monitor Known Folder Move roll out, and track sync errors. For more information, see [OneDrive sync reports in the Apps Admin Center](/en-us/onedrive/sync-health).
