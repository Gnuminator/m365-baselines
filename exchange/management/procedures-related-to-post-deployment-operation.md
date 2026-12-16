---
source: https://learn.microsoft.com/exchange/management/procedures-related-to-post-deployment-operation
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "oH1nPQdso4rqIw+87OSSgLch70w="
last_modified: Thu, 10 Dec 2026 01:10:43 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/procedures-related-to-post-deployment-operation
sha256: d7fff862bad4c756c8a4614087139a54059de93eddb32c1a00df86bf63fb7870
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Procedures related to post-deployment operation

***Applies to:** Exchange Server 2013*

This article contains the procedures that you can use as a reference when managing the Exchange Server 2013 Management Pack. For procedures related to deployment, see [Procedures related to deployment](procedures-related-to-deployment).

## View Exchange 2013 Management Pack monitors

For each Exchange server, only the monitors that are applicable to the roles installed are enabled. For a complete list of the monitors available in Exchange Server 2013 Management Pack, see [Appendix A: Exchange health sets](appendix-a-exchange-health-sets). Follow the steps in this article to see the monitors currently enabled on an Exchange server.

Your user account needs to be a member of the Operations Manager Administrators role to perform this procedure.

1. Sign in your System Center Operations Manager server and open the System Center Operations Manager console.
2. In the Operations Console, select **Monitoring**.
3. Expand **Microsoft Exchange Server 2013**, and then select **Server Health**.
4. Right select on one of the Exchange servers listed and select **Open**, **Health Explorer**.
5. By default, the view is scoped to unhealthy child monitors. Select on **Filter Monitors** to clear the filter.
6. Expand **Entity Health** to view the following four key dependency monitors for Exchange Server 2013:

    - Customer Touch Points
    - Key Dependencies
    - Server Resources
    - Service Components
7. Expand any of these monitors to view a list of the monitors that apply to that Exchange Server.

## Create overrides

Exchange Server 2013 management pack is designed to be simple to deploy and use. It's engineered to scale with your environment, and in most cases no other configuration changes are required once you import it. However, if you see alerts that aren't valuable to you, you can configure overrides to turn off these specific alerts. Use these overrides only if you're experiencing specific problems.

## Enable or disable monitors

Depending on your needs, you might want to disable or enable specific alerts within the System Center Operations Manager console or entire health sets using the Shell. The following sections provide examples of both approaches.

## Enable or disable an alert using System Center Operations Manager console

Let's say you see an alert in the **Active Alerts** for the Store health set on a server named `Server1` and this server doesn't currently have any databases with active mailboxes on it. In this case, you might not want to get alerted for the Store health set on this server. You can still see the health of `Server1` in the System Center Operations Manager console, but you aren't alerted for the Store health set.

To disable this alert in the System Center Operations Manager console:

1. Right select on the alert, and then select **Overrides** &gt; **Disable the Monitor** &gt; **For the object: Server1 - Store**.
2. In the **Override Properties** window, clear the checkbox for the **Parameter Name** **Enabled**.
3. Select a destination management pack to store the override, and select **OK**.

![Disabling an alert in SCOM console.](../exchangeserver2013/management/images/dn198286.1c4f15b5-4978-4442-b26b-cc65ba577c9c%28exchg.150%29.png)

## Enable or disable a health set using the Shell

Let's say that you don't use the POP3 feature in your organization. You might want to disable monitoring support for that feature on your mailbox servers in your organization. You can do so using the following steps:

1. Start the Exchange Management Shell
2. First, you need to determine the list of monitors associated with the POP3 service on a Mailbox server. The list in [Appendix A: Exchange health sets](appendix-a-exchange-health-sets) shows that the health set associated with POP3 service on a mailbox server is `POP.Protocol`. You need to run the [Get-MonitoringItemIdentity](/en-us/powershell/module/exchangepowershell/Get-MonitoringItemIdentity) cmdlet to get a list of all monitors associated with the `POP.Protocol` health set. The following command returns all monitoring items for `POP.Protocol` health set and stores them in the temporary variable `$POPMonitoringItems`.

    The command uses a Mailbox server to get this list as the `POP.Protocol` health set isn't present on a server that doesn't have the Mailbox role installed.

    ```powershell
    $POPMonitoringItems = Get-MonitoringItemIdentity -Identity POP.Protocol -Server Mailbox1
    ```
3. The `$POPMonitoringItems` contains all monitoring items, which includes probes, monitors and responders. Separate the monitors and store them in the temporary variable `$POPMonitors`by running the following command:

    ```powershell
    $POPMonitors = $POPMonitoringItems | Where {$_.ItemType -eq "Monitor"}
    ```
4. For each of the monitors for `POP.Protocol`, you need to create a global override using the **Add-GlobalMonitoringOverride** cmdlet. Instead of creating them one by one, you can just each monitor in the `$POPMonitors` variable to the **Add-GlobalMonitoringOverride** cmdlet by running the following command:

    ```powershell
    $POPMonitors | Where {Add-GlobalMonitoringOverride -Item Monitor -Identity $($_.HealthSetName+"\"+$_.Name) -PropertyName Enabled -PropertyValue 0 -Duration 60
    ```
5. To verify that you correctly created the global overrides, run the following command:

    ```powershell
    Get-GlobalMonitoringOverride | Where {$_.Identity -like "*POP.Protocol*"} | Format-Table Identity, ItemType, PropertyName, PropertyValue
    ```

## Modify monitoring thresholds

You also might need to modify specific thresholds for various monitor properties. For example, assume that your organization doesn't have a large internal message volume. By default, Exchange raises an alert if the internal aggregate delivery queue exceeds 250 messages for high priority messages and 500 for low priority messages. Let's assume that these thresholds are high enough that you don't get notified soon enough that there is a problem. You determine that if these queues exceed 50 and 150 messages respectively you need to get notified. You can change the corresponding thresholds by following the steps below:

1. Start the Exchange Management Shell.
2. The delivery queues are monitored by the HubTransport health set. First, you need to get the list of monitors associated with this health set that are responsible for internal delivery queues.

    ```powershell
    Get-MonitoringItemIdentity -Identity HubTransport -Server Mailbox1 | Where {$_.Name -like "*InternalAggregateDeliveryQueue*" -and $_.ItemType -eq "Monitor"} | Format-Table Name
    ```
3. There are two monitors for internal aggregate delivery queues: InternalAggregateDeliveryQueueLengthLowPriorityMonitor and InternalAggregateDeliveryQueueLengthHighPriorityMonitor. You then add global overrides for each monitor using the following commands:

    ```powershell
    Add-GlobalMonitoringOverride -Item Monitor -Identity HubTransport\InternalAggregateDeliveryQueueLengthLowPriorityMonitor -PropertyName MonitoringThreshold -PropertyValue 150 -Duration 60

    Add-GlobalMonitoringOverride -Item Monitor -Identity HubTransport\InternalAggregateDeliveryQueueLengthHighPriorityMonitor -PropertyName MonitoringThreshold -PropertyValue 50 -Duration 60
    ```
4. To verify that you correctly created the global overrides, run the following command:

    ```powershell
    Get-GlobalMonitoringOverride | Where {$_.Identity -like "*HubTransport*"} | Format-Table Identity, ItemType, PropertyName, PropertyValue
    ```

## Cmdlet reference for monitoring overrides

For more information about the cmdlets you can use to configure monitoring overrides, see the following articles:

- [Add-GlobalMonitoringOverride](/en-us/powershell/module/exchangepowershell/Add-GlobalMonitoringOverride)
- [Get-GlobalMonitoringOverride](/en-us/powershell/module/exchangepowershell/Get-GlobalMonitoringOverride)
- [Remove-GlobalMonitoringOverride](/en-us/powershell/module/exchangepowershell/Remove-GlobalMonitoringOverride)
- [Add-ServerMonitoringOverride](/en-us/powershell/module/exchangepowershell/Add-ServerMonitoringOverride)
- [Get-ServerMonitoringOverride](/en-us/powershell/module/exchangepowershell/Get-ServerMonitoringOverride)
- [Get-MonitoringItemIdentity](/en-us/powershell/module/exchangepowershell/get-monitoringitemidentity)
