---
source: https://learn.microsoft.com/exchange/management/health/troubleshooting-rps-proxy-health-set
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "apiNg2bZubqD3gGmXnw1vJl9CHk="
last_modified: Thu, 10 Dec 2026 01:10:41 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/health/troubleshooting-rps-proxy-health-set
sha256: 419ac28261ed7d7f4e51ef5c72b89e40657063c9f7e5dedfbfc82fe4b2e676f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting RPS.Proxy Health Set

***Applies to:** Exchange Server 2013*

The `RPS.Proxy` health set monitors the overall health of the Remote PowerShell service.

If you receive an alert specifying that the `RPS.Proxy` is unhealthy, this alert indicates an issue that might prevent you from using Remote PowerShell to access Exchange.

## Explanation

The RPS service is monitored using the following probes and monitors:

| Probe | Health Set | Dependencies | Associated Monitors |
| --- | --- | --- | --- |
| `RPSProxyTestProbe` | `RPS.Proxy` | Active Directory | RPSProxyTestMonitor |

For more information about probes and monitors, see [Server health and performance](../../server-health-and-performance-exchange-2013-help).

## Common issues

When this probe fails, there can be multiple reasons for the problem. Some of the more common issues include:

- The application pool that's hosted on the monitored CAS server isn't working properly.
- The monitoring account credentials are incorrect.
- The Domain Controllers are not responding.

## User Action

It's possible that the service was able to recover after issuing the alert. When an alert specifies that the health set is unhealthy, the first thing you should do is to verify that the issue still exists. If it does, perform the appropriate recovery actions outlined in the following sections.

## Verifying the issue still exists

1. Identify the health set name and the server name in the alert.
2. The message details provide information about what exactly caused the alert to be raised. In most cases, the message details would provide sufficient troubleshooting information to identify the root cause. If the message details are not clear, do the following steps:

    1. Open Exchange Management Shell and run the following command to retrieve the details of the health set that issued the alert:

        ```powershell
        Get-ServerHealth <server name> | ?{$_.HealthSetName -eq "<health set name>"}
        ```

        For example, to retrieve the `RPS.Proxy` health set details on server1.contoso.com run the following command:

        ```powershell
        Get-ServerHealth server1.contoso.com | ?{$_.HealthSetName -eq "RPS.Proxy"}
        ```
    2. Review the command output and determine the monitor that reported the error. The **AlertValue** for the monitor that issued the alert will read `Unhealthy`.
    3. Rerun the associated probe for the monitor that's in unhealthy state. Refer to the table in the Explanation section to find the associated probe. To do so, run the following command:

        ```powershell
        Invoke-MonitoringProbe <health set name>\<probe name> -Server <server name> | Format-List
        ```

        For example, let's assume that the failing monitor was **RPSProxyTestMonitor**. The probe associated with that monitor is **RPSProxyTestProbe**. To run that probe on server server1.contoso.com, run the following command:

        ```powershell
        Invoke-MonitoringProbe RPS.Proxy\RPSProxyTestProbe -Server server1.contoso.com | Format-List
        ```
    4. In the command output, review the **Result** of the probe. If the value is **Succeeded**, then the issue was a transient error and no longer exists. Otherwise refer to the recovery steps outlined in the following sections.

## RPSProxyTestMonitor Recovery Actions

When receiving an alert from a health set, the email will contain the following information:

- The name of the CAS server that sent the alert.
- Full exception trace including error messages, diagnostic data and specific HTTP header information. The information in the full exception trace can be used to help troubleshoot the issue.
- The time and date when the issue occurred.

To help troubleshoot this issue, perform the following steps:

1. Review the protocol logs on CAS servers. Protocol logs are located in the **%ExchangeInstallPath%Logging\HttpProxy\*&lt;protocol&gt;*** folder on the CAS server.
2. Create a test user account, and then logon to the CAS server by using the test user account. For example `https://<servername>/owa`.
3. Start IIS Manager and connect to the server that's reporting the issue and verify that the `MSExchangePowerShellFrontEndAppPool` is running on CAS server.
4. Click on **Application Pools**, and then recycle the **MSExchangePowerShellFrontEndAppPool** application pool by running the following command:

    ```DOS
    %SystemRoot%\System32\inetsrv\Appcmd recycle MSExchangePowerShellFrontEndAppPool
    ```
5. Rerun the associated probe as shown in step 2.c. in the Verifying the issue still exists section.
6. If the issue still exists, recycle the IIS service using the IISReset utility.
7. Rerun the associated probe as shown in step 2.c. in the Verifying the issue still exists section.
8. If the issue still exists, restart the server.
9. After the server restarts, rerun the associated probe as shown in step 2.c. in the Verifying the issue still exists section.
10. If the probe continues to fail, you may need assistance in resolving this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## For More Information

[What's new in Exchange 2013](../../what-s-new-in-exchange-2013-exchange-2013-help)

[Exchange PowerShell](/en-us/powershell/exchange/)
