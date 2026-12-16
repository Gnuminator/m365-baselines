---
source: https://learn.microsoft.com/security-exposure-management/security-metrics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ybH73yHUNhSPbpz+c86mRwMUbBk="
last_modified: Fri, 04 Dec 2026 08:25:47 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/security-metrics
sha256: b255a2b73d0260753bf0596f7c9b877064db7f792edf7d7cf389392df736868b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review security metrics in Microsoft Security Exposure Management - Microsoft Security Exposure Management

Security initiative metrics in [Microsoft Security Exposure Management](microsoft-security-exposure-management) measure security exposure for a specific scope of assets or resources within a [security initiative](exposure-insights-overview). Most security initiatives (but not all) have metrics associated with them.

## Prerequisites

- Learn about [security metrics](exposure-insights-overview#working-with-metrics).
- [Review permissions and prerequisites needed](prerequisites) for working with Security Exposure Management.
- Note possible preview issues:
    - Some instances of affected assets information (largely information originating in Secure score) don't appear on the **Affected Assets** tab in an individual metric.
    - Some critical asset information for assets in the **Affected Assets** tab doesn't show.
    - Asset details are calculated on demand.
    - Cloud-related metrics are only available if Microsoft Defender for Cloud is available in the subscription, and the Defender Cloud Security Posture Management (CSPM) plan is enabled.
    - In some cases, metrics are more specific than the scope of the related recommendations. In this case, the asset detail shown doesn't align with the asset details of the related recommendations.
    - If you remove a workload, you can't refresh the metric status and the asset details for the workload's related metrics.

## Review security metrics

1. In the [Microsoft Defender portal](https://security.microsoft.com), select **Exposure management -&gt; Exposure insights -&gt; Metrics** to open the [Metrics](https://security.microsoft.com/exposure-metrics) page.

    ![Screenshot of the metrics page in Microsoft Security Exposure management.](media/metrics.png)
2. Select the metric you want to review.
3. Review the metric properties.

    - **Description**: Metric description.
    - **State**: Current state of metric.
    - **Progress**: Shows the improvement of the exposure level for the metric from 0 (high exposure) to 100 (no exposure).
    - **Last state update**: The last time metric state was updated.
    - **Affected assets**. The number of affected assets out of the total assets.
    - **Weight**: Metric weight which affects the metric impact on initiative score.
    - **Security recommendations**: Recommendations associated with the metric.

## Edit the metric weight

You can customize metric weight according to your business needs.

Note

You must have **Exposure managment (manage)** permissions and access to all assets on the tenant level to edit the weight. For more information, see, [Permissions](prerequisites#permissions)

1. To edit the metric weight, select a specific metric.
2. In the metric properties side panel, select Edit metric, then change the metric weight and apply.
3. To accept the risk described by the metric, set the metric weight to **Risk accepted**.
