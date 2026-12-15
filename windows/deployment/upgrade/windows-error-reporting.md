---
source: https://learn.microsoft.com/windows/deployment/upgrade/windows-error-reporting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3nNG2/kTMXujzDbC9rG9rl/yzGw="
last_modified: Sat, 05 Dec 2026 09:00:19 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/upgrade/windows-error-reporting
sha256: ff549e9c2cd881040d55a343b34d083669f4ad38d797128be0db6084b3344286
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows error reporting - Windows IT Pro

Note

This article is a 300 level article (moderately advanced).

See [Resolve Windows upgrade errors](resolve-windows-upgrade-errors) for a full list of articles in this section.

When Windows Setup fails, the [result code](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-error-codes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#result-codes) and [extend code](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-error-codes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#extend-codes) are recorded as an informational event in the Application log by Windows Error Reporting as event 1001. The event name is **WinSetupDiag02**. Event Viewer or Windows PowerShell can be used to review this event.

To use Windows PowerShell, type the following commands from an elevated Windows PowerShell prompt:

Important

The following Event logs are only available if Windows was updated from a previous version of Windows to a new version of Windows.

```powershell
$events = Get-WinEvent -FilterHashtable @{LogName="Application";ID="1001";Data="WinSetupDiag02"}
$event = [xml]$events[0].ToXml()
$event.Event.EventData.Data
```

To use Event Viewer:

1. Open Event Viewer and navigate to **Windows Logs\Application**.
2. Select **Find**, and then search for **winsetupdiag02**.
3. Double-click the event that is highlighted.

Note

For legacy operating systems, the Event Name was WinSetupDiag01.

Ten parameters are listed in the event:

| Parameters | Description | Example |
| --- | --- | --- |
| P1 | The Setup Scenario | 1=Media, 5=WindowsUpdate, 7=Media Creation Tool |
| P2 | Setup Mode | x=default, 1=Downlevel, 5=Rollback |
| P3 | New OS Architecture | x=default, 0=X86, 9=AMD64 |
| P4 | Install Result | x=default, 0=Success, 1=Failure,2=Cancel, 3=Blocked |
| **P5** | Result Error Code | 0xc1900101 |
| **P6** | Extend Error Code | 0x20017 |
| P7 | Source OS build | 9600 |
| P8 | Source OS branch | Not typically available |
| P9 | New OS build | 16299 |
| P10 | New OS branch | rs3\_release |

The event also contains links to log files that can be used to perform a detailed diagnosis of the error. The following example is an example of this event from a successful upgrade:

[![Windows Error Reporting.](../images/event.png)](../images/event.png#lightbox)
