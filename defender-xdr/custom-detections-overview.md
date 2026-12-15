---
source: https://learn.microsoft.com/defender-xdr/custom-detections-overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "NOVRWjLeE70LgetRhS1T4Pgg+hQ="
last_modified: Mon, 14 Dec 2026 08:46:44 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/custom-detections-overview
sha256: 15e2ce090123bcaa4d61e8553b427de479df2568ec220f08b2617a33a0e55f1f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of custom detections in Microsoft Defender XDR - Microsoft Defender XDR

With custom detections, you can proactively monitor for and respond to various events and system states, including suspected breach activity and misconfigured endpoints. Custom detections are customizable detection rules that automatically trigger alerts and response actions.

Custom detections work with [advanced hunting](advanced-hunting-overview), which provides a powerful, flexible query language that covers a broad set of event and system information from your network. You can set them to run at regular intervals, generating alerts and taking response actions whenever there are matches. You can create custom detection rules from the advanced hunting query editor or directly from the custom detection rules list.

Custom detections provide:

- Alerts for rule-based detections built from advanced hunting queries
- Automatic response actions

Optimizing your queries in custom detection rules is important in avoiding time-outs and ensuring efficiency. There are several resources available that provide guidance on optimizing your queries in [Advanced hunting query best practices](advanced-hunting-best-practices).

## Manage custom detections as code (Preview)

You can manage custom detection rules as code in a GitHub or Azure DevOps repository using the Microsoft Security BICEP extension. Deploy custom detections through Microsoft Sentinel Repositories for automatic sync, or use BICEP CLI for custom pipelines. For more information, see [Deploy custom detection rules as code](/en-us/azure/sentinel/ci-cd-custom-content#deploy-custom-detection-rules-as-code-preview).
