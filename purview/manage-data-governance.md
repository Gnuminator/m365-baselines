---
source: https://learn.microsoft.com/purview/manage-data-governance
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cdPWL/9cHoAq6nbQueZ+wMnZN8Q="
last_modified: Wed, 09 Dec 2026 01:28:53 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/manage-data-governance
sha256: a691ac715a6b913b32a82ef5330d3eb2b543223b3b3fa7378e8ecfe4f72fd676
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data lifecycle & records management overview

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

Use the **Data Lifecycle Management** and **Records Management** solutions in Microsoft Purview to manage your organization's compliance and regulatory requirements for data & records across their lifecycle.

Tip

Looking to map and manage your data across your entire data estate, including multi-cloud, and software-as-a-service (SaaS)? Use [Microsoft Purview Data Map and Microsoft Purview Unified Catalog](data-governance-get-started).

From a licensing perspective, there can be considerable overlap between data lifecycle management and records management. Both solutions support retention and deletion of data for Microsoft 365 apps and services.

Use the following graphic to help you identify the main configurable components for these solutions that each have their own configuration area in the [Microsoft Purview portal](purview-portal):

![Main components to configure and use to oversee your data with Microsoft Purview.](media/dlm_rm.png)

The following sections detail the main capabilities for each solution, with links to understand more. However, if you're looking for a guided deployment, see [Deploy a data governance solution with Microsoft Purview](data-governance-solution).

Looking for complementary capabilities to protect your data? See [Protect your data with Microsoft Purview](information-protection).

## Microsoft Purview Data Lifecycle Management

Keep what you need and delete what you don't:

| Capability | What problems does it solve? |
| --- | --- |
| [Retention policies for Microsoft 365 workloads, with retention labels for exceptions](retention) | Lets you retain or delete content with policy management for email, documents, Teams and Viva Engage messages. |
| [Inactive mailboxes](inactive-mailboxes-in-office-365) | Lets you retain mailbox content after employees leave the organization so that this content remains accessible to administrators, compliance officers, and records managers. |
| [Archive mailboxes](archive-mailboxes) | Provides additional mailbox storage space for users. |
| [Import service for PST files](pst-import-overview) | Supports bulk-importing PST files to Exchange Online mailboxes to retain and search email messages for compliance or regulatory requirements. |

Want to learn more? See [Learn about data lifecycle management](data-lifecycle-management).

Ready to start using some or all of these capabilities? See [Get started with data lifecycle management](get-started-with-data-lifecycle-management).

## Microsoft Purview Records Management

Manage high-value items for business, legal, or regulatory record-keeping requirements:

| Capability | What problems does it solve? |
| --- | --- |
| [File plan](file-plan-manager) | Lets you create retention labels interactively or import in bulk, and export for analysis. Labels support additional administrative information (optional) to help you identify and track business or regulatory requirements. |
| [Retention labels for individual items, retention policies if needed for baseline retention](retention) | Labels support flexible retention and deletion schedules that can be applied manually or automatically, with records declaration when needed. |
| [Disposition review and proof of disposition](disposition) | Manual review of content before it's permanently deleted, with proof of disposition of records. |

Want to learn more? See [Learn about records management](records-management).

Ready to start using some or all of these capabilities? See [Get started with records management](get-started-with-records-management).

## Licensing requirements

To understand your licensing requirements and options, see the information from the Microsoft Purview Service Description, [Microsoft Purview Data Lifecycle Management & Records Management](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-data-lifecycle--records-management) section for feature-level licensing requirements.
