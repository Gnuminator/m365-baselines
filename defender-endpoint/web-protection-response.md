---
source: https://learn.microsoft.com/defender-endpoint/web-protection-response
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PV01YcQl8qq5DG6d+yImMuES0aM="
last_modified: Mon, 14 Dec 2026 13:04:13 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/web-protection-response
sha256: 5ff4cb8802a9d98cd42b9b9293f7f0dda993f189862d01ba11afda6f3710dbcc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Respond to web threats in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Web protection in Microsoft Defender for Endpoint lets you efficiently investigate and respond to alerts related to malicious websites and websites in your custom indicator list.

## View web threat alerts

Microsoft Defender for Endpoint generates the following [alerts](/en-us/defender-xdr/investigate-alerts?toc=/defender-endpoint/toc.json&amp;bc=/defender-endpoint/breadcrumb/toc.json#manage-alerts) for malicious or suspicious web activity:

- **Suspicious connection blocked by network protection**: This alert is generated when network protection (in block mode) stops an attempt to access a malicious website or a website in your custom indicator list.
- **Suspicious connection detected by network protection**: This alert is generated when network protection (in audit mode) detects an attempt to access a malicious website or a website in your custom indicator list.

Each alert provides the following information:

- Device that attempted to access the blocked website
- Application or program used to send the web request
- Malicious URL or URL in the custom indicator list
- Recommended actions for responders

[![The alert related to web threat protection](media/wtp-alert.png)](media/wtp-alert.png#lightbox)

Note

To reduce the volume of alerts, Microsoft Defender for Endpoint consolidates web threat detections for the same domain on the same device each day to a single alert. Only one alert is generated and counted into the [web protection report](web-protection-monitoring).

## Inspect website details

You can dive deeper by selecting the URL or domain of the website in the alert. This opens a page about that particular URL or domain with various information, including:

- Devices that attempted to access website
- Incidents and alerts related to the website
- How frequent the website was seen in events in your organization

    [![The domain or URL entity details page](media/wtp-website-details.png)](media/wtp-website-details.png#lightbox)

For more information, see [About URL or domain entity pages](investigate-domain).

## Inspect the device

You can also check the device that attempted to access a blocked URL. Selecting the name of the device on the alert page opens a page with comprehensive information about the device.

For more information, see [About device entity pages](investigate-machines).

## Web browser and Windows notifications for end users

With web protection in Defender for Endpoint, your end users are prevented from visiting malicious or unwanted websites using Microsoft Edge or other browsers. Because blocking is done by [network protection](network-protection) and not their web browser, users see a generic error from the web browser. They also see a notification from Windows.

[![The Microsoft Edge showing a 403 error, and the Windows notification](media/wtp-browser-blocking-page.png)](media/wtp-browser-blocking-page.png#lightbox)

*Web threat blocked on Microsoft Edge*

[![The Chrome web browser showing a secure connection warning, and the Windows notification](media/wtp-chrome-browser-blocking-page.png)](media/wtp-chrome-browser-blocking-page.png#lightbox)*Web threat blocked on Chrome*
