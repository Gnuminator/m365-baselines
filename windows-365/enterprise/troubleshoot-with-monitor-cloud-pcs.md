---
source: https://learn.microsoft.com/windows-365/enterprise/troubleshoot-with-monitor-cloud-pcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EdjeQSBVcDFROAs0RVMO+6TWJcA="
last_modified: Sat, 05 Dec 2026 05:58:03 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/troubleshoot-with-monitor-cloud-pcs
sha256: ec82bf9ca721074c2cfb02746b7bd38515db99d62ec19937ddf1943ce799c9b6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot with Monitor Cloud PCs

The primary use for the **Connection health** and **User and devices** pages is to identify, isolate, and resolve reliability or performance problems. This article provides practical workflows for using the new reporting and monitoring platform to effectively perform these tasks.

## Troubleshooting methodology

The general approach is a hypothesis-driven process driven by administrator knowledge or intuition, outlier indicators, or AI inference:

1. Identify a problem or anomaly (or research a problem that has been reported).
2. Hypothesize the potential cause.
3. Test your hypothesis by using the data series and filters to create a cohort that will prove or disprove the hypothesis.
4. Isolate the problem by proving, or disproving, a hypothesis (thereby narrowing the affected scope).
5. Resolve the problem by addressing the conditions associated with the isolated cohort.

## Investigate with Windows 365 Admin Assistant (preview)

You can use [Windows 365 Admin Assistant](https://go.microsoft.com/fwlink/?LinkId=2382618) in the Microsoft Intune admin center to help investigate Cloud PC connectivity issues. Describe the reported symptoms, affected users or Cloud PCs, and issue timeframe. The Assistant can analyze available connection history, health signals, and configuration data to suggest possible causes and next steps.

For example, you can ask:

- Compare connections with high round trip time against other connections during the same period. What configuration differences should I investigate?
- Investigate frequent disconnections for this user. Are the failures associated with a particular network, client version, or connection protocol?
- Did other users experience similar connection errors during the same period?

Use the suggested causes to guide the data series and filters you select in Cloud PC monitoring. Review the relevant events and connection configuration data to test each hypothesis before making changes. The Assistant provides recommendations but doesn't perform remediation actions.

## Tenant-level performance investigation

**Scenario:** You observe (or receive reports of) degraded Cloud PC connection performance across the tenant.

### Step 1: Identify the anomaly on Connection Health

Navigate to **Connection health** and set the time range to cover the reported issue period. Examine the **Round Trip Time** trend. In this example, an outlier occurs around a specific date with unusually high RTT.

Note

We recommend narrowing the data set where possible with a limited time range, targeted data series, and filters to isolate the issue from the aggregate data. This is a best practice for all tenants and is especially important for large tenants, where high data volumes can hide individual issues.

### Step 2: Hypothesize a cause and test with Data Series

Hypothesize that the issue might be related to the host region of the Cloud PC. Set the **Data series** to **Region** to determine if any host region shows substantially different performance from expected or from a normal trend.

In this example, a substantial spike in RTT is identified in the Southeast Asia host region, while other regions remain normal.

### Step 3: Filter to isolate the cohort

Add a filter to focus on the identified region (for example, Southeast Asia). The visualizations and tables now show data only for that region, confirming a sharp outlier in Round Trip Time during the suspected window.

### Step 4: Examine View Data for root cause

Review the **Connection configuration** table within **View data** for the filtered period. In this example, the tabular data reveals that connections to Cloud PCs in the Southeast Asia region that originated from endpoints in Los Angeles caused the spike. The geographical distance between Los Angeles and Southeast Asia explains the very high transport RTT.

### Step 5: Determine cause and respond

Identify which users are associated with these connections and determine the cause — for example, the user might have been traveling, or the situation might have been caused by VPN use or a proxy, often misconfigured. Large geographic distance between the user and the Cloud PC isn't ideal for Cloud PC connectivity. Remediate accordingly (for example, adjust VPN split-tunnel policies, advise users on optimal connection practices).

Note

At the current time, the **User Endpoint City**, **State**, and **Country/Region** in Monitoring and Reporting represents the egress point for the connection. This might obscure situations where traffic is routed on internal networks away from the physical location of the user.

Note

This example illustrates a sample troubleshooting process. It isn't intended to provide exact guidance on a specific circumstance or to be considered the only process.

## Individual user or device investigation

**Scenario:** A single user reports frequent disconnections and slow performance. No other users have reported similar issues.

### Step 1: Search for the user on the Users and devices page

Navigate to the **Users and devices** tab. Enter the user's UPN in the search box and select the correct user account. If the user has multiple Cloud PCs, select the specific device being reported as problematic.

### Step 2: Set the timeframe and review metrics

Set the time range to cover the reported issue period. Review the user-specific charts:

- **Connection failure rate** — any non-zero failure instances indicate connection problems during those times.
- **Round Trip Time** — consistently high RTT could explain "slowness" reports.
- **Cloud PC health** for the device — a drop below 100% at specific times could indicate the Cloud PC had underlying health issues.

### Step 3: Examine events for error details

Expand **View data** and navigate to the **Events** table. Locate entries corresponding to the reported failure times. Common error codes to look for include:

| Error code | Typical meaning |
| --- | --- |
| ClientNetworkLost | User's network connection dropped |
| ClientNetworkUnavailable | User's network not available |
| ConnectionBroken | Session connection was broken |
| ConnectionBrokenMissedHeartbeatThresholdExceeded | Session lost due to missed heartbeats (often network loss) |
| ConnectionFailedClientDisconnect | Client was closed or disconnected by the user |
| AutoreconnectFailedBecauseSessionEnded | Auto-reconnect attempted but the session had already ended |
| ShortpathNetworkDrop / ShortpathTransportNetworkDrop | Network drops on the shortpath transport |
| SocketConnectionTimedOut | Network socket connection timed out |
| TransportClosedUnexpectedly | Transport layer closed without warning |
| ConnectionFailedReverseConnectStackTimeoutWaitingForReply | Service-side connection timeout |
| ConnectionInitiationSequenceTimeout | Connection initiation timed out |
| FailedToAcquireAadNonce | Authentication token acquisition issue |
| OutOfMemory | Resource exhaustion on the Cloud PC |

### Step 4: Check connection configuration for patterns

Review the **Connection configuration** table for the user's sessions. Look for patterns — for example:

- Does the user always have issues on a specific network or Wi-Fi connection?
- Is the user using an outdated client version?
- Is the user's endpoint OS or device type contributing to the issue?

### Step 5: Advise and resolve

Based on findings:

- **Network-related errors** (for example, ClientNetworkLost, ShortpathNetworkDrop): Focus on the user's network environment. Suggest checking network stability, trying a wired connection, or investigating VPN/proxy configurations.
- **Service-side errors** (for example, ConnectionFailedReverseConnectTimeout, FailedToAcquireAadNonce): These suggest issues outside the user's control. Correlate with the **Connection health** page to determine if the issue affected multiple users at the same time. If so, it might be a service incident — check the Microsoft 365 Service Health Dashboard and consider escalating to Microsoft Support.
- **Cloud PC health issues**: If the device health trend shows dips, the Cloud PC itself might have internal issues requiring remediation (for example, restart, restore or reimage, or service request).

## Distinguish Cloud PC health issues from connectivity issues

The Cloud PC health signals come from periodic validation tests that run approximately every 30 minutes. A user who can't connect but whose Cloud PC shows as "healthy" likely has a network or client-side issue. If the Cloud PC shows as "unhealthy," the problem might lie within the Cloud PC itself (host-level failure, agent issue, and so on), and the user might need the Cloud PC to be remediated.

## Post-resolution monitoring

After making changes or waiting for a service incident to resolve, return to the relevant monitoring page to confirm that metrics have returned to normal. The ability to compare metrics by data series (for example, comparing a previously affected region against others) helps verify that a fix was effective.

You can also ask Windows 365 Admin Assistant to compare connection metrics before and after a change. Specify the affected users or Cloud PCs and the comparison periods, and use the monitoring data to check whether the issue has improved.
