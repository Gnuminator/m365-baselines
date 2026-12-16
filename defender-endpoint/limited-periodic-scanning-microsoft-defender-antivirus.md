---
source: https://learn.microsoft.com/defender-endpoint/limited-periodic-scanning-microsoft-defender-antivirus
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PGi9wtizkTaREh/SZd+SGFYVog4="
last_modified: Sat, 05 Dec 2026 09:22:01 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/limited-periodic-scanning-microsoft-defender-antivirus
sha256: 6b9be57707fdd0b6adb0fc00b15434d6b9f1de01a670ef0cb1c3b4d05c9eead5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable the limited periodic Microsoft Defender Antivirus scanning feature - Microsoft Defender for Endpoint

## Overview

Note

**Microsoft does not support this feature in enterprise settings.** This feature uses only a small part of Microsoft Defender Antivirus to find threats. It can't detect most malware or unwanted software. You can't manage this feature or control it through policies. Reporting is also limited. Microsoft recommends that enterprises pick one antivirus product and use it alone.

Limited periodic scanning is a threat detection mode that works when another antivirus product is installed on a Windows 10 or Windows 11 device. You can turn it on only in certain cases. This article covers the prerequisites and steps to enable limited periodic scanning on your device. For more information, see [Microsoft Defender Antivirus compatibility](microsoft-defender-antivirus-compatibility).

## Prerequisites

Before you enable limited periodic scanning, make sure your device meets the following requirements.

### Supported operating systems

Limited periodic scanning is supported on the following operating systems:

- Windows

## How to enable limited periodic scanning

By default, Microsoft Defender Antivirus turns on when no other antivirus product is installed on a Windows 10 or Windows 11 device. It also turns on if the other product is out-of-date, expired, or not working. When Microsoft Defender Antivirus is on, you can configure it as usual on that device:

[![The Windows Security app showing Microsoft Defender Antivirus options, including scan options, settings, and update options](media/vtp-wdav.png)](media/vtp-wdav.png#lightbox)

If another antivirus product is installed and working, Microsoft Defender Antivirus turns itself off. The Windows Security app then shows the status of the other antivirus product in the **Virus & threat protection** section. It also provides a link to that product's settings.

Below the non-Microsoft antivirus product name, select **Microsoft Defender Antivirus options**. Turn on the toggle to enable limited periodic scanning. When you slide the switch to **On**, the standard Microsoft Defender Antivirus options appear below the other product. The limited periodic scanning option is at the bottom of the page.
