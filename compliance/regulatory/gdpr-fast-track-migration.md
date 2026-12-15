---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-fast-track-migration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h49rpBmcCzYVhP0UqhhqxwDCJzs="
last_modified: Sat, 05 Dec 2026 08:23:18 GMT
learn_updated_at: 2026-05-19T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-fast-track-migration
sha256: a10ccd8ece5649d9c4ae9ff35effe9be1dc4b0db8fb8d3b71dd9ef28f4a4ac5a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FastTrack Migration Toolset for Submitting Delete Request - Microsoft GDPR

## Toolset purpose

If you're a customer currently engaged in FastTrack migrations, deleting the user account won't delete the data copy held by the Microsoft FastTrack team, which is held for the sole purpose of completing the migration. If during the migration you would like the Microsoft FastTrack team to also delete the data copy, submit a request via this tool set. In the ordinary course of business, Microsoft FastTrack deletes all data copies once the migration is complete.

### Supported platforms

Microsoft supports the initial release of this toolset in the Windows platform and PowerShell console. The following known platforms are supported by this toolset:

***Table 1 — Platforms supported by this toolset***

| PowerShell version | Windows 7 | Windows 8 | Windows 10 | Windows Server 2012 | Windows Server 2016 |
| --- | --- | --- | --- | --- | --- |
| 5.0 | Not Supported | Supported | Supported | Supported | Supported |
| 5.1 | Not Supported | Supported | Supported | Supported | Supported |
|  |  |  |  |  |  |

### Obtain the toolset

This toolset is available in the PowerShell Gallery on the PowerShell console application. To locate and load this cmdlet module, first open PowerShell in administrator mode so it has the appropriate permissions to install the module. If you haven't used PowerShell previously go to your Windows Task Bar and in the search box type 'PowerShell'. Select the console app using right-click and choose **Run as administrator**, then select **Yes** to run Windows PowerShell.

![PowerShell — Run as administrator.](../media/fasttrack-powershell_image.png)

![PowerShell — Allow app to make changes.](../media/fasttrack-run-powershell_image.png)

Now that the console is open, you need to set permissions for script execution. Type the following command to allow the scripts to run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

You're prompted to confirm this action, as the administrator can change the scope at their discretion.

***Set Execution Policy***

![Set Execution Policy Change in PowerShell.](../media/powershell-set-execution-policy_image.png)

Now that the console is set to allow the script, run this next command to install the module:

```powershell
Install-Module -Name Microsoft.FastTrack -Repository PSGallery -WarningAction SilentlyContinue -Force
```

### Prerequisites for module

To successfully execute this module, you may need to install dependent modules for use if they aren't already installed. You may need to restart PowerShell.

In order to submit a DSR, you must first sign in using your Office 365 credentials. Entering the proper credentials validate your global administrator status and collect tenant information.

Important

Microsoft recommends that you use roles with the fewest permissions. Minimizing the number of users with the Global Administrator role helps improve security for your organization.

```powershell
Login-FastTrackAccount -ApiKey <API Key provided by FastTrack MVM>
```

Once successfully logged in, the credentials and key will be stored for use with FastTrack modules for the remainder of the current PowerShell session.

If you need to connect to a cloud environment, other than commercial, *-Environment* will need to be added to *sign in* command with one of the following valid environments:

- AzureCloud
- AzureChinaCloud
- AzureGermanCloud
- AzureUSGovernmentCloud

```powershell
Login-FastTrackAccount -ApiKey <API Key provided by FastTrack MVM> -Environment <cloud environment>
```

To submit a DSR request, run the following command:

```powershell
Submit-FastTrackGdprDsrRequest -DsrRequestUserEmail SubjectUserEmail@mycompany.com
```

On success, the cmdlet returns a Transaction ID object. Retain the Transaction ID.

#### Check the status of a request transaction

Run the following function using the previously obtained Transaction ID:

```powershell
Get-FastTrackGdprDsrRequest -TransactionID "YourTransactionID"
```

#### Transaction Status Codes

| Transaction | Status |
| --- | --- |
| **Created** | Request has been created. |
| **Failed** | Request failed to create, resubmit, or contact support. |
| **Completed** | Request has been completed and sanitized. |
|  |  |

## Learn more

[Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview)
