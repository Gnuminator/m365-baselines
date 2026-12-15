---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/service-uwf-protected-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wJUPiFD7UZY6HoTqZfOvphwKEFE="
last_modified: Fri, 04 Dec 2026 03:29:06 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/service-uwf-protected-devices
sha256: 4082fcbc7b39fb08c3c8dd0956109ffaa2055849bdb3f7550d3e948ef751ec37
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Service UWF-protected devices

To update your devices, use UWF servicing mode. UWF servicing mode allows you to apply Windows updates, anti-malware signature file updates, and custom software or third-party software updates.

Normally, when the Unified Write Filter (UWF) is active, system updates are disabled, as they would be erased when the overlay is cleared.

When UWF servicing mode is triggered, Windows does the following:

1. Clears the UWF overlay
2. Reboots the devices
3. Triggers a system maintenance hour
4. Disables the UWF filter
5. Scans for and applies Windows updates
6. Scans for and applies app updates from the Microsoft store
7. After servicing is complete, it re-enables the UWF filter and resumes UWF protection

Note

Servicing mode requires that all user accounts on the system have a password. If there's a user account that doesn't include a password, UWF servicing fails.
