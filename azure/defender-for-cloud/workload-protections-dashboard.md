---
source: https://learn.microsoft.com/azure/defender-for-cloud/workload-protections-dashboard
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "zHuBF6b5W+Kt1MXFeLpD5WfbXOc="
last_modified: Fri, 04 Dec 2026 07:23:45 GMT
learn_updated_at: 2026-09-16T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/workload-protections-dashboard
sha256: 1b8ddfc9ef153b724c34d062303a8f91c3083883c1e3f89acedec11188ba5377
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review Workload Protection in Microsoft Defender for Cloud - Microsoft Defender for Cloud

Microsoft Defender for Cloud helps you detect threats and protect your resources. Use the **Workload protections** dashboard to review this information.

[![An example of Defender for Cloud's workload protections dashboard.](../../reusable-content/ce-skilling/azure/media/defender-for-cloud/sample-defender-dashboard-numbered.png)](../../reusable-content/ce-skilling/azure/media/defender-for-cloud/sample-defender-dashboard-numbered.png#lightbox)

## Review Defender for Cloud coverage

In the **Defender for Cloud coverage** section of the dashboard, you can see the resources types in your subscription that are eligible for protection by Defender for Cloud. Where relevant, you can upgrade resources from this section. If you want to upgrade all possible eligible resources, select **Upgrade all**.

## Review security alerts

The **Security alerts** section shows alerts. When Defender for Cloud detects a threat in any area of your environment, it generates an alert. These alerts describe details of the affected resources, suggested remediation steps, and in some cases an option to trigger a logic app in response. Selecting anywhere in this graph opens the **Security alerts page**.

## Review advanced workload protection features

Defender for Cloud offers advanced threat protection for virtual machines, SQL databases, containers, web applications, your network, and more. This section shows the status of resources in your selected subscriptions for each protection. Select any protection type to go to its configuration area.

## Review workload protection insights

Insights provide you with news, suggested reading, and high priority alerts that are relevant in your environment.

## Prerequisites

The plan must be enabled at the subscription level to ensure proper functionality. Resources onboarded to Defender for Cloud at the resource level won't be eligible for the capabilities available through the Workload protection area.
