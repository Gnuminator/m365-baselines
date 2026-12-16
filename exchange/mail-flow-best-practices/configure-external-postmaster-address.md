---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/configure-external-postmaster-address
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Ma7UsI1Sp2KmJvcJC/hdqlGSwos="
last_modified: Thu, 10 Dec 2026 01:09:59 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/configure-external-postmaster-address
sha256: 8b8904d5b552fac1a029cec8869502f047eebfb8d2440b837141de873c5228e4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the external postmaster address in Exchange Online

The external postmaster address is used as the sender for system-generated messages and notifications sent to message senders that exist outside your Microsoft Exchange Online organization. An external sender is any sender that has an email address in a domain that isn't configured as an accepted domain in your organization.

By default, the value of the external postmaster address setting is blank. This default value sets the external postmaster address to the value postmaster@&lt;*Default accepted domain*&gt; for your organization.

There's no mailbox associated with the postmaster@&lt;*Default accepted domain*&gt; email address.

Tip

You can't configure an internal postmaster address in Exchange Online. The default internal postmaster address automatically uses @&lt;*Default accepted domain*&gt;.

## What do you need to know before you begin?

- Estimated time to complete: 15 minutes
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Mail flow" entry in the [Feature permissions in Exchange Online](../permissions-exo/feature-permissions) topic.
- You can only use Exchange Online PowerShell to perform this procedure. To learn how to connect to Exchange Online PowerShell, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use Exchange Online PowerShell to configure the external postmaster address

To configure the external postmaster address, use the following syntax:

```powershell
Set-TransportConfig -ExternalPostmasterAddress <EmailAddress>
```

This example sets the external postmaster address to the value `postmaster@contoso.com`.

```powershell
Set-TransportConfig -ExternalPostmasterAddress postmaster@contoso.com
```

This example returns the external postmaster address to the default value.

```powershell
Set-TransportConfig -ExternalPostmasterAddress $null
```

## How do you know this worked?

To verify that you have successfully configured the external postmaster address, do the following:

1. Run the following command to verify the property value:

    ```powershell
    Get-TransportConfig | Format-List ExternalPostmasterAddress
    ```

    A blank value indicates the default value postmaster@&lt;*Default accepted domain*&gt;.
2. From an external email account, send a message to your Exchange organization that will generate a non-delivery report (also known as an NDR or bounce message). For example, you can configure a mail flow rule (also known as a transport rule) to send an NDR for a message from that sender that contains specific keywords. Verify that the sender's email address in the DSN matches the external postmaster address you specified.
