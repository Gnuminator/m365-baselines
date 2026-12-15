---
source: https://learn.microsoft.com/entra/identity/hybrid/user-source-of-authority-audit-monitor
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "j0KbcjlKCLBpggbPbByMyPNcpfg="
last_modified: Tue, 08 Dec 2026 19:53:05 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/user-source-of-authority-audit-monitor
sha256: 85d1789e0576c351f25ee0a9760dfabc59568c54208278ae0f5890b9ba353682
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to audit and monitor User Source of Authority (SOA) in Microsoft Entra ID - Microsoft Entra ID

Admins can use **Audit Logs** in the Azure portal or the onPremisesSyncBehavior Microsoft Graph API to monitor and report SOA changes in their environment. They can also integrate SOA changes with third-party monitoring systems. For more information, see [onPremisesSyncBehavior](/en-us/graph/api/resources/onpremisessyncbehavior).

## How to use Audit Logs to see SOA changes

You can access Audit Logs in the Azure portal. They retain a record of SOA changes for the last 30 days.

1. Sign in to the [Azure portal](https://portal.azure.com) as at least a [Reports Reader](/en-us/entra/identity/role-based-access-control/permissions-reference#reports-reader).
2. Select **Manage Microsoft Entra ID** &gt; **Monitoring** &gt; **Audit logs** or search for **audit logs** in the search bar.
3. Select activity as **Change Source of Authority from AD DS to cloud**. ![Screenshot of the user source of authority audit logs.](media/user-source-of-authority-audit-monitor/audit-logs.png)
4. Alternatively, you can also see activity of when a user has their source of authority reverted away from the cloud. ![Screenshot of audit logs when source of authority is reverted.](media/user-source-of-authority-audit-monitor/undo-source-of-authority-logs.png)
5. You can also get a full list of all users who have had their SOA reverted by making the following API call:

    ```https
    GET https://graph.microsoft.com/v1.0/users?$count=true&$filter=OnPremisesSyncEnabled ne true and OnPremisesImmutableId ne null
    ```

## How to use Azure Monitor to create workbooks and reports using Log Analytics

You can integrate Audit Logs with Azure Monitoring and search the following events to get SOA operations:

- Event ID 6956 is logged if an object isn't synced to the cloud because the SOA of the object is cloud-managed.
- When SOA transfer is rolled back to on-premises, user provisioning to AD DS stops syncing changes without deleting the AD DS user. The AD DS user is also removed from the configuration scope. The AD DS user remains intact, and AD DS resumes control in the next sync cycle. You can verify in the **Audit Logs** that sync doesn't happen for this object because it's managed on-premises.

For more information about how to create custom queries, see [Understand how provisioning integrates with Azure Monitor logs](/en-us/entra/identity/app-provisioning/application-provisioning-log-analytics).
