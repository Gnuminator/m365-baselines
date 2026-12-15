---
source: https://learn.microsoft.com/entra/identity/domain-services/fleet-metrics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GbIK6ovmAtR180JmHYq1QFC5de0="
last_modified: Sat, 05 Dec 2026 09:53:30 GMT
learn_updated_at: 2026-02-19T06:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/domain-services/fleet-metrics
sha256: c28482558ebda64eaf6b9c4d05556d8c9b00ba95bcb0a9aa168f9c45246aa21c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check fleet metrics of Microsoft Entra Domain Services - Microsoft Entra ID

Administrators can use Azure Monitor Metrics to configure a scope for Microsoft Entra Domain Services and gain insights into how the service is performing. You can access Domain Services metrics from two places:

- In Azure Monitor Metrics, select **New chart** &gt; **Select a scope** and select the Domain Services instance:

    ![Screenshot of how to select Domain Services for fleet metrics.](media/fleet-metrics/select.png)
- In Domain Services, under **Monitoring**, select **Metrics**:

    ![Screenshot of how to select Domain Services as scope in Azure Monitor Metrics.](media/fleet-metrics/metrics-scope.png)

    The following screenshot shows how to select combined metrics for Total Processor Time and LDAP searches:

    ![Screenshot of combined metrics in Azure Monitor Metrics.](media/fleet-metrics/combined-metrics.png)

    You can also view metrics for a fleet of Domain Services instances:

    ![Screenshot of how to select a Domain Services instance as the scope for fleet metrics.](media/fleet-metrics/metrics-instance.png)

    The following screenshot shows combined metrics for Total Processor Time, DNS Queries, and LDAP searches by role instance:

    ![Screenshot of combined metrics for a Domain Services instance.](media/fleet-metrics/combined-metrics-instance.png)

## Metrics definitions and descriptions

You can select a metric for more details about the data collection.

![Screenshot of fleet metric descriptions.](media/fleet-metrics/descriptions.png)

The following table describes the metrics that are available for Domain Services.

| Metric | Description |
| --- | --- |
| DNS - Total Query Received/sec | The average number of queries received by DNS server in each second. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| Total Response Sent/sec | The average number of responses sent by DNS server in each second. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| NTDS - LDAP Successful Binds/sec | The number of LDAP successful binds per second for the NTDS object. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| % Committed Bytes In Use | The ratio of Memory\\Committed Bytes to the Memory\\Commit Limit. Committed memory is the physical memory in use for which space has been reserved in the paging file should it need to be written to disk. The commit limit is determined by the size of the paging file. If the paging file is enlarged, the commit limit increases, and the ratio is reduced. This counter displays the current percentage value only; it isn't an average. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| Total Processor Time | The percentage of elapsed time that the processor spends to execute a non-Idle thread. It's calculated by measuring the percentage of time that the processor spends executing the idle thread and then subtracting that value from 100%. (Each processor has an idle thread that consumes cycles when no other threads are ready to run). This counter is the primary indicator of processor activity, and displays the average percentage of busy time observed during the sample interval. It should be noted that the accounting calculation of whether the processor is idle is performed at an internal sampling interval of the system clock (10 ms). On today's fast processors, % Processor Time can therefore underestimate the processor utilization as the processor may be spending much time servicing threads between the system clock sampling interval. Workload-based timer applications are one type application that is more likely to be measured inaccurately because timers are signaled just after the sample is taken. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| Kerberos Authentications | The number of times that clients use a ticket to authenticate to this computer per second. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| NTLM Authentications | The number of NTLM authentications processed per second for the Active Directory on this domain controller or for local accounts on this member server. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| % Processor Time (dns) | The percentage of elapsed time that all of dns process threads used the processor to execute instructions. An instruction is the basic unit of execution in a computer, a thread is the object that executes instructions, and a process is the object created when a program is run. Code executed to handle some hardware interrupts and trap conditions are included in this count. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| % Processor Time (lsass) | The percentage of elapsed time that all of lsass process threads used the processor to execute instructions. An instruction is the basic unit of execution in a computer, a thread is the object that executes instructions, and a process is the object created when a program is run. Code executed to handle some hardware interrupts and trap conditions are included in this count. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |
| NTDS - LDAP Searches/sec | The average number of searches per second for the NTDS object. The performance counter data from the domain controller backs it, and you can filter or split it by role instance. |

## Azure Monitor alert

You can configure metric alerts for Domain Services to be notified of possible problems. Metric alerts are one type of alert for Azure Monitor. For more information about other types of alerts, see [What are Azure Monitor Alerts?](/en-us/azure/azure-monitor/alerts/alerts-overview).

To view and manage Azure Monitor alert, a user needs to be assigned [Azure Monitor roles](/en-us/azure/azure-monitor/roles-permissions-security).

In Azure Monitor or Domain Services Metrics, select **New alert** and configure a Domain Services instance as the scope. Then choose the metrics you want to measure from the list of available signals:

![Screenshot of available alerts.](media/fleet-metrics/available-alerts.png)

The following screenshot shows how to define a metric alert with a threshold for **Total Processor Time**:

![Screenshot of defining a threshold.](media/fleet-metrics/define.png)

You can also configure an alert notification, which can be email, SMS, or voice call:

![Screenshot of how to configure an alert notification.](media/fleet-metrics/configure-alert.png)

The following screenshot shows a metrics alert triggered for **Total Processor Time**:

![Screenshot of alert trigger.](media/fleet-metrics/trigger.png)

In this case, an email notification is sent after an alert activation:

![Screenshot of alert trigger details.](media/fleet-metrics/trigger-details.png)

Another email notification is sent after deactivation of the alert:

![Screenshot of alert resolution.](media/fleet-metrics/resolution.png)

## Select multiple resources

You can upvote to enable multiple resource selection to correlate data between resource types.

![Screenshot of feature upvote.](media/fleet-metrics/upvote.png)
