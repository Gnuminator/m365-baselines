---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/performance/enable-transport-logging
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4LdINTh6XWBvdITFsXMm8ZcpKzg="
last_modified: Sat, 05 Dec 2026 21:20:38 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/performance/enable-transport-logging
sha256: f9ced62624fc14eac1d597583d9d96efbac74d065c7ade12b90fba29511f259d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable transport logging in Outlook

Microsoft Outlook supports logging the communications that occur between Outlook and various types of email servers. These logs can be helpful when you troubleshoot problems that affect the transfer of messages between Outlook and the email server.

Outlook can log its communications with Microsoft Exchange, Post Office Protocol version 3 (POP3), Simple Mail Transport Protocol (SMTP), Internet Messaging Access Protocol (IMAP), and Outlook.com servers.

## Enable logging

Use the following steps:

1. On the **File** tab, click **Options**.
2. In the **Outlook Options** dialog box, click **Advanced**.
3. In the **Other** section, select the **Enable troubleshooting logging (requires restarting Outlook)** check box, and then click **OK**.
4. Exit and then restart Outlook.

## Logging results

Important

This section, method, or task contains steps that tell you how to modify the registry. However, serious problems might occur if you modify the registry incorrectly. Therefore, make sure that you follow these steps carefully. For protection, back up the registry before you modify it so that you can restore it if a problem occurs. For more information about how to back up and restore the registry, see [How to back up and restore the registry in Windows](https://support.microsoft.com/help/322756).

When you enable logging, the following registry key is configured:

Subkey: **HKEY\_CURRENT\_USER\Software\Microsoft\Office\1x.0\Outlook\Options\Mail**

DWORD: EnableLogging

Values: 1 = logging enabled, 0 = logging disabled

Note

In the subkey, &lt;1x.0&gt; represents the program version number. "16.0" denotes Outlook 2021, Outlook 2019, Outlook 2016 or Outlook for Microsoft 365.

After you enable logging, all communications that occur between Outlook and the email server are written to a log file.

Important

You must disable logging after the logs capture the failed communication to the server. If you don't disable logging, the logs will grow indefinitely.

## Log file locations

The log files are formatted as plain text.

**POP3, SMTP, MAPI logs**

The POP3, SMTP, and MAPI transport types are written to a single log file in the following location:

%temp%\Outlook Logging\Opmlog.log

**IMAP logs**

The IMAP transport type is written to the following location:

%temp%\Outlook Logging\IMAP-usernamedomainname-date-time.log

For example: IMAP-user1wingtiptoyscom-03\_23\_2014-12\_49\_31\_798.log
