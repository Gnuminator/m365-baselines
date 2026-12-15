---
source: https://learn.microsoft.com/windows-365/export-cloud-pc-names
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CwM/oWk4W3xxVSLzcrUma3TyfyI="
last_modified: Fri, 04 Dec 2026 08:55:07 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/export-cloud-pc-names
sha256: fb455022cb65550b7a6f3a4d766486251654a2f19d4592189f82987f51ebcc58
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export Cloud PC names for Windows 365

You can export the Cloud PC name of every Cloud PC on your tenant.

1. Sign in to a Cloud PC with a user who has at least the Cloud PC reader RBAC role within Intune.
2. Open PowerShell and type `Install-Module Microsoft.Graph -Scope CurrentUser`.
3. Enter **Y** in all confirmation dialogs.
4. Wait for the installation to finish then close PowerShell.
5. Open a text editor like Visual Studio Code.
6. In a new file paste the following script:

```
param(
    [Parameter(Mandatory)]
    [string]$Output
)

Select-MgProfile -Name "beta"
Connect-MgGraph -Scopes "CloudPC.Read.All"
$CloudPCs = Get-MgDeviceManagementVirtualEndpointCloudPC -Property "DisplayName"
$DisplayNames = $CloudPCs | Select -ExpandProperty DisplayName
Write-Output $DisplayNames

$Outarray = @()

foreach ( $Name in $DisplayNames )
{
    $Outarray += New-Object PsObject -property @{
    'DisplayName' = $Name
     }
}
$Outarray | Export-Csv -Path $Output -NoTypeInformation
Disconnect-MgGraph
```

1. Save the file as “GetCloudPCNames.ps1” in a location of your choice.
2. In the file explorer, navigate to your file location.
3. Right-click on the file and select **Run with PowerShell**.
4. A PowerShell window will pop up. In the window, type “CloudPCNames.csv” and then press enter.
5. When the authentication Window pops up, sign in with the same account you used to access the Cloud PC.

When the PowerShell window closes, the script has finished running. Go back to the location of your script and there will be a file called “CloudPCNames.csv”. This file includes the list of all Cloud PC names on your tenant.
