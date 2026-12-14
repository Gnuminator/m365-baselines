---
source: https://learn.microsoft.com/windows/deployment/update/wufb-reports-overview
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "Qw6NGcYyN0xnuo+lu2SJwc9+MOc="
last_modified: Fri, 04 Dec 2026 05:10:26 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-overview
sha256: dd71a5843d69cfe16f3c4b57ebb833e761332cae345f4c08032b9f68fb42e8fc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Update for Business reports overview - Windows Update for Business reports

Windows Update for Business reports is a cloud-based solution that provides information about your Microsoft Entra joined devices' compliance with Windows updates. Windows Update for Business reports is offered through the [Azure portal](https://portal.azure.com), and it's included as part of the Windows 10 or Windows 11 prerequisite licenses. Windows Update for Business reports helps you:

- Monitor security, quality, driver, and feature updates for Windows 11 and Windows 10 devices
- Report on devices with update compliance issues
- Analyze and display your data in multiple ways

## Benefits of Windows Update for Business reports

Some of the benefits of Windows Update for Business reports are:

- Compatibility with [feature updates](/en-us/mem/intune/protect/windows-10-feature-updates) and [Expedite Windows quality updates](/en-us/mem/intune/protect/windows-10-expedite-updates) policies in Intune.
- A new **Alerts** data type to assist you with identifying devices that encounter issues during the update process. Error code information is provided to help troubleshoot update issues.

Currently, Windows Update for Business reports contains the following features:

- [Windows Update for Business reports workbook](wufb-reports-workbook)
- Compliance status [charts in the Microsoft 365 admin](wufb-reports-admin-center)
- Access to the following [Windows Update for Business reports tables](wufb-reports-schema):

    - UCClient
    - UCClientReadinessStatus
    - UCClientUpdateStatus
    - UCDeviceAlert
    - UCDOAggregatedStatus
    - UCDOStatus
    - UCServiceUpdateStatus
    - UCUpdateAlert
- Client data collection to populate the Windows Update for Business reports tables

[![Screenshot of using a custom Kusto (KQL) query on Windows Update for Business reports data in Log Analytics.](media/wufb-reports-query-table.png)](media/wufb-reports-query-table.png#lightbox)

## Limitations

Windows Update for Business reports is a Windows service hosted in Azure that uses Windows diagnostic data. You should be aware that Windows Update for Business reports doesn't meet [US Government community compliance (GCC)](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc#us-government-community-compliance) requirements. For a list of GCC offerings for Microsoft products and services, see the [Microsoft Trust Center](/en-us/compliance/regulatory/offering-home). Windows Update for Business reports is available in the Azure Commercial cloud, but not available for GCC High or United States Department of Defense customers.

## How Windows Update for Business reports works

You'll set up Windows Update for Business reports by enrolling into the service from the Azure portal. Then you'll configure your Microsoft Entra joined devices to send Windows client diagnostic data to the service. Windows Update for Business reports uses [Log Analytics in Azure Monitor](/en-us/azure/azure-monitor/logs/log-analytics-overview) to store the diagnostic data the clients send. You can use this data for reporting on updates for your devices. Windows Update for Business reports collects system data such as:

- Update deployment progress
- Delivery Optimization usage data
- Windows Update client policy configuration data

The Azure Log Analytics ingestion and retention charges aren't incurred on your Azure subscription for Windows Update for Business reports data. You also choose an [Azure Log Analytics workspaces](/en-us/azure/azure-monitor/logs/log-analytics-overview) that you own for your client diagnostic data. The collected diagnostic data populates the Windows Update for Business reports tables so you can easily query your data.

## Use your Windows Update for Business reports data

Since the data from your clients is stored in a Log Analytics workspace, you can go beyond the standard reports to analyze and display your data in multiple ways. Some of the ways you could display your data include:

- Using the data in [custom workbooks](/en-us/azure/azure-monitor/visualize/workbooks-overview) that you create
- Building [custom Kusto (KQL) queries](/en-us/azure/azure-monitor/logs/log-query-overview)
- Developing your own custom views by integrating the [Log Analytics data](/en-us/azure/azure-monitor/visualize/tutorial-logs-dashboards) into other tools such as:
    - [Operations Management Suite](/en-us/azure/azure-monitor/agents/om-agents)
    - [Power BI](/en-us/azure/azure-monitor/logs/log-powerbi)
    - Other tools for [querying the data](/en-us/azure/azure-monitor/logs/log-query-overview)
