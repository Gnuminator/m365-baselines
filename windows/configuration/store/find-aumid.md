---
source: https://learn.microsoft.com/windows/configuration/store/find-aumid
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pBx5OQvcQ4lPtuIfjBqJRAPkgqU="
last_modified: Fri, 04 Dec 2026 05:51:10 GMT
learn_updated_at: 2025-07-10T14:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/store/find-aumid
sha256: 5c86e95447ed259f225a53a81abde31541700ab3d2b8e9f874e7f5f976dd456e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Find the Application User Model ID of an installed app

Windows uses Application User Model Id (AUMID, also known as AppId) values to identify and differentiate applications for switching, launching, telemetry, and other functions. AUMID is unique to each installed application, and independent of the installation path or the application's display name.

To configure Assigned Access, which is the Configuration Service Provider (CSP) used to create a kiosk or dedicated device, you must use the AUMID of the apps installed on a device. This article describes how to find the AUMID of an installed application.

## How to find the AUMID

Follow the instructions to retrieve AUMIDs, selecting the tool of your choice.

::: zone pivot="windows-11"

# [PowerShell](#tab/ps)
To get the names and AUMIDs for all apps that appear in the Start menu, open a Windows PowerShell command prompt and enter the following command:

```powershell
Get-StartApps
```

Note

Applications that are not listed in the Start menu will not appear in the output of the **Get-StartApps** cmdlet.

To get the names and AUMIDs for Microsoft Store apps installed for the current user, open a Windows PowerShell command prompt and enter the following commands:

```powershell
$installedapps = Get-AppxPackage

$aumidList = @()
foreach ($app in $installedapps)
{
    foreach ($id in (Get-AppxPackageManifest $app).package.applications.application.id)
    {
        $aumidList += $app.packagefamilyname + "!" + $id
    }
}

$aumidList
```

Note

You can add the `-user <username>` or the `-allusers` parameters to the `Get-AppxPackage` cmdlet to list AUMIDs for other users. You must use an elevated Windows PowerShell prompt to use the `-user` or -`allusers` parameters.

### Example to get AUMIDs of the installed apps for the specified user

The following code sample creates a function in Windows PowerShell that returns an array of AUMIDs of the installed apps for the specified user.

### Example to get the AUMID of any application in the Start menu

The following code sample creates a function in Windows PowerShell that returns the AUMID of any application currently listed in the Start menu.

```powershell
function Get-AppAUMID {
param (
[string]$AppName
)
$Apps = (New-Object -ComObject Shell.Application).NameSpace('shell:::{4234d49b-0245-4df3-b780-3893943456e1}').Items()
if ($AppName){
    $Result = $Apps | Where-Object { $_.name -like "*$AppName*" } | Select-Object name,@{n="AUMID";e={$_.path}}
        if ($Result){
            Return $Result
        }
    else {"Unable to locate {0}" -f $AppName}
}
else {
    $Result = $Apps | Select-Object name,@{n="AUMID";e={$_.path}}
    Return $Result
}
}
```

The following Windows PowerShell commands demonstrate how you can call the Get-AppAUMID function after you've created it.

```powershell
# Get the AUMID for OneDrive
Get-AppAUMID -AppName OneDrive

# Get the AUMID for Microsoft Word
Get-AppAUMID -AppName Word

# List all apps and their AUMID in the Start menu
Get-AppAUMID
```

# [Registry](#tab/registry)
Querying the registry can only return information about Microsoft Store apps that are installed for the current user, while the Windows PowerShell query can find information for any account on the device.

At a command prompt, type the following command:

```cmd
reg query HKEY_CURRENT_USER\Software\Classes\ActivatableClasses\Package /s /f AppUserModelID | find "REG_SZ"
```

---

::: zone-end

::: zone pivot="windows-10"

# [PowerShell](#tab/ps-10)
To get the names and AUMIDs for all apps that appear in the Start menu, open a Windows PowerShell command prompt and enter the following command:

```powershell
Get-StartApps
```

Note

Applications that are not listed in the Start menu will not appear in the output of the **Get-StartApps** cmdlet.

To get the names and AUMIDs for Microsoft Store apps installed for the current user, open a Windows PowerShell command prompt and enter the following commands:

```powershell
$installedapps = Get-AppxPackage

$aumidList = @()
foreach ($app in $installedapps)
{
    foreach ($id in (Get-AppxPackageManifest $app).package.applications.application.id)
    {
        $aumidList += $app.packagefamilyname + "!" + $id
    }
}

$aumidList
```

Note

You can add the `-user <username>` or the `-allusers` parameters to the `Get-AppxPackage` cmdlet to list AUMIDs for other users. You must use an elevated Windows PowerShell prompt to use the `-user` or -`allusers` parameters.

### Example to get AUMIDs of the installed apps for the specified user

The following code sample creates a function in Windows PowerShell that returns an array of AUMIDs of the installed apps for the specified user.

### Example to get the AUMID of any application in the Start menu

The following code sample creates a function in Windows PowerShell that returns the AUMID of any application currently listed in the Start menu.

```powershell
function Get-AppAUMID {
param (
[string]$AppName
)
$Apps = (New-Object -ComObject Shell.Application).NameSpace('shell:::{4234d49b-0245-4df3-b780-3893943456e1}').Items()
if ($AppName){
    $Result = $Apps | Where-Object { $_.name -like "*$AppName*" } | Select-Object name,@{n="AUMID";e={$_.path}}
        if ($Result){
            Return $Result
        }
    else {"Unable to locate {0}" -f $AppName}
}
else {
    $Result = $Apps | Select-Object name,@{n="AUMID";e={$_.path}}
    Return $Result
}
}
```

The following Windows PowerShell commands demonstrate how you can call the Get-AppAUMID function after you've created it.

```powershell
# Get the AUMID for OneDrive
Get-AppAUMID -AppName OneDrive

# Get the AUMID for Microsoft Word
Get-AppAUMID -AppName Word

# List all apps and their AUMID in the Start menu
Get-AppAUMID
```

# [Registry](#tab/registry-10)
Querying the registry can only return information about Microsoft Store apps that are installed for the current user, while the Windows PowerShell query can find information for any account on the device.

At a command prompt, type the following command:

```cmd
reg query HKEY_CURRENT_USER\Software\Classes\ActivatableClasses\Package /s /f AppUserModelID | find "REG_SZ"
```

# [Explorer](#tab/explorer-10)
To get the names and AUMIDs for all apps installed for the current user, perform the following steps:

1. Select **Start** &gt; **Run**, enter `shell:Appsfolder`, and select **OK**
2. A File Explorer window opens. Press Alt+V &gt; **Choose details**
3. In the **Choose Details** window, select **AppUserModelId**, and then select **OK**. (You might need to change the **View** setting from **Tiles** to **Details**)

---

::: zone-end
