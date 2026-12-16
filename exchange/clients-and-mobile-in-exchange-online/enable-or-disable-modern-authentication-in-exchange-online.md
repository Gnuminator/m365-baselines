---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/enable-or-disable-modern-authentication-in-exchange-online
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RjZ5B6nLfdEfvmnuvBbqkQJmb18="
last_modified: Fri, 04 Dec 2026 15:06:42 GMT
learn_updated_at: 2026-12-02T15:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/enable-or-disable-modern-authentication-in-exchange-online
sha256: 75a75a2f4d138a9706f757650f0093ae9ac01bdc54345d23f1e1a99cdeba0fa4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable or disable modern authentication for Outlook in Exchange Online

Modern authentication in Exchange Online enables authentication features like multifactor authentication (MFA), smart cards, certificate-based authentication (CBA), and non-Microsoft SAML identity providers. Modern authentication uses OAuth 2.0. Microsoft recommends the [Microsoft Authentication Library (MSAL)](/en-us/entra/identity-platform/msal-migration) for applications that need to acquire authentication tokens.

When you enable modern authentication in Exchange Online, Windows-based Outlook clients that support modern authentication (Outlook 2013 or later) use modern authentication to connect to Exchange Online mailboxes. For more information, see [How modern authentication works for Office client apps](/en-us/office365/enterprise/modern-auth-for-office-2013-and-2016).

Disabling modern authentication prevents affected Outlook for Windows clients from using modern authentication to connect to Exchange Online. Because [Basic authentication is no longer supported](deprecation-of-basic-authentication-exchange-online), these clients might be unable to connect.

**Notes**:

- Since August 2017, Modern authentication is enabled by default in Exchange Online, Microsoft Teams, and SharePoint.
- Enabling or disabling modern authentication in Exchange Online as described in this article **only** affects modern authentication connections by Windows-based Outlook clients that support modern authentication (Outlook 2013 or later).
- Enabling or disabling modern authentication in Exchange Online as described in this article **does not** affect other email clients that support modern authentication (for example, Outlook Mobile, Outlook for Mac 2016, and Exchange ActiveSync in iOS 11 or later). These other email clients **always** use modern authentication to sign in to Exchange Online mailboxes.
- Enabling or disabling modern authentication has no effect on IMAP or POP3 clients. However, if you've enabled *security defaults* in your organization, POP3 and IMAP4 are already disabled in Exchange Online. For more information, see [Security defaults in Microsoft Entra ID](/en-us/entra/fundamentals/security-defaults).
- When you enable modern authentication in Exchange Online, Windows-based Outlook clients that support modern authentication are prompted to sign in again. Further, the Basic Auth sign in dialog box and the Modern Auth dialog box look very different. See the **Outlook and Basic Auth** section of the [Basic Auth and Exchange Online](https://techcommunity.microsoft.com/t5/exchange-team-blog/basic-auth-and-exchange-online-february-2020-update/ba-p/1191282) blog post for details.
- A user with multiple accounts configured in their Outlook profile might receive an error when they try to connect to their mailbox. For more information, see [Outlook shows "Disconnected" after you enable modern authentication in Microsoft 365](/en-us/troubleshoot/outlook/authentication/outlook-shows-disconnected-after-enabling-modern-authentication)

## Enable or disable modern authentication in Exchange Online for client connections in Outlook 2013 or later

### Using Exchange Online PowerShell

1. [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. Do one of these steps:

    - Run the following command to enable modern authentication connections to Exchange Online by Outlook 2013 or later clients:

        ```PowerShell
        Set-OrganizationConfig -OAuth2ClientProfileEnabled $true
        ```

        The previous command doesn't block or prevent Outlook 2013 or later clients from using basic authentication connections.
    - To disable modern authentication for affected Outlook for Windows clients, run the following command:

        Warning

        Disabling modern authentication can prevent these clients from connecting because Basic authentication is no longer available.

        ```PowerShell
        Set-OrganizationConfig -OAuth2ClientProfileEnabled $false
        ```
3. To verify the change was successful, run the following command:

    ```PowerShell
    Get-OrganizationConfig | Format-Table Name,OAuth* -Auto
    ```

### Using the Microsoft 365 admin center

In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), go to **Settings** &gt; **Org Settings** &gt; **Modern Authentication**. In the **Modern authentication** flyout that appears, click to enable or disable **Turn on modern authentication for Outlook 2013 for Windows and later (recommended)**.
