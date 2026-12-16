---
source: https://learn.microsoft.com/exchange/mailbox-migration/perform-gspace-migration-powershell
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bdKiXBAuNeST0yqw+30CVLQ3LdU="
last_modified: Thu, 10 Dec 2026 01:10:22 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-gspace-migration-powershell
sha256: 8fb3db9048bee52715825378d495cffc5b5673fa7c730830efe973356a1259da
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Perform Google Workspace migration to Microsoft 365 or Office 365 using Exchange Online PowerShell

## Create a migration endpoint in Microsoft 365 or Office 365

1. [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. Find the email address for the super admin within the Google Workspace environment. This email address is used to test connectivity between Google Workspace and Microsoft 365 or Office 365. The following steps use 'admin123' as an example.
3. Run the following command:

    ```PowerShell
    Test-MigrationServerAvailability -Gmail -ServiceAccountKeyFileData $([System.IO.File]::ReadAllBytes("C:\\somepath\\yourkeyfile.json")) -EmailAddress admin123@fabrikaminc.net
    ```
4. Verify the test is successful.
5. If successful, run the following command:

    ```PowerShell
    New-MigrationEndpoint -Gmail -ServiceAccountKeyFileData $([System.IO.File]::ReadAllBytes("C:\\somepath\\yourkeyfile.json")) -EmailAddress admin123@fabrikaminc.net -Name gmailEndpoint
    ```

## Create a migration batch in Microsoft 365 or Office 365

1. [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. Create a CSV file containing the set of all of the users you want to migrate. You need the filename in the upcoming command. The allowed headers are:

    - EmailAddress (required). Contains the primary email address for an existing Microsoft 365 or Office 365 mailbox.
    - Username (optional). Contains the Gmail primary email address, if it differs from EmailAddress.

    ```CSV
    EmailAddress
    will@fabrikaminc.net
    user123@fabrikaminc.net
    ```
3. Run the following command:

    ```PowerShell
    New-MigrationBatch -SourceEndpoint gmailEndpoint -Name gmailBatch -CSVData $([System.IO.File]::ReadAllBytes("C:\\somepath\\gmail.csv")) -TargetDeliveryDomain "o365.fabrikaminc.net"
    ```

    Tip

    See [New-MigrationBatch](/en-us/powershell/module/exchangepowershell/new-migrationbatch) for an explanation of all of the individual parameters you can use with this cmdlet.
4. Run the following command to start the migration batch:

    ```PowerShell
    Start-MigrationBatch -Identity gmailBatch
    ```

    Note

    When the batch starts, all the users to be migrated will be converted from MailUsers to Mailboxes. The Microsoft 365 or Office 365 Exchange license must be assigned only after this moment. You have 30 days to assign the license.

For more information, see the following articles:

- [Completion of migration batch in PowerShell](completion-gspae-migration-batch-powershell)
- [Overview of the process](how-it-all-works-in-the-backend)
