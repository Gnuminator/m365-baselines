---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-apply-oem-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/BByCupMhfHz50hkYWj3y/gbqwY="
last_modified: Fri, 04 Dec 2026 09:40:56 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-apply-oem-updates
sha256: 250261458f29c03d755ae319e794069f5b098a91f944c9a6375641df84579a0f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Apply OEM updates to UWF-protected devices

To apply OEM updates on a Unified Write Filter (UWF)-protected Windows 10 device, you can modify the UPDATE\_SUCCESS block of UWF master servicing script (UwfServicingMasterScript.cmd) to call a custom OEM script that applies any required OEM updates. The OEM script should return control back to the UWF Master Servicing Script when finished.

The UWF Master Servicing Script (UwfServicingMasterScript.cmd) is located in the \Windows\System32 folder.

## UPDATE\_SUCCESS (UwfServicingMasterScript.cmd)

The UPDATE\_SUCCESS block of the UWF master servicing script follows:

```powershell
:UPDATE_SUCCESS
echo UpdateAgent returned success.
REM
REM echo UpdateAgent executing OEM script
REM OEM can call their custom scripts
REM at this point through a "call".
REM
REM The OEM script should hand control
REM back to this script once complete.
REM
REM Any error recovery for OEM script
REM should be handled outside of this script
REM post a reboot.
REM
uwfmgr servicing disable
echo Restarting system
goto UPDATE_EXIT
```
