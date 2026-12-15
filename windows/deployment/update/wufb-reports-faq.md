---
source: https://learn.microsoft.com/windows/deployment/update/wufb-reports-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "za1s388MrKYFvaCdN8jMEqvDwHc="
last_modified: Fri, 04 Dec 2026 09:40:39 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-faq
sha256: a6000298b2d11cfa1a4c7cd34b5d640c210b6d2dc89ee240318e451526ae00d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frequently Asked Questions (FAQ) - Windows Update for Business reports

This article answers frequently asked questions about Windows Update for Business reports.

**General questions**:

- What are Windows Update for Business reports?
- Are Windows Update for Business reports free?
- What Windows versions are supported?

**Setup questions**:

- How do you set up Windows Update for Business reports?
- Why is "Waiting for Windows Update for Business reports data" displayed on the page
- Why am I getting the error "400 Bad Request: The specified resource already exists"?

**Questions about using Windows Update for Business reports**:

- Why is the device name null(#)?
- Why am I missing devices in reports?
- What is the difference between OS version and target version?
- Why are there multiple records for the same device?
- Why are devices showing an unknown state?
- When should I use the UCClient, UCClientUpdateStatus, or UCUpdateAlert tables?
- What is the difference between quality and security updates?
- How do I confirm that devices are sending data?
- Why isn't the workbook displaying data even though my UCClient table has data?

**Delivery Optimization data**:

- What time period does the Delivery Optimization data include?
- Data is showing as "Unknown", what does that mean?
- How are the 'Top 10' groups identified?
- The GroupIDs don't look familiar, why are they different?
- How can I see data for device in the office vs. out of the office?
- What does the data in UCDOStatus table represent?
- What does the data in UCDOAggregatedStatus table represent?
- How are BytesFromCache calculated when there's a Connected Cache server used by my ISP?
- How do the results from the Delivery Optimization PowerShell cmdlets compare to the results in the report?
- The report represents the last 28 days of data, why do some queries include &gt;= seven days?

## General

### What are Windows Update for Business reports?

Windows Update for Business reports is a cloud-based solution that provides information about your Microsoft Entra joined devices' compliance with Windows updates. Windows Update for Business reports is offered through the [Azure portal](https://portal.azure.com), and it's included as part of the Windows 10 or Windows 11 prerequisite licenses.

### Are Windows Update for Business reports free?

Data ingested into your Log Analytics workspace can be retained at no charge for up to first 31 days (or 90 days if [Microsoft Sentinel](/en-us/azure/sentinel/overview) is enabled on the workspace). Data ingested into [Application Insights](/en-us/azure/azure-monitor/app/app-insights-overview), either classic or workspace-based, is retained for 90 days without any charge. Data retained beyond these no-charge periods are charged for each GB of data retained for a month, pro-rated daily. For more information, see **Log Data Retention** in [Azure Monitor pricing](https://azure.microsoft.com/en-us/pricing/details/monitor/#pricing).

### What Windows versions are supported?

Windows Update for Business reports supports clients running a [supported version of Windows 10 or Windows 11](/en-us/windows/release-health/supported-versions-windows-client) Professional, Education, Enterprise, and Enterprise multi-session editions. Windows Update for Business reports only provides data for the standard Desktop Windows client version and isn't currently compatible with Windows Server, Surface Hub, IoT, or other versions.

Important

Currently there is a known issue where Windows Update for Business reports doesn't display data for Enterprise multi-session edition devices.

## Setup questions

### How do you set up Windows Update for Business reports?

After verifying the [prerequisites](wufb-reports-prerequisites) are met, you can start to set up Windows Update for Business reports. The two main steps for setting up Windows Update for Business reports are:

1. [Add Windows Update for Business reports](wufb-reports-enable#bkmk_add) to your Azure subscription. This step has the following phases:
2. [Select or create a new Log Analytics workspace](wufb-reports-enable#bkmk_workspace) for use with Windows Update for Business reports.
3. Enroll into Windows Update for Business reports using one of the following methods:

- Enroll through the [Azure Workbook](wufb-reports-enable#bkmk_enroll) (preferred method) - Enroll from the [Microsoft 365 admin center](wufb-reports-enable#bkmk_admin-center).

1. Configure the clients to send data to Windows Update for Business reports. You can configure clients in the following three ways:
    - Use a [script](wufb-reports-configuration-script)
    - Use [Microsoft Intune](wufb-reports-configuration-intune)
    - Configure [manually](wufb-reports-configuration-manual)

### Why is `Waiting for Windows Update for Business reports data` displayed on the page?

Typically, the **Waiting for Windows Update for Business reports data** message is displayed because:

- You may not have the correct [permissions](wufb-reports-prerequisites#permissions) to display the data.
- The initial enrollment may not be complete yet.
- It's possible that devices aren't sharing data. If you received a successful save message during enrollment but still haven't seen any data after 48 hours, try using the [configuration script](wufb-reports-configuration-script) on devices to ensure they're configured properly. If you've verified the above items, but still aren't seeing data, you can unenroll then re-enroll. However, it takes another 24-48 hours for the enrollment to complete. If the issue persists, [contact support](wufb-reports-help).

### Why am I getting the error `400 Bad Request: The specified resource already exists`?

A `400 Bad Request: The specified resource already exists` error message indicates that the service already has a subscription and workspace mapping saved. If you're trying to re-enroll with the same configuration settings, wait a few minutes, then refresh the page before saving your subscription and workspace again. Sometimes it can take time to register the save, so it's important to not re-enroll too quickly.

## Using Windows Update for Business reports

### Why is the device name null(#)?

If you're seeing the device ID but not the device name, it's possible that the required policy for displaying the device name isn't set on the client. Ensure clients have the policy configured.

- CSP: [System/AllowDeviceNameInDiagnosticData](/en-us/windows/client-management/mdm/policy-csp-system#allowdevicenameindiagnosticdata)
- Group Policy: Allow device name to be sent in Windows diagnostic data
    - Located in **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt;**Data Collection and Preview Builds**. It can take up to 21 days for all device names to show in up in reports assuming they're powered on and active.

### Why am I missing devices in reports?

Here are some reasons why you may not be seeing devices in reports:

- **The device isn't enrolled with Microsoft Entra**: A [prerequisite](wufb-reports-prerequisites#azure-and-azure-active-directory) for devices is that they're either [Microsoft Entra joined](/en-us/azure/active-directory/devices/concept-azure-ad-join) or [hybrid Microsoft Entra joined](/en-us/azure/active-directory/devices/concept-azure-ad-join-hybrid).
- **The device isn't sending data**: It's possible devices aren't sharing data due to a policy being incorrectly configured or a proxy or firewall configuration. Try using the [configuration script](wufb-reports-configuration-script) on devices to ensure they're configured properly.
- **The device isn't active enough**: Clients must be active and connected to the internet to scan against Microsoft Update. Ensure devices are powered on and have been active at least once in the past 28 days.
- **The workbook has limited the results**: The default limit for rows in Azure workbooks is set to 1000. This limit is to avoid any delay in the load time for the interface. If you noticed that you can't find a specific device, you can export the output in Excel, or open the results in the logs view for the full result by selecting the three dots beside each component.

### Why are there multiple records for the same device?

Devices have multiple records when the `UCClientUpdateStatus` or `UCClientServiceStatus` tables are queried. These tables contain multiple records because they have the history for all devices that have discovered applicable updates within the past 28 days. For example, it's possible that a device has discovered multiple security updates, each with different update states, at various times over the past 28 days. It's also possible that a device can be in multiple deployments, so multiple records are displayed.

### Why are devices showing an unknown state?

An unknown client state is displayed if there isn't an update record for the device. This state can happen for many reasons, like the device not being active, not being able to scan Windows Update, or it doesn't currently have any update related activity occurring.

### What is the difference between OS version and target version?

The word *target* in data labels refers to the update version, build, or KB the client intends to update to. Typically, the fields starting with *OS*, such as OSbuild and OSversion, represents what the device is currently running.

### When should I use the UCClient, UCClientUpdateStatus, or UCUpdateAlert tables?

These tables can be used for the following information:

- **UCClient**: Represents an individual device's record. It contains data such as the device's name, currently installed build, and the OS Edition. Each device has one record in this table. Use this table to get the overall compliance status of your devices.

    - To display information for a specific device by Microsoft Entra device ID: `UCClient where AzureADDeviceId contains "01234567-89ab-cdef-0123-456789abcdef"`
    - To display all device records for devices running any Windows 11 OS version: `UCClient | where OSVersion contains "Windows 11"`
- **UCClientUpdateStatus**: Contains records for every update the device determined was applicable. There can be multiple records for a device if it's discovered multiple applicable updates in the past 60 days. Use this table if you want to get detailed update status for your active deployments. There will typically be 3 update status records per device for the latest 3 security updates.

    - To find device records for devices that determined the March 14, 2023 update was applicable: `UCClientUpdateStatus | where UpdateCategory =="WindowsQualityUpdate" and UpdateReleaseTime == "3/14/2023"`
    - To display devices that are in the restart required substate: `UCClientUpdateStatus |where ClientSubstate =="RestartRequired"`
- **UCUpdateAlert**: Use this table to understand update failures and act on devices through alert recommendations. This table contains information that needs attention, relative to one device, one update, and one deployment (if relevant).

    - To display information about an error code: `UCUpdateAlert|where ErrorCode =="0X8024000b"`
    - To display a count of devices with active alerts by subtype: `UCUpdateAlert |where AlertStatus =="Active"|summarize Devices=count() by AlertSubtype`

### What is the difference between quality and security updates?

Windows quality updates are monthly updates that are [released on the second or fourth Tuesday of the month](release-cycle). The cumulative updates released on the second Tuesday of the month can contain both security updates and nonsecurity updates. Cumulative updates released on the fourth Tuesday of the month are optional nonsecurity preview releases. Use the fields within the [UCClient table](wufb-reports-schema-ucclient) for additional information, such as:

- **OSSecurityUpdateStatus**: Indicates the status of the monthly update that's released on the second Tuesday
- **OSQualityUpdateStatus**: Indicates the status of the monthly update that's released on the fourth Tuesday

### How do I confirm that devices are sending data?

Once enrollment is done and devices are properly configured to share data, wait for 48 hours for data to start showing up in reports. It can take up to 14 days for all of your devices to show up in reports in some cases where devices aren't active much. You can check to see if the Log Analytics tables are being populated in your workspace. The data is ingested by the service daily to generate reports. If you notice a day is missing, it's possible that the reports service missed an ingestion. To confirm devices are sending data, [query](wufb-reports-use#display-windows-update-for-business-reports-data) the [UCClient table](wufb-reports-schema-ucclient). The following query shows total enrolled device count per time-generated:

`UCClient | summarize count() by TimeGenerated`

[![Screenshot of using a Kusto (KQL) query for time generated on Windows Update for Business reports data in Log Analytics.](media/7760853-wufb-reports-time-generated.png)](media/7760853-wufb-reports-time-generated.png#lightbox)

### Why isn't the workbook displaying data even though my UCClient table has data?

If the [UCClient table](wufb-reports-schema-ucclient) has data, but the [workbook](wufb-reports-workbook) isn't displaying data, ensure that the user has correct permissions to read the data. The [Log Analytics Reader](/en-us/azure/role-based-access-control/built-in-roles#log-analytics-reader) role is needed to view the data in the workbooks. The [Log Analytics Contributor](/en-us/azure/role-based-access-control/built-in-roles#log-analytics-contributor) role is needed to do any edits to the queries and workbooks.

## Delivery Optimization data

### What time period does the Delivery Optimization data include?

Data is aggregated for the last 28 days for active devices.

### Data is showing as 'Unknown', what does that mean?

You may see data in the report listed as 'Unknown'. This status indicates that the Delivery Optimization DownloadMode setting is either invalid or empty.

### How are the 'Top 10' groups identified?

The top groups are represented by the number of devices in a particular group, for any of the four group types (GroupID, City, Country, and ISP).

### The GroupIDs don't look familiar, why are they different?

The GroupID values are encoded for data protection requirements. For more information, see [Mapping GroupIDs](wufb-reports-do#mapping-groupid).

### How can I see data for device in the office vs. out of the office?

Today, we don't have a distinction for data that was downloaded by location.

### What does the data in UCDOStatus table represent?

A row in UCDOStatus represents data downloaded by a combination of a single device ID (AzureADDeviceId) by content type (ContentType).

### What does the data in UCDOAggregatedStatus table represent?

A row in UCDOAggregatedStatus represents data summarized at the tenant level (AzureADTenantID) for each content type (ContentType).

### How are BytesFromCache calculated when there's a Connected Cache server used by my ISP?

If there's a Connected Cache server at the ISP level, BytesFromCache filters out any bytes coming the ISP's Connected Cache.

### How do the results from the Delivery Optimization PowerShell cmdlets compare to the results in the report?

[Delivery Optimization PowerShell cmdlets](waas-delivery-optimization-reference) can be a powerful tool used to monitor Delivery Optimization data on the device. These cmdlets use the cache on the device. The data calculated in the report is taken from the Delivery Optimization events.

### The report represents the last 28 days of data, why do some queries include &gt;= seven days?

The data in the report does represent the last 28 days of data. The query for last seven days is just to get the data for the latest snapshot from past seven days. It's possible that data is delayed for sometime and not available for current day, so we look for past seven day snapshot in log analytics and show the latest snapshot.
