---
source: https://learn.microsoft.com/copilot/implement/domain-exclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "u/RPnN/47XfZkFre7b7li7xpXd0="
last_modified: Fri, 04 Dec 2026 04:19:33 GMT
learn_updated_at: 2026-11-10T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/domain-exclusion
sha256: b725c7446109423ec233922f70f88ac0aa86b8c2e8e676157994fe45db7bc4c2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Domain exclusion overview

By using domain exclusion, you can specify up to 1,000 sites to exclude from web grounding in Microsoft Copilot and Copilot Chat through a PowerShell script.

Note

Cowork uses your organization's domain exclusion policies, including exclusions for specific domains.

To manage the Copilot domain exclusion configuration for your tenant, use the **ConfigureTenantDomainExclusions.ps1** PowerShell script. Download it at https://aka.ms/Copilot/DomainExclusionScript. Currently, the domain exclusion configuration supports up to two levels of subdomains.

This script provides the following capabilities:

- Get the current domain exclusion configuration and export to CSV
- Create a new domain exclusion configuration from CSV file
- Update an existing domain exclusion configuration from CSV file
- Delete the current domain exclusion configuration
- Generate a template CSV file for domain exclusions

Default settings don't include the domain exclusion configuration. Opt in to use the feature by running the PowerShell script.

## Prerequisites

Before running the script, ensure you meet the following requirements:

- **Administrative permissions**:

    - Sign in as a [Search Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#search-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator).
    - See [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).
- **PowerShell requirements**:

    - Windows PowerShell 5.1 or PowerShell 7+. (See [PowerShell 101 introduction](/en-us/powershell/scripting/learn/ps101/00-introduction))
    - Az.Accounts PowerShell module (the `ConfigureTenantDomainExclusions.ps1` script installs the module automatically if it's missing).
    - Execution policy set to allow script execution (see Execution policy errors).
- **CSV file requirements** (for Create/Update operations):

    - Maximum of 1,000 entries per CSV file.
    - Required columns: `Domain`, `IncludeSubPages`.
    - Domain values should be valid domains or URLs (for example, `https://www.example.org`).
    - `IncludeSubPages` values should be Boolean (`True`/`False`).
    - See Generate a template CSV (in this article).

## Download the Configure Tenant Domain Exclusions PowerShell script

1. Download the Configure Tenant Domain Exclusions PowerShell file at https://aka.ms/Copilot/DomainExclusionScript.
2. Unzip it to a location you can access from PowerShell.

## Configure your domain exclusion by using PowerShell

As you run each command, you're prompted to sign in. The system retrieves your tenant's subscriptions, runs the operation, and then displays confirmation about whether the operation completed successfully.

### Generate a template CSV

Create a template CSV file to help you get started:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Template
```

#### Sample CSV content

In the following examples, sample CSV content is represented by a domain followed by a Boolean value that determines whether to include domain subpages:

```console

<Domain>,<IncludeSubPages value>

https://www.example.org,True

example.com,False

https://docs.contoso.com,True
```

### Get the current configuration

Export the current domain exclusion configuration to a CSV file:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Get
```

By default, the script exports to `domain_exclusions.csv`. To export to a specific file, specify the desired name by using `-ToFile` and specifying the file name as shown in the following example:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Get -ToFile "yourfilename.csv"
```

### Create a new configuration

Create your domain exclusion configuration from a CSV file:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Create -FromFile "input.csv"
```

### Update an existing configuration

Update your current domain exclusion configuration with entries from a CSV file:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Update -FromFile "updated_domains.csv"
```

Note

Updating a configuration replaces the old configuration with the newly provided one.

### Delete a configuration

Remove your current domain exclusion configuration:

```powershell
   .\ConfigureTenantDomainExclusions.ps1 -Delete
```

## CSV file format

When creating or updating domain exclusions, your CSV file must include the following columns:

| Column | Description | Example values |
| --- | --- | --- |
| Domain | The domain or URL to block | `example.com` `https://www.example.org/path` `https://docs.contoso.com` |
| IncludeSubPages | Whether to include all subpages | `True` `False` |

## Common issues and troubleshooting

### Limitations

Currently, domain exclusions support filtering on web page results only. Results from other answer verticals, such as news, might still be cited.

### Execution policy errors

If you receive an error about execution policies when trying to run the script, you might need to temporarily set your execution policy to `Unrestricted`:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Unrestricted
```

For more information about PowerShell execution policies, see the [PowerShell execution policy documentation](/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies).

### Authentication issues

If you encounter authentication errors:

1. Ensure you're signed in as a Search Administrator or Global Administrator.
2. Try disconnecting and reconnecting your Azure account.

    ```powershell
    powershell Disconnect -AzAccount Connect -AzAccount
    ```

### CSV validation errors

If you receive CSV validation errors, check these items:

- **Invalid domains**: Ensure all domain entries are valid URLs or domain names.
- **Missing columns**: Verify your CSV has both `Domain` and `IncludeSubPages` columns.
- **Too many entries**: Ensure your CSV has no more than 1,000 entries.
- **Boolean values**: Ensure `IncludeSubPages` contains only `True` or `False` values.
