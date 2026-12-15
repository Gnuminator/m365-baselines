---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-monitor-federation-changes
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YaAyY4Oo4X1nU0FfWHWU0Paad70="
last_modified: Tue, 08 Dec 2026 13:08:49 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-monitor-federation-changes
sha256: 308f7f85ba83553bdce0b12b3800931a46dd436d0e9684ac0d4d9ca79b493b70
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor changes to federation configuration in Microsoft Entra ID - Microsoft Entra ID

When you federate your on-premises environment with Microsoft Entra ID, you establish a trust relationship between the on-premises identity provider and Microsoft Entra ID.

Due to this established trust, Microsoft Entra ID honors the security token issued by the on-premises identity provider post authentication, to grant access to resources protected by Microsoft Entra ID.

Therefore, it's critical that this trust (federation configuration) is monitored closely, and any unusual or suspicious activity is captured.

To monitor the trust relationship, we recommend you set up alerts to be notified when changes are made to the federation configuration.

## Set up alerts to monitor the trust relationship

Follow these steps to set up alerts to monitor the trust relationship:

1. [Configure Microsoft Entra audit logs](../../monitoring-health/howto-integrate-activity-logs-with-azure-monitor-logs) to flow to an Azure Log Analytics Workspace.
2. [Create an alert rule](/en-us/azure/azure-monitor/alerts/alerts-create-new-alert-rule) that triggers based on Microsoft Entra ID log query.
3. [Add an action group](/en-us/azure/azure-monitor/alerts/action-groups) to the alert rule that gets notified when the alert condition is met.

After the environment is configured, the data flows as follows:

1. Microsoft Entra logs are populated per the activity in the tenant.
2. The log information flows to the Azure Log Analytics workspace.
3. A background job from Azure Monitor executes the log query based on the configuration of the Alert Rule in the configuration step (2) above.

    ```
     AuditLogs
     |  extend TargetResource = parse_json(TargetResources)
     | where ActivityDisplayName contains "Set federation settings on domain" or ActivityDisplayName contains "Set domain authentication"
     | project TimeGenerated, SourceSystem, TargetResource[0].displayName, AADTenantId, OperationName, InitiatedBy, Result, ActivityDisplayName, ActivityDateTime, Type
    ```
4. If the result of the query matches the alert logic (that is, the number of results is greater than or equal to 1), then the action group kicks in. Let’s assume that it kicked in, so the flow continues in step 5.
5. Notification is sent to the action group selected while configuring the alert.

Note

In addition to setting up alerts, we recommend periodically reviewing the configured domains within your Microsoft Entra tenant and removing any stale, unrecognized, or suspicious domains.
