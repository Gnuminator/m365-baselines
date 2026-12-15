---
source: https://learn.microsoft.com/microsoftteams/rooms/rooms-data-subject-requests
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WVaPDDICwOkTRZJkQCTg/Y31cB4="
last_modified: Fri, 04 Dec 2026 08:59:35 GMT
learn_updated_at: 2026-05-14T03:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-data-subject-requests
sha256: d1905efedc9b74754d40396edabf23ba61d5be2d575a03d2a98497d909fcfb25
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Respond to Data Subject Requests (DSRs) for Microsoft Teams Rooms Pro Management - Microsoft Teams

#### Overview

Microsoft Teams Rooms Pro Management (PMP) is a cloud-based management service for monitoring, managing, and operating Microsoft Teams Rooms devices and peripherals. The service provides proactive monitoring, incident detection, update management, operational insights, and remote management capabilities for supported Teams Rooms devices.

This document explains how organizations can respond to Data Subject Requests (DSRs), including requests to access, export, or delete personal data processed by Teams Rooms Pro Management, in accordance with privacy regulations such as GDPR and similar laws.

In most cases, the customer organization acts as the data controller and Microsoft acts as the data processor for customer data processed within Teams Rooms Pro Management.

#### Types of Data Processed by Teams Rooms Pro Management

Teams Rooms Pro Management primarily processes operational and device-related data associated with meeting room systems, including:

- Device health and telemetry
- Peripheral inventory and firmware details
- Configuration and policy data
- Room resource account information
- Incident and remediation history
- Device activity and operational logs
- Update deployment status
- Service diagnostics and monitoring data

The service is designed around room and device management rather than individual user profiling. Incidental references to users may appear in operational logs or diagnostic records during device usage.

#### Responding to Data Subject Requests

Organizations may receive DSRs requesting:

- Access to personal data
- Export of personal data
- Correction of inaccurate data
- Restriction of processing
- Deletion of personal data

As the data controller, the customer organization is responsible for evaluating and fulfilling DSR requests.

#### Discovering Personal Data

Personal data related to Teams Rooms Pro Management may exist in:

- Device inventory records
- Operational activity logs
- Incident history
- Audit records
- Resource account configurations
- Service integration logs
- Support and diagnostic records

Organizations can use Microsoft Purview eDiscovery, Microsoft 365 audit logs, Teams Admin Center, Microsoft Entra ID audit logs, and PMP reporting/export capabilities to identify relevant data.

#### Accessing and Exporting Data

Administrators can export operational and device data from Teams Rooms Pro Management using built-in reporting and export capabilities available in the portal. Exported data may include device inventory details, incident records, monitoring history, configuration state, update deployment status, and activity/audit information.

#### Deleting Personal Data

Deletion scenarios may include:

- Removing room resource accounts
- Decommissioning Teams Rooms devices
- Deleting operational logs according to retention policies
- Removing diagnostic or support records
- Deleting exported data maintained by the organization

Certain operational and security logs may be retained for limited periods to support service reliability, security monitoring, compliance obligations, and incident investigation.

#### Remote Access and Diagnostic Data

Teams Rooms Pro Management may allow authorized Microsoft personnel or support workflows to remotely access managed room devices for troubleshooting and remediation purposes.

Organizations should ensure appropriate administrative access controls are configured, audit logging is enabled, RBAC policies are enforced, and support access follows organizational compliance policies.

#### Data Residency and Compliance

Teams Rooms Pro Management operates within Microsoft cloud environments and inherits many compliance, privacy, and security commitments applicable to Microsoft 365 and Microsoft Teams services.

Microsoft provides compliance capabilities supporting GDPR, data residency commitments, audit logging, encryption, RBAC, and retention/lifecycle management.

#### Customer Responsibilities

Customers using Teams Rooms Pro Management are responsible for:

- Determining lawful basis for processing
- Managing user notices and consent where required
- Configuring retention and compliance policies
- Responding to DSR requests
- Managing administrator access
- Governing exported operational data
- Reviewing integrations with third-party systems

#### Related Documentation

[Microsoft Teams Rooms Pro Management Documentation](/en-us/microsoftteams/rooms/rooms-pro-management)

[Microsoft GDPR Overview](/en-us/compliance/regulatory/gdpr)

[Office 365 Data Subject Requests for GDPR and CCPA](/en-us/compliance/regulatory/gdpr-dsr-office365)

[Microsoft Trust Center Privacy Overview](https://www.microsoft.com/trust-center/privacy)
