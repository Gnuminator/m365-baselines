---
source: https://learn.microsoft.com/microsoft-365-apps/security/compliance-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "CZJCQ2N6ojkvQ/SXpEJVgeYmhs0="
last_modified: Sat, 05 Dec 2026 21:35:04 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/security/compliance-overview
sha256: 69f46df9340367fe07144f9932461cc00004f780763387fdbc392ed6eb5ace89
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Compliance in Microsoft 365 Apps - Microsoft 365 Apps

Microsoft 365 Apps provide built-in compliance features and support to help organizations meet national, regional, and industry-specific regulations. These apps align with Microsoft's commitment to data protection, privacy, and compliance, offering tools to help secure and manage data effectively.

## Shared responsibility model

Microsoft ensures that Microsoft 365 Apps comply with various industry standards and regulatory frameworks. However, customers are responsible for implementing their data protection and compliance strategies to align with their specific organizational requirements.

## Compliance certifications

Microsoft 365 Apps are covered under several compliance certifications and regulatory standards. The following table summarizes key certifications:

| Certification or Standard | Description | Applicability |
| --- | --- | --- |
| GDPR | EU General Data Protection Regulation for data privacy | Global |
| ISO 27001 | International standard for information security management | Global |
| HIPAA | U.S. Health Insurance Portability and Accountability Act | United States |
| SOC 2 Type 2 | Service Organization Controls for data security | Global |

For additional certifications, visit [Microsoft Compliance Offerings](/en-us/compliance/regulatory/offering-home).

## Compliance dependencies

Microsoft 365 Apps leverage other Microsoft services for compliance, including:

- [Microsoft Purview](/en-us/purview/purview): A suite of data governance and compliance tools.
- [Microsoft Entra ID](/en-us/entra/fundamentals/whatis): Identity and access management, formerly known as Azure Active Directory (Azure AD).
- [Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager): Tools for managing compliance across your organization.
- [Microsoft Intune](/en-us/mem): Enforces device compliance and conditional access policies to protect access to Microsoft 365 Apps.

## Microsoft Intune capabilities for compliance

Microsoft Intune helps enforce compliance policies and protect organizational data specifically for Microsoft 365 Apps:

- **Conditional Access**: Ensures only compliant devices running Microsoft 365 Apps can access sensitive data. See [Conditional Access](/en-us/mem/intune/protect/conditional-access).
- **Device Compliance Enforcement**: Enforces device compliance policies to meet organizational security requirements. See [Device Compliance Policies](/en-us/mem/intune/protect/device-compliance-get-started).

For more information about Intune compliance capabilities, visit the [Microsoft Intune documentation](/en-us/mem).

## Data residency and protection

Microsoft 365 Apps ensure compliance with data residency requirements by supporting Microsoft Cloud's regional and global data storage policies. These policies include:

- Data location: Data is stored in Microsoft-managed data centers with Multi-Geo and Advanced Data Residency options.
- EU Data Boundary: Ensures that data belonging to EU customers is stored and processed within the EU. For more details, see [What is the EU Data Boundary?](/en-us/privacy/eudb/eu-data-boundary-learn).
- Encryption: Data is encrypted at rest and in transit.

For more information, see [Overview of Data Residency in Microsoft 365](/en-us/microsoft-365/enterprise/m365-dr-overview#overview-of-data-residency).

## Compliance features

Microsoft 365 Apps include several compliance features that help organizations meet regulatory requirements, manage data lifecycles, and protect sensitive information. These features are designed to ensure your organization can effectively monitor, classify, and safeguard its data while maintaining compliance with industry standards.

### Data lifecycle management

Microsoft 365 Apps support data lifecycle management through retention policies and labels. These features help organizations retain or delete data based on compliance requirements. For setup instructions, see [Retention policies and labels](/en-us/microsoft-365/compliance/retention).

### Auditing and reporting

Microsoft Purview supports auditing and reporting for Microsoft 365 Apps. IT administrators can monitor data usage and ensure adherence to organizational compliance policies. Features include:

- eDiscovery: Enables organizations to locate data for legal or regulatory needs.
- Data Retention Policies: Helps organizations manage data lifecycles.

For more information, visit the [Microsoft Purview compliance portal](/en-us/compliance).

### Privacy controls

Microsoft 365 Apps include privacy controls to manage data collection, storage, and sharing:

- [Data Loss Prevention (DLP)](/en-us/purview/dlp-learn-about-dlp): Prevents sensitive information from being shared outside the organization.
- [Sensitivity Labels](/en-us/purview/sensitivity-labels): Enables classification and protection of documents and emails.

For details about diagnostic data and connected experiences, see [Overview of privacy controls for Microsoft 365 Apps for enterprise](/en-us/microsoft-365-apps/privacy/overview-privacy-controls).
