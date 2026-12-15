---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-servicing-screen-saver
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "n8fJGmogsBzWXLFcE9vWOIJIYZU="
last_modified: Sat, 05 Dec 2026 08:59:43 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-servicing-screen-saver
sha256: 75feef8ab5fe21770ba42a55d9e56e492cc1fb7aa058c0ff8b57286bbfabb9ca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF servicing screen saver

The default settings for the Unified Write Filter (UWF) servicing screen saver can be changed through the Windows registry to use custom text, title, font, and color settings.

The UWF servicing screen saver (UwfServicingScr.scr) is located in the \Windows\System32 folder.

Important

When UWF is installed on your device, when you right-click on the **Desktop**, and then click **Personalize** &gt; **Screen Saver**, the UWF servicing screen saver will appear in the list of available screen savers in the **Screen Saver Settings** dialog box.

Do not select **UwfServicingScr** as the screen saver and then click **Preview**, as you will not be able to exit the UWF servicing screen saver by moving the mouse or pressing a key. The only way to exit the UWF servicing screen saver in this case is by pressing the Ctrl+Alt+Delete keys.

## Modify the default registry settings for the UWF servicing screen saver

1. To modify the default registry settings for the UWF servicing screen saver, from the example shown here, change the values in a text editor, and then save as a .reg file (for example, Overridescreensaver.reg).

    ```powershell
    Windows Registry Editor Version 5.00
    [HKEY_LOCAL_MACHINE\Software\Microsoft\Windows Embedded\ServicingScreenSaver]
    "ColorBackground"=dword:000000ff
    "ColorText"=dword:0000ff00
    "ColorProgress"=dword:00ff0000
    "ScreenSaverTitle"="Device"
    "ScreenSaverSubTitle"="Servicing device…"
    "HideScreenSaverText"=dword:00000000
    "HideScreenSaverProgress"=dword:00000000
    "Font"="Algerian"
    ```
2. On the device, open a command prompt as an administrator. For Windows Shell, to open a command prompt, do the following:

    1. In Windows Explorer, move to \Windows\System32, right-click **cmd.exe**, and then click **Run as Administrator**.
    2. Accept the UAC prompt.
3. To apply the custom registry settings for the screen saver to the device, type the following command:

    ```powershell
    regedit.exe /s overridescreensaver.reg
    ```

The next time the device enters UWF servicing mode, the UwfServicingScr.scr screen saver will use the custom settings.
