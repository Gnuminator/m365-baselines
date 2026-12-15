---
source: https://learn.microsoft.com/windows-365/enterprise/report-resource-performance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Tcd3be609jg044n0MO2a/YfGDv8="
last_modified: Sat, 05 Dec 2026 08:16:17 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/report-resource-performance
sha256: 8a3b278d8d1ddce12e1979a80ad6e5674faac5071f74f7eb778c9890bb00441f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resource performance report for Windows 365

The Resource performance report in [Endpoint analytics](/en-us/mem/analytics/overview) helps you optimize vCPU and RAM resources on the Cloud PC devices in your organization. The report includes four tabs of information:

- **Resource performance score**
- **Model performance**
- **Device performance**
- **Device history**

Resource performance score also contributes to your organization's [Microsoft Productivity score](/en-us/microsoft-365/admin/productivity/productivity-score).

## Prerequisites

Before you can use this report, you'll need to [enroll your Cloud PC devices in Endpoint analytics](/en-us/mem/analytics/enroll-intune).

## Use the Resource performance report

To get to the **Resource performance** report, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Reports** &gt; **Endpoint analytics** &gt; **Resource performance**.

![Screenshot of using the resource performance report](media/report-resource-performance/resource-performance-report.png)

## Resource performance score tab

The **Resource performance score** is an overall performance rating (from 0 to 100) for all the Cloud PCs that you manage. This score is a weighted average of **CPU spike time score** and **RAM Spike time score**.

- **CPU spike time %**: The daily metric trends graph plots the ratio of CPU spike times to total usage time. This CPU spike % data is averaged over a 14-day period ending on the date at the bottom of the graph. Usage over 50% is considered a spike.
- **RAM Spike time %**: The daily metric trends graph plots the ratio of RAM spike times to total usage time. This RAM spike % data is averaged over a 14-day period ending on the date at the bottom of the graph. Usage over 50% is considered a spike.

**Baseline** helps you see if you're meeting goals. You can set the baseline to the organizational median or a custom value.

**Insights and recommendations** suggests actions that you can take to improve your scores.

![Screenshot of using the resource performance score tab](media/report-resource-performance/resource-performance-score-tab.png)

## Model performance tab

You can review the CPU spike time and RAM spike time scores and percentages for each Cloud PC model SKU in your organization.

![Screenshot of using the model performance tab](media/report-resource-performance/model-performance-tab.png)

## Device performance tab

You can review the CPU spike time and RAM spike time scores and percentages for each Cloud PC device in your organization.

![Screenshot of using the device performance tab](media/report-resource-performance/device-performance-tab.png)

## Device history

When you select a particular device in one of the reports, you'll see specific information for that device. If device score is below the baseline, you can improve device performance and score by adding more resources to the device and taking a resize action.

![Screenshot of using the device history](media/report-resource-performance/device-history.png)
