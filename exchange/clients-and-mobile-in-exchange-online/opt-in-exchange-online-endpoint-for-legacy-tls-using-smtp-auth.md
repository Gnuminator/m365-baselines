---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/opt-in-exchange-online-endpoint-for-legacy-tls-using-smtp-auth
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "igNiCDc1LAiLwLWPqpT48PglLcg="
last_modified: Thu, 10 Dec 2026 01:08:21 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/opt-in-exchange-online-endpoint-for-legacy-tls-using-smtp-auth
sha256: 20d4843b64b2901b72c893fc117bd68272af6d726ef10409c941142156c87497
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Opt in to the Exchange Online endpoint for legacy TLS clients using SMTP AUTH

Note

We have already disabled TLS 1.0 and 1.1 for most Microsoft 365 services in the Worldwide environment. For Microsoft 365 operated by 21 Vianet, TLS1.0 and TLS1.1 were disabled on June 30, 2023.

Exchange Online no longer supports use of TLS 1.0 and TLS 1.1 in the service as of October 2020. This change is due to security and compliance requirements for our service. While no longer supported, our servers still allow clients to use those older versions of TLS when connecting to the SMTP AUTH endpoint (smtp.office365.com).

Note

In 2022, we completely disabled the older TLS versions to secure our customers and meet those security and compliance requirements. However, due to significant usage, we've created an opt-in endpoint that legacy clients can use with TLS1.0 and TLS1.1. Note that this endpoint is not available in GCC, GCC-High, or DoD environments that have legacy TLS permanently turned off.

## Configuring the new endpoint

If customers have SMTP AUTH clients that only support older TLS versions, they need to be configured to use the new endpoint for Worldwide:

- `smtp-legacy.office365.com`

Customers who use Microsoft 365 operated by 21 Vianet need to configure their clients to use the endpoint

- `smtp-legacy.partner.outlook.cn`

To use this less secure endpoint, admins need to enable the following setting:

- The value `$true` for the *AllowLegacyTLSClients* parameter on the **Set-TransportConfig** cmdlet.

Make sure that the mailbox is configured to allow sending using SMTP AUTH. For more info, visit: [Enable or disable authenticated client SMTP submission (SMTP AUTH) in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission)

## Opt in to legacy client endpoint

You can opt in or opt out for your organization in the Exchange admin center (EAC) or by using [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).

To opt in with the new EAC, go to the **Mail Flow** settings page under [Settings](https://admin.exchange.microsoft.com/#/settings) and toggle the setting labeled "Turn on use of legacy TLS clients"

To opt in, run the following command:

```PowerShell
Set-TransportConfig -AllowLegacyTLSClients $true
```

To view the current status of the property, run the following command in Exchange Online PowerShell:

```powershell
Get-TransportConfig | Format-List AllowLegacyTLSClients
```
