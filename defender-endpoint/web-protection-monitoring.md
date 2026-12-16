---
source: https://learn.microsoft.com/defender-endpoint/web-protection-monitoring
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "600yZ+3jQab2KEDCtmKsUkzFaeQ="
last_modified: Mon, 14 Dec 2026 13:39:33 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/web-protection-monitoring
sha256: 8cc4fc950bc5e732e03709591252ca4310ee19260bfb69d0e3438db721b54e6e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitoring web browsing security in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Web protection lets you monitor your organization's web browsing security through reports under **Reports &gt; Web protection** in the Microsoft Defender portal. The report contains cards that provide web threat detection statistics.

- **Web threat protection detections over time** - this trending card displays the number of web threats detected by type during the selected time period (Last 30 days, Last 3 months, Last 6 months)

    [![The card showing web threats protection detections over time](media/wtp-blocks-over-time.png)](media/wtp-blocks-over-time.png#lightbox)
- **Web threat protection summary** - this card displays the total web threat detections in the past 30 days, showing distribution across the different types of web threats. Selecting a slice opens the list of the domains that were found with malicious or unwanted websites.

    [![The card showing web threats protection summary](media/wtp-summary.png)](media/wtp-summary.png#lightbox)

Note

It can take up to 12 hours before a block is reflected in the cards or the domain list.

## Types of web threats

Web protection categorizes malicious and unwanted websites as:

- **Phishing** - websites that contain spoofed web forms and other phishing mechanisms designed to trick users into divulging credentials and other sensitive information
- **Malicious** - websites that host malware and exploit code
- **Custom indicator** - websites whose URLs or domains you've added to your [custom indicator list](indicators-overview) for blocking

## View the domain list

Select a specific web threat category in the **Web threat protection summary** card to open the **Domains** page. The **Domains** page displays the list of the domains under that threat category. The **Domains** page provides the following information for each domain:

- **Access count** - number of requests for URLs in the domain
- **Blocks** - number of times requests were blocked
- **Access trend** - change in number of access attempts
- **Threat category** - type of web threat
- **Devices** - number of devices with access attempts

Select a domain to view the list of devices that have attempted to access URLs in that domain and the list of URLs.
