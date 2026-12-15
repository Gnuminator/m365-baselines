---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-windows-365
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "k87avW3R+R7w4i9FQUvy4354MjE="
last_modified: Sat, 05 Dec 2026 08:23:18 GMT
learn_updated_at: 2026-05-05T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-windows-365
sha256: 0af284157c56ce2c0efb343c1d448a58674d05114fc3544283c949102dfe7a5f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Data Subject Requests for the GDPR and CCPA - Microsoft GDPR

This guide discusses how to use Microsoft Windows 365 products, services, and administrative tools to help controller customers find and act on personal data to respond to Data Subject Requests (DSRs).

For GDPR terminology definitions, see [General Data Protection Regulation](gdpr#terminology). For information about Microsoft's role as a data processor, see [Microsoft as data processor](gdpr#microsoft-as-data-processor).

For general DSR process information including the DSR lifecycle steps, how to use the product-specific guides, and how DSRs apply within Microsoft Entra ID tenants, see [Data Subject Requests and the GDPR and CCPA](gdpr-data-subject-requests).

## How to use this guide

This guide consists of two parts:

- **Part 1: Responding to Data Subject Requests for Customer Data:** Part 1 of this guide discusses how to access, rectify, restrict, delete, and export data from applications in which you authored data. This section details how to execute DSRs against both Customer Content and also identifiable information of users.
- **Part 2: Responding to Data Subject Requests for System-Generated Logs:** When you use Microsoft's enterprise services, Microsoft generates some information, known as System-Generated Logs, in order to provide the service. Part 2 of this guide discusses how to access, delete, and export such information for Azure.

## Understand DSRs for Microsoft Entra ID and Microsoft Windows 365

When you consider Microsoft Windows 365 provided to an enterprise customer, execution of a DSR against a Windows 365 account *associated with a Microsoft Entra tenant* **only** pertains to data within the tenant. In addition, understand the following when handling Windows 365 accounts within a tenant:

- If a Windows 365 user creates an Azure subscription, the subscription is handled as if it were a Microsoft Entra tenant. Consequently, DSRs are scoped within the tenant as described previously.
- If an Azure subscription created via a Windows 365 account is deleted, **it doesn't affect** the actual Windows 365 account. Again, as noted previously, DSRs executing within the Azure subscription are limited to the scope of the tenant itself.

## Part 1: DSR Guide for Customer Data

### Execute DSRs against Customer Data

Microsoft provides the ability to access, delete, and export certain Customer Data through the Azure portal and also directly via preexisting application programming interfaces (APIs) or user interfaces (UIs) for specific services (also referred to as *in-product experiences*). Details regarding such in-product experiences are described in the respective services' reference documentation.

Important

Services that support in-product DSRs require direct usage of the service's application programming interface (API) or user interface (UI). These resources describe applicable CRUD (create, read, update, delete) operations. Windows 365 can't fully support direct usage of application programming interfaces (APIs) for DSRs, so you must submit requests by opening a support case (see instructions below). Consequently, execution of DSRs within a given service must be done in addition to execution of a DSR within the Azure portal in order to complete a full request for a given data subject. Refer to specific services' reference documentation for further details.

### Step 1: Discover

The first step in responding to a DSR is to find the personal data that the request addresses. Finding and reviewing the personal data helps you determine whether a DSR meets your organization's requirements for honoring or declining a DSR. For example, after finding and reviewing the personal data, you might determine the request doesn't meet your organization's requirements because fulfilling it might adversely affect the rights and freedoms of others.

For Data Subject Requests specific to Windows 365 user data, tenant administrators need to open a Microsoft support request to get help finding the personal data that the DSR addresses. Follow the instructions related to your Windows 365 subscription level.

**Windows 365 Business**

You access help and support through the Microsoft Admin Center. To open a support request for a DSR:

- Select the **Help** icon in the Microsoft Admin Center banner or select **Help & support** on the bottom right side of the Microsoft Admin Center page.
- In the search field, type "Data Subject Request" or "DSR" and then select the **Contact Support** button.
- Complete the required information in the online service request and then select **Contact me**.

For instructions on how to get help and open a support ticket, see [Get support for Microsoft 365 for business](/en-us/microsoft-365/admin/get-help-support). Support is included as part of your Windows 365 subscription.

**Windows 365 Enterprise**

You access help and support through Microsoft Intune. To open a support request for a DSR:

- Go to **Troubleshooting + support** on another node in the admin center and select **Help and support** to open a full screen experience of Help and support.
- Select **Windows 365**.
- In the search field, type "Data Subject Request" or "DSR" and then select the **Contact Support** button.
- Complete the required information in the online service request and then select **Contact me**.

For instructions on how to get help and open a support ticket, see [How to get support in Microsoft Intune](/en-us/mem/get-support). Support is included as part of your Windows 365 subscription.

### Step 2: Access

After you find Customer Data containing personal data that is potentially responsive to a DSR, you and your organization decide which data to provide to the data subject. You can provide them with a copy of the actual document, an appropriately redacted version, or a screenshot of the portions you deem appropriate to share. For each of these responses to an access request, you must retrieve a copy of the document or other item that contains the responsive data.

When you provide a copy to the data subject, you might have to remove or redact personal information about other data subjects and any confidential information.

### Step 3: Rectify

If a data subject asks you to rectify the personal data that resides in your organization's data, you and your organization determine whether it's appropriate to honor the request. Rectifying the data could include taking actions such as editing, redacting, or removing personal data from a document or other type or item.

As a data processor, Microsoft doesn't offer the ability to correct system-generated logs as they reflect factual activities and constitute a historical record of events within Microsoft services. With respect to Windows 365, admins can't update device or app-specific information. If an user wants to correct any personal data (like the device name), they must do so directly on their device. Such changes are synchronized the next time they connect to Windows 365.

### Step 4: Restrict

Data subjects might request that you restrict processing of their personal data. We provide both the Azure portal and preexisting application programming interfaces (APIs) or user interfaces (UIs). These experiences provide the enterprise customer's tenant administrator the capability to manage such DSRs through a combination of data export and data deletion.

### Step 5: Delete

The GDPR's "right to erasure" by the removal of personal data from an organization's Customer Data is a key protection. Removing personal data includes removing all personal data and system-generated logs, except audit log information. Windows 365 defaults to Microsoft Intune's standard practice to audit, export, or delete personal data. For details, see [Intune Data Subject Requests for the GDPR and CCPA](gdpr-dsr-intune#step-5-delete).

## Part 2: System-Generated Logs

Audit logs provide tenant admins with a record of activities that generate a change in Microsoft Windows 365. Audit logs are available for many manage activities and typically create, update (edit), delete, and assign actions. Admins can also review remote tasks that generate audit events. These audit logs can contain personal data. Admins can't delete audit logs. For details, see [Audit personal data](/en-us/mem/intune/protect/privacy-data-audit-export-delete#audit-personal-data).

If you need assistance running an audit log, follow the instructions outlined in Part 1 above.

## Learn more

- [Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview)
- [Privacy and data in Windows 365](/en-us/windows-365/enterprise/privacy-personal-data)
