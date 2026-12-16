---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "KniAU36NG2Tct7J2umeJctYuH6g="
last_modified: Sat, 05 Dec 2026 21:18:16 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-purview
sha256: dbd4f5acfa90447bf3d5919cb89bb60eb53134a2601cb01b8690ec8249fba258
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview audit for cloud update - Microsoft 365 Apps

Cloud update supports Microsoft Purview Audit so you can review admin activity for cloud update in Microsoft 365 Apps admin center. Audit records help you identify which admin action was performed, who performed it, when it occurred, and which cloud update object was affected.

## Audited activities

The Microsoft 365 audit log records cloud update activities and configuration changes. These records can help IT admins investigate changes, validate configuration updates, and support compliance requirements. Examples of audited activities include:

- Device actions, such as triggering a rollback or resuming updates for a device.
- Profile configuration changes, such as setting update deadlines or configuring rollout waves.
- Tenant configuration changes, such as configuring excluded devices.

For the full list of cloud update operations and activities recorded in the Microsoft 365 audit log, see [Audit log activities](/en-us/Purview/audit-log-activities#microsoft-365-apps-admin-services-cloud-update-activities).

## Cloud update schema

Cloud update audit records use the cloud update configuration schema in the Office 365 Management Activity API. For more information about the schema and available record properties, see [Office 365 Management Activity API schema](/en-us/office/office-365-management-api/office-365-management-activity-api-schema#cloud-update-profile-configuration-schema).

## Search audit records for cloud update

When auditing is enabled for Microsoft 365, cloud update audit records are generated for profile configuration changes, tenant-wide setting changes, and device actions that admins trigger. You can search these records in the Microsoft Purview portal or by using PowerShell. For step-by-step guidance, see [Search the audit log](/en-us/purview/audit-search?tabs=microsoft-purview-portal).

In the Microsoft Purview portal, search for **cloud update** in the activity list, and then select the cloud update activities that you want to include in the search.

[![Screenshot of the Microsoft Purview audit search activity list filtered for cloud update activities.](media/cloud-update/purview-figure1-search-sm.png)](media/cloud-update/purview-figure1-search-sm.png#lightbox)
