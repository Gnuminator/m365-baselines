---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-reporting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jjTeyuhqsAhJlUrNwqE4z1eiozM="
last_modified: Fri, 04 Dec 2026 03:53:22 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-reporting
sha256: 8b7ba11efa74a98d231b9a55e979c7509b78c4416104e73b57add860ffc65f1d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Reporting Considerations - Microsoft Teams

This article is for IT pros and administrators who want to learn about historical reporting for voice applications (Teams Phone Agents, Auto Attendants, and Call Queues).

## Reporting and nesting

There are several reporting options for voice applications. The reporting option you choose determines whether call flows that are nested without resource accounts are included, as described in the following sections.

### Teams admin center usage reports

The **Auto Attendant Usage** and **Call Queue Usage** reports in the Teams admin center only provide a count of the number of calls received. These reports also don't support the following:

- Reporting on voice applications that are nested without resource accounts.
    - Nest with resource accounts if you need to use the Teams admin center reports.
- More than 28 days of reporting.
    - Use the [Teams Phone Agent, Auto Attendant and Call Queue historical reports](aa-cq-report-historical) in Power BI and in Queues App to get up to 45 days.
- Access by authorized users.
    - Authorized users don't have access to the Teams admin center.

### Power BI historical reports

[Voice applications historical reports](aa-cq-report-historical) support nesting with or without resource accounts.

In addition:

- Authorized users see only the applications, and the associated representatives (agents) they're authorized for.
- They can be authorized to see every applications and representative if needed.
- Administrators see all the applications and representatives configured in the tenant.

### Queues App historical reporting

For information about reporting in Queues App, see [Use the Queues App for Microsoft Teams](https://support.microsoft.com/office/370ad83e-c2c1-4a9f-8a59-16c98be102e9).

**Queues app users require a Teams Premium license.**
