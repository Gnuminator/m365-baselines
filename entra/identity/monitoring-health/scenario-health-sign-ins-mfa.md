---
source: https://learn.microsoft.com/entra/identity/monitoring-health/scenario-health-sign-ins-mfa
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "n8B9WF1Kr69E56y8oJVpSIcIMtQ="
last_modified: Mon, 07 Dec 2026 09:56:13 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/scenario-health-sign-ins-mfa
sha256: 6aee8cad2a8114c75d91966884db4163ea0114f68f32fc884cbf24ca0ed99115
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign-ins requiring Microsoft Entra MFA - Microsoft Entra ID

Microsoft Entra Health monitoring provides a set of tenant-level health metrics you can monitor and alerts when a potential issue or failure condition is detected. There are multiple health scenarios that can be monitored, including Microsoft Entra multifactor authentication (MFA).

This scenario:

- Aggregates the number of users who successfully completed an MFA sign-in using a Microsoft Entra cloud MFA service.
- Captures interactive sign-ins with Microsoft Entra MFA, aggregating both successes and failures.
- Excludes when a user refreshes the session without completing the interactive MFA or using passwordless sign-in methods.

This article describes these health metrics and how to troubleshoot a potential issue when you receive an alert. For details on how to interact with the Health Monitoring scenarios and how to investigate all alerts, see [How to investigate health scenario alerts](howto-investigate-health-scenario-alerts).

Important

Microsoft Entra Health scenario monitoring and alerts are currently in PREVIEW. This information relates to a prerelease product that might be substantially modified before release. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

## Prerequisites

There are different roles, permissions, and license requirements to view health monitoring signals and configure and receive alerts. We recommend using a role with least privilege access to align with the [Zero Trust guidance](/en-us/security/zero-trust/zero-trust-overview).

- A tenant with a [Microsoft Entra P1 or P2 license](../../fundamentals/get-started-premium) is required to *view* the Microsoft Entra health scenario monitoring signals.
- A tenant with both a non-trial [Microsoft Entra P1 or P2 license](../../fundamentals/get-started-premium) *and* at least 100 monthly active users is required to *view alerts* and *receive alert notifications*.
- The [Reports Reader](../role-based-access-control/permissions-reference#reports-reader) role is the least privileged role required to *view scenario monitoring signals, alerts, and alert configurations*.
- The [Helpdesk Administrator](../role-based-access-control/permissions-reference#helpdesk-administrator) is the least privileged role required to *update alerts* and *update alert notification configurations*.
- The `HealthMonitoringAlert.Read.All` permission is required to *view the alerts using the Microsoft Graph API*.
- The `HealthMonitoringAlert.ReadWrite.All` permission is required to *view and modify the alerts using the Microsoft Graph API*.
- For a full list of roles, see [Least privileged role by task](../role-based-access-control/delegate-by-task#microsoft-entra-health-least-privileged-roles).

## Investigate the signals and alerts

Investigating an alert starts with gathering data. With Microsoft Entra Health in the Microsoft Entra admin center, you can view the signal and alert details in one place. You can also view the signals and alerts using the Microsoft Graph API. For more information, see [How to investigate health scenario alerts](howto-investigate-health-scenario-alerts) for guidance on how to gather data using the Microsoft Graph API.

1. Sign into the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Reports Reader](../role-based-access-control/permissions-reference#reports-reader).
2. Browse to **Entra ID** &gt; **Monitoring & health** &gt; **Health**. The page opens to the Service Level Agreement (SLA) Attainment page.
3. Select the **Health Monitoring** tab.
4. Select the **Sign-ins requiring Entra ID MFA** scenario and then select an active alert.

    [![Screenshot of the Microsoft Entra Health landing page.](media/scenario-health-sign-ins-mfa/health-monitoring-landing-page.png)](media/scenario-health-sign-ins-mfa/health-monitoring-landing-page-expanded.png#lightbox)
5. View the signal from the **View data graph** section to get familiar with the pattern and identify anomalies.

    [![Screenshot of the sign-ins requiring MFA signal.](media/scenario-health-sign-ins-mfa/scenario-monitoring-signal-mfa.png)](media/scenario-health-sign-ins-mfa/scenario-monitoring-signal-mfa-expanded.png#lightbox)
6. Review the sign-in logs.

    - [Review the sign-in log details](concept-sign-in-log-activity-details).
    - Look for users being blocked from signing in *and* have a Conditional Access policy requiring MFA applied.
7. Check the audit logs for recent policy changes.

    - [Use the audit logs to troubleshoot Conditional Access policy changes](../conditional-access/troubleshoot-policy-changes-audit-log).

## Mitigate common issues

The following common issues could cause a spike in MFA sign-ins. This list isn't exhaustive, but provides a starting point for your investigation.

### Application configuration issues

An increase in sign-ins requiring MFA could indicate a policy change or new feature rollout potentially triggered a large number of users to sign in around the same time.

To investigate:

1. From the **Affected entities** section of the selected scenario, select **View** for applications.

    - A list of affected applications appears in a panel. Select the application to navigate directly to the application's details where you can view the audit logs and other details.
    - With the Microsoft Graph API, look for the "application" `resourceType` in the impact summary.
2. Review the audit logs for the application.

    - Determine if the application was recently added or reconfigured, which might trigger a large number of users signing in.
3. Review the sign-in logs.

    - Use the **Application** column to filter for the same application or date range to look for any other patterns.

### User authentication issues

An increase in sign-ins requiring MFA could indicate a brute force attack, where multiple unauthorized sign-in attempts are made to a user's account.

To investigate:

1. From the **Affected entities** section of the selected scenario, select **View** for users.

    - A list of affected users appears in a panel. Select a user to navigate directly to their profile where you can view their sign-in activity and other details.
    - With the Microsoft Graph API, look for the "user" `resourceType` and the `impactedCount` value in the impact summary.
2. Review the sign-in logs.

    - Use the following filters in the sign-in logs:
        - **Status**: Failure
        - **Authentication requirement**: Multifactor authentication
        - Adjust the date to match the timeframe indicated in the impact summary.
    - Are the failed sign-in attempts coming from the same IP address?
    - Are the failed sign-in attempts from the same user?
    - Run the [sign-in diagnostic](howto-use-sign-in-diagnostics) to rule out standard user error issues or initial MFA setup issues.

### Network issues

There could be a regional system outage that required a large number of users to sign in at the same time.

To investigate:

1. From the **Affected entities** section of the selected scenario, select **View** for users.

    - A list of affected users appears in a panel. Select a user to navigate directly to their profile where you can view their sign-in activity and other details.
    - With the Microsoft Graph API, look for the "user" `resourceType` and the `impactedCount` value in the impact summary.
2. Check your system and network health to see if an outage or update matches the same timeframe as the anomaly.
3. [Review the sign-in logs](concept-sign-in-log-activity-details).

    - Adjust your filter to show sign-ins from a region where an affected user is located.
4. If your organization is using Global Secure Access, review the [traffic logs](../../global-secure-access/how-to-view-traffic-logs).
