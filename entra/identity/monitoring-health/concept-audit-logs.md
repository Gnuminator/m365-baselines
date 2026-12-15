---
source: https://learn.microsoft.com/entra/identity/monitoring-health/concept-audit-logs
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "YNjVy012BCoyZbYggoGP2OKZNjM="
last_modified: Sat, 05 Dec 2026 08:40:56 GMT
learn_updated_at: 2026-06-16T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs
sha256: 164eb2d671ad17f12b5f3f4159b98a13fd6c4e2a781004cd27b6236b4b86f595
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the audit logs in Microsoft Entra ID - Microsoft Entra ID

Microsoft Entra activity logs include audit logs, which is a comprehensive report on every logged event in Microsoft Entra ID. Changes to applications, groups, users, and licenses are all captured in the Microsoft Entra audit logs.

Three other activity logs are also available to help monitor the health of your tenant:

- **[Sign-ins](concept-sign-ins)** – Information about sign-ins and how your resources are used by your users.
- **[Sign-ups (preview)](concept-sign-ups)** - For [external tenants](../../external-id/tenant-configurations) only, information about all self-service sign-up attempts, including successful sign-ups and failed attempts.
- **[Provisioning](concept-provisioning-logs)** – Activities performed by the provisioning service, such as the creation of a group in ServiceNow or a user imported from Workday.

This article gives you an overview of the audit logs, such as the information they provide and what kinds of questions they can answer.

## What can you do with audit logs?

Audit logs in Microsoft Entra ID provide access to system activity records, often needed for compliance. You can get answers to questions related to users, groups, and applications.

**Users:**

- What types of changes were recently applied to users?
- How many users were changed?
- How many passwords were changed?

**Groups:**

- What groups were recently added?
- Have the owners of group been changed?
- What licenses are to a group or a user?

**Applications:**

- What applications were, updated, or removed?
- Has a service principal for an application changed?
- Who or what created a service principal, and why was it created?
- Have the names of applications been changed?

**Custom security attributes:**

- What changes were made to [custom security attribute](../../fundamentals/custom-security-attributes-overview) definitions or assignments?
- What updates were made to attribute sets?
- What custom attribute values were assigned to a user?

**Agents:**

- What operations were performed by a specific agent?
- What changes were made to an agent service principal?
- What details of an agent ID were changed?

Note

Entries in the audit logs are system generated and can't be changed or deleted.

## What do the logs show?

Audit logs display several valuable details on the activities in your tenant. Key details are visible at-a-glance in the table, with more details available by selecting a specific log entry. The Microsoft Entra admin center defaults to the **Directory** tab, which displays the following information:

- Date and time of the occurrence
- Service that logged the occurrence
- Category and name of the activity
- Status of the activity

By selecting a specific log entry, you get even more details, such as:

- Correlation ID for troubleshooting
- Details about the actor or target resource associated with the activity
- Where applicable, old and new values for the changed properties

Note

In the audit log details, the IP address reflects the OAuth client's IP address. The IP address is the TCP peer of the service's endpoint.

A second tab for **Custom Security** displays audit logs for custom security attributes. To view data on this tab, you must have the [Attribute Log Administrator](../role-based-access-control/permissions-reference#attribute-log-administrator) or [Attribute Log Reader](../role-based-access-control/permissions-reference#attribute-log-reader) role. This audit log shows all activities related to custom security attributes. For more information, see [What are custom security attributes](../../fundamentals/custom-security-attributes-overview).

![Screenshot of the audit logs, with the Directory and Custom Security tabs highlighted.](media/concept-audit-logs/audit-log-tabs.png)

For a full list of the available audit activities, see [Audit activity reference](reference-audit-activities).

## Microsoft 365 activity logs

You can view Microsoft 365 activity logs from the [Microsoft 365 admin center](/en-us/microsoft-365/admin/admin-overview/admin-center-overview). Even though Microsoft 365 activity and Microsoft Entra activity logs share many directory resources, only the Microsoft 365 admin center provides a full view of the Microsoft 365 activity logs.

You can also access the Microsoft 365 activity logs programmatically by using the [Office 365 Management APIs](/en-us/office/office-365-management-api/office-365-management-apis-overview).

Most standalone or bundled Microsoft 365 subscriptions have back-end dependencies on some subsystems within the Microsoft 365 datacenter boundary. The dependencies require some information write-back to keep directories in sync and essentially to help enable hassle-free onboarding in a subscription opt-in for Exchange Online. For these write-backs, audit log entries show actions taken by "Microsoft Substrate Management." These audit log entries refer to create/update/delete operations executed by Exchange Online to Microsoft Entra ID. The entries are informational and don't require any action.
