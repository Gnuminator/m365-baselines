---
source: https://learn.microsoft.com/exchange/management/health/troubleshooting-dataprotection-health-set
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "kVMXSHTQ6hATygdD+X5ZeTJiGN4="
last_modified: Thu, 10 Dec 2026 01:10:35 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/health/troubleshooting-dataprotection-health-set
sha256: 3f1ba33fded81405da9f0658755742d5fc2fe326b2be4c234a8f2ba38bcc92c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting DataProtection Health Set

***Applies to:** Exchange Server 2013*

The DataProtection Health set monitors the redundancy of databases in a database availability group (DAG).

If you receive an alert that specifies that DataProtection is unhealthy, this indicates an issue that may affect the replication or cluster components, and that can prevent access to the Exchange databases.

## Explanation

The DataProtection Health service is monitored by using the following probes and monitors.

| Probe | Health Set | Dependencies | Associated Monitors |
| --- | --- | --- | --- |
| ClusterEndpointProbe | DataProtection | Active Directory | ClusterEndpointMonitor |
| ClusterGroupProbe | DataProtection | Active Directory | ClusterGroupMonitor |
| ClusterNetworkProbe | DataProtection | Active Directory | ClusterNetworkMonitor |
| ClusterServiceCrashProbe | DataProtection | Active Directory | ClusterServiceCrashMonitor |
| ServerOneCopyProbe | DataProtection | Active Director | ServerOneCopyMonitor |
| ServerOneCopyInternalMonitorProbe | DataProtection | Active Directory | ServerOneCopyInternalMonitorMonitor |
| ServiceHealthMSExchangeReplEndpointProbe | DataProtection | Active Directory | ServiceHealthMSExchangeReplEndpointMonitor |
| ServiceHealthMSExchangeReplCrashProbe | DataProtection | Active Directory | ServiceHealthMSExchangeReplCrashMonitor |
| ServerSiteFailureProbe | DataProtection | Active Directory | ServerSiteFailureMonitor |
| StorageApparentControllerIssuesProbe | DataProtection | Active Directory | StorageApparentControllerIssuesMonitor |
| DatabaseHealthTooManyMountedDatabaseProbe | DataProtection | Active Directory | DatabaseHealthTooManyMountedDatabaseMonitor |

For more information about probes and monitors, see [Server health and performance](../../server-health-and-performance-exchange-2013-help).

## User Action

It's possible that the service recovered after it issued the alert. Therefore, when you receive an alert that specifies that the health set is unhealthy, first verify that the issue still exists. If the issue does exist, perform the appropriate recovery actions outlined in the following sections.

## Verifying the issue still exists

1. Identify the health set name and the server name in the alert.
2. The message details provide information about the exact cause of the alert. In most cases, the message details provide sufficient troubleshooting information to identify the root cause. If the message details are not clear, do the following:

    1. Open the Exchange Management Shell, and then run the following command to retrieve the details of the health set that issued the alert:

        ```powershell
        Get-ServerHealth <server name> | ?{$_.HealthSetName -eq "<health set name>"}
        ```

        For example, to retrieve the Autodiscover.Protocol health set details about server1.contoso.com, run the following command:

        ```powershell
        Get-ServerHealth server1.contoso.com | ?{$_.HealthSetName -eq "Autodiscover.Protocol"}
        ```

        Review the command output to determine which monitor reported the error. The **AlertValue** value for the monitor that issued the alert will be `Unhealthy`.
    2. Identify the probe that the monitor is based on. Note that most probes share the same name prefix. By using the previous example, search for "**ClusterNetwork\***":

        ```powershell
        Get-MonitoringItemIdentity -Identity DataProtection -Server server1.contoso.com | ?{$_.Name -like "ClusterNet ItemType work*"}
        ```

        The returned results should resemble the following.

        | ItemType | HealthSetName | Name | TargetResource |
        | --- | --- | --- | --- |
        | `Probe` | `DataProtection` | `ClusterNetworkProbe` | `MSExchangeRepl` |
    3. Rerun the associated probe for the monitor that's in an unhealthy state. Refer to the table in the Explanation section to find the associated probe. To do this, run the following command:

        ```powershell
        Invoke-MonitoringProbe <health set name>\<probe name> -Server <server name> | Format-List
        ```

        For example, assume that the failing monitor is **AutodiscoverSelfTestMonitor**. The probe associated with that monitor is **AutodiscoverSelfTestProbe**. To run that probe on server1.contoso.com, run the following command:

        ```powershell
        Invoke-MonitoringProbe Autodiscover.Protocol\AutodiscoverSelfTestProbe -Server server1.contoso.com | Format-List
        ```
    4. In the command output, review the **Result** value of the probe. If the value is **Succeeded**, the issue was a transient error, and it no longer exists. Otherwise, refer to the recovery steps outlined in the following sections.

## Troubleshooting steps

When you receive an alert from a health set, the email message contains the following information:

- Name of the server that sent the alert
- Time and date when the alert occurred
- Authentication mechanism that was used, and credential information
- Full exception trace of the last error, including diagnostic data and specific HTTP header information

    You can use the information in the full exception trace to help troubleshoot the issue. The exception generated by the probe contains a failure Reason that describes why the probe failed.

For most issues that occur in high availability environments, you can run the **Test-ReplicationHealth** cmdlet to help troubleshoot the cluster/networking/ActiveManager/services. Other HealthSet/Components will have different Test-\* cmdlets.

For example:

```powershell
Test-ReplicationHealth <ServerName>
```

The returned results will resemble the following table:

| Server | Check | Result |
| --- | --- | --- |
| *&lt;ServerName&gt;* | `ClusterService` | `Passed` |
| *&lt;ServerName&gt;* | `ReplayService` | `Passed` |
| *&lt;ServerName&gt;* | `ActiveManager` | `Passed` |
| *&lt;ServerName&gt;* | `TasksRpcListener` | `Passed` |
| *&lt;ServerName&gt;* | `TcpListener` | `Passed` |
| *&lt;ServerName&gt;* | `ServerLocatorService` | `Passed` |
| *&lt;ServerName&gt;* | `DagMembersUp` | `Passed` |
| *&lt;ServerName&gt;* | `ClusterNetwork` | `Passed` |
| *&lt;ServerName&gt;* | `QuorumGroup` | `Passed` |
| *&lt;ServerName&gt;* | `FileShareQuorum` | `Passed` |
| *&lt;ServerName&gt;* | `DatabaseRedundancyCheck` | `Passed` |
| *&lt;ServerName&gt;* | `DatabaseAvailabilityCheck` | `Passed` |
| *&lt;ServerName&gt;* | `DBCopySuspended` | `Passed` |
| *&lt;ServerName&gt;* | `DBCopyFailed` | Passed |
| *&lt;ServerName&gt;* | `DBInitializing` | `Passed` |
| *&lt;ServerName&gt;* | `DBDisconnected` | `Passed` |
| *&lt;ServerName&gt;* | `DBLogCopyKeepingUp` | `Passed` |
| *&lt;ServerName&gt;* | `DBLogReplayKeepingUp` | `Passed` |

If all components display **Passed** in the **Result** column, try to rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.

If the issue still exists, restart the server. After the server restarts, rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.

If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## For More Information

[What's new in Exchange 2013](../../what-s-new-in-exchange-2013-exchange-2013-help)

[Exchange PowerShell](/en-us/powershell/exchange/)
