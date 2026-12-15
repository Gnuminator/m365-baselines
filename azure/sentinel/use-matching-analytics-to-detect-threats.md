---
source: https://learn.microsoft.com/azure/sentinel/use-matching-analytics-to-detect-threats
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xgZep4B6XhylJLwb6Kp4TS9cjNo="
last_modified: Sat, 05 Dec 2026 09:20:43 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/use-matching-analytics-to-detect-threats
sha256: 3a5308ed7bc484203eebad432fcb0e26d5ae6a1335a547f2a92a5c3b6ae6ad68
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use matching analytics to detect threats - Microsoft Sentinel

Use Microsoft threat intelligence to generate high-fidelity alerts and incidents. Enable the **Microsoft Defender Threat Intelligence Analytics** rule, a built-in rule in Microsoft Sentinel. This rule matches indicators with Common Event Format (CEF) logs, Windows DNS events, syslog data, and more. It checks for domain and IPv4 threat indicators across these data sources.

## Prerequisites

Install one or more supported data connectors. You don't need a premium Microsoft Defender Threat Intelligence license. To connect your data sources, install the right solutions from the **Content hub**. The following data sources are supported:

- Common Event Format (CEF) via Legacy Agent
- Windows DNS via Legacy Agent (Preview)
- Syslog via Legacy Agent
- Microsoft 365 (formerly, Office 365)
- Azure activity logs
- Windows DNS via AMA
- Advanced Security Information Model (ASIM) Network sessions

![A screenshot that shows the Microsoft Defender Threat Intelligence Analytics rule data source connections.](media/use-matching-analytics-to-detect-threats/matching-analytics-template-ga.png)

For example, depending on your data source, you might use the following solutions and data connectors:

| Solution | Data connector |
| --- | --- |
| [Common Event Format solution for Sentinel](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-commoneventformat?tab=Overview) | [Common Event Format connector for Microsoft Sentinel](data-connectors-reference#syslog-and-common-event-format-cef-connectors) |
| [Windows Server DNS](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-dns?tab=Overview) | [DNS connector for Microsoft Sentinel](connect-dns-ama) |
| [Syslog solution for Sentinel](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-syslog?tab=Overview) | [Syslog connector for Microsoft Sentinel](cef-syslog-ama-overview) |
| [Microsoft 365 solution for Sentinel](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-office365?tab=Overview) | [Office 365 connector for Microsoft Sentinel](data-connectors-reference#microsoft-365-formerly-office-365) |
| [Azure Activity solution for Sentinel](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-azureactivity?tab=Overview) | [Azure Activity connector for Microsoft Sentinel](data-connectors-reference#azure-activity) |
| [Windows Firewall](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-windowsfirewall?tab=Overview) | [Windows Firewall Events via AMA connector](data-connectors-reference#windows-firewall-events-via-ama) |

## Configure the matching analytics rule

Matching analytics is configured when you enable the **Microsoft Defender Threat Intelligence Analytics** rule.

Important

Before you enable this rule, install at least one supported data connector and its corresponding Content hub solution. See Prerequisites for the full list of supported data sources.

1. Under the **Configuration** section, select the **Analytics** menu.
2. Select the **Rule templates** tab.
3. In the search window, enter **threat intelligence**.
4. Select the **Microsoft Defender Threat Intelligence Analytics** rule template.
5. Select **Create rule**. The rule details are read only, and the default status of the rule is enabled.
6. Select **Review** &gt; **Create**.

[![Screenshot that shows the Microsoft Defender Threat Intelligence Analytics rule enabled on the Active rules tab.](media/use-matching-analytics-to-detect-threats/configure-matching-analytics-rule.png)](media/use-matching-analytics-to-detect-threats/configure-matching-analytics-rule.png#lightbox)

## Review supported data sources and indicators

Microsoft Defender Threat Intelligence Analytics matches your logs with domain, IP, and URL indicators in the following ways:

- **CEF logs** ingested into the Log Analytics `CommonSecurityLog` table match URL and domain indicators if populated in the `RequestURL` field, and IPv4 indicators in the `DestinationIP` field.
- **Windows DNS logs**, where `SubType == "LookupQuery"` ingested into the `DnsEvents` table matches domain indicators populated in the `Name` field, and IPv4 indicators in the `IPAddresses` field.
- **Syslog events**, where `Facility == "cron"` ingested into the `Syslog` table matches domain and IPv4 indicators directly from the `SyslogMessage` field.
- **Office activity logs** ingested into the `OfficeActivity` table match IPv4 indicators directly from the `ClientIP` field.
- **Azure activity logs** ingested into the `AzureActivity` table match IPv4 indicators directly from the `CallerIpAddress` field.
- **ASIM DNS logs** ingested into the `ASimDnsActivityLogs` table match domain indicators if populated in the `DnsQuery` field, and IPv4 indicators in the `DnsResponseName` field.
- **ASIM Network Sessions** ingested into the `ASimNetworkSessionLogs` table match IPv4 indicators if populated in one or more of the following fields: `DstIpAddr`, `DstNatIpAddr`, `SrcNatIpAddr`, `SrcIpAddr`, `DvcIpAddr`.

## Triage an incident generated by matching analytics

If the **Microsoft Defender Threat Intelligence Analytics** rule finds a match, any alerts generated are grouped into incidents.

Use the following steps to triage through the incidents generated by the **Microsoft Defender Threat Intelligence Analytics** rule:

1. In the Microsoft Sentinel workspace where you enabled the **Microsoft Defender Threat Intelligence Analytics** rule, select **Incidents**, and search for *Microsoft Defender Threat Intelligence Analytics*.

    Any incidents that are found appear in the grid.
2. Select **View full details** to view entities and other details about the incident, such as specific alerts.

    Here's an example.

    ![Screenshot of incident generated by matching analytics with details pane.](media/use-matching-analytics-to-detect-threats/matching-analytics.png)
3. Check the severity of the alerts and the incident. Alert severity ranges from `Informational` to `High` based on how the indicator is matched. For example, an indicator matched with firewall logs that allowed traffic produces a high-severity alert. The same indicator matched with firewall logs that blocked traffic produces a low or medium alert.

    Alerts are grouped by the indicator they match. For example, all alerts in a 24-hour period that match the `contoso.com` domain are grouped into one incident. The incident severity is based on the highest alert severity.
4. Observe the indicator information. When a match is found, the indicator is published to the Log Analytics `ThreatIntelligenceIndicators` table, and it appears on the **Threat Intelligence** page. For any indicators published from this rule, the source is defined as `Microsoft Threat Intelligence Analytics`.

Here's an example of the `ThreatIntelligenceIndicators` table.

[![Screenshot that shows the ThreatIntelligenceIndicator table showing indicator with SourceSystem of Microsoft Threat Intelligence Analytics.](media/use-matching-analytics-to-detect-threats/matching-analytics-logs.png)](media/use-matching-analytics-to-detect-threats/matching-analytics-logs.png#lightbox)

Here's an example of searching for the indicators in the management interface.

[![Screenshot that shows the Threat Intelligence overview with indicator selected showing the source as Microsoft Threat Intelligence Analytics.](media/use-matching-analytics-to-detect-threats/matching-analytics-threat-intelligence.png)](media/use-matching-analytics-to-detect-threats/matching-analytics-threat-intelligence.png#lightbox)

## Get more context from Microsoft Defender Threat Intelligence

Some Microsoft Defender Threat Intelligence indicators also include a link to a related Intel Explorer article. Use this link to get more details about the indicator.

![Screenshot that shows an incident with a link to the Microsoft Defender Threat Intelligence reference article.](media/use-matching-analytics-to-detect-threats/mdti-article-link.png)

For more information, see [Threat analytics in Microsoft Defender XDR](/en-us/defender-xdr/threat-analytics).
