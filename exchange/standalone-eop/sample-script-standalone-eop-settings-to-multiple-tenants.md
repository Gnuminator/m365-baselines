---
source: https://learn.microsoft.com/exchange/standalone-eop/sample-script-standalone-eop-settings-to-multiple-tenants
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "oNXXNH+G/Ee4xZRndzEXWhm8aCo="
last_modified: Thu, 10 Dec 2026 01:12:12 GMT
learn_updated_at: 2026-12-09T12:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/standalone-eop/sample-script-standalone-eop-settings-to-multiple-tenants
sha256: 33de1dd8dca01496e040f028577b44415e1fc07b85913baf6a0f80be1d90970e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sample script to view settings for the Built-in security add-on for on-premises mailboxes in multiple organizations

If you use the Built-in security add-on for on-premises mailboxes, you can use the script in this article to view (and with modification, configure) the configuration settings in the different organizations you manage.

## To run a script or cmdlet in multiple organizations with the Built-in security add-on for on-premises mailboxes

1. If you haven't already, [install the Exchange Online PowerShell module](/en-us/powershell/exchange/exchange-online-powershell-v2#install-and-maintain-the-exchange-online-powershell-module).
2. Using Microsoft Excel or another spreadsheet app, create a .csv file with the following details:

    - **UserName** column: The account you use to connect to the cloud (for example, `admin@contoso.onmicrosoft.com`).
    - **Cmdlet** column: The cmdlet or command to run (for example, `Get-AcceptedDomain` or `Get-AcceptedDomain | Format-Table Name`).

    The .csv file looks like this:

    ```text
    UserName,Cmdlet
    admin@contoso.onmicrosoft.com,Get-AcceptedDomain | Format-Table Name
    admin@fabrikam.onmicrosoft.com,Get-AcceptedDomain | Format-Table Name
    ```
3. Save the .csv file in a location that's easy to find (for example, c:\scripts\inputfile.csv).
4. Copy the RunCmdletOnMultipleTenants.ps1 script into Notepad or another text editor, and then save the file to a location that's easy to find (for example, c:\scripts).
5. Run the script by using the following syntax:

    ```powershell
    & "<file path>\RunCmdletOnMultipleTenants.ps1" "<file path>\inputfile.csv"
    ```

    Here's an example:

    ```powershell
    & "c:\scripts\RunCmdletOnMultipleTenants.ps1" "c:\scripts\inputfile.csv"
    ```
6. The script signs in to and runs in each cloud organization.

## RunCmdletOnMultipleTenants.ps1

Warning

Microsoft's guidance warns that passing strings from untrusted sources to `Invoke-Expression` can execute arbitrary commands and recommends avoiding it where possible.

```powershell
# This script runs Windows PowerShell cmdlets on multiple tenants.
#
# Usage: RunCmdletOnMultipleTenants.ps1 inputfile.csv
#
# .csv input file sample:
#
# UserName,Cmdlet
# admin@contoso.onmicrosoft.com,Get-AcceptedDomain | FT Name
# admin@fabrikam.onmicrosoft.com,Get-AcceptedDomain | FT Name

# Get the .csv file name as an argument to this script.
$FilePath = $args[0]

# Import the UserName and Cmdlet values from the .csv file.
$CompanyList = Import-CSV $FilePath

# Load the Exchange Online PowerShell module
Import-Module ExchangeOnlineManagement

# Loop through each entry from the .csv file.
ForEach ($Company in $CompanyList) {

# Get the current entry's UserName.
$UserName = $Company.UserName

# Get the current entry's Cmdlet.
$Cmdlet = $Company.Cmdlet

# Connect to Exchange Online PowerShell by using modern authentication.
Connect-ExchangeOnline -UserPrincipalName $UserName

# Here's where the script to be run on the tenant goes.
# In this example, the cmdlet in the .csv file runs.

Invoke-Expression $Cmdlet

# Disconnect the Exchange Online connection.
Disconnect-ExchangeOnline -Confirm:$false
}
```
