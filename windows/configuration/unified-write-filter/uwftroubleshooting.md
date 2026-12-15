---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwftroubleshooting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "i6Iom2+vx7jqgV6E1oIoknrRw68="
last_modified: Fri, 04 Dec 2026 06:02:39 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwftroubleshooting
sha256: b9bc683407ad433b41387c8f6edec01af9e3c9a408fe772eb2616b8b52155e3c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting Unified Write Filter (UWF)

Review the log files and error message information locations for Unified Write Filter (UWF) on your Windows 10 Enterprise device.

If you are having difficulties configuring Unified Write Filter (UWF) on your device, see the following information about how to find event log and error message information for troubleshooting problems with UWF.

## Event logs

UWF uses Windows Event Log to log events, errors and messages.

- Events related to overlay consumption are sent by UWF kernel mode components and are logged in the **Windows Logs\System** event log.
- Event related to configuration changes and servicing logs are sent by UWF user mode components:
    - Error messages are logged in the **Applications and Services Logs\Microsoft\Windows\UnifiedWriteFilter\Admin** event log.
    - Informational messages are logged in the **Applications and Services Logs\Microsoft\Windows\UnifiedWriteFilter\Operational** event log.
