---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/orgdata-data-usage
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MukAkLjRQ9HapDQCZOtn9o5sPGo="
last_modified: Fri, 04 Dec 2026 21:09:28 GMT
learn_updated_at: 2026-11-04T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/manage/orgdata-data-usage
sha256: 1e07a4c220d22650fcf7541cfaccddbe831c7f255fcb69e8e1c8eac54a8c63fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand how organizational data is used and retained in Microsoft 365 - Microsoft 365 Apps

You can use [organizational data](../organizational-data) to power various capabilities in Microsoft 365, Microsoft Copilot, and Viva applications and services.

Review the following information to understand how organizational data is used, stored, and deleted.

## Data usage

The organizational data you upload can be used by Viva, Microsoft 365 services, and non-Microsoft services that have access through the Microsoft Graph API.

## Data deletion

The Organizational Data Source Administrator can intentionally or inadvertently delete personal data by updating the data source with nulled values. See [Update or make other changes to organizational data](../import/import-orgdata#update-or-make-other-changes-to-your-data-with-subsequent-uploads) for information about deleting user data. As soon as the update is processed, the associated user data is overwritten with blank fields, meaning their data is effectively deleted immediately.

When a tenant is removed from Microsoft 365, all tenant data is purged within 30 days.

## Data retention

Organizational data is stored as long as the end user is active and has a valid license and no deletion request has been made by the end user or the Organizational Data Source Administrator.

## Data residency

When you upload organizational data, your data is stored in the geographic location corresponding to the default mailbox location as configured in Microsoft 365. Learn more about:

- [Data Residency for SharePoint](/en-us/microsoft-365/enterprise/m365-dr-workload-spo?view=o365-worldwide&amp;preserve-view=true)
- [Data Residency for Exchange Online](/en-us/microsoft-365/enterprise/m365-dr-workload-exo?view=o365-worldwide&amp;preserve-view=true)
- [Data Residency for Viva Insights](/en-us/viva/insights/advanced/setup-maint/data-residency)
- [Data Residency for Viva Glint](/en-us/viva/glint/setup/data-residency-for-viva-glint)

### Manage data subject requests

A *Data Subject Request* or DSR is a formal request by a data subject (an end user) to a controller to take an action on their personal data. To understand what data subject rights end users have, see [Office 365 Data Subject Requests Under the GDPR and CCPA](/en-us/compliance/regulatory/gdpr-dsr-office365).

Use the following information to fulfill DSRs from end users:

- Access and Export – End users can access and export organizational data uploaded by an Organizational Data Source Administrator using the following resources:
    - Microsoft 365 User Profile: By using the data export function in the profile card. [Learn how](https://support.microsoft.com/office/export-data-from-your-profile-card-d809f83f-c077-4a95-9b6c-4f093305163d).
    - Insights: By using the Power BI Connector. [Learn how](/en-us/viva/insights/advanced/analyst/power-bi-connector).
- Edit – See [Update or make other changes to organizational data](../import/import-orgdata#update-or-make-other-changes-to-your-data-with-subsequent-uploads).
- Delete – See [Update or make other changes to organizational data](../import/import-orgdata#update-or-make-other-changes-to-your-data-with-subsequent-uploads) and Data deletion.

## Export data from Microsoft 365 Organizational Data Service

Admins can export data directly from Microsoft 365 Organizational Data Service after a successful data ingestion. Exports include:

- Raw organizational data files uploaded through manual (.csv) uploads or automated connectors
- Data retained within the Microsoft 365 Organizational Data Service 30-day data retention window

The following data isn't included in export results:

- Attribute mappings or ingestion configurations
- Data processed or stored by downstream Microsoft 365 apps such as Insights or Viva Glint
- Data not retained by Microsoft 365 Organizational Data Service

Exported data is provided in .csv format. Only users assigned the Global Administrator or Organizational Data Source Administrator role can initiate export actions.

## Access and export audit logs

To monitor security and compliance-related Microsoft 365 Organizational Data Service events for your organization, turn on audit logging. The audit logs are available in the Microsoft Purview portal or by using the Microsoft 365 Management Activity API. [Learn more](/en-us/purview/audit-log-export-records).

Before you can view the audit log, enable [Microsoft 365 audit log search](/en-us/purview/audit-log-enable-disable). You only have to do this step once. After you turn it on, it takes a few hours before you can search the logs.

To view the audit log:

1. Go to the [Microsoft Purview portal](https://sip.compliance.microsoft.com/homepage) and sign in using your work or school account.
2. In the left pane of the portal, select **Audit**.
3. Follow these instructions to search audit logs. [Learn how](/en-us/purview/audit-search).

    - Select Record Type: OrganizationalDataInM365 for metadata events
    - Select Record Type: WorkplaceAnalytics for ingestion events

    [![Screenshot of the page to export the audit log.](../media/modis-export-audit-log.png)](../media/modis-export-audit-log.png#lightbox)
