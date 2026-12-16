---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/opt-in-exchange-online-endpoint-for-legacy-tls-using-pop3-or-imap4
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hMakE1LoQKkWkL1zN6U/QrtZi0s="
last_modified: Fri, 04 Dec 2026 15:06:43 GMT
learn_updated_at: 2026-12-01T15:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/opt-in-exchange-online-endpoint-for-legacy-tls-using-pop3-or-imap4
sha256: 859c13d0e29e1131d11be9cb62aa9fc111fc5f748deaf53638c1e173b17e5f86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Opt in to the Exchange Online endpoint for legacy TLS clients using POP3 or IMAP4

Exchange Online no longer supports use of TLS1.0 and TLS1.1 in the service as of October 2020. This change is due to security and compliance requirements for our service. While no longer supported, our servers still allow clients to use those older versions of TLS when connecting to the POP3/IMAP4 endpoint (outlook.office365.com).

Dedicated opt-in endpoints are documented for POP3 and IMAP4 clients that require these older TLS versions

Note

This opt-in endpoint isn't available in GCC, GCC-High, or DoD environments that have legacy TLS permanently turned off.

## Configuring the new endpoint

If customers have POP3/IMAP4 clients that only support older TLS versions, they need to be configured to use the new endpoint for worldwide:

- pop-legacy.office365.com
- imap-legacy.office365.com

Customers who use Microsoft 365 operated by 21 Vianet need to configure their clients to use the endpoint:

- pop-legacy.partner.outlook.cn
- imap-legacy.partner.outlook.cn

Consumer users can use these less secure endpoints directly. For Enterprise users, tenant admins need to enable the following setting:

- The value `$true` for the AllowLegacyTLSClients parameter on the `Set-TransportConfig` cmdlet.

## Opt in to legacy client endpoint

You can opt in (or opt out) for your organization in the new EAC or by using [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).

To opt in with the new EAC, go to the **Mail Flow** settings page under [Settings](https://admin.exchange.microsoft.com/#/settings) and toggle the setting labeled **Turn on use of legacy TLS clients**.

To opt in with Exchange Online PowerShell, run the following command:

```powershell
Set-TransportConfig -AllowLegacyTLSClients $true
```

To view the current status of the property, run the following command in Exchange Online PowerShell:

```powershell
Get-TransportConfig | Format-List AllowLegacyTLSClients
```
