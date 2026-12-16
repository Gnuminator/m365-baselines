---
source: https://learn.microsoft.com/defender-xdr/supported-event-types
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+zQxUhnTAX2DAkKBJjV2CMNHhtE="
last_modified: Sat, 05 Dec 2026 09:24:08 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/supported-event-types
sha256: 3e204a635e9755053e285bb824ab2543ae247cf909df968e7195b6295965cfa2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender XDR streaming event types supported in Event Streaming API - Microsoft Defender XDR

**Applies to:**

- [Microsoft Defender XDR](microsoft-365-defender)

Note

**Try our new APIs using MS Graph security API**. Find out more at: [Use the Microsoft Graph security API - Microsoft Graph | Microsoft Learn](/en-us/graph/api/resources/security-api-overview).

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

The Event Streaming API is constantly being expanded to support more event types. Learn which hunting tables are generally available, currently in public preview, or not yet supported.

## Hunting tables support status in Event Streaming API

The following table includes that status of support for tables in the streaming API, and is not inclusive of all AH schema. For a full list of the API see, [Learn the schema tables](advanced-hunting-schema-tables#learn-the-schema-tables).

Note

Streaming data is only available for columns or fields that are in general availability in Microsoft Defender.

| Table name | Status (Commercial) | GCC | GCC High | DoD |
| --- | --- | --- | --- | --- |
| **[AlertEvidence](advanced-hunting-alertevidence-table)** | GA | GA | GA | GA |
| **[AlertInfo](advanced-hunting-alertinfo-table)** | GA | GA | GA | GA |
| **[BehaviorEntities](advanced-hunting-behaviorentities-table)** | Not available | Not available | Not available | Not available |
| **[BehaviorInfo](advanced-hunting-behaviorinfo-table)** | Not available | Not available | Not available | Not available |
| **[CloudAppEvents](advanced-hunting-cloudappevents-table)** | GA | GA | GA | GA |
| **[DeviceEvents](advanced-hunting-deviceevents-table)** | GA | GA | GA | GA |
| **[DeviceFileCertificateInfo](advanced-hunting-devicefilecertificateinfo-table)** | GA | GA | GA | GA |
| **[DeviceFileEvents](advanced-hunting-devicefileevents-table)** | GA | GA | GA | GA |
| **[DeviceImageLoadEvents](advanced-hunting-deviceimageloadevents-table)** | GA | GA | GA | GA |
| **[DeviceInfo](advanced-hunting-deviceinfo-table)** | GA | GA | GA | GA |
| **[DeviceLogonEvents](advanced-hunting-devicelogonevents-table)** | GA | GA | GA | GA |
| **[DeviceNetworkEvents](advanced-hunting-devicenetworkevents-table)** | GA | GA | GA | GA |
| **[DeviceNetworkInfo](advanced-hunting-devicenetworkinfo-table)** | GA | GA | GA | GA |
| **[DeviceProcessEvents](advanced-hunting-deviceprocessevents-table)** | GA | GA | GA | GA |
| **[DeviceRegistryEvents](advanced-hunting-deviceregistryevents-table)** | GA | GA | GA | GA |
| **[EmailAttachmentInfo](advanced-hunting-emailattachmentinfo-table)** | GA | GA | GA | GA |
| **[EmailEvents](advanced-hunting-emailevents-table)** | GA | GA | GA | GA |
| **[EmailPostDeliveryEvents](advanced-hunting-emailpostdeliveryevents-table)** | GA | GA | GA | GA |
| **[EmailUrlInfo](advanced-hunting-emailurlinfo-table)** | GA | GA | GA | GA |
| **[IdentityLogonEvents](advanced-hunting-identitylogonevents-table)** | GA | GA | GA | GA |
| **[IdentityQueryEvents](advanced-hunting-identityqueryevents-table)** | GA | GA | GA | GA |
| **[IdentityDirectoryEvents](advanced-hunting-identitydirectoryevents-table)** | GA | GA | GA | GA |
| **[UrlClickEvents](advanced-hunting-urlclickevents-table)** | GA | GA | GA | GA |
