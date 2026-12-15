---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-hide-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3hUhbohYB/b9RkmNYbgOevmEnpY="
last_modified: Fri, 04 Dec 2026 16:22:09 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-hide-notifications
sha256: 2430318244e41aa44960e76e008950033ea2a4be523ff2b9feb37e6dd91637d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hide notifications from Windows Security

**Windows Security** is used by many Windows security features to provide notifications about the health and security of the machine. These include notifications about firewalls, antivirus products, Windows Defender SmartScreen, and others.

In some cases, it might not be appropriate to show these notifications, for example, if you want to hide regular status updates, or if you want to hide all notifications to the users in your organization.

There are two levels to hiding notifications:

1. Hide noncritical notifications, such as regular updates about the number of scans Microsoft Defender Antivirus ran in the past week
2. Hide all notifications

If you set **Hide all notifications** to **Enabled**, changing the **Hide non-critical notifications** setting has no effect.

## Use Group Policy to hide noncritical notifications

You can hide notifications that describe regular events related to the health and security of the machine. These notifications are the ones that don't require an action from the machine's user. It can be useful to hide these notifications if you find they're too numerous or you have other status reporting on a larger scale (such as Windows Update for Business reports or Microsoft Configuration Manager reporting).

Important

You must have Windows 10, version 1903 or higher. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. Download the latest [Administrative Templates (.admx) for Windows 10, v2004](https://www.microsoft.com/download/101445).
2. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object (GPO) you want to configure and select **Edit**.
3. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
4. Expand the tree to **Windows components &gt; Windows Security &gt; Notifications**. For Windows 10 version 1803 and below, the path would be **Windows components &gt; Windows Defender Security Center &gt; Notifications**
5. Open the **Hide non-critical notifications** setting and set it to **Enabled**. Select **OK**.
6. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

## Use Group Policy to hide all notifications

You can hide all notifications that are sourced from **Windows Security**. This option might be useful if you don't want users of the machines from inadvertently modifying settings, running antivirus scans, or otherwise performing security-related actions without your input.

Important

You must have Windows 10, version 1903 or higher. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object you want to configure and select **Edit**.
2. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Notifications**.
4. Open the **Hide all notifications** setting and set it to **Enabled**. Select **OK**.
5. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

Note

You can use the following registry key and DWORD value to **Hide all notifications**.

```text
[HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Windows Defender Security Center\Notifications]
  "DisableNotifications"=dword:00000001
```

You can use the following registry key and DWORD value to **Hide not-critical notifications**.

```text
[HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Windows Defender Security Center\Notifications]
  "DisableEnhancedNotifications"=dword:00000001
```

## Notifications

| Purpose | Notification text | Toast Identifier | Critical? | Notification Toggle |
| --- | --- | --- | --- | --- |
| Network isolation | Your IT administrator has caused Windows Defender to disconnect your device. Contact IT help desk. | SENSE\_ISOLATION | Yes | Firewall and network protection notification |
| Network isolation customized | *Company name* has caused Windows Defender to disconnect your device. Contact IT help desk *phone number*, *email address*, *url*. | SENSE\_ISOLATION\_CUSTOM (body) | Yes | Firewall and network protection notification |
| Restricted access | Your IT administrator has caused Windows Defender to limit actions on this device. Some apps may not function as expected. Contact IT help desk. | SENSE\_PROCESS\_RESTRICTION | Yes | Firewall and network protection notification |
| Restricted access customized | *Company* has caused Windows Defender to limit actions on this device. Some apps may not function as expected. Contact IT help desk. | SENSE\_PROCESS\_RESTRICTION\_CUSTOM (body) | Yes | Firewall and network protection notification |
| HVCI, driver compat check fails (upon trying to enable) | There may be an incompatibility on your device. | HVCI\_ENABLE\_FAILURE | Yes | Firewall and network protection notification |
| HVCI, reboot needed to enable | The recent change to your protection settings requires a restart of your device. | HVCI\_ENABLE\_SUCCESS | Yes | Firewall and network protection notification |
| Item skipped in scan, due to exclusion setting, or network scanning disabled by admin | The Microsoft Defender Antivirus scan skipped an item due to exclusion or network scanning settings. | ITEM\_SKIPPED | Yes | Virus & threat protection notification |
| Remediation failure | Microsoft Defender Antivirus couldn't completely resolve potential threats. | CLEAN\_FAILED | Yes | Virus & threat protection notification |
| Follow-up action (restart & scan) | Microsoft Defender Antivirus found *threat* in *file name*. Restart and scan your device. Restart and scan | MANUALSTEPS\_REQUIRED | Yes | Virus & threat protection notification |
| Follow-up action (restart) | Microsoft Defender Antivirus found *threat* in *file*. Restart your device. | WDAV\_REBOOT | Yes | Virus & threat protection notification |
| Follow-up action (Full scan) | Microsoft Defender Antivirus found *threat* in *file*. Run a full scan of your device. | FULLSCAN\_REQUIRED | Yes | Virus & threat protection notification |
| Sample submission prompt | Review files that Windows Defender will send to Microsoft. Sending this information can improve how Microsoft Defender Antivirus helps protect your device. | SAMPLE\_SUBMISSION\_REQUIRED | Yes | Virus & threat protection notification |
| OS support ending warning | Support for your version of Windows is ending. When this support ends, Microsoft Defender Antivirus won't be supported, and your device might be at risk. | SUPPORT\_ENDING | Yes | Virus & threat protection notification |
| OS support ended, device at risk | Support for your version of Windows has ended. Microsoft Defender Antivirus is no longer supported, and your device might be at risk. | SUPPORT\_ENDED *and* SUPPORT\_ENDED\_NO\_DEFENDER | Yes | Virus & threat protection notification |
| Summary notification, items found | Microsoft Defender Antivirus successfully took action on *n* threats since your last summary. Your device was scanned *n* times. | RECAP\_FOUND\_THREATS\_SCANNED | No | Virus & threat protection notification |
| Summary notification, items found, no scan count | Microsoft Defender Antivirus successfully took action on *n* threats since your last summary. | RECAP\_FOUND\_THREATS | No | Virus & threat protection notification |
| Summary notification, **no** items found, scans performed | Microsoft Defender Antivirus didn't find any threats since your last summary. Your device was scanned *n* times. | RECAP\_NO THREATS\_SCANNED | No | Virus & threat protection notification |
| Summary notification, **no** items found, no scans | Microsoft Defender Antivirus didn't find any threats since your last summary. | RECAP\_NO\_THREATS | No | Virus & threat protection notification |
| Scan finished, manual, threats found | Microsoft Defender Antivirus scanned your device at *timestamp* on *date*, and took action against threats. | RECENT\_SCAN\_FOUND\_THREATS | No | Virus & threat protection notification |
| Scan finished, manual, **no** threats found | Microsoft Defender Antivirus scanned your device at *timestamp* on *date*. No threats were found. | RECENT\_SCAN\_NO\_THREATS | No | Virus & threat protection notification |
| Threat found | Microsoft Defender Antivirus found threats. Get details. | CRITICAL | No | Virus & threat protection notification |
| LPS on notification | Microsoft Defender Antivirus is periodically scanning your device. You're also using another antivirus program for active protection. | PERIODIC\_SCANNING\_ON | No | Virus & threat protection notification |
| Long running BaFS | Your IT administrator requires a security scan of this item. The scan could take up to *n* seconds. | BAFS | No | Firewall and network protection notification |
| Long running BaFS customized | *Company* requires a security scan of this item. The scan could take up to *n* seconds. | BAFS\_DETECTED\_CUSTOM (body) | No | Firewall and network protection notification |
| Sense detection | This application was removed because it was blocked by your IT security settings | WDAV\_SENSE\_DETECTED | No | Firewall and network protection notification |
| Sense detection customized | This application was removed because it was blocked by your IT security settings | WDAV\_SENSE\_DETECTED\_CUSTOM (body) | No | Firewall and network protection notification |
| Ransomware specific detection | Microsoft Defender Antivirus has detected threats, which may include ransomware. | WDAV\_RANSOMWARE\_DETECTED | No | Virus & threat protection notification |
| ASR (HIPS) block | Your IT administrator caused Windows Defender Security Center to block this action. Contact your IT help desk. | HIPS\_ASR\_BLOCKED | No | Firewall and network protection notification |
| ASR (HIPS) block customized | *Company* caused Windows Defender Security Center to block this action. Contact your IT help desk. | HIPS\_ASR\_BLOCKED\_CUSTOM (body) | No | Firewall and network protection notification |
| CFA (FolderGuard) block | Controlled folder access blocked *process* from making changes to the folder *path* | FOLDERGUARD\_BLOCKED | No | Firewall and network protection notification |
| Network protect (HIPS) network block customized | *Company* caused Windows Defender Security Center to block this network connection. Contact your IT help desk. | HIPS\_NETWORK\_BLOCKED\_CUSTOM (body) | No | Firewall and network protection notification |
| Network protection (HIPS) network block | Your IT administrator caused Windows Defender Security Center to block this network connection. Contact your IT help desk. | HIPS\_NETWORK\_BLOCKED | No | Firewall and network protection notification |
| PUA detection, not blocked | Your settings cause the detection of any app that might perform unwanted actions on your computer. | PUA\_DETECTED | No | Firewall and network protection notification |
| PUA notification | Your IT settings caused Microsoft Defender Antivirus to block an app that may potentially perform unwanted actions on your device. | PUA\_BLOCKED | No | Firewall and network protection notification |
| PUA notification, customized | *Company* caused Microsoft Defender Antivirus to block an app that may potentially perform unwanted actions on your device. | PUA\_BLOCKED\_CUSTOM (body) | No | Firewall and network protection notification |
| Network isolation ended |  |  | No | Firewall and network protection notification |
| Network isolation ended, customized |  |  | No | Firewall and network protection notification |
| Restricted access ended |  |  | No | Firewall and network protection notification |
| Restricted access ended, customized |  |  | No | Firewall and network protection notification |
| Dynamic lock on, but bluetooth off |  |  | No | Account protection notification |
| Dynamic lock on, bluetooth on, but device unpaired |  |  | No | Account protection notification |
| Dynamic lock on, bluetooth on, but unable to detect device |  |  | No | Account protection notification |
| NoPa or federated no hello |  |  | No | Account protection notification |
| NoPa or federated hello broken |  |  | No | Account protection notification |
