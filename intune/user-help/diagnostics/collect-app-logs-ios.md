---
source: https://learn.microsoft.com/intune/user-help/diagnostics/collect-app-logs-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "eE22WNX4y63HC1jIW2dctDOQ5vY="
last_modified: Fri, 04 Dec 2026 05:11:53 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/diagnostics/collect-app-logs-ios
sha256: c2bec3647df1670597ac92e69758227d12b884a71790a7f9d922e7416cde60a7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Retrieve iOS app logs - Microsoft Intune

Whenever you experience a problem in Company Portal, the details of that problem are recorded and stored on your device in a *diagnostic log*. This article describes how to upload those logs from your device to your computer. This process is useful for when you need to troubleshoot, because you can save the logs in a file and email it to your IT support person.

## Retrieve logs via Console app

To retrieve logs via the native Console app, you need your iOS device, a Mac running macOS 10.12 or later, and a cable to connect both devices.

1. Connect your iOS device to your Mac with the cable.
2. On your Mac, press **command + Space** and search for Console. Open Console.
3. On your iOS device, you'll be prompted to trust the computer. Select **Trust**.
4. In Console, select your iOS device from the **Devices** list &gt; **Start**. Console begins to gather your logs.
5. From the Console menu, select **Action** &gt; **Include Info Messages** and **Include Debug Messages**.
6. Select **Clear** and remove any search queries you may have in Console.
7. Open Company Portal on your iOS device and try to reproduce the problem by repeating the steps or actions you took leading up to the problem.
8. From the Console menu, select **Edit** &gt; **Select All**, and then select **Edit** &gt; **Copy**.
9. Paste the log contents in TextEdit.
10. From the TextEdit menu, select **Format** &gt; **Make Plain Text**.
11. Save the file as a .log file. Example: Contosologs.log
