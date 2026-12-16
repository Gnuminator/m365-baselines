---
source: https://learn.microsoft.com/exchange/management/health/troubleshooting-fips-health-set
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "iBW2Ys6Ce+ggcYVGITHOuIW9j0k="
last_modified: Thu, 10 Dec 2026 01:10:36 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/health/troubleshooting-fips-health-set
sha256: d0fbff85d5bc98a572c97779eb09723a2611cb44468024a49aa4109b3cf1a162
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting FIPS Health Set

***Applies to:** Exchange Server 2013*

The **FIPS** health set monitors the overall health of the Federal Information Processing Standards (FIPS) settings on Exchange servers. For more information about FIPS 140, see [FIPS 140-2 Validation](/en-us/windows/security/threat-protection/fips-140-validation).

If you receive an alert that indicates that the **FIPS** health set is unhealthy, this alert indicates an issue that may prevent your Exchange server from using FIPS 140-compliant components and processes.

## Explanation

The **FIPS** service is monitored using the following probes and monitors.

| Probe | Health Set | Associated Monitors |
| --- | --- | --- |
| none (notification or check) | FIPS | CrashEvent.scanningprocess |
| none (notification or check) | FIPS | MaintenanceFailureMonitor.FIPS |
| none (notification or check) | FIPS | MaintenanceTimeoutMonitor.FIPS |
| none (notification or check) | FIPS | PrivateWorkingSetWarning.scanningprocess |
| none (notification or check) | FIPS | PrivateWorkingSetError.scanningprocess |
| none (notification or check) | FIPS | ProcessProcessorTimeWarning.scanningprocess |
| none (notification or check) | FIPS | ProcessProcessorTimeError.scanningprocess |

For more information about probes and monitors, see [Server health and performance](../../server-health-and-performance-exchange-2013-help).

## User Action

It's possible that the service recovered after it issued the alert. So, when you receive an alert that specifies that the **FIPS** health set is unhealthy, first verify that the issue still exists. If the issue does exist, perform the appropriate recovery actions outlined in the following section.

## Verifying the issue

1. Identify the health set name and server name that are given in the alert.
2. The message details provide information about the exact cause of the alert. In most cases, the message details provide sufficient troubleshooting information to help identify the root cause. If the message details are not clear, follow these steps:

    1. Open the Exchange Management Shell. Run the following command to retrieve the details of the health set that issued the alert:

        ```powershell
        Get-ServerHealth <server name> | ?{$_.HealthSetName -eq "<health set name>"}
        ```

        For example, to retrieve the **FIPS** health set details about server1.contoso.com, run the following command:

        ```powershell
        Get-ServerHealth server1.contoso.com | ?{$_.HealthSetName -eq "FIPS"}
        ```
    2. Review the command output to determine which monitor reported the error. The **AlertValue** value for the monitor that issued the alert will be **Unhealthy**.
