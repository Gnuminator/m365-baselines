---
source: https://learn.microsoft.com/windows-365/enterprise/monitor-cloud-pcs-view-data
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/L64hMOw2PqXaWQOcBLal+36fvs="
last_modified: Sat, 05 Dec 2026 01:11:34 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/monitor-cloud-pcs-view-data
sha256: 67b0069ba44e301306a6b91a47dd7ab699338eb4618181c02a4d64b84593da14
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View data in Monitor Cloud PCs

Every page in Monitor Cloud PCs includes a **View data** pane at the bottom of the page. Use this pane to inspect the tabular data behind the charts and visualizations.

The pane works consistently across Monitor Cloud PCs, but its tables and columns vary by page. The data shown is based on the time range and filters applied to the current page.

All tables can be exported to .csv up to 1GB.

## Use the View data pane

1. Select **View data** at the bottom of the page to expand the pane.
2. Drag the handle up or down to resize the pane.
3. Select the columns you want to display and remove columns that aren't relevant to your investigation.
4. Use the **Search** field to perform a contains search across the table's supported columns.
5. Sort and filter the available columns to narrow the results.

## Tables available in View data

The available tables depend on the Monitor Cloud PCs page and your current selection. The Connection health page can include the following tables.

### Environment outliers

Use the **Environment outliers** table to identify configuration groups whose connection health or performance differs from the rest of your environment. Each row represents a configuration value within a dimension.

| Column | Description |
| --- | --- |
| Dimension | The configuration category used to group the data, such as client version, region, or Cloud PC SKU. |
| Configuration | The specific value within the selected dimension. |
| P50 RTT (ms) | The median network round-trip time. Half of the measured round trips were faster, and half were slower. |
| P95 RTT (ms) | The round-trip time at the 95th percentile. Most measured round trips were at or below this value. |
| Connection failure rate (%) | The percentage of connection attempts that failed. |
| Average active connection count | The average number of active connections. |
| Cloud PC health (%) | The percentage of Cloud PCs classified as healthy. |

How to use these metrics:

- Compare **P50** and **P95 round-trip times** to understand both typical performance and slower experiences. A large difference between the two values can indicate that a smaller portion of connections experienced substantially higher latency.
- Use **connection count** when evaluating an outlier. A high failure rate for a configuration with few connection attempts might not represent a widespread issue.

### Environment metrics

Use the **Environment metrics** table to review aggregated connection, performance, and health data over time. Each row represents an aggregation for the interval shown in **Metric measure time**.

| **Column** | Description |
| --- | --- |
| Metric measure time | The time interval for which the metrics are aggregated. |
| Active connection count average | The average number of active Cloud PC connections during the interval. |
| Connection failure percentage | The percentage of connection attempts that failed during the interval. |
| Remote sign-in time average (seconds) | The average time from the start of remote sign-in until the first frame was displayed. |
| Round-trip time average (milliseconds) | The average network round-trip time between the endpoint and the Cloud PC. |
| Throughput average (Mbps) | The average rate of network data transfer, measured in megabits per second. |
| Cloud PC healthy percentage | The percentage of Cloud PCs that were in a healthy state. |
| Connection duration average (hours) | The average duration of Cloud PC connections, measured in hours. |

How to use these metrics:

- Use a shorter page time range to examine more granular intervals.
- Use a longer range to evaluate broader trends.
- Look for intervals with increased connection failures, remote sign-in time, or round-trip time.
- Reduced throughput or Cloud PC health can provide additional context.
- After identifying an unusual interval, use the other tables to examine the affected connections, configurations, and events.

### Connection configuration

Use the **Connection configuration** table to review individual connections and the Cloud PC, endpoint, network, and software configurations associated with them. Each connection is identified by its activity ID. This table can help you determine whether affected connections share characteristics such as a provisioning policy, host region, Cloud PC SKU, endpoint operating system, client version, or connection protocol.

#### Connection identity

| **Column** | Description |
| --- | --- |
| Activity ID | The unique identifier used to correlate a connection with related records and events. |
| Session begin date | The date and time when the connection session began. |
| Session end date | The date and time when the connection session ended. |
| User principal name | The sign-in name of the user associated with the connection. |
| User ID | The unique identifier of the user associated with the connection. |
| Windows 365 device name | The name of the Windows 365 device. |
| Cloud PC ID | The unique identifier of the Cloud PC. |

#### Cloud PC host and gateway

| **Column** | Description |
| --- | --- |
| Cloud PC host geography | The geographic area in which the Cloud PC is hosted. |
| Cloud PC host region | The Azure region in which the Cloud PC is hosted. |
| Cloud PC host agent version | The version of the host agent installed on the Cloud PC. |
| Cloud PC host SxS stack version | The version of the side-by-side stack used by the Cloud PC host. |
| Cloud PC gateway region | The region of the gateway used for the connection. |

#### Cloud PC provisioning and settings

| **Column** | Description |
| --- | --- |
| Cloud PC provisioning policy | The provisioning policy used to create the Cloud PC. |
| Cloud PC user settings | The user settings associated with the Cloud PC. |
| Cloud PC type | The Windows 365 Cloud PC type. |
| Cloud PC SKU | The size and resource configuration assigned to the Cloud PC. |
| Cloud PC AAD join type | The Microsoft Entra join type used by the Cloud PC. |
| Cloud PC source image | The operating-system image used to provision the Cloud PC. |
| Drive and storage redirection | This is the resultant value for drive and storage redirection, excluding the client redirections. |
| Drive and storage redirection source | These are the sources that affected the resultant value for drive and storage redirection. |
| Printer redirection | This is the resultant value for printer redirection, excluding the client redirections. |
| Printer redirection source | These are the sources that affected the resultant value for printer redirection. |
| USB redirection | This is the resultant value for USB redirection, excluding the client redirections. |
| USB redirection source | These are the sources that affected the resultant value for USB redirection. |
| Clipboard redirection | This is the resultant value for clipboard redirection, excluding the client redirections. |
| Clipboard redirection source | These are the sources that affected the resultant value for clipboard redirection. |

Note

Drive and storage redirection values, printer redirection values, USB redirection values, and clipboard redirection values are currently in public preview. [Learn more](context-based-redirections)

#### Connection and endpoint

| **Column** | Description |
| --- | --- |
| Connection protocol | The protocol used for the Cloud PC connection. |
| Cloud PC endpoint browser | The browser used to initiate the connection, when applicable. |
| Cloud PC endpoint OS | The operating system of the connecting endpoint. |
| Cloud PC endpoint client type | The type of client used to connect, such as desktop, web, or mobile. |
| Cloud PC endpoint client version | The version of the client app used to connect. |
| Cloud PC IP | The IP address of the Cloud PC. |
| Cloud PC endpoint IP | The IP address of the connecting endpoint. |
| Cloud PC endpoint country/region | The country or region associated with the connecting endpoint. |
| Cloud PC endpoint state | The state or administrative area associated with the connecting endpoint. |
| Cloud PC endpoint city | The city associated with the connecting endpoint. |

### Application and component versions

| **Column** | Description |
| --- | --- |
| Teams app version | The version of Microsoft Teams installed on the Cloud PC. |
| MMR version | The version of the multimedia redirection component associated with the Cloud PC. |

How to use these metrics:

- After identifying a significant time interval in **Environment metrics**, filter or sort this table to find shared characteristics among the affected connections.

Note

Location values associated with IP addresses are approximate and might not represent the endpoint's exact physical location.

### Events

Use the **Events** table to examine the events associated with Cloud PC connections. The table includes connection checkpoints, errors, results, and Cloud PC health information. Use the **Activity ID** to correlate an event with its corresponding record in **Connection configuration**.

| **Column** | Description |
| --- | --- |
| Event category | The category assigned to the event. |
| Activity ID | The identifier used to correlate the event with a specific connection. |
| Metric measure time | The date and time when the event was measured or recorded. |
| User principal name (UPN) | The sign-in name of the user associated with the event. |
| User ID | The unique identifier of the user associated with the event. |
| Windows 365 device name | The name of the Windows 365 device associated with the event. |
| Cloud PC ID | The unique identifier of the Cloud PC. |
| Event name | The name of the recorded event. |
| Event source | The component or service that generated the event. |
| Checkpoint parameters | Additional information recorded for a connection checkpoint. |
| Error code symbolic | The symbolic name of an error code, when an error occurred. |
| Error code | The name of an error code, when an error occurred. |
| Result type | The result reported for the event. |
| Event level | The event’s severity or diagnostic level. |
| Error message | A description of the error, when available. |
| Cloud PC health state | The Cloud PC health state associated with the event. |

How to use these metrics:

1. Find a connection's **Activity ID** in the **Connection configuration** table.
2. Search for the same ID in the **Events** table.
3. Order the events by **Metric measure time**.
4. Review event names, sources, checkpoints, and results to understand the sequence.
5. Examine error codes and messages for events that indicate a failure.
6. Compare the event sequence with the Cloud PC health state.

Note

An event or error can indicate where a problem occurred, but it does not necessarily establish the root cause.

### Connected devices

Use the **Connected devices** table to identify the Cloud PCs and users represented by the selected time range and page filters.

| **Column** | Description |
| --- | --- |
| Windows 365 device name | The name of the Windows 365 device. |
| Cloud PC ID | The unique identifier of the Cloud PC. |
| Last connection | The most recent recorded connection for the Cloud PC. |
| User principal name (UPN) | The sign-in name of the user assigned to or associated with the Cloud PC. |
| Cloud PC provisioning policy | The provisioning policy used to create the Cloud PC. |
| Cloud PC host region | The Azure region in which the Cloud PC is hosted. |
| Cloud PC SKU | The SKU of the Cloud PC. |
| Cloud PC host geography | The geography in which the Cloud PC is hosted. |
| Cloud PC source image name | The image name used to configure the Cloud PC. |
| Cloud PC type | The type of Cloud PC. |
| Cloud PC user settings | The users settings applied to the Cloud PC. |

How to use these metrics:

- Determine which Cloud PCs were recently connected, identify their associated users, and compare devices by provisioning policy or host region.
- Select an affected device, and then use its Cloud PC ID or user principal name to narrow your investigation in the other tables.
