---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-user-provisioning
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7JsOYmHlqnmcSDuGQb3eGfdsYIs="
last_modified: Fri, 11 Dec 2026 12:59:50 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/setup/baseline-setup-user-provisioning
sha256: 53a6edf5c31be099b6ca787bc9c1d60e51b764ef9da2edf572d69a849f794c41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 5 - Provision users - M365 Education

After you synced your on-premises Active Directory, you're ready to provision users in your Microsoft Office 365 Education tenant.

## Types of users in a workforce tenant

A workforce tenant is designed for managing internal employees and any partner that needs to interact with the tenant. The following are the types of users you can have in your tenant:

- **Internal member:** These users are most likely full-time employees in your organization.
- **Internal guest:** These users have an account in your tenant, but have guest-level privileges. It's possible they were created within your tenant prior to the availability of B2B collaboration.
- **External member:** These users authenticate using an external account, but have member access to your tenant. These types of users are common in [multitenant organizations.](/en-us/entra/identity/multi-tenant-organizations/overview#what-is-the-multitenant-organization-scenario)
- **External guest:** These users are true guests of your tenant who authenticate using an external method and who have guest-level privileges.

For more information about the differences between internal and external guests and members, see [B2B collaboration properties.](/en-us/entra/external-id/user-properties)

Note

For education scenarios:

- Faculty, Staff, Teachers, and Students normally are classified as Internal members.
- If you have a multitenant architecture, you might have members that are external members from the other tenants.
- External guest or external members could be consultants or any individual that might need access but limited rights and license designation.

## User provisioning

There are multiple ways to provisioning users in your tenant. The following options are available:

- [Microsoft Entra ID](/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal) management interface
- Via [Microsoft Graph API](/en-us/entra/identity/app-provisioning/application-provisioning-configuration-api)
- [Microsoft Entra ID sync with Active Directory](/en-us/entra/identity/hybrid/cloud-sync/how-to-configure-entra-to-active-directory) (on-premises)

Note

For education scenarios:

- Education organizations can also use School Data Sync (SDS) via API (Powerschool) or (.csv) file connection to a qualified Student Information Services (SIS)
- Group-based user assignments require Microsoft Entra ID P1 or P2 edition.
