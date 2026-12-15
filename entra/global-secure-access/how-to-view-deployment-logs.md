---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-view-deployment-logs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LLD297Nzu1CuYu+az9zLQXsaGMs="
last_modified: Sat, 05 Dec 2026 09:50:48 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-view-deployment-logs
sha256: 033906de28acf847633d689af93a0ef3fcf35cc66bed1ff9888a0fbe1ced057a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View and Analyze Deployment Logs in Global Secure Access - Global Secure Access

## Overview

Deployment logs provide visibility into the status and progress of configuration changes made in Global Secure Access. Unlike other logging features, deployment logs focus specifically on tracking configuration updates. For example, forwarding profile redistributions and remote network changes. Deployment logs provide detailed insights into the deployment status and success across the global network. These logs help administrators track and troubleshoot deployment updates, such as forwarding profile redistributions and remote network updates, across the global network.

This article describes how to view and analyze deployment logs, configure diagnostic settings, and understand log fields.

## Prerequisites

- A **Global Secure Access Administrator** or **Security Administrator** role in Microsoft Entra ID.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## How to access the deployment logs

You can view deployment logs using the Microsoft Entra admin center.

To access deployment logs:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference).
2. Navigate to **Global Secure Access** &gt; **Monitor** &gt; **Deployment logs**.
3. Use filters to narrow results based on activity type, status, or other fields.

Note

Deployment logs can also be accessed when a change is made to the configuration of Global Secure Access. A notification shows up at the top right corner of the page when making a configuration change. Select the notification to see the progress of the deployment. ![Screenshot that shows the deployment progress notification.](media/how-to-view-deployment-logs/deployment-progress.png)

### Filter options

To filter the deployment logs to a specific detail, select **Add filter** and then enter the detail for the filter. For example, to look at all the logs for remote network activity, select the activity and then select **Remote Network** and then select **Apply**.

![Screenshot that shows the deployment log activity details.](media/how-to-view-deployment-logs/traffic-activity-details.png)

## Supported scenarios

The Global Secure Access configuration activities included in deployment logs are:

- Remote network
- Filtering Profile
- Audit Logs Settings
- Cross Tenant Access Settings
- Conditional Access Settings
- IP Forwarding Options
- Forwarding Profile

## Deployment log fields

The following table describes the fields available in the deployment logs:

| Name | Description |
| --- | --- |
| **Date** | The timestamp when the event occurred. |
| **Activity** | The type of configuration change (for example, Redistribute Forwarding Profile). |
| **Status** | The outcome of the deployment (for example, Deployment Successful, Deployment Failed). |
| **Initiated By** | The account or admin who initiated the change. |
| **Type** | The category of the configuration change (for example, forwardingProfile, remoteNetwork). |
| **Request ID** | A unique identifier for tracking the deployment. |
| **Error Messages** | Specific error messages for failed deployments. |
