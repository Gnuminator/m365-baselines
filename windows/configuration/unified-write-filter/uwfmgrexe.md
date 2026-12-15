---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwfmgrexe
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WR3/xYeVIzgMXQvml6exSj+RmyM="
last_modified: Fri, 04 Dec 2026 06:02:29 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwfmgrexe
sha256: 39743a291d53d36e987d375e3c266f0d6cb173bd938bbebe9b2ae54e1190dbf5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# uwfmgr.exe

The UWFMgr tool can be used at the command-line or in PowerShell to configure and retrieve settings for [Unified Write Filter (UWF)](./).

Important

Users with standard accounts can use commands that retrieve information, but only users who have administrator accounts can use commands that change the configuration settings.

## Syntax

```powershell
uwfmgr.exe
    Help | ?
    Get-Config
    Filter
        Help | ?
        Enable
        Disable
        Reset-Settings
        Shutdown
        Restart
    Volume
        Help | ?
        Get-Config {<volume> | all}
        Protect {<volume> | all}
        Unprotect <volume>
    File
        Help | ?
        Get-Exclusions {<volume> | all}
        Add-Exclusion <file>
        Remove-Exclusion <file>
        Commit <file>
        Commit-Delete <file>
    Registry
        Help | ?
        Get-Exclusions
        Add-Exclusion <key>
        Remove-Exclusion <key>
        Commit <key> [<value>]
        Commit-Delete <key> [<value>]
    Overlay
        Help | ?
        Get-Config
        Get-AvailableSpace
        Get-Consumption
        Set-Size <size>
        Set-Type {RAM | DISK}
        Set-WarningThreshold <size>
        Set-CriticalThreshold <size>
        Set-Passthrough <on/off>
        Set-Persistent <on/off>
        Reset-PersistentState <on/off>
    Servicing
        Enable
        Disable
        Update-Windows
        Get-Config
        Help
```

## Location

**Uwfmgr** can be found under the %WINDIR%\System32\ folder.

## Command-line options and parameters

The following list describes the options and sub-options that are available to use in **uwfmgr.exe**, and it lists the corresponding WMI class or method for each command-line option and sub-option (if available).

- **Help | ?**

    - Displays command-line help for basic parameters for **uwfmgr.exe**.
- **Get-Config**

    - Displays UWF configuration settings for the current and next session.
- **Filter**

    - Configures basic UWF settings.
    - [UWF_Filter](uwf-filter)
    - *Enable*
        - Enables UWF protection for the next session after a system restart.
        - [UWF_Filter.Enable](uwf-filterenable)
    - *Disable*
        - Disables UWF protection for the next session after a system restart.
        - [UWF_Filter.Disable](uwf-filterdisable)
    - *Reset-Settings*
        - Restores UWF settings to the original state. If you added UWF to your image by using **Turn Windows features on or off** or by using DISM, the original state is the state of UWF settings when UWF was first enabled. If you added UWF to your image by using SMI settings in an unattend file, the original state is the state of UWF settings when Windows was installed on the device. **Starting in Windows 10, this command is no longer supported.**
        - [UWF_Filter.ResetSettings](uwf-filterresetsettings)
    - *Shutdown*
        - Shuts down the device immediately, even if the overlay is full or near full. Administrator-level permissions are required to use this command.
        - [UWF_Filter.ShutdownSystem](uwf-filtershutdownsystem)
    - *Restart*
        - Shuts down the device immediately and restarts, even if the overlay is full or near full. Administrator-level permissions are required to use this command.
        - [UWF_Filter.RestartSystem](uwf-filterrestartsystem)
- **Volume**

    - Configures settings for volumes protected by UWF. If the *&lt;volume&gt;* argument is needed, you can specify a drive letter (for example, `uwfmgr.exe volume protect C:`), or else you can specify all volumes (for example, `uwfmgr.exe volume get-config all`).
    - [UWF_Volume](uwf-volume)
    - *Help | ?*
        - Displays command-line help for the `uwfmgr.exe volume` command.
    - *Get-Config* {*&lt;volume&gt;* | all}
        - Displays configuration settings and file exclusions for the specified volume, or all volumes if **all** is specified. Displays information for both the current and the next session.
        - [UWF_Volume](uwf-volume)
    - *Protect* {*&lt;volume&gt;* | all}
        - Adds the specified volume to the list of volumes that are protected by UWF. UWF starts protecting the volume after the next system restart if UWF filtering is enabled.
        - [UWF_Volume.Protect](uwf-volumeprotect)
    - *Unprotect* *&lt;volume&gt;*
        - Removes the specified volume from the list of volumes that are protected by UWF. UWF stops protecting the volume after the next system restart.
        - [UWF_Volume.Unprotect](uwf-volumeunprotect)
- **File**

    - Configures file exclusion settings for UWF. If you use the *&lt;file&gt;* argument, it must be fully qualified, including the volume and path. **uwfmgr.exe** uses the volume specified in the *&lt;file&gt;* argument to determine which volume contains the file exclusion list for the file.
    - [UWF_Volume](uwf-volume)
    - *Help | ?*
        - Displays command-line help for the `uwfmgr.exe file` command.
    - *Get-Exclusions* {*&lt;volume&gt;* | all}
        - Displays all files and directories in the exclusion list for the specified volume (for example, `uwfmgr.exe file Get-Exclusions C:`), or all volumes if **all** is specified. Displays information for both the current and the next session.
        - [UWF_Volume.GetExclusions](uwf-volumegetexclusions)
    - *Add-Exclusion* *&lt;file&gt;*
        - Adds the specified file to the file exclusion list of the volume protected by UWF. UWF starts excluding the file from filtering after the next system restart.
        - [UWF_Volume.AddExclusion](uwf-volumeaddexclusion)
    - *Remove-Exclusion* *&lt;file&gt;*
        - Removes the specified file from the file exclusion list of the volume protected by UWF. UWF stops excluding the file from filtering after the next system restart.
        - [UWF_Volume.RemoveExclusion](uwf-volumeremoveexclusion)
    - *Commit* *&lt;file&gt;*
        - Commits changes to a specified file to overlay for a UWF-protected volume. Administrator-level permissions are required to use this command.
        - [UWF_Volume.CommitFile](uwf-volumecommitfile)
    - *Commit-Delete* *&lt;file&gt;*
        - Deletes the specified file from both the overlay and the physical volume. Administrator-level permissions are required to use this command.
        - [UWF_Volume.CommitFileDeletion](uwf-volumecommitfiledeletion)
- **Registry**

    - Configures registry key exclusion settings for UWF.
    - [UWF_RegistryFilter](uwf-registryfilter)
    - *Help | ?*
        - Displays command-line help for the `uwfmgr.exe registry` command.
    - *Get-Exclusions*
        - Displays all registry keys in the registry exclusion list. Displays information for both the current and the next session.
        - [UWF_RegistryFilter.GetExclusions](uwf-registryfiltergetexclusions)
    - *Add-Exclusion&lt;key&gt;*
        - Adds the specified registry key to the registry exclusion list for UWF. UWF starts excluding the registry key from filtering after the next system restart.
        - [UWF_RegistryFilter.AddExclusion](uwf-registryfilteraddexclusion)
    - *Remove-Exclusion* *&lt;key&gt;*
        - Removes the specified registry key from the registry exclusion list for UWF. UWF stops excluding the registry key from filtering after the next system restart.
        - [UWF_RegistryFilter.RemoveExclusion](uwf-registryfilterremoveexclusion)
    - *Commit* *&lt;key&gt; &lt;value&gt;*
        - Commits changes to the specified key and value. Administrator-level permissions are required to use this command.
        - [UWF_RegistryFilter.CommitRegistry](uwf-registryfiltercommitregistry)
    - *Commit-Delete* *&lt;key&gt; [&lt;value&gt;]*
        - Deletes the specified registry key and value and commits the deletion. Deletes all values and subkeys if the value is empty, and commits the deletion. Administrator-level permissions are required to use this command.
        - [UWF_RegistryFilter.CommitRegistryDeletion](uwf-registryfiltercommitregistrydeletion)
- **Overlay**

    - Configures settings for the UWF overlay.
    - [UWF_Overlay](uwf-overlay) and [UWF_OverlayConfig](uwf-overlayconfig)
    - *Help | ?*
        - Displays command-line help for the `uwfmgr.exe overlay` command.
    - *Get-Config*
        - Displays configuration settings for the UWF overlay. Displays information for both the current and the next session.
        - [UWF_Overlay](uwf-overlay) and [UWF_OverlayConfig](uwf-overlayconfig)
    - *Get-AvailableSpace*
        - Displays the amount of space remaining that is available for the UWF overlay.
        - [UWF_Overlay](uwf-overlay)
    - *Get-Consumption*
        - Displays the amount of space currently used by the UWF overlay.
        - [UWF_Overlay](uwf-overlay)
    - *Set-Size* *&lt;size&gt;*
        - Sets the maximum size of the UWF overlay, in megabytes, for the next session after a system restart.
        - [UWF_OverlayConfig.SetMaximumSize](uwf-overlayconfigsetmaximumsize)
    - *Set-Type* {*RAM | DISK*}
        - Sets the type of the overlay storage to RAM-based or disk-based. UWF must be disabled in the current session to set the overlay type to disk-based.
        - [UWF_OverlayConfig.SetType](uwf-overlayconfigsettype)
    - *Set-WarningThreshold* *&lt;size&gt;*
        - Sets the overlay size, in megabytes, at which the driver issues warning notifications for the current session.
        - [UWF_Overlay.SetWarningThreshold](uwf-overlaysetwarningthreshold)
    - *Set-CriticalThreshold* *&lt;size&gt;*
        - Sets the overlay size, in megabytes, at which the driver issues critical notifications for the current session.
        - [UWF_Overlay.SetCriticalThreshold](uwf-overlaysetcriticalthreshold)
    - *Set-Passthrough* *&lt;on/off&gt;*
        - Turns the [free space passthrough](uwfoverlay#freespace-passthrough-recommended) on or off, allowing UWF to use free space outside of the reserved space when available.
    - *Set-Persistent* *&lt;on/off&gt;*
        - Sets the overlay as a [persistent overlay](uwfoverlay#persistent-overlay), allowing users to keep using their data after a reboot.
    - *Reset-PersistentState* *&lt;on/off&gt;*
        - Clears a persistent overlay on the next boot (on/off).
- **Servicing**

    - Configures settings for UWF servicing mode.
    - [UWF_Servicing](uwf-servicing)
    - *Enable*
        - Enables servicing mode in the next session after a restart. Administrator-level permissions are required to use this command.
        - [UWF_Servicing.Enable](uwf-servicingenable)
    - *Disable*
        - Disables UWF servicing mode in the next session after a restart. Administrator-level permissions are required to use this command.
        - [UWF_Servicing.Disable](uwf-servicingdisable)
    - *Update-Windows*
        - Stand-alone command to apply Windows updates to a device. Called by the master servicing script that is called by the `uwfmgr.exe servicing enable` command. We recommend that you use the `uwfmgr.exe servicing enable` command to service your UWF–protected device whenever possible. Administrator-level permissions are required to use this command.
        - [UWF_Servicing.UpdateWindows](uwf-servicingupdatewindows)
    - *Get-Config*
        - Displays UWF servicing mode information for the current session and the next session.
        - [UWF_Servicing](uwf-servicing)
    - *Help*
        - Displays command-line help for the `uwfmgr.exe servicing` command.

## Unsupported WMI methods

The following list contains the UWF WMI provider methods that are not currently supported by the **uwfmgr.exe** tool:

- [UWF_Overlay.GetOverlayFiles](uwf-overlaygetoverlayfiles)
- [UWF_RegistryFilter.FindExclusion](uwf-registryfilterfindexclusion)
- [UWF_Volume.FindExclusion](uwf-volumefindexclusion)
- [UWF_Volume.RemoveAllExclusions](uwf-volumeremoveallexclusions)
- [UWF_Volume.SetBindByDriveLetter](uwf-volumesetbindbydriveletter)
