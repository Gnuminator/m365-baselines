---
source: https://learn.microsoft.com/windows-server/identity/laps/laps-management-powershell
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XyiprJW3UoCqUrAl57r3d0A61lo="
last_modified: Sat, 05 Dec 2026 04:06:54 GMT
learn_updated_at: 2026-02-16T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-powershell
sha256: 163bc0ce5cac4f9a4633cacfadc3e8e44f38ce9612e58b94d6b94c4e0ae7661f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows LAPS PowerShell Cmdlets Overview

Windows Local Administrator Password Solution (Windows LAPS) includes the LAPS PowerShell module. Learn about its cmdlets, features, and how they compare to legacy Microsoft LAPS cmdlets to help you manage passwords securely.

## Cmdlet descriptions and usage

The following table describes the cmdlets that are available in the LAPS PowerShell module:

| Name | Description |
| --- | --- |
| [`Get-LapsAADPassword`](/en-us/powershell/module/laps/get-lapsaadpassword) | Query Microsoft Entra ID for Windows LAPS passwords. |
| [`Get-LapsDiagnostics`](/en-us/powershell/module/laps/get-lapsdiagnostics) | Collect diagnostic information for investigating issues. |
| [`Find-LapsADExtendedRights`](/en-us/powershell/module/laps/find-lapsadextendedrights) | Discover which identities have been granted permissions for an Organizational Unit (OU) in Windows Server Active Directory. |
| [`Get-LapsADPassword`](/en-us/powershell/module/laps/get-lapsadpassword) | Query Windows Server Active Directory for Windows LAPS passwords. |
| [`Invoke-LapsPolicyProcessing`](/en-us/powershell/module/laps/invoke-lapspolicyprocessing) | Initiate a policy processing cycle. |
| [`Reset-LapsPassword`](/en-us/powershell/module/laps/reset-lapspassword) | Initiate an immediate password rotation. Use when backing up the password to either Microsoft Entra ID or Windows Server Active Directory. |
| [`Set-LapsADAuditing`](/en-us/powershell/module/laps/set-lapsadauditing) | Configure Windows LAPS-related auditing on OUs in Windows Server Active Directory. |
| [`Set-LapsADComputerSelfPermission`](/en-us/powershell/module/laps/set-lapsadcomputerselfpermission) | Configure an OU in Windows Server Active Directory to allow computer objects to update their Windows LAPS passwords. |
| [`Set-LapsADPasswordExpirationTime`](/en-us/powershell/module/laps/set-lapsadpasswordexpirationtime) | Update a computer's Windows LAPS password expiration time in Windows Server Active Directory. |
| [`Set-LapsADReadPasswordPermission`](/en-us/powershell/module/laps/set-lapsadreadpasswordpermission) | Grant permission to read the Windows LAPS password information in Windows Server Active Directory. |
| [`Set-LapsADResetPasswordPermission`](/en-us/powershell/module/laps/set-lapsadresetpasswordpermission) | Grant permission to update the Windows LAPS password expiration time in Windows Server Active Directory. |
| [`Update-LapsADSchema`](/en-us/powershell/module/laps/update-lapsadschema) | Extend the Windows Server Active Directory schema with the Windows LAPS schema attributes. |

Tip

- The `Invoke-LapsPolicyProcessing` and `Reset-LapsPassword` cmdlets aren't affected by whether the password currently is backed up to Microsoft Entra ID or Windows Server Active Directory. In this scenario, both options are supported.
- All cmdlets in the Windows LAPS PowerShell module support detailed logging when you use the `-Verbose` parameter.

For more detailed information on each cmdlet, see [LAPS PowerShell Module](/en-us/powershell/module/laps/).

## Comparing Windows LAPS and legacy Microsoft LAPS PowerShell

Legacy Microsoft LAPS includes a PowerShell module named `AdmPwd.PS`. The two modules have many functional similarities, but they also have many differences. This table provides a mapping between the two modules:

| Windows LAPS cmdlet | Legacy Microsoft LAPS cmdlet |
| --- | --- |
| `Get-LapsAADPassword` | Not applicable |
| `Get-LapsDiagnostics` | Not applicable |
| `Find-LapsADExtendedRights` | `Find-AdmPwdExtendedRights` |
| `Get-LapsADPassword` | `Get-AdmPwdPassword` |
| `Invoke-LapsPolicyProcessing` | Not applicable |
| `Reset-LapsPassword` | Not applicable |
| `Set-LapsADAuditing` | `Set-AdmPwdAuditing` |
| `Set-LapsADComputerSelfPermission` | `Set-AdmPwdComputerSelfPermission` |
| `Set-LapsADPasswordExpirationTime` | `Reset-AdmPwdPassword` |
| `Set-LapsADReadPasswordPermission` | `Set-AdmPwdReadPasswordPermission` |
| `Set-LapsADResetPasswordPermission` | `Set-AdmPwdResetPasswordPermission` |
| `Update-LapsADSchema` | `Update-AdmPwdADSchema` |

In addition to naming-related changes, the Windows LAPS PowerShell cmdlets for Windows Server Active Directory operate over an entirely different set of schema extensions. For more information, see [Windows LAPS schema extensions reference](laps-technical-reference#schema-extensions).
