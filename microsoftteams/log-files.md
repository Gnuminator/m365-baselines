---
source: https://learn.microsoft.com/microsoftteams/log-files
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BX8LMcvhTHmqCWTw7ryKWuLrQ5s="
last_modified: Wed, 09 Dec 2026 12:53:32 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/log-files
sha256: 9b5e2506242da5e865eaffed6319aa536e3cc2e8aa0be6c83acaa66462a1c2de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Collect log files for monitoring and troubleshooting in Teams - Microsoft Teams

There are two types of logs that are automatically created upon request, which can be used to assist Microsoft support in troubleshooting Teams.

- MS Teams Support Log Files, which contain media and signaling logs in addition to platform logs (not created when collecting logs while using the Teams browser client).
- Weblogs, which contain application event logs. You may see multiple weblog files depending on the types of users logged in and using the client (when using the Teams browser client, there will only be one log).
    - Public Enterprise = Prod-Weblogs
    - Public Consumer = Life-Weblogs
    - GCCH = GCCH-Weblogs
    - DOD = DOD-Weblogs

Note

The media and signaling logs are encrypted and can only be decrypted by Microsoft Support. Weblogs are text files and readable by any text editor. Additionally, performance enhancements have made it possible to always enable media logging. Accordingly, the administrative policy to control media logging has been deprecated.

Note

For Teams on VDI, Media logs are only available for the new [Slimcore-based VDI solution](/en-us/microsoftteams/vdi-2). For Teams on VDI using legacy WebRTC-based media optimization, please contact your VDI provider for instructions on gathering and interpreting media logs. For Teams Web, see [Browser logs and tracing for Teams](/en-us/microsoftteams/browser-logs-and-tracing-for-teams).

## Logs overview

It’s important to collect logs as soon as an issue occurs.

Note

To preserve disk space, the size of logs files for Microsoft Teams Virtual Desktop (VDI) clients is limited by default. If an issue is encountered on a VDI client, turn **Extended Logging** on in Teams Privacy settings before reproducing the issue and collecting logs.

When you create a support request with Microsoft Support, the support engineer will require the diagnostic logs. Having the diagnostic logs on hand before creating the support request allows Microsoft to quickly start troubleshooting the problem.

Note

Times in logs are recorded in Coordinated Universal Time (UTC). When opening a support case, be sure to inform the support agent of the time difference between the local time the issue occurred, and UTC time.

## Log collection

Both sets of logs are collected in the Downloads folder by default. The Prod-Weblogs will already be compressed, but the MS Teams Support Log Files need to be compressed before uploading to Microsoft Support.

To collect logs for Windows:

- Select the Microsoft Teams icon in your system tray and then select **Collect support files**, or use the Ctrl + Alt + Shift + 1 keyboard shortcut.

To collect logs for Mac:

- Select the **Help** menu in Microsoft Teams and then select **Collect support files**, or use the Option + Command + Shift + 1 keyboard shortcut.

Note

Wait until the banner showing **Downloading web logs** is dismissed from the Teams client before retrieving logs from the download location. To collect logs from Teams browser client, use the keyboard shortcut.

Note

When multiple accounts are in use from a single client, the generated logs include diagnostic information for all logged-in accounts in Teams, regardless of tenant or cloud. To learn how to manage this configuration, see [How different technologies affect Microsoft Teams sign-in](/en-us/microsoftteams/sign-in-teams#how-to-restrict-teams-sign-in-on-desktop-devices).
