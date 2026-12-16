---
source: https://learn.microsoft.com/defender-endpoint/elam-on-mdav
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XQ1DcUT2Eg0xseqhHu2Imr4QhSE="
last_modified: Sat, 05 Dec 2026 09:21:54 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/elam-on-mdav
sha256: 380b4fd35e3909e335f2c675d132999cfd6665f6bc6dcafdff60fa838cc19063
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Early Launch Antimalware (ELAM) and Microsoft Defender Antivirus - Microsoft Defender for Endpoint

Detecting malware that starts early in the boot cycle was a challenge before Windows 8. Starting with Windows 8 and Windows Server 2012, Windows introduced the [Early Launch Antimalware (ELAM)](/en-us/windows/compatibility/early-launch-antimalware) driver. Microsoft Defender Antivirus uses the ELAM driver (Wdboot.sys) to combat early boot threats (for example, rootkits or malicious drivers that can hide from detection). The Wdboot.sys driver starts before other boot-start drivers. ELAM evaluates other drivers and helps the Windows kernel decide whether to initialize them.

## Supported operating systems

- Windows 8 or later
- Windows Server 2012 or later

## ELAM detection logging

ELAM detections are logged in the same location as other Microsoft Defender Antivirus detections, for example, [Event ID 1006](troubleshoot-microsoft-defender-antivirus).

## Keep the ELAM driver up to date

The ELAM driver is included in the monthly [platform update](microsoft-defender-antivirus-updates).

## Modify the ELAM policy

To modify the ELAM policy, use Group Policy:

**Computer Configuration** &gt; **Administrative Templates** &gt; **System** &gt; **Early Launch Antimalware** &gt; **Boot-Start Driver Initialization Policy**

## Verify the ELAM driver is loaded

Open **Registry Editor** and go to **HKEY\_LOCAL\_MACHINE** &gt; **SYSTEM** &gt; **CurrentControlSet** &gt; **Control** &gt; **EarlyLaunch**.

The string key named **BackupPath** should have the value `C:\Windows\ELAMBKUP`.

For more information, see [ELAM Driver Requirements](/en-us/windows-hardware/drivers/install/elam-driver-requirements).

## Revert the ELAM driver to a previous version

In an elevated Command Prompt (a Command Prompt window you opened by selecting **Run as administrator**), run the following commands:

Tip

The first command changes the directory to the latest version of &lt;antimalware platform version&gt; in `%ProgramData%\Microsoft\Windows Defender\Platform\<antimalware platform version>`. If that path doesn't exist, it goes to `%ProgramFiles%\Microsoft Defender`.

```dos
(set "_done=" & if exist "%ProgramData%\Microsoft\Windows Defender\Platform\" (for /f "delims=" %d in ('dir "%ProgramData%\Microsoft\Windows Defender\Platform" /ad /b /o:-n 2^>nul') do if not defined _done (cd /d "%ProgramData%\Microsoft\Windows Defender\Platform\%d" & set _done=1)) else (cd /d "%ProgramFiles%\Windows Defender")) >nul 2>&1

MpCmdRun.exe -RevertPlatform
```

For more information, see [Manage the sources for Microsoft Defender Antivirus protection updates](manage-protection-updates-microsoft-defender-antivirus).
