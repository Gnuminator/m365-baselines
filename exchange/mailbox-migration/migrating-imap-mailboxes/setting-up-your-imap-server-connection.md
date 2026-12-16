---
source: https://learn.microsoft.com/exchange/mailbox-migration/migrating-imap-mailboxes/setting-up-your-imap-server-connection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "WUor3Y6f8Lw0Kqs14Q5Bc5RBIWk="
last_modified: Wed, 09 Dec 2026 22:04:02 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/migrating-imap-mailboxes/setting-up-your-imap-server-connection
sha256: 1f55db6851bb891dd204080d8ee482044d7a477dd44f1c266af6602df10e1ec2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn more about setting up your IMAP server connection in Exchange Online

To migrate your email by using Internet Message Access Protocol (IMAP) migration, Microsoft 365 or Office 365 needs to know the name and connection settings of your IMAP server.

## Find your IMAP server name

Microsoft 365 or Office 365 needs the name of the source email server to migrate mailboxes from. In this task, we describe how to get the name of the email server by using Outlook on the web (formerly known as Outlook Web App). If you don't have access to Outlook on the web, or if your IMAP server name isn't listed there, either contact support or consult the help documentation for your source email system.

### To get the name of your source email server by using Outlook on the web

1. Open your mailbox in Outlook on the web.
2. On the toolbar, choose **Settings**![Microsoft 365 or Office 365 Settings button.](../../exchangeonline/mailbox-migration/media/a9a59c0f-2e67-4cbf-9438-af273b0d552b.png).
3. In the **Search all settings** box, start typing "pop", and in the results, select **POP and IMAP**.
4. In **POP and IMAP settings**, your IMAP server name is listed in the **IMAP setting** section.

    ![Shows the link for POP or IMAP access settings.](../../exchangeonline/mailbox-migration/media/fa54c636-4fd3-4fcd-add3-4e7c69072493.png)

    **Note**: The IMAP server for Gmail is: **imap.gmail.com**.

For more information about IMAP connections in Microsoft 365 or Office 365, see [POP and IMAP email settings for Outlook](https://support.microsoft.com/office/8361e398-8af4-4e97-b147-6c6c4ac95353).

## Values for security and port

Microsoft 365 or Office 365 also needs the values for the encryption method and the Transmission Control Protocol (TCP) port number that's used by the source email IMAP server.

- **Security**: This is the encryption method used by the IMAP server. The default value for secure sockets layer (SSL) is appropriate for most IMAP servers.
- **Port**: This is the TCP port number that's used to connect to the IMAP server. In Microsoft 365 or Office 365, the only available value is 993 for SSL connections. Port 993 is appropriate for most IMAP servers.
