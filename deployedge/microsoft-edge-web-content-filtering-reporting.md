---
source: https://learn.microsoft.com/deployedge/microsoft-edge-web-content-filtering-reporting
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "hWLfsyv/v1f2q+kAiZvQa+ZL51M="
last_modified: Tue, 08 Dec 2026 22:11:02 GMT
learn_updated_at: 2026-10-06T16:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-web-content-filtering-reporting
sha256: 93787becdf42f25836b03ec770286d30001a570f3779448ac635667f244e2402
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reporting support for Web Content Filtering on Edge

This article explains how organizations can utilize the Reporting features of Web Content Filtering in Microsoft Edge to analyze trends in web activity.

## Introduction

IT administrators can leverage [Microsoft Edge's Web Content Filtering feature](/en-us/deployedge/microsoft-edge-web-content-filtering) to enhance the online safety of students and employees within their organization. Reporting has been a key request from users of Web Content Filtering, and we're pleased to announce that this functionality is now broadly available as part of the Public Preview. Administrators can search web activity and configure custom dashboards to analyze web activity trends across the organization.

One of our pilot customers in the US shared their thoughts on this feature:

>
> "This feels like the ultimate reporting solution because we can now create our own custom dashboards and set them up exactly how we want to. Edge's Web Content Filtering is the only product I know that supports this, and it's probably how everyone should do it."

## Analyze Web Activity using Microsoft Purview

You can analyze the web activity trends in your organization by [searching the audit log](/en-us/purview/audit-search) on [Microsoft Purview](/en-us/purview/). The following fields are associated with the Web Content Filtering records that are sent to Microsoft Purview:

- **Workload**: MicrosoftEdge
- **Record Type**: WebContentFiltering
- **Activities**: Allowed URL Navigation in Microsoft Edge, Blocked URL Navigation in Microsoft Edge

You can use the above to run a search job on the Audit solution of Microsoft Purview.

[![Screenshot showing Microsoft Purview audit search interface.](media/microsoft-edge-web-content-filtering-reporting/1.png)](media/microsoft-edge-web-content-filtering-reporting/1.png#lightbox)

You can view more details of each URL navigation in the search result by clicking on it or by exporting the results of any search query.

[![Screenshot showing detailed view of URL navigation record.](media/microsoft-edge-web-content-filtering-reporting/2.png)](media/microsoft-edge-web-content-filtering-reporting/2.png#lightbox)

## Create Custom Dashboards using Microsoft Power BI

Every organization has its own needs, and a standard dashboard may not effectively address each one's reporting requirements. By combining the strengths of Microsoft Edge, Microsoft Purview, and Microsoft Power BI, you can now design custom dashboards tailored to your organization's specific questions about Web Content Filtering.

To create your own Reporting dashboards using Power BI, follow these steps:

### Prerequisites

Verify that there's usage of WCF in your organization by going to [Microsoft Purview Audit](https://purview.microsoft.com/) and searching for WebContentFiltering records.

[![Screenshot showing Audit search filtered for blocked URL navigation in Microsoft Edge.](media/microsoft-edge-web-content-filtering-reporting/3.png)](media/microsoft-edge-web-content-filtering-reporting/3.png#lightbox)

### Set up Microsoft Entra App Registration

1. Go to [Microsoft Entra admin center](https://entra.microsoft.com) and check for app registrations.
2. Pick the app with the name **PowerBIAADApp**. If not present, create one.
3. Create a secret for the app, copy the value immediately and save it with you. (You won't be able to see that secret again)

[![Screenshot showing Microsoft Entra app overview page for “PowerBIAADApp” showing application details.](media/microsoft-edge-web-content-filtering-reporting/4.png)](media/microsoft-edge-web-content-filtering-reporting/4.png#lightbox)

### Configure Power BI

1. Open [Microsoft Power BI](https://app.powerbi.com/) and login with admin credentials.
2. Click on **Transform data** and set the following parameters:

    - Tenant Id
    - Client Id
    - App security key

    [![Screenshot showing Power Query Editor showing filtered web content log data in a table.](media/microsoft-edge-web-content-filtering-reporting/5.png)](media/microsoft-edge-web-content-filtering-reporting/5.png#lightbox)
3. Click on the query parameter and hit **Refresh**.

### Troubleshoot Connection Issues

If facing errors, go to data source settings and set the permissions as anonymous and "Organization".

![Screenshot showing Power BI data source settings](media/microsoft-edge-web-content-filtering-reporting/6.png)

If facing errors related to authentication, try ignoring the privacy level settings (File -&gt; Options and settings -&gt; Privacy).

[![Screenshot showing Power BI Options page showing Privacy Levels settings with “Ignore Privacy Levels” selected.](media/microsoft-edge-web-content-filtering-reporting/7.png)](media/microsoft-edge-web-content-filtering-reporting/7.png#lightbox)

### Visualize Your Data

1. Refresh the data and you should be able to see the data.

[![Screenshot showing Power Query Editor with web activity log data and Transform data highlighted.](media/microsoft-edge-web-content-filtering-reporting/8.png)](media/microsoft-edge-web-content-filtering-reporting/8.png#lightbox)

1. [Create your custom Power BI dashboards](/en-us/power-bi/create-reports/service-dashboards) to visualize this data.

[![Screenshot showing Stacked bar chart showing allowed vs blocked URL counts by category.](media/microsoft-edge-web-content-filtering-reporting/9.png)](media/microsoft-edge-web-content-filtering-reporting/9.png#lightbox)

[![Screenshot showing table listing blocked URLs with categories and visit counts.](media/microsoft-edge-web-content-filtering-reporting/10.png)](media/microsoft-edge-web-content-filtering-reporting/10.png#lightbox)
