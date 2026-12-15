---
source: https://learn.microsoft.com/windows/configuration/keyboard-filter/keyboardfilter-list-all-configured-key-combinations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "noMR/+MdTphgutZk1z0gWlxBAEk="
last_modified: Sat, 05 Dec 2026 08:59:30 GMT
learn_updated_at: 2026-08-28T05:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/keyboard-filter/keyboardfilter-list-all-configured-key-combinations
sha256: c8c28fdc527d233bc38ef4b93bfd6bc8c4526768de1efd4f08b9bf4a9bc12f70
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# List active Keyboard Filter blocking rules

**Supported Editions** ✅ IoT Enterprise LTSC✅ IoT Enterprise ✅ Enterprise LTSC✅ Enterprise ✅ Education

The following sample Windows PowerShell script uses the Windows Management Instrumentation (WMI) providers for Keyboard Filter to display all active Keyboard Filter blocking rules.

## List-rules.ps1

```powershell
#
# Copyright (C) Microsoft. All rights reserved.
#

<#
.Synopsis
    Enumerate all active Keyboard Filter blocking rules on the system.
.Description
    For each instance of WEKF_PredefinedKey, WEKF_CustomKey, and WEKF_Scancode,
    get the Enabled property. If Enabled is 1, output the active blocking rule.
.Parameter ComputerName
    Optional parameter to specify the remote machine that this script should
    manage.  If not specified, the script will execute all WMI operations
    locally.
#>
param (
    [String] $ComputerName
)

$CommonParams = @{"namespace"="root\standardcimv2\embedded"}
$CommonParams += $PSBoundParameters

write-host "Active Predefined-Key Blocking Rules" -foregroundcolor cyan
Get-WMIObject -class WEKF_PredefinedKey @CommonParams |
    foreach {
        if ($_.Enabled) {
            write-host $_.Id
        }
    }

write-host "Active Custom-Key Blocking Rules" -foregroundcolor cyan
Get-WMIObject -class WEKF_CustomKey @CommonParams |
    foreach {
        if ($_.Enabled) {
            write-host $_.Id
        }
    }

write-host "Active Scan-Code Blocking Rules" -foregroundcolor cyan
Get-WMIObject -class WEKF_Scancode @CommonParams |
    foreach {
        if ($_.Enabled) {
            "{0}+{1:X4}" -f $_.Modifiers, $_.Scancode
        }
    }
```
