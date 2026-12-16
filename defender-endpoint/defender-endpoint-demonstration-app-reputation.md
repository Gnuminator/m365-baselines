---
source: https://learn.microsoft.com/defender-endpoint/defender-endpoint-demonstration-app-reputation
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1is+ISqoiRpxIMV4DAhKPixmVt8="
last_modified: Sat, 05 Dec 2026 09:21:49 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/defender-endpoint-demonstration-app-reputation
sha256: 0b37a35dc968bcb8c6b7a5ed056518886393c99e9e1970239f2827f62771bd92
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Endpoint SmartScreen app reputation demonstration - Microsoft Defender for Endpoint

Test how Microsoft Defender for Endpoint SmartScreen helps you identify phishing and malware websites based on App reputation.

## Prerequisites

- Microsoft Edge or Internet Explorer browser required.

### Supported operating systems

- Windows 11
- Windows 10
- Windows Server 2016 and later
- Windows Server 2012 R2
- Windows Server 2008 R2
- Azure Stack HCI OS, version 23H2 and later.

## Scenario Demos

### Known good program

This program has a good reputation; the download should run uninterrupted:

- [Known good program download](https://demo.smartscreen.msft.net/download/known/freevideo.exe)

    Launching this link should render a message similar to the following:

    ![Based on the target file's reputation, SmartScreen allows the download without interference.](media/smartscreen-app-reputation-known-good.png)

### Unknown program

Because the program download doesn't have sufficient reputation to ensure that it's trustworthy, SmartScreen will show a warning before running the program download.

- [Unknown program](https://demo.smartscreen.msft.net/download/unknown/freevideo.exe)

    Launching this link should render a message similar to the following:

    ![SmartScreen doesn't have sufficient reputation information about the download file, and warns the user to stop or proceed with caution.](media/smartscreen-app-reputation-unknown.png)

### Known malware

This download is known malware; SmartScreen should block this program from running.

- [Known malware](https://demo.smartscreen.msft.net/download/known/knownmalicious.exe)

    Launching this link should render a message similar to the following:

    ![Screenshot showing how SmartScreen detects a file download with an unsafe reputation; the download is blocked.](media/smartscreen-app-reputation-known-malware.png)

## Learn more

[Microsoft Defender SmartScreen Documentation](/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/)
