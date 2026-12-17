---
source: https://learn.microsoft.com/microsoft-365/data-residency/multi-geo-ediscovery-configuration
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "4nyeKUGnCmJP9BQwYgNASwZGOPY="
last_modified: Tue, 15 Dec 2026 18:55:05 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/data-residency/multi-geo-ediscovery-configuration?view=o365-worldwide
sha256: 3e4bef07990314af3cb06a7e3c4e08865680956cab7a49b3098b793c5ccef4b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft 365 Multi-Geo eDiscovery

[eDiscovery premium features](/en-us/purview/edisc) allow a Multi-Geo eDiscovery administrator to search all of the *Geographies* without needing to use a "Region" security filter. Data is exported to the Azure instance of the *Primary Provisioned Geography* location of the multi-geo *Tenant*.

Without eDiscovery premium features enabled, an eDiscovery manager or administrator of a Multi-Geo *Tenant* can conduct eDiscovery only in the *Primary Provisioned Geography* location of that *Tenant*. To support the ability to conduct eDiscovery for *Satellite Geography* locations, a new compliance security filter parameter named "Region" is available through PowerShell. This parameter can be used by *Tenants* whose *Primary Provisioned Geography* location is in North America, Europe, or Asia Pacific. eDiscovery with premium features is required for *Tenants* whose *Primary Provisioned Geography* location isn't in North America, Europe, or Asia Pacific and who need to perform eDiscovery across *Satellite Geography* locations.

A member of the **Organization Management** role group or a user with the **Role Management** role must assign eDiscovery Manager permissions in the Microsoft Purview portal to allow others to perform eDiscovery tasks and assign a "Region" parameter in their applicable Compliance Security Filter to specify the *Geography* for conducting eDiscovery as *Satellite Geography* location. Otherwise, no eDiscovery activities occur for the *Satellite Geography* location. Only one "Region" security filter per user is supported. See [Assign eDiscovery permissions in the Microsoft Purview portal](/en-us/purview/edisc-permissions) for more information.

When you set the eDiscovery Manager or Administrator role for a particular *Satellite Geography* location, the eDiscovery Manager or Administrator can only perform eDiscovery search actions against the SharePoint sites and OneDrive sites located in that *Satellite Geography* location. If an eDiscovery Manager or Administrator attempts to search SharePoint or OneDrive sites outside the specified *Satellite Geography* location, no results are returned. Also, when the eDiscovery Manager or Administrator for a *Satellite Geography* location triggers an export, data is exported to the Azure instance of that region. This helps organizations stay in compliance by not allowing content to be exported across controlled borders.

Note

If an eDiscovery Manager needs to search across multiple SharePoint *Satellite Geography* locations, create another user account for the eDiscovery Manager that specifies the alternate *Satellite Geography* location where the OneDrive or SharePoint sites are located.

| Microsoft 365 Geography | PreferredDataLocation (PDL) Value |
| --- | --- |
| South Korea, Japan, Singapore, Malaysia, Hong Kong Special Administrative Region | APC |
| Australia | AUS |
| Austria | AUT |
| Brazil | BRA |
| Canada | CAN |
| Chile | CHL |
| Denmark | DNK |
| France, Netherlands, Ireland, Norway, Switzerland, Austria, Finland, Sweden, Germany | EUR |
| France | FRA |
| Germany | DEU |
| India | IND |
| Indonesia | IDN |
| Israel | ISR |
| Italy | ITA |
| Japan | JPN |
| Korea | KOR |
| Malaysia | MYS |
| Mexico | MEX |
| New Zealand | NZL |
| Norway | NOR |
| Poland | POL |
| Qatar | QAT |
| South Africa | ZAF |
| Spain | ESP |
| Sweden | SWE |
| Switzerland | CHE |
| Taiwan | TWN |
| United Arab Emirates | ARE |
| United Kingdom | GBR |
| United States | NAM |

Note

To use a security filter for Italy, New Zealand, Spain, or Sweden in eDiscovery, you must have [premium features in eDiscovery](/en-us/purview/edisc-settings-general) enabled.

To set the Compliance Security Filter for a Region:

1. [Connect to Microsoft 365 Security & Compliance PowerShell](/en-us/powershell/exchange/connect-to-scc-powershell)
2. Use the following syntax:

    ```powershell
    New-ComplianceSecurityFilter -Action All -FilterName <TheNameYouWantToAssign> -Region <RegionValue> -Users <UserPrincipalName>
    ```

    For example:

    ```powershell
    New-ComplianceSecurityFilter -Action All -FilterName "NAM eDiscovery Managers" -Region NAM -Users adwood@contoso.onmicrosoft.com
    ```

See the [New-ComplianceSecurityFilter](/en-us/powershell/module/exchangepowershell/new-compliancesecurityfilter) article for more parameters and syntax.
