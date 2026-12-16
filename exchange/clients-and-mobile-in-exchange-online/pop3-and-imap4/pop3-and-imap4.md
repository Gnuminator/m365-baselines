---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/pop3-and-imap4/pop3-and-imap4
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fwC3z1H3voogmBLHu70QJrg3DS8="
last_modified: Fri, 04 Dec 2026 23:09:25 GMT
learn_updated_at: 2026-12-04T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/pop3-and-imap4/pop3-and-imap4
sha256: 721a2d6ef54bf23047b15f07f396ef53bb7f5d127dc0b856466db1fe2b139900
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# POP3 and IMAP4 in Exchange Online

By default, POP3 and IMAP4 are enabled for all users in Exchange Online.

- To enable or disable POP3 and IMAP4 for individual users, see [Enable or Disable POP3 or IMAP4 access for a user](enable-or-disable-pop3-or-imap4-access).
- To customize the POP3 or IMAP4 settings for a user, see [Set POP3 or IMAP4 settings for a user](pop3-or-imap4-settings).

Note

If you've enabled *security defaults* in your organization, POP3 and IMAP4 are automatically disabled in Exchange Online. For more information, see [Security defaults in Microsoft Entra ID](/en-us/entra/fundamentals/security-defaults).

To protect your Exchange Online tenant from brute force or password spray attacks, your organization will need to [Disable Basic authentication in Exchange Online](../disable-basic-authentication-in-exchange-online) and only use [Modern authentication for Outlook in Exchange Online](../enable-or-disable-modern-authentication-in-exchange-online). Basic authentication is disabled for POP and IMAP in Exchange Online. Applications that use these protocols must support OAuth 2.0 authentication to connect to Exchange Online.

Users can connect to Exchange Online by using email applications that support POP3 or IMAP4 and OAuth 2.0 authentication, such as compatible versions of Mozilla Thunderbird. For Outlook, use an Exchange account connection rather than POP or IMAP. The features supported by each email client programs vary. For information about features offered by specific POP3 and IMAP4 client programs, see the documentation that's included with each application.

POP3 and IMAP4 provide access to the basic email features of Exchange Online and allow for offline email access, but don't offer rich email, calendaring, and contact management, or other features that are available when users connect with Outlook, Exchange ActiveSync, Outlook on the web (formerly known as Outlook Web App), or Outlook Voice Access.

Note

Each time a person accesses a POP-based or IMAP-based email program to open his or her Microsoft 365 or Office 365 email, that user will experience a delay of several seconds. The delay results from using a proxy server, which introduces an additional hop for authentication. The proxy server first looks up the assigned pod server (client access server) and then authenticates against that.

## Settings users use to set up POP3 or IMAP4 access to their Exchange Online mailboxes

After you enable POP3 or IMAP4 access, provide users with the server settings in the following table. Their email applications must also support OAuth 2.0 authentication for Exchange Online. Basic authentication is no longer supported for POP3 and IMAP4 connections. For configuration guidance, see [Authenticate an IMAP, POP or SMTP connection using OAuth](/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth).

POP3 and IMAP4 email programs don't use POP3 and IMAP4 to send messages to the email server. Email programs that use POP3 and IMAP4 rely on SMTP to send messages.

| Protocol | Server name | Port | Encryption method |
| --- | --- | --- | --- |
| POP3 | Outlook.office365.com | 995 | SSL/TLS |
| IMAP4 | Outlook.office365.com | 993 | SSL/TLS |
| SMTP | Smtp.office365.com | 587 | STARTTLS |

## Understanding the differences between POP3 and IMAP4

By default, POP3 clients remove downloaded messages from the email server. This behavior makes it difficult to access email on multiple computers, since downloaded messages are stored on the local computer. But, you can typically configure a POP3 client to keep copies of downloaded messages on the server.

POP3 client programs download messages to a single folder on the client computer (typically, the Inbox). POP3 can't synchronize multiple folders on the email server with multiple folders on the client computer. POP3 also doesn't support public folder access.

IMAP4 clients are much more flexible and generally offer more features than POP3 clients. By default, IMAP4 clients don't remove downloaded messages from the email server. This behavior makes it easy to access email message from multiple computers.

IMAP4 clients support creating and accessing multiple email folders on the email server. For example, most IMAP4 clients can be configured to keep a copy of sent items on the server so these messages are accessible from any computer.

IMAP4 supports additional features that are supported by most IMAP4 clients (for example, viewing message senders and subjects before downloading the entire message).

## Send and receive options for POP3 and IMAP4 email programs

POP3 and IMAP4 clients let users choose when they want to connect to the email server to send and receive email. This section discusses some of the most common connectivity options and provides some factors your users should consider when they choose connection options available in their POP3 and IMAP4 email clients.

### Common configuration settings

Three of the most common connection settings that can be set on the POP3 or IMAP4 client application are:

- To send and receive messages every time the email application is started. When this option is used, mail is sent and received only on starting the email application.
- To send and receive messages manually. When this option is used, messages are sent and received only when the user clicks a send-and-receive option in the client user interface.
- To send and receive messages every set number of minutes. When this option is used, the client application connects to the server every set number of minutes to send messages and download any new messages.

For information about how to configure these settings for the email application that you use, see the Help documentation that's provided with the email application.

### Considerations when selecting send and receive options

The default setting on some email programs is to not keep a copy of messages on the server after they're retrieved. If the user wants to access messages from multiple email programs or devices, they should keep a copy of messages on the server.

For always-connected clients, the user might configure the email application to send and receive messages every set number of minutes. Connecting to the email server at frequent intervals lets the user keep the email application up-to-date with the most current information on the server.

However, if the client isn't always connected to the internet, the user might configure the email application to send and receive messages manually.

Note

If the IMAP4 client supports the IMAP4 IDLE command, email transfers to and from the Exchange Online mailbox might occur in nearly real time.
