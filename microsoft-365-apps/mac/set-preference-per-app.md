---
source: https://learn.microsoft.com/microsoft-365-apps/mac/set-preference-per-app
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "v1gB9QDXRXkpKilP35UJGao0pi4="
last_modified: Fri, 04 Dec 2026 17:34:52 GMT
learn_updated_at: 2025-08-20T18:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/set-preference-per-app
sha256: af6d8d3250a0155aa7678816dffeac312c44a0453dd0da0f559bff7b66f8dc8f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Per-App preference for Office for Mac - Microsoft 365 Apps

***Applies to:*** *Word for Mac, Excel for Mac, PowerPoint for Mac, Outlook for Mac, OneNote for Mac, Office Long Term Service Channel (LTSC) for Mac 2024, Office LTSC for Mac 2021*

Office for Mac allows administrators to configure various settings to enhance the user experience and streamline support processes. While some settings apply suite-wide, others are specific to individual apps but serve a common purpose across the suite. This article provides detailed information about per-app settings, enabling IT administrators to configure preferences that apply to multiple Office apps on Mac.

### CustomerLoggingEnabled

Enable verbose logging for Customer Support escalations.

| Category | Details |
| --- | --- |
| **Domain** | `com.microsoft.word`, `com.microsoft.excel`, `com.microsoft.powerpoint`, `com.microsoft.onenote.mac`, `com.microsoft.outlook` |
| **Key** | `CustomerLoggingEnabled` |
| **Data Type** | Boolean |
| **Possible Values** | `false` (default), `true` |
| **Apps** | Word, Excel, PowerPoint, Outlook, OneNote |
| **Availability** | 16.17 (Office for Mac) |
| **Comments** | This key enables verbose mode logging for Customer Support escalations. It also places the Diagnostic logs in the device’s Documents folder for easier access. |
