---
source: https://learn.microsoft.com/entra/external-id/auditing-and-reporting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "HurBoGjo7xnfUO+lWtDoFL1sCxs="
last_modified: Sat, 05 Dec 2026 09:50:05 GMT
learn_updated_at: 2026-02-06T23:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/auditing-and-reporting
sha256: 5047fe425b0ad662fa163c8ecab515b2e212f88d471ab1f6062d158e9dab9dd5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Auditing and reporting a B2B collaboration user - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to workforce tenants.](media/common/applies-to-yes.png) Workforce tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

With guest users, you have auditing capabilities similar to with member users.

## Access reviews

You can use access reviews to periodically verify whether guest users still need access to your resources. The **Access reviews** feature is available in **Microsoft Entra ID** under **ID Governance** &gt; **Access reviews**. To learn how to use access reviews, see [Manage guest access with Microsoft Entra access reviews](../id-governance/manage-guest-access-with-access-reviews).

## Audit logs

The Microsoft Entra audit logs provide records of system and user activities, including activities initiated by guest users. To access audit logs, browse to **Entra ID** &gt; **Monitoring & health** &gt; **Audit logs**. To access audit logs of one specific user, select **Entra ID** &gt; **Users** &gt; select the user &gt; **Audit logs**.

[![Screenshot showing an example of audit log output.](media/auditing-and-reporting/audit-log.png)](media/auditing-and-reporting/audit-log-large.png#lightbox)

You can dive into each of these events to get the details. For example, let's look at the user management details.

[![Screenshot showing an example of activity details output.](media/auditing-and-reporting/activity-details.png)](media/auditing-and-reporting/activity-details-large.png#lightbox)

You can also export these logs from Microsoft Entra ID and use the reporting tool of your choice to get customized reports.

## Sponsors field for B2B users

You can also manage and track your guest users in the organization using the sponsors feature. The **Sponsors** field on the user account displays who is responsible for the guest user. A sponsor can be a user or a group. To learn more about the sponsors feature, see [Add sponsors to a guest user](b2b-sponsors).

### Related content

- [Troubleshoot B2B collaboration](troubleshoot)
