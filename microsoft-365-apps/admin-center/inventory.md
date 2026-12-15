---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/inventory
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "sAR6MzmP4Ssb+wCVFYli0R4kaAA="
last_modified: Fri, 04 Dec 2026 04:11:46 GMT
learn_updated_at: 2026-10-08T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/inventory
sha256: 3eaced2e1607df2012d1e07eab0ad5d927f7fc1e9815b878a0a8ca356422dd59
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of inventory in the Microsoft 365 Apps admin center - Microsoft 365 Apps

The **Inventory** page in the [Microsoft 365 Apps admin center](https://config.office.com) gives you insights into the state of Office installations on devices in your organization. These insights can help you identify issues with those Office installations, such as identifying devices that are running an older, unsupported build of Office. Insights are also available about add-ins that are installed on those devices.

From the **Inventory** page, you can drill down to see detailed information about a specific device, including hardware information, its operating system, and the Office software running on the device. Additionally, you can see if add-ins or macros are present on the device and the last signed in user.

Tip

If you want to get a better understanding on the benefits of using inventory, check out the [Introduction to inventory](https://www.youtube.com/watch?v=qHDFffWHdKk) video. If you want to go deeper in terms of how the inventory service works, which changes occur on your devices, and how to do troubleshoot missing devices, we recommend you check out the [Inventory deep dive](https://www.youtube.com/watch?v=g1rDR2aOAQc) video.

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

### Microsoft Entra groups requirements

The feature to switch device update channels supports using [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups).

Using [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups) is supported under the following conditions:

- Both **device objects** and **user objects** can be used and also added to the same group.
- **Device objects** must be Microsoft Entra joined or hybrid joined.
- **User objects** must be present in Microsoft Entra ID and have a supported license assigned.
- Multiple groups can be used, but a single group should contain no more than 20,000 objects.
- Nested groups support up to three levels deep.

## How to view inventory

To view the inventory for the devices in your organization with Microsoft 365 Apps installed, perform the following steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with your admin account, and then go to **Inventory** in the navigation pane.
2. If you're new to inventory, you need to complete the one-step setup.
3. Once the setup is complete, insights about devices where users launched a Microsoft 365 app such as Word or Excel, appear on the **Inventory** page with an hour.

## Inventory insights dashboard

The first page of **Inventory** is the insights dashboard. This page shows you insights across the devices in your organization, including the following information:

- The number of different Office builds, devices on those builds, and their support status.
- The number of different Office update channels, number of different builds from those update channels, and their support status.
- The number of devices on which Microsoft 365 Apps, version 2008 or later, is installed and the architecture (32-bit versus 64-bit) being used.
- The top installed COM add-ins on those devices.
- The Inventory Search, find a specific device or add-in.

## Office build spread insight

The **Office build spread** insight shows you a view of each Office build installed on devices in your organization, grouped by build number or by unsupported builds. You can hover over the insight to get counts of devices per build or in the unsupported category.

By choosing **Show all builds** a flyout appears that provides more details, such as the build number, the update channel that the build came from, the number of devices on that build, and the support status of that build. You can also easily get to a filtered view of all devices that have an unsupported build of Office, so that you can take action on them.

## Channels insight

The **Channels** insight shows you the number of builds in your environment by update channel and their support status. Choosing **Show all channels** shows you a flyout with additional information. From the flyout, you can select a given update channel to see a list of devices configured to use that update channel.

## Devices insight

The **Devices** insight shows you a breakdown by Office architecture (32-bit versus 64-bit) for the devices in your organization. To see more information about your devices, choose **Show all devices**. From there, you can select any device in the table to show a flyout with additional information about that specific device. The main device table can be filtered by clicking on each column header. You can also export the full list of devices from this view.

Once you select **show all devices** you'll see the Inventory table, the inventory table shows the following information:

| Heading | Description |
| --- | --- |
| Name | The name of the device |
| Version | The version of Office that is installed on the device |
| Build | The build of Office that is installed on the device |
| Architecture | Office architecture on the device example x64/x32 |
| Update channel | The update channel that Office is configured to receive Office updates from |
| Add-ins Present | Does the device contain add-ins |
| Macros used | Is the device running macros |
| Last contact | The last time the device checked in |
| Last user | The last user that signed into office on the device |
| Last email | The last user's email that signed into office on the device |

## Cloud Update status details

| Heading | Description |
| --- | --- |
| Eligible for | The device is eligible for cloud update |
| Managed by | The device is managed by cloud update |
| Not eligible for profiles | The device isn't on a channel supported by cloud update |
| Onboarding to | The device is onboarding to the desired cloud update profile |
| Excluded from | The device is excluded from the specific cloud update profile |

## Office device details

The flyout for a specific device shows the following information:

| Heading | Description |
| --- | --- |
| Device name | The name of the device |
| Last seen | The last time the device checked in |
| Manufacturer | The device manufacturer |
| Model family | The device model family |
| Model | The device model |
| Total RAM | The amount of RAM installed on the device |
| OS family | The operating system that's running on the device |
| OS version | The version of the operating system that's running on the device |
| OS build | The build number of the operating system that's running on the device |
| Free storage | The remaining storage on the drive on which Office is installed |
| Total storage | The total storage on the drive on which Office is installed |
| Last signed in user and email | Information about who the last signed in user on the device was |
| Version | The version of Office that is installed on the device |
| Build | The build of Office that is installed on the device |
| Release date | The release date of that build of Office |
| Update channel | The update channel that Office is configured to receive Office updates from |
| Office apps | A list of the Office apps installed on the device |
| Office Add-ins | A list of the COM add-ins that are installed on the device. This list excludes Add-ins that are part of the Office installation. |
| Macro files | If the device recently opened a macro enabled file |

Note

- For a list of all the inventory information that is collected from devices, see [Data sent to Microsoft for the inventory feature in the Microsoft 365 Apps admin center](inventory-data).
- The inventory reports the update channel for Office based on the build installed on the device. If the update channel was recently changed but the device hasn't completed the process of switching to the new update channel, then the inventory will still report the previous update channel.

## Add-ins insight

The **Add-ins** insight shows the Office add-ins installed on the devices in your organization. The insight shows you the most commonly installed add-ins, the number of devices running that add-in, and the number of different versions of the add-in that are installed on devices in your organization. You can export the full add-in list from the add-in table.

If you choose **Show all add-ins**, you can see a table with the following information:

| Column heading | Description |
| --- | --- |
| Name | The name of the add-in. |
| Version | The version number of the add-in. If there are multiple versions of the add-in installed on devices in your organization, you see **Multiple**. |
| Publisher | The publisher of the add-in. |
| Number of versions | The number of different versions of the add-in that are installed on devices in your organization. |
| Number of devices | The number of devices in your organization that the add-in is installed on. |

You can drill down to see details about an add-in by clicking on its name. Those details include all the versions of that add-in that are installed in your organization, the architecture of the add-in, and the number of devices running that specific version of the add-in. You can then drill down further to see a list of the devices that a specific version of the add-in is installed on.

Note

Add-ins that are installed as part of Microsoft 365 Apps for enterprise won’t appear in the table.

## Inventory search

If you need to find a specific device or add-in, you can use the search box located at the top of the page.

Note

The Inventory switch device update channel is in public preview.

## Switch device update channel

Important

Starting in July 2026, [profile assignment](/en-us/microsoft-365-apps/admin-center/cloud-update-profiles-channels#move-devices-to-another-update-channel) replaces the **Switch device update channel** control in Inventory.

You can use the **Switch device update channel** capability to change the update channel for Microsoft 365 Apps across the devices in your organization. To trigger a channel change using this capability, perform the following steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with your admin account, and then go to **Inventory** in the navigation pane.
2. Under **Devices**, choose **Show all devices**.
3. At the top of the Devices page, select **Switch device update channel** to reveal the flyout.
4. In the flyout, select the desired channel to move devices to and provide information for one of the following options:
    - One or more device names. These devices must be in inventory and not already be on the destination channel.
    - One or more Microsoft Entra groups. These groups can contain users or devices. If you include devices, they must be Entra joined or hybrid Entra joined.
5. Select **Move devices**, review the results, and close the flyout.

The channel change could take up to 24 hours to process. Once the change is complete, the updated channel is reflected in inventory.

Note

Triggering a channel change is a point-in-time action. The action is based on the current membership of that group. If you add more members to the group, you can rerun the action and any devices that have already been moved to the destination channel will be ignored.

- A channel change will automatically enable cloud update for Current Channel and Monthly Enterprise Channel profiles.

## Export inventory views

You can export the inventory views to .csv format so that you can import your data into other tools. To do an export, navigate to the Devices view and select the **Export** button. This service prepares the data in the background and notifies you when it's ready for download. Refresh the page periodically until the **Download now** link appears. Inventory always exports all data points, regardless of the currently set filters. There's no size limit to the export.

Note

- Inventory data can be exported once per day and downloaded as many times as needed.
- The following columns were added to inventory with the upgrade to Cloud Updates, but aren't currently included when exporting data: *Cloud Update Status*, *Update Status*, and *Wave*.
- Inventory doesn't support alternative methods for data export.

## Inventory cleanup

Devices send a heartbeat once a day to the inventory. A device doesn't send a heartbeat for 30 days is removed from the inventory. If the device comes back online and sends a heartbeat, the device is added to the inventory again. You can extend this setting from 30 days by going to **Settings** in the navigation pane.

## Troubleshooitng missing devices

If devices aren’t appearing in Inventory, review the following:

### Devices are onboarded automatically

Devices don’t require manual onboarding to appear in Inventory. Once a user launches their Office apps on a supported device, that device is automatically included in Inventory. For more information about how onboarding works, see [Onboarding devices in the Microsoft 365 Apps admin center](https://techcommunity.microsoft.com/blog/microsoft_365blog/onboarding-devices-in-the-microsoft-365-apps-admin-center/3068928)

### Ensure devices meet minimum requirements

Devices must meet the minimum requirements for Inventory, including supported versions of Microsoft 365 Apps, Windows, and network connectivity. For more information, see the requirements section in this article.

### Use the Office Deployment Tool for consistency

For organizations that want to ensure all managed devices are included in Inventory, the Office Deployment Tool can be used during both new and existing deployments. This helps standardize configurations and ensure devices are properly configured for Inventory onboarding. For more information, refer to [Configuration options for the Office Deployment Tool](/en-us/microsoft-365-apps/deploy/office-deployment-tool-configuration-options#tenantassociationkey-property-part-of-property-element).
