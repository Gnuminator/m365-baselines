---
source: https://learn.microsoft.com/entra/identity/monitoring-health/concept-sign-ups
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "yd0phgynKs59ovGWjM4uCtf/7UM="
last_modified: Mon, 07 Dec 2026 08:53:04 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ups
sha256: 5e05504e2f0e152871d784ebda864955b4386351bdb8868a3a3dbd7e7a64f04b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign-up logs in Microsoft Entra External ID - Microsoft Entra ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../../includes/media/applies-to/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Microsoft Entra External ID logs all self-service sign-up events, including both successful sign-ups and failed attempts. The logs include information that helps organizations optimize their sign-up processes, enhance the user experience, and improve overall customer engagement. This article explains how to access and use the sign-up logs.

The sign-up logs provided by Microsoft Entra External ID are a powerful type of [activity log](overview-monitoring-health) that you can analyze. In addition to the External ID sign-up logs, three other activity logs are also available to help monitor the health of your external tenant:

- **[Sign-ins](concept-sign-ins)** – Information about sign-ins and how your resources are used by your users.
- **[Audit](concept-audit-logs)** – Information about changes applied to your tenant, such as users and group management or updates applied to your tenant’s resources.
- **[Provisioning](concept-provisioning-logs)** – Activities performed by a provisioning service, such as the creation of a group in ServiceNow or a user imported from Workday.

## What can you do with sign-up logs?

You can use the sign-up logs to find the following information:

- The percentage of sign-up attempts that result in account creation.
- The stage in the sign-up process with the highest drop-off rate.
- How drop-off rates compare between social sign-ups and local account sign-ups.

You can also describe the activity associated with a sign-up request by identifying the following details:

- Who performed the sign-up
- When the user performed the sign-up
- How the user signed up (for example, local account or social identity provider)
- What app they accessed to sign up
- Whether the sign-up was successful
- Where an unsuccessful sign-up failed in the sign-up flow
- Whether the user who tried to sign up already had an account
