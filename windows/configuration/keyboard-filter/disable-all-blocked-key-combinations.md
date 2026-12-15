---
source: https://learn.microsoft.com/windows/configuration/keyboard-filter/disable-all-blocked-key-combinations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YSSL7MqmjKYpmf4wVkeygBlMksg="
last_modified: Fri, 04 Dec 2026 12:29:49 GMT
learn_updated_at: 2026-08-28T05:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/keyboard-filter/disable-all-blocked-key-combinations
sha256: fb2e8f0513aa839cf11429fb097e681abd893593a8f5fae008717837351a78c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Disable all blocked key combinations

**Supported Editions** ✅ IoT Enterprise LTSC✅ IoT Enterprise ✅ Enterprise LTSC✅ Enterprise ✅ Education

The following sample Windows PowerShell script uses the WMI providers for Keyboard Filter to deactivate all configured blocking rules. The rules aren't removed, but Keyboard Filter stops blocking the key combinations.

## Disable-all-rules.ps1

```powershell
#
# Copyright (C) Microsoft. All rights reserved.
#

<#
.Synopsis
    This Windows PowerShell script enumerates all existing Keyboard Filter
    blocking rules and deactivates them by setting the Enabled property to 0.
.Description
    For each instance of WEKF_PredefinedKey, WEKF_CustomKey, and WEKF_Scancode,
    set the Enabled property to 0. This deactivates the blocking rule and allows
    the corresponding key combination through the filter.
.Parameter ComputerName
    Optional parameter to specify the remote computer that this script should
    manage.  If not specified, the script will execute all WMI operations
    locally.
#>

param(
    [String]$ComputerName
)

$CommonParams = @{"namespace"="root\standardcimv2\embedded"}
$CommonParams += $PSBoundParameters

Get-WMIObject -class WEKF_PredefinedKey @CommonParams |
    foreach {
        if ($_.Enabled) {
            $_.Enabled = 0;
            $_.Put() | Out-Null;
            Write-Host "Deactivated blocking rule for $($_.Id)"
        }
    }

Get-WMIObject -class WEKF_CustomKey @CommonParams |
    foreach {
        if ($_.Enabled) {
            $_.Enabled = 0;
            $_.Put() | Out-Null;
            Write-Host "Deactivated blocking rule for $($_.Id)"
        }
    }

Get-WMIObject -class WEKF_Scancode @CommonParams |
    foreach {
        if ($_.Enabled) {
            $_.Enabled = 0;
            $_.Put() | Out-Null;
            "Deactivated scan-code blocking rule for {0}+{1:X4}" -f $_.Modifiers,$_.Scancode
        }
    }
```
