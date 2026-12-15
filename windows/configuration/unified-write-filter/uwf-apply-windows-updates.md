---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-apply-windows-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "R8IUGX7JQNOTmhFc3b4h2J6PqGI="
last_modified: Sat, 05 Dec 2026 08:59:39 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-apply-windows-updates
sha256: 0e0b5e1218912cb885c0dc83832fc71384625369214720a41fa6e1e798dcf96b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Apply Windows updates to UWF-protected devices

When a device is protected with Unified Write Filter (UWF), you must use UWF servicing mode commands to service the device and apply updates to an image.

UWF servicing mode uses the following files to when it applies Windows updates to your device:

- UWFMgr.exe command-line tool
- UwfServicingScr.scr screen saver
- UwfServicingMasterScript.cmd script

Note

The master servicing script can be modified to service third-party applications, service custom OEM applications, or call custom OEM servicing scripts.

UWF servicing supports the following types of Windows updates:

- Critical updates
- Security updates
- Driver updates

## Enable Servicing Mode

1. To apply Windows updates to your device, at an administrator command prompt, type the following command:

    ```cmd
    uwfmgr.exe servicing enable
    ```
2. Restart the device. Use either command.

    ```cmd
    uwfmgr.exe filter restart
    ```

    ```cmd
    shutdown /r /t 0
    ```

On restart, the device automatically signs in to the servicing account and servicing starts.

Important

The default servicing account that is automatically created and used for servicing is named **UWF-Servicing**. It's important that you don't have a user account that has that same name on a device before starting UWF servicing.

Once servicing has started, no user interaction is required. The system may restart if it's required by the Windows updates that are installing. If a restart is required, the system reenters servicing mode on restart and continues until all updates are installed.

While servicing is underway, the UwfServicingScr.scr screen saver displays on the device.

Note

The UwfServicingScr.scr screen saver that is included with Windows 10 Enterprise is a standard Windows screen saver and can be replaced by a custom OEM screen saver if necessary.

When Windows update servicing is finished, the system disables UWF servicing and restarts the system with UWF-protection enabled and all file and registry exclusions restored to their original pre-servicing state.

Note

During UWF servicing in Windows 10 Enterprise, Windows Update automatically accepts all Microsoft Software License Terms.

Note

If Windows updates can't be installed or return an error, servicing is disabled and the system restarts with UWF-protection re-enabled and all file and registry exclusions restored to their original pre-servicing state.
