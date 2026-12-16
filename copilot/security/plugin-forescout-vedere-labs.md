---
source: https://learn.microsoft.com/copilot/security/plugin-forescout-vedere-labs
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lJbGWNjqQzQqt1l9fAWz6o15P4Q="
last_modified: Fri, 04 Dec 2026 08:24:33 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-forescout-vedere-labs
sha256: ef136fa1ae6e62b7c2ee8e5141825f5240206856f9c7fab33501f2a28e9a34bd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Forescout Vedere Labs and  Microsoft Security Copilot

Forescout Vedere Labs research team provides a threat intelligence feed containing IP, URL, and File hash indicators for all activity seen and monitored by Forescout, including information on Known Exploited Vulnerabilities and Vedere Labs own reported CVEs. With the extensive research conducted, this provides indicators and CVE details across IT, OT, IoT and IoMT, allowing anyone to benefit from this research. The research helps security teams speed up threat hunting efforts in combination with Microsoft Security Copilot. Additionally, this service also allows for lookups against domain names to check for use of Domain Generation Algorithms (DGA) or data exfiltration techniques.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Prerequisites

Forescout Vedere Labs Threat Feed API Key.

## Know before you begin

Integration with Security Copilot requires an API key for authorization. Navigate to [Forescout Vedere Labs](https://forescout.vederelabs.com/register) and register for a free API Key to start taking advantage of the vulnerabilities and indicators provided by this feed. You'll need to take the following steps before using the plugin.

1. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
2. Access **Manage Plugins** by selecting the **Sources** button from the prompt bar.
3. Next to **Forescout Vedere Labs**, select **Set up**.
4. In the Forescout Vedere Labs settings pane, input your API key in the **Value** field, and then select **Save**.

## Sample Forescout Vedere Labs prompts

After the Forescout Vedere Labs plugin is configured, you can use the following capabilities with Security Copilot.

The following table provides examples you can try:

| Capability | Example prompts |
| --- | --- |
| Get Indicators | `Show me vedere labs file indicators for the past 8 hours` `Tell me about any indicators for [IP] or [File Hash]` |
| Get Exploited CVEs | `Show me all known exploited vulnerabilities in the last 7 days` `give me the latest 5 KEVs according to Vedere Labs from the past 7 days with a confidence score of at least 6` |
| Get Vedere Labs CVEs | `Show me the most recent Vedere Labs CVE` |
| Lookup Domain | `Has "example.com" got any indicators of malicious use` `Check if "dga.com" is using any techniques related to malware` |

## Provide feedback

To provide feedback, contact [Forescout Vedere Labs](https://forescout.vederelabs.com/).
