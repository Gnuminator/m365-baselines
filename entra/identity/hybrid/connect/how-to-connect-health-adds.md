---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-health-adds
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "NfaVzGVUGA+jD0RKiC/NW7sLAvo="
last_modified: Sat, 05 Dec 2026 09:54:06 GMT
learn_updated_at: 2026-09-18T12:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-health-adds
sha256: 7a09800273854c5b91ebcc5cc867b30bef9406ea40dcd5cc0ad8cd57a8de0afd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using Microsoft Entra Connect Health with AD DS - Microsoft Entra ID

The following documentation is specific to monitoring Active Directory Domain Services with Microsoft Entra Connect Health. The supported versions of AD DS are Windows Server 2016, 2019, 2022, and 2025.

For more information on monitoring AD FS with Microsoft Entra Connect Health, see [Using Microsoft Entra Connect Health with AD FS](how-to-connect-health-adfs). Additionally, for information on monitoring Microsoft Entra Connect (Sync) with Microsoft Entra Connect Health see [Using Microsoft Entra Connect Health for Sync](how-to-connect-health-sync).

Open [Microsoft Entra Connect Health](https://aka.ms/aadconnecthealth), select **AD DS services**, and then select a service. The service page provides:

- An **Essentials** section with forest and monitoring information.
- Summary cards for domain controllers, replication status, and alerts.
- Performance charts for LDAP successful binds, NTLM authentications, and Kerberos authentications.

[![Screenshot of the Connect Health AD DS service overview with callouts for forest details, the domain controller list, and replication status.](media/how-to-connect-health-adds/connect-health-adds-overview.png)](media/how-to-connect-health-adds/connect-health-adds-overview.png#lightbox)

## Alerts for Microsoft Entra Connect Health for AD DS

The **Alerts** page lists active and resolved alerts related to your domain controllers. Select an alert row to open the details panel, which contains alert metadata, affected servers, resolution guidance, related documentation, and a feedback option.

Use the command bar to refresh the list, change the time range to include older resolved alerts, or open notification settings. You can also search the alert list.

## Domain Controllers Dashboard

On the service page, select **View all domain controllers** to open the domain controllers list. The list shows operational metrics and the health status of monitored domain controllers.

Use **Group by domain** or **Group by site** to understand the environment topology. You can search by domain controller name, domain, site, role, or status; include or exclude monitored and not-monitored domain controllers; and use **Choose columns** to customize the table.

## Replication Status Dashboard

On the service page, select **View replication details** to view the replication status and topology of monitored domain controllers. The page shows the status of the most recent replication attempt and can be grouped by domain or site. Use search to find a domain controller, and expand groups to review source and destination domain controllers, naming context, status, and the last attempted replication.

Select a replication error to open the **Replication Error Details** panel. The panel includes the source and target domain controllers, naming context, site, domain, last attempted and successful synchronization times, recommended fix, and related troubleshooting link when available.

## Monitoring

The service page shows 24-hour graphical trends for three default performance counters: LDAP successful binds, NTLM authentications, and Kerberos authentications. Compare the charts to identify authentication-volume changes, and then select **View detailed monitoring** for a metric to open a larger view and change the time range.

[![Screenshot of Connect Health AD DS monitoring with callouts for comparing LDAP, NTLM, and Kerberos trends and opening detailed monitoring.](media/how-to-connect-health-adds/connect-health-adds-performance-monitoring.png)](media/how-to-connect-health-adds/connect-health-adds-performance-monitoring.png#lightbox)

Select **View all Performance Metrics** to open the full collection. Use **Manage counters** to select the metrics you want to display, drag charts to reorder them, and select a chart to compare data for monitored domain controllers over the available time ranges.

## Related links

- [Microsoft Entra Connect Health](whatis-azure-ad-connect)
- [Microsoft Entra Connect Health Agent Installation](how-to-connect-health-agent-install)
- [Microsoft Entra Connect Health Operations](how-to-connect-health-operations)
- [Using Microsoft Entra Connect Health with AD FS](how-to-connect-health-adfs)
- [Using Microsoft Entra Connect Health for sync](how-to-connect-health-sync)
- [Microsoft Entra Connect Health FAQ](reference-connect-health-faq)
- [Microsoft Entra Connect Health Version History](reference-connect-health-version-history)
