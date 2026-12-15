---
source: https://learn.microsoft.com/intune/advanced-analytics/device-timeline
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "LeieDvS2JEFM5Lra0VVDXbWFadI="
last_modified: Fri, 04 Dec 2026 08:43:32 GMT
learn_updated_at: 2026-05-21T12:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/advanced-analytics/device-timeline
sha256: 20bfaa04d8e957660565583551c1eb4d153d6fd54c1266533a58153f54970975
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Timeline Report - Microsoft Intune

The device timeline allows you to see a history of events that have occurred on a specific device.

## Before you begin

- Review [Scores, baselines, and insights in endpoint analytics](../endpoint-analytics/scores) to understand these concepts.
- Confirm that your environment meets all [prerequisites](./#prerequisites).

## Review the report

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Windows**.
2. Select a device, then select **User Experience** &gt; **Device Timeline**. [![Screenshot of the device timeline report with an event histogram and event table showing boot, sign-in, app crash, and error details over time.](media/device-timeline/event-history-chart-and-table.png)](media/device-timeline/event-history-chart-and-table.png#lightbox)
3. Filter events by date, device, or user to focus on relevant incidents.

Note

The **Device timeline** tab replaces the **Application reliability** tab in tenants that have Advanced Analytics.

You can search by event name or details. To refine results, select **Add filter** to choose the event source, event level, and a time range of interest.

The device timeline shows events such as app crashes, unresponsive apps, device boots, sign ins, and detected anomalies. Use the timeline to correlate software updates, user actions, and system events during troubleshooting. Most events appear within 24 hours.

In some cases, events may take longer to appear if details can't upload immediately. For example, restart or stop error events might be delayed when the device doesn't reboot right away. These events upload at the next available opportunity and display the original timestamp when they occurred.

Note

Event timestamps are localized to the time zone of the logged-on Intune user.

## Limitations

- If your tenant uses Advanced Analytics, the **Device timeline** tab replaces the **Application reliability** tab in device drill-down views. Unlike the timeline, the **Application reliability** tab includes the *application reliability score* for the selected device. To view this score, go to the **Device performance** tab and search for the device.
- The device timeline is available only for Intune-managed devices (including co-managed). It isn't available for Configuration Manager-only devices in tenants with Advanced Analytics enabled.
