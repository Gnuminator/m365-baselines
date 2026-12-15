---
source: https://learn.microsoft.com/windows-365/enterprise/monitor-cloud-pcs-connection-health
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IO/mAWntoHQLqSxcFHpjL7xvDtA="
last_modified: Fri, 04 Dec 2026 13:26:41 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/monitor-cloud-pcs-connection-health
sha256: a1f41be033aa9535d9404cf73d3c878120f740e9828102fa2b724f97fe41c12f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connection health in Monitor Cloud PCs

The Connection health report helps you understand Cloud PC availability, connection reliability, sign-in performance, and network responsiveness. Use the report to identify trends, compare data series, and determine where further investigation might be needed. The data retention of this page is 28 days.

Data freshness depends on the selected time range. Data for 2-hour and 4-hour ranges can be available with a latency of as little as 3 minutes. Longer time ranges will have higher data latency.

## **Understand the charts**

Each metric can appear in two chart formats:

1. Trend charts show how the metric changes over time.
2. Aggregated charts summarize the metric across the entire selected time range.

When you split a chart by a data series, each series is calculated and displayed separately.

Note

Aggregated values summarize the selected period and can hide short-term spikes or drops. Use the corresponding trend chart to investigate when a change occurred.

### Active connection count

| Chart | Description |
| --- | --- |
| Active connection trends | Shows the average number of active connections over time, split by the selected data series. |
| Active connection totals | Shows the average number of active connections during the selected time range, split by the selected data series. |

Note

Active Connection Count can be fractional number because it's average Active Connection Count.

Use these metrics to:

- Understand connection volume over time.
- Identify periods of unusually high or low activity.
- Compare connection activity across selected data series.
- Add context when interpreting failure and performance metrics.

Note that a lower connection count does not necessarily indicate a service problem. Changes can reflect normal usage patterns, working hours, holidays, or the filters applied to the report.

### Connection failure rate

| Chart | Description |
| --- | --- |
| Connection failure rate | Shows the percentage of failed connection attempts over time, split by the selected data series. |
| Connection failure rate totals | Shows the percentage of connection attempts that failed during the selected time range, split by the selected data series. |

Use these metrics to:

- Monitor connection reliability.
- Identify increases in failed connection attempts.
- Compare failure rates across selected data series.
- Determine when and where to begin troubleshooting.

Note that a higher failure rate indicates that a larger proportion of connection attempts were unsuccessful. Review the active connection count alongside this metric because a high percentage based on a small number of attempts might not represent a widespread issue.

### Remote sign-in time

| Chart | Description |
| --- | --- |
| Remote sign-in time trends | Shows the average time, in seconds, from sign-in until the first frame is presented over time, split by the selected data series. |
| Remote sign-in time totals | Shows the average time, in seconds, from sign-in until the first frame is presented during the selected time range, split by the selected data series. |

Use these metrics to:

- Monitor the user's sign-in experience.
- Identify periods of slower remote sign-in.
- Compare sign-in performance across selected data series.
- Determine whether slower sign-ins are isolated or widespread.

Lower values generally indicate a faster sign-in experience. A higher value identifies slower first-frame delivery, but doesn't, by itself, identify the cause.

### Cloud PC health

| Chart | Description |
| --- | --- |
| Cloud PC health trends | Shows the percentage of Cloud PCs in a healthy state over time, split by the selected data series. |
| Cloud PC health totals | Shows the percentage of Cloud PCs in a health state during the selected time range, split by the selected data series. |

Use these metrics to:

- Monitor the overall health of your Cloud PC environment.
- Identify decreases in the proportion of healthy Cloud PCs.
- Compare health across selected data series.
- Determine which areas require more detailed investigation.

A decrease in this percentage means that a larger proportion of Cloud PCs weren't classified as healthy. Apply filters or split the data into relevant series to narrow the affected population.

### Round-trip time

| Chart | Description |
| --- | --- |
| Round-trip time trends | Shows the average network round-trip time, in milliseconds, between the client and the Cloud PC over time, split by the selected data series. |
| Round-trip time totals | Shows the average network round-trip time, in milliseconds, between the client and the Cloud PC during the selected time range, split by the selected data series. |

Use these metrics to:

- Monitor network responsiveness.
- Identify periods of increased network latency.
- Compare network performance across selected data series.
- Add network context when investigating sign-in or connection issues.

Lower round-trip times generally indicate a more responsive network connection. Higher values indicate increased latency, but don't identify its source.

## Investigate connection health

1. Select the time range in which users experienced the issue.
2. Review the trend charts to identify when the change began.
3. Check the active connection count to understand the volume represented.
4. Compare the connection failure rate to evaluate reliability.
5. Review remote sign-in time and round-trip time for performance changes.
6. Check Cloud PC health for a broader environmental-level issue.
7. Split or filter the data to narrow the affected population.
8. Compare the aggregated charts to identify which data series is most affected.

Note

These metrics indicate patterns and correlations. They don't independently establish the root cause of a connection, network, or Cloud PC health issue.
