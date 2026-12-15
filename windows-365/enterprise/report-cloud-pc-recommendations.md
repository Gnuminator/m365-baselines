---
source: https://learn.microsoft.com/windows-365/enterprise/report-cloud-pc-recommendations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RDtt9ZqXbs/wx+XLc9JeF6D3LdQ="
last_modified: Sat, 05 Dec 2026 08:16:16 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/report-cloud-pc-recommendations
sha256: ced46cd90a6e678720f1ca3df18cbaa625dc91e136b65ddec004702284b30def
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud PC recommendations report for Windows 365

The **Cloud PC recommendations** report is an AI-powered feature that helps Windows 365 administrators determine the correct size for Cloud PCs. It's designed to help you find the optimal configuration for Cloud PCs based on:

- End user Cloud PC usage patterns.
- Platform level resource utilization data.
- Performance needs.

An evolving model analyzes this data to determine whether Cloud PCs are:

- Under-used.
- Sized appropriately.

## Use the Cloud PC recommendations report

To get to the **Cloud PC recommendations** report, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Reports** &gt; **Cloud PC Overview** &gt; **Cloud PC recommendations**.

![Screenshot of Cloud PC recommendation report.](media/report-cloud-pc-recommendations/report-cloud-pc-recommendations.png)

## Overview tab

The Overview tab starts with various Cloud PC insights.

- **Rightsized**: Cloud PCs used frequently and sized appropriately for the workload that end users are putting on them.
- **Undersized**: Cloud PCs underpowered for the workload they’re supporting. Users might be having a poor experience. To improve results, increase the device’s resources by resizing to a larger SKU.
- **Oversized**: Cloud PCs overpowered for the workload they’re supporting. The same quality of experience can be delivered to users with fewer resources. To free up resources, resize them to a smaller SKU.
- **Underutilized**: Cloud PCs used rarely or not at all. They might not be needed. Any Cloud PC with less than 40 hours of active connected time over a 28 day period falls into this category.

## Insights by device tab

Recommendations for specific Cloud PCs are shown on this tab. Only Cloud PCs with some level of user utilization have details on the CPU and RAM used. Select a Cloud PC to see more information and an explanation of the recommendation.

The report shows the following columns:

- **Device name**
- **User name**
- **Insight**: Rightsized, Undersized, Oversized, or Underutilized.
- **Current size**
- **Recommended size**: The recommended size to change the Cloud PC's categorization to Rightsized.
- **Total time connected (last 4 weeks)**

## Insights by model

A summary of recommendations by the type of Cloud PC. The report shows the **PC type** and the number of Cloud PCs in each category. PC types that have many Cloud PCs in non-Rightsized columns might indicate the type isn't a good fit for your workloads.
