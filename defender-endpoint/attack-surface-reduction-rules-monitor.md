---
source: https://learn.microsoft.com/defender-endpoint/attack-surface-reduction-rules-monitor
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "KanB02lUD7xoQCrTyXfS33BGtTI="
last_modified: Mon, 14 Dec 2026 09:11:59 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-monitor
sha256: ed8489782dc64086c8f380b851882fd242257d5662c1af8c103ac1aa0ab45291
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor ASR rule activity - Microsoft Defender for Endpoint

A critical part of any deployment of attack surface reduction (ASR) rules is monitoring the effect of rules on devices. You can view ASR rule events in your Microsoft Defender for Endpoint organization by using the ASR rules report, Advanced Hunting queries, the device timeline, or Windows Event Viewer. For more information about ASR rules, see [Attack surface reduction (ASR) rules overview](attack-surface-reduction-rules-overview).

## View the ASR rules report

Note

This feature requires Microsoft Defender for Endpoint Plan 2 or Microsoft Defender for Business.

For complete information, see [Attack surface reduction rules report in the Microsoft Defender portal](attack-surface-reduction-rules-report).

## Query ASR rule events in Advanced Hunting

Note

This feature requires Microsoft Defender for Endpoint Plan 2.

One of the most powerful features of [Microsoft Defender XDR](https://security.microsoft.com) is advanced hunting. If you're not familiar with advanced hunting, see [Proactively hunt for threats with advanced hunting](/en-us/defender-xdr/advanced-hunting-overview).

Advanced hunting is a Kusto Query Language (KQL) threat-hunting tool in the Microsoft Defender portal that lets you explore up to 30 days of the captured (raw) data from devices. You can proactively inspect events to find interesting indicators and entities for both known and potential threats.

Through advanced hunting, you can extract ASR rule information, create reports, and get detailed context on a specific audit or block event from ASR rules.

ASR rule events are available in the `DeviceEvents` table on the **Advanced hunting** page of the Defender portal at https://security.microsoft.com/v2/advanced-hunting.

Attack surface reduction events shown in advanced hunting are throttled to unique processes seen every hour. The time of the attack surface reduction event is the first time the event is seen within that hour.

The following sample query reports all events from the last 30 days with ASR rules as the data source. The query summarizes by `ActionType` count, which is the ASR rule.

```kusto
DeviceEvents
| where Timestamp > ago(30d)
| where ActionType startswith "Asr"
| summarize EventCount=count() by ActionType
```

[![Screenshot of the Advanced hunting page in the Microsoft Defender portal with the example DeviceEvents query results.](media/advanced-hunting-attack-surface-reduction-rules-query.png)](media/advanced-hunting-attack-surface-reduction-rules-query.png#lightbox)

To focus on a specific rule and get details on the actual files and processes involved, change the filter for `ActionType` and replace the `summarize` line with a `project` line that contains the fields you want to see. The following query filters for Office child-process ASR events and extracts the corresponding `RuleId` from `AdditionalFields` to help troubleshoot rule behavior:

```kusto
DeviceEvents
| where (ActionType startswith "AsrOfficechild")
| extend RuleId=extractjson("$Ruleid", AdditionalFields, typeof(string))
| project DeviceName, FileName, FolderPath, ProcessCommandLine, InitiatingProcessFileName, InitiatingProcessCommandLine
```

Advanced hunting lets you customize queries to target individual devices or extract insights from your entire environment.

For more information about hunting options, see [Demystifying attack surface reduction rules - Part 3](https://techcommunity.microsoft.com/t5/microsoft-defender-for-endpoint/demystifying-attack-surface-reduction-rules-part-3/ba-p/1360968).

## View ASR events in the device timeline

Note

This feature requires Microsoft Defender for Endpoint Plan 2 or Microsoft Defender for Business.

A narrower scoped alternative to advanced hunting is the Defender for Endpoint device timeline. For more information, see [Microsoft Defender for Endpoint device timeline](investigate-machines#investigate-device-timeline).

To open the device timeline of a device in the Microsoft Defender portal, complete the following steps:

1. Open the **Device Inventory** page at https://security.microsoft.com/machines.
2. On the appropriate tab of the **Device Inventory** page (for example, **All devices** or **Computers & mobile**), select a device by selecting the device name link.
3. In the details page that opens, select the **Timeline** tab.
4. On the **Timeline** tab, select **Filter**. In the **Filter** flyout that opens, select **ASR events** from the **Event group** section, and then select **Apply**.

    The default timeframe is **1 week**, but you can also select **1 day**, **3 days**, **30 days**, or a custom date range within 30 days.

[![Screenshot of the Timeline tab of the device details page of a device selected from the Device Inventory page of the Microsoft Defender portal. The results are filtered by the Event group value ASR events.](media/device-inventory-timeline.png)](media/device-inventory-timeline.png#lightbox)

## View ASR events in Windows Event Viewer

For complete information, see [Attack surface reduction events in Windows Event Viewer](attack-surface-reduction-windows-events).

## Troubleshoot ASR rules

To troubleshoot ASR rules, see [Troubleshoot attack surface reduction rules](troubleshoot-asr).
