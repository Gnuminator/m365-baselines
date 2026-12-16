---
source: https://learn.microsoft.com/exchange/management/health/troubleshooting-autodiscover-proxy-health-set
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bfakedXHx1yiTHJcLWvYxkVrIDQ="
last_modified: Thu, 10 Dec 2026 01:10:34 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/health/troubleshooting-autodiscover-proxy-health-set
sha256: c639fa1aac585e4c53016731de71ff234f45b778f2066b8784f06870716d4321
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting Autodiscover.Proxy Health Set

***Applies to:** Exchange Server 2013*

The Autodiscover.Proxy health set monitors the availability of the Autodiscover proxy infrastructure on the Client Access server (CAS). The Autodiscover.Proxy health set is closely related to the following health set:

[Troubleshooting ClientAccess.Proxy Health Set](troubleshooting-clientaccess-proxy-health-set)

If you receive an alert that specifies that the Autodiscover.Proxy is unhealthy, this indicates an issue that might prevent your users from discovering their mailboxes by using the Exchange Autodiscover process.

## Explanation

The Autodiscover service is monitored by using the following probes and monitors.

| Probe | Health Set | Dependencies | Associated Monitors |
| --- | --- | --- | --- |
| AutoDiscoverProxyTestProbe | Autodiscover.Proxy | Active Directory | AutodiscoverProxyTestMonitor |

For more information about probes and monitors, see [Server health and performance](../../server-health-and-performance-exchange-2013-help).

## Common issues

This probe can fail for any of the following common reasons:

- The application pool that's hosted on the monitored CAS is not working correctly.
- The monitoring account credentials are incorrect.
- The Domain Controllers are not responding.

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
    2. Review the command output to determine which monitor reported the error. The **AlertValue** value for the monitor that issued the alert will be `Unhealthy`.
    3. Rerun the associated probe for the monitor that's in an unhealthy state. Refer to the table in the Explanation section to find the associated probe. To do this, run the following command:

        ```powershell
        Invoke-MonitoringProbe <health set name>\<probe name> -Server <server name> | Format-List
        ```

        For example, assume that the failing monitor is **AutodiscoverSelfTestMonitor**. The probe associated with that monitor is **AutodiscoverSelfTestProbe**. To run that probe on server1.contoso.com, run the following command:

        ```powershell
        Invoke-MonitoringProbe Autodiscover.Protocol\AutodiscoverSelfTestProbe -Server server1.contoso.com | Format-List
        ```
    4. In the command output, review the **Result** value of the probe. If the value is **Succeeded**, the issue was a transient error, and it no longer exists. Otherwise, refer to the recovery steps outlined in the following sections.

## AutodiscoverProxyTestMonitor Recovery Actions

When you receive an alert from a health set, the email message contains the following information:

- Name of the CAS that sent the alert
- Full exception trace of the last error, including diagnostic data and specific HTTP header information

    You can use the information in the full exception trace to help troubleshoot the issue.
- Time and date when the issue occurred

To troubleshoot this issue, follow these steps:

1. Review the protocol logs on the CAS. Protocol logs are located in the **%ExchangeInstallPath%Logging\HttpProxy\\_&lt;protocol&gt;\_** folder on the CAS.
2. Create a test user account, and then log on to the CAS by using the test user account. For example, log on by using: `https://<servername\>/owa`.
3. Start IIS Manager, and then connect to the server that's reporting the issue. Verify that the MSExchangeAutodiscoverAppPool is running on CAS.
4. Click **Application Pools**, and then recycle the **MSExchangeAutoDiscoverAppPool** application pool by running the following command:

    ```DOS
    %SystemRoot%\System32\inetsrv\Appcmd recycle MSExchangeAutoDiscoverAppPool
    ```
5. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
6. If the issue still exists, recycle the IIS service by using the IISReset utility.
7. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
8. If the issue still exists, restart the server.
9. After the server restarts, rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
10. If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## For More Information

[What's new in Exchange 2013](../../what-s-new-in-exchange-2013-exchange-2013-help)

[Autodiscover service](../../autodiscover-service-for-exchange-2013)
