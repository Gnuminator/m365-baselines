---
source: https://learn.microsoft.com/exchange/policy-and-compliance/mrm/configure-managed-folder-assistant
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NroyDaWQeTyZmbwRWNMCvnbb6d0="
last_modified: Wed, 09 Dec 2026 22:29:35 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/mrm/configure-managed-folder-assistant
sha256: c529ee71703842f6a61b240186466daaf37b8aecd57f9f17d5114a02b979c9eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure and run the Managed Folder Assistant in Exchange Server

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

The *Managed Folder Assistant* (MFA) is an Exchange Mailbox Assistant that applies and processes the message retention settings that are configured in retention policies.

As in Exchange 2013, the Managed Folder Assistant in Exchange 2016 and Exchange 2019 is a throttle-based assistant that's always running. The MFA doesn't need to be scheduled, and the system resources that are consumed by the MFA can be throttled. You can configure the Managed Folder Assistant to process all mailboxes on a Mailbox server within a certain time period that's known as a *work cycle*. By default, the work cycle for the MFA is one day (all mailboxes on the server are processed by the MFA every day).

You can also force the MFA to immediately process a specified mailbox.

## What do you need to know before you begin?

- You can only use PowerShell to perform this procedure. To learn how to open the Exchange Management Shell in your on-premises Exchange organization, see [Open the Exchange Management Shell](/en-us/powershell/exchange/open-the-exchange-management-shell).
- Although the *ManagedFolderAssistantSchedule* parameter is available in Exchange Server, it doesn't work on Exchange 2016 or Exchange 2019 servers. It's only used for coexistence with previous versions of Exchange.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Messaging records management" entry in the [Messaging policy and compliance permissions in Exchange Server](../../permissions/feature-permissions/policy-and-compliance-permissions) topic.

## Configure the Managed Folder Assistant

Configuring the interval for when the MFA processes mailboxes is a two-step process:

1. Configure the work cycle for the MFA.
2. Apply the new work cycle value for the MFA.

### Step 1: Use the Exchange Management Shell to configure the work cycle for the Managed Folder Assistant

To configure the work cycle for the MFA, use this syntax:

```PowerShell
New-SettingOverride -Name "<UniqueOverrideName>" -Component TimeBasedAssistants -Section ELCAssistant -Parameters @("WorkCycle=<Timespan>") -Reason "<DescriptiveReason>" [-Server <ServerName>]
```

**Notes:**

- To specify a *&lt;TimeSpan&gt;* value, use the syntax `d.hh:mm:ss`, where *d* = days, *hh* = hours, *mm* = minutes, and *ss* = seconds.
- To configure the same work cycle for the MFA on all Exchange 2016 and Exchange 2019 Mailbox servers in the Active Directory forest, don't use the *Server* parameter.
- To configure the work cycle for the MFA on a specific Exchange 2016 and Exchange 2019 Mailbox server, use the *Server* parameter and the name (not the fully qualified domain name or FQDN) of the server. This method is useful when you need to specify different work cycle values for the MFA on different Exchange servers.

This example configures the work cycle for the MFA to two days (the MFA processes mailboxes every two days). Because we aren't using the *Server* parameter, the setting is applied to all Exchange 2016 and Exchange 2019 Mailbox servers in the organization.

- **Setting override name**: "MFA WorkCycle Override" (must be unique)
- **WorkCycle**: `2.00:00:00` (2 days; note the value `2`also works)
- **Override reason**: Process mailboxes every 2 days

```PowerShell
New-SettingOverride -Name "MFA WorkCycle Override" -Component TimeBasedAssistants -Section ELCAssistant -Parameters @("WorkCycle=2.00:00:00") -Reason "Process mailboxes every 2 days"
```

This example specifies the same 2 day work cycle for the MFA, but only on the server named Mailbox01.

```PowerShell
New-SettingOverride -Name "Mailbox01 MFA WorkCycle Override" -Component TimeBasedAssistants -Section ELCAssistant -Parameters @("WorkCycle=2.00:00:00") -Reason "Process mailboxes every 2 days" -Server Mailbox01
```

### Step 2: Use the Exchange Management Shell to apply the new the work cycle value for the Managed Folder Assistant

To apply the new the work cycle value for the MFA, use this syntax:

```PowerShell
Get-ExchangeDiagnosticInfo -Process Microsoft.Exchange.Directory.TopologyService -Component VariantConfiguration -Argument Refresh [-Server <ServerName>]
```

**Notes:**

- If you didn't use the *Server* parameter in Step 1, don't use it here. If you used the *Server* parameter in Step 1, use the same server name here.
- If you delete the custom work cycle value for the MFA by using the **Remove-SettingOverride** cmdlet, you still need to run this command to change the work cycle back to the default value of one day.

This example applies the new work cycle value for the MFA on all Exchange 2016 and Exchange 2019 Mailbox servers in the organization.

```PowerShell
Get-ExchangeDiagnosticInfo -Process Microsoft.Exchange.Directory.TopologyService -Component VariantConfiguration -Argument Refresh
```

This example applies the new work cycle value for the MFA on the server named Mailbox01.

```PowerShell
Get-ExchangeDiagnosticInfo -Process Microsoft.Exchange.Directory.TopologyService -Component VariantConfiguration -Argument Refresh -Server Mailbox01
```

### How do you know this worked?

To verify that you've successfully configured the work cycle for the Managed Folder Assistant on one or more servers, replace *&lt;ServerName&gt;* with the name of the server (not the FQDN), and run the following command to verify the value of the **WorkCycle** property:

```PowerShell
[xml]$diag=Get-ExchangeDiagnosticInfo -Server <ServerName> -Process MSExchangeMailboxAssistants -Component VariantConfiguration -Argument "Config,Component=TimeBasedAssistants"
$diag.Diagnostics.Components.VariantConfiguration.Configuration.TimeBasedAssistants.ElcAssistant
```

## Use the Exchange Management Shell to start the Managed Folder Assistant on a specific mailbox

To trigger the MFA to immediately process a mailbox, use this syntax:

```PowerShell
Start-ManagedFolderAssistant -Identity <MailboxIdentity>
```

This example triggers the Managed Folder Assistant to immediately process Morris Cornejo's mailbox.

```PowerShell
Start-ManagedFolderAssistant -Identity morris.cornejo@contoso.com
```

For detailed syntax and parameter information, see [Start-ManagedFolderAssistant](/en-us/powershell/module/exchangepowershell/start-managedfolderassistant).
