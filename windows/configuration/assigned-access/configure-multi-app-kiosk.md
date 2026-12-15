---
source: https://learn.microsoft.com/windows/configuration/assigned-access/configure-multi-app-kiosk
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CLkqfLpMfW46lkRXa1fyB7YA9yU="
last_modified: Fri, 04 Dec 2026 03:26:54 GMT
learn_updated_at: 2025-03-10T23:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/assigned-access/configure-multi-app-kiosk
sha256: dac4549d1243e9938158fe4aea8135ec29c9a882648236b171354b08bd0c855e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure a Multi-App Kiosk With Assigned Access

An Assigned Access restricted user experience runs one or more apps from the desktop. People using the kiosk have a customized Start menu that shows only the tiles for the apps that are allowed. With this approach, you can configure a locked-down experience for different account types. A multi-app kiosk is appropriate for shared devices.

To configure a restricted user experience with Assigned Access, you must create an XML configuration file with the settings for the desired experience. The XML file is applied to the device via the [Assigned Access CSP](/en-us/windows/client-management/mdm/assignedaccess-csp#shelllauncher), using one of the following options:

- A Mobile Device Management (MDM) solution, like Microsoft Intune
- Provisioning packages
- PowerShell, with the MDM Bridge WMI Provider

To learn how to configure the Assigned Access XML file, see [Create an Assigned Access configuration file](configuration-file).

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
You can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-windows-10) with the [AssignedAccess CSP](/en-us/windows/client-management/mdm/assignedaccess-csp).

- **Setting:** `./Vendor/MSFT/AssignedAccess/Configuration`
- **Value:** content of the XML configuration file

Assign the policy to a group that contains as members the devices that you want to configure.

# [PPKG](#tab/ppkg)
Use the following settings to [create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package):

- **Path:** `AssignedAccess/MultiAppAssignedAccessSettings`
- **Value:** content of the XML configuration file

[Apply the provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package) to the devices that you want to configure.

# [PowerShell](#tab/ps)
Configure your devices using PowerShell scripts via the [MDM Bridge WMI Provider](/en-us/windows/win32/dmwmibridgeprov/mdm-bridge-wmi-provider-portal).

Important

For all device settings, the WMI Bridge client must be executed as SYSTEM (LocalSystem) account.

To test the PowerShell script, you can:

1. [Download the psexec tool](/en-us/sysinternals/downloads/psexec)
2. Open an elevated command prompt and run: `psexec.exe -i -s powershell.exe`
3. Run the script in the PowerShell session

```PowerShell
$assignedAccessConfiguration = @"

# content of the XML configuration file

"@

$namespaceName="root\cimv2\mdm\dmmap"
$className="MDM_AssignedAccess"
$obj = Get-CimInstance -Namespace $namespaceName -ClassName $className
$obj.Configuration = [System.Net.WebUtility]::HtmlEncode($assignedAccessConfiguration)
$obj = Set-CimInstance -CimInstance $obj -ErrorVariable cimSetError -ErrorAction SilentlyContinue
if($cimSetError) {
    Write-Output "An ERROR occurred. Displaying error record and attempting to retrieve error logs...`n"
    Write-Error -ErrorRecord $cimSetError[0]

    $timeout = New-TimeSpan -Seconds 30
    $stopwatch = [System.Diagnostics.Stopwatch]::StartNew()
    do{
        $events = Get-WinEvent -FilterHashtable $eventLogFilterHashTable -ErrorAction Ignore
    } until ($events.Count -or $stopwatch.Elapsed -gt $timeout) # wait for the log to be available

    if($events.Count) {
        $events | ForEach-Object {
            Write-Output "$($_.TimeCreated) [$($_.LevelDisplayName.ToUpper())] $($_.Message -replace "`n|`r")"
        }
    } else {
        Write-Warning "Timed-out attempting to retrieve event logs..."
    }

    Exit 1
}

Write-Output "Successfully applied Assigned Access configuration"
```

For more information, see [Use PowerShell scripting with the WMI Bridge Provider](/en-us/windows/client-management/mdm/using-powershell-scripting-with-the-wmi-bridge-provider).

# [Settings](#tab/settings)
This option isn't available using Settings.

---

Tip

For practical examples, see the [Quickstart: Configure a restricted user experience with Assigned Access](quickstart-restricted-user-experience)

## User experience

To validate the kiosk configuration, sign in with the user account you specified in the configuration file.

The Assigned Access configuration takes effect the next time the targeted user signs in. If that user account is signed in when you apply the configuration, sign out and sign back in to validate the experience.

### Autotrigger touch keyboard

The touch keyboard is automatically triggered when there's an input needed and no physical keyboard is attached on touch-enabled devices. You don't need to configure any other setting to enforce this behavior.

Tip

The touch keyboard is triggered only when tapping a textbox. Mouse clicks don't trigger the touch keyboard. If you're testing this feature, use a physical device instead of a virtual machine (VM), as the touch keyboard isn't triggered on VMs.

### Sign out of assigned access

By default, to exit the kiosk experience, press Ctrl + Alt + Del. The kiosk app exits automatically. If you sign in again as the Assigned Access account, or wait for the sign in screen time-out, the kiosk app relaunches. The default time-out is 30 seconds, but you can change the time-out with the registry key:

`HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\LogonUI`

To change the default time for Assigned Access to resume, add *IdleTimeOut* (DWORD) and enter the value data as milliseconds in hexadecimal.

Note

`IdleTimeOut` doesn't apply to the Microsoft Edge kiosk mode.

The Breakout Sequence of Ctrl + Alt + Del is the default, but this sequence can be configured to be a different sequence of keys. The breakout sequence uses the format **modifiers + keys**. An example breakout sequence is CTRL + ALT + A, where CTRL + ALT are the modifiers, and A is the key value. To learn more, see [Create an Assigned Access configuration XML file](configuration-file).

## Remove Assigned Access

Deleting the Assigned Access configuration removes the policy settings associated with the users, but it can't revert all the changes. For example, in a multi-app kiosk scenario the Start menu configuration is maintained.

# [Intune/CSP](#tab/intune)
To remove the Assigned Access configuration, unassign or delete the policy that contains the configuration.

# [PPKG](#tab/ppkg)
To remove the Assigned Access configuration, uninstall the provisioning package that contains the configuration.

# [PowerShell](#tab/ps)
```PowerShell
$namespaceName="root\cimv2\mdm\dmmap"
$className="MDM_AssignedAccess"
$obj = Get-CimInstance -Namespace $namespaceName -ClassName $className
$obj.Configuration = $null
Set-CimInstance -CimInstance $obj
```

# [Settings](#tab/settings)
1. Go to **Settings &gt; Accounts &gt; Other Users**, or use the following shortcut:
2. Select **Kiosk**
3. Under **Kiosk info**, expand the application used for the kiosk experience
4. Select **Remove kiosk**

Note

This option isn't available using Settings if you configured a restricted user experience.

---
