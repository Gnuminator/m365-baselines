---
source: https://learn.microsoft.com/exchange/management/health/troubleshooting-imap-health-set
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wxDArv3qvwttqi0LKs+4kDQnI/w="
last_modified: Thu, 10 Dec 2026 01:10:37 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/health/troubleshooting-imap-health-set
sha256: b25408e5650a6093ecee5317e79ca72b331db673a24fb7d813e5292abf9bec87
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting IMAP Health Set

***Applies to:** Exchange Server 2013*

The IMAP health set monitors the availability of the IMAP4 proxy infrastructure on the Client Access server (CAS). The IMAP health set is closely related to the following health sets:

[Troubleshooting IMAP.Protocol Health Set](troubleshooting-imap-protocol-health-set)

[Troubleshooting IMAP.Proxy Health Set](troubleshooting-imap-proxy-health-set)

If you receive an alert that specifies that IMAP is unhealthy, this alert indicates an issue that may prevent your users from accessing their mailboxes by using IMAP.

## Explanation

The IMAP4 service is monitored by using the following probes and monitors.

| Probe | Health Set | Dependencies | Associated Monitors |
| --- | --- | --- | --- |
| ImapCTPProbe | IMAP | Active Directory  Authentication  Mailbox Server Authentication  High Availability  Networking | ImapCTPMonitor (IMAP health set) |
| ImapProxyTestProbe | IMAP.Proxy | Active Directory  Authentication | ImapProxyTestMonitor(IMAP.Proxy health set) |
| ImapDeepTestProbe | IMAP.Protocol | Active Directory  Authentication  Information Store  High Availability | IMAP.Protocol (IMAP.Protocol health set) |
| ImapSelfTestProbe | IMAP.Protocol | Active Directory  Authentication | IMAP.Protocol (IMAP.Protocol health set)  AverageCommandProcessingTimeGt60sMonitor (IMAP health set) |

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

        For example, to retrieve the IMAP health set details about server1.contoso.com, run the following command:

        ```powershell
        Get-ServerHealth server1.contoso.com | ?{$_.HealthSetName -like "IMAP*"}
        ```
    2. Review the command output to determine which monitor reported the error. The **AlertValue** value for the monitor that issued the alert will be `Unhealthy`.
    3. Rerun the associated probe for the monitor that is in an unhealthy state. Refer to the table in the Explanation section to find the associated probe. To do this, run the following command:

        ```powershell
        Invoke-MonitoringProbe <health set name>\<probe name> -Server <server name> | Format-List
        ```

        For example, assume that the failing monitor is **ImapCTPMonitor**. The probe associated with that monitor is **ImapCTPProbe**. To run that probe on server1.contoso.com, run the following command:

        ```powershell
        Invoke-MonitoringProbe IMAP\ImapCTPProbe -Server server1.contoso.com | Format-List
        ```
    4. In the command output, review the **Result** value of the probe. If the value is **Succeeded**, the issue was a transient error, and it no longer exists. Otherwise, refer to the recovery steps outlined in the following sections.

## ImapTestDeepMonitor and ImapSelfTestMonitor Recovery Actions

1. Restart the Exchange IMAP4 service on the back-end server. For more information about how to stop and start the IMAP4 service, see [Start and stop the IMAP4 services](../../start-and-stop-the-imap4-services-exchange-2013-help).
2. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
3. If the issue still exists, you must failover the databases hosted on the mailbox server by using the following command:

    ```powershell
    Set-MailboxServer -Identity <ServerName> -DatabaseCopyActivationDisabledAndMoveNow $true
    ```
4. Verify that all databases have been moved off the server that's reporting the issue. To do this, run the following command:

    ```powershell
    Get-MailboxDatabaseCopyStatus -Server server1.contoso.com | Group Status
    ```

    If the command output shows no active copies on the server, restart the server.
5. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
6. If the probe succeeds, failover the databases by running the following command:

    Set-MailboxServer server1.contoso.com -DatabaseCopyActivationDisabledAndMoveNow $false
7. If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## ImapCTPMonitor Recovery Actions

This monitor alert is typically issued on CAS servers.

1. Restart the Exchange IMAP4 service on the backend server. For more information about stopping and starting the IMAP4 service, see [Start and stop the IMAP4 services](../../start-and-stop-the-imap4-services-exchange-2013-help)
2. Rerun the associated probe as shown in step 2.c. in the Verifying the issue still exists section.
3. If the issue still exists, you must turn on IMAP protocol logging to help resolve the issue. To do this, follow these steps:

    1. In Windows PowerShell, run the following command:

        ```powershell
        Set-ImapSettings -server <CAS server name> -ProtocolLoggingEnabled $true
        ```
    2. Restart the Exchange IMAP4 service on the backend server. For more information about how to stop and start the IMAP4 service, see [Start and stop the IMAP4 services](../../start-and-stop-the-imap4-services-exchange-2013-help)
    3. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
    4. Run the following command, and then determine the location of the log file. To do this, run the following command:

        ```powershell
        Get-ImapSettings -server <CAS server name>
        ```
    5. Determine the mailbox that is serving this command. The name of the mailbox server is the value for `_Mbx:` value in the error message.
    6. Run the following command:

        ```powershell
        Get-ServerHealth mailbox1.contoso.com | ?{$_.HealtSetName -like "IMAP*"}
        ```

        **Note**: In this command, replace *mailbox1.contoso.com* with the actual Mailbox server name.
    7. If any of the monitors that are listed in the command output are reported as unhealthy, you must address those monitors first. Follow the troubleshooting steps outlined in the ImapTestDeepMonitor and ImapSelfTestMonitor Recovery Actions section.
4. If the Mailbox server is reported as healthy, restart the CAS.
5. After the server restarts, rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
6. Turn off protocol logging. To do this, run the following Windows PowerShell command:

    ```powershell
    Set-ImapSettings -server <CAS server name> -ProtocolLoggingEnabled $false
    ```
7. Restart the IMAP4 service.
8. If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## ImapProxyTestMonitor recovery actions

1. Restart the IMAP4 service.
2. Rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
3. If probe is still failing, restart the CAS.
4. After the server restarts, rerun the associated probe as shown in step 2c in the Verifying the issue still exists section.
5. If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## AverageCommandProcessingTimeGt60sMonitor RequestsQueuedGt500Monitor Recovery Actions

This monitor alert is typically issued on CA and Mailbox servers.

1. Restart the Exchange IMAP4 service on the back-end server or CAS. For more information about how to stop and start the IMAP4 service, see [Start and stop the IMAP4 services](../../start-and-stop-the-imap4-services-exchange-2013-help)
2. Wait 10 minutes to see whether the monitor stays healthy. After 10 minutes, run the following command:

    ```powershell
    Get-ServerHealth server1.contoso.com | ?{$_.HealthSetName -like "IMAP*"}
    ```

    **Note**: In this command, replace *server1.contoso.com* with the actual server name.
3. Wait 10 minutes, and then run the command shown in step 2 again to see whether the monitor stays healthy.
4. If the issue still exists, you must restart the server. If the server is a CAS, just restart the server. If the server is a Mailbox server, do the following:

    1. Failover the databases that are hosted on the server. To do this, run the following command:

        ```powershell
        Set-MailboxServer server1.contoso.com -DatabaseCopyActivationDisabledAndMoveNow $true
        ```

        **Note**: In this and all subsequent code examples, replace *server1.contoso.com* with the actual server name.
    2. Verify that all databases have been moved off the server that is reporting the issue. To do this, run the following command:

        ```powershell
        Get-MailboxDatabaseCopyStatus -Server server1.contoso.com | Group Status
        ```

        If the command output shows no active copies on the server, restart the server.
5. After the server restarts, wait 10 minutes, and then run the command shown in step 2 again to see whether the monitor stays healthy.
6. If the monitor stays healthy, and if this is a Mailbox server, failover the databases by running the following command:

    ```powershell
    Set-MailboxServer server1.contoso.com -DatabaseCopyActivationDisabledAndMoveNow $false
    ```
7. If the probe continues to fail, you may need assistance to resolve this issue. Contact a Microsoft Support professional to resolve this issue. To contact a Microsoft Support professional, visit [Support for business](https://support.microsoft.com/supportforbusiness/productselection) and then select **Servers** &gt; **Exchange Server**. Because your organization may have a specific procedure for directly contacting Microsoft Product Support Services, be sure to review your organization's guidelines first.

## For More Information

[POP3 and IMAP4](../../pop3-and-imap4-in-exchange-server-2013-exchange-2013-help)

[Enable IMAP4 in Exchange 2013](../../enable-imap4-in-exchange-2013-exchange-2013-help)

[Test-ImapConnectivity](/en-us/powershell/module/exchangepowershell/Test-ImapConnectivity)
