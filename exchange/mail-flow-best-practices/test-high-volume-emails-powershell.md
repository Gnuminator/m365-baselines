---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/test-high-volume-emails-powershell
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BYFcenaM8Vny/x3BRlNQQkf2i7U="
last_modified: Thu, 10 Dec 2026 01:10:02 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/test-high-volume-emails-powershell
sha256: f10a3c6f88b65973f75a1b6253e3003b3b608d5a94d8addd494c99e0a6c12650
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Test high volume email by using Send-MailMessage PowerShell cmdlet

## Prerequisites

- A computer that can connect externally through port 587.
- PowerShell 5.1 or a later version installed. As a best practice, install the latest version of [PowerShell](https://aka.ms/PSWindows).
- [ExchangeOnlineManagement module](https://www.powershellgallery.com/packages/ExchangeOnlineManagement/3.5.1) 3.0 or a later version installed.

## Create an HVE account

1. Create an HVE account by using one of the following methods:

    - [Create an HVE account in the Exchange admin center (EAC)](high-volume-mails-m365#create-an-hve-account)
    - [Create an HVE account by using PowerShell](high-volume-mails-m365#powershell-management-for-high-volume-email-accounts)
2. Verify that you can send an email message using your HVE account credentials. For example, use the following information to [send an email message in Power Automate](/en-us/power-automate/desktop-flows/actions-reference/email#sendemail):

    - The email address and password that you selected when you created the HVE account
    - SMTP Server address: `smtp.hve.mx.microsoft` (recommended) or `smtp-hve.office365.com` (will be deprecated in the future)
    - Server port: 587

## Test High Volume Email

1. Connect to [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. Run the following commands in an admin PowerShell session to test HVE:

    ```powershell
    param (
        [Parameter(Mandatory = $true)]
        [string]$senderEmailAddress,
        [Parameter(Mandatory = $true)]
        [string]$recipientEmailAddresses,
        [Parameter(Mandatory = $true)]
        [string]$subject,
        [Parameter(Mandatory = $true)]
        [string]$body
    )

    $smtpServer = "smtp.hve.mx.microsoft"
    $smtpPort = "587"

    # Prompt user for sender credentials

    $credentials = Get-Credential -UserName $senderEmailAddress -Message "Enter sender credentials"

    # Test HVE account

    Send-MailMessage -From $senderEmailAddress -To $recipientEmailAddresses -Subject $subject -Body $body -SmtpServer $smtpServer -Port $smtpPort -UseSsl -Credential $credentials
    ```

    The [Send-MailMessage](/en-us/powershell/module/microsoft.powershell.utility/send-mailmessage) cmdlet output indicates whether the email is sent. If you encounter errors, see [Fix issues with high volume email for Microsoft 365](troubleshoot-high-volume-email-m365).

## Related article

[Manage high volume emails for Microsoft 365 in Exchange Online Public preview](high-volume-mails-m365)
