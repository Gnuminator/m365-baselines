---
source: https://learn.microsoft.com/purview/legacy/concept-self-service-data-access-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hv96ry/5g74yRqOCc0C92huE5Tw="
last_modified: Wed, 09 Dec 2026 06:50:06 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/concept-self-service-data-access-policy
sha256: 29181d9a129a7ef4fa8bedb1caab2eac979b5db9c4a95e93fd6280ba4c256e6b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview Self-service access concepts

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

This article helps you understand Microsoft Purview Self-service data access policy.

Important

Microsoft Purview Self-service data access policy is currently in PREVIEW. The [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

## Important limitations

The self-service data access policy is only supported when the prerequisites mentioned in [Data Policy Enforcement](../how-to-enable-data-policy-enforcement#prerequisites) are satisfied.

## Overview

Microsoft Purview Self-service data access workflow allows data consumer to request access to data when browsing or searching for data. Once the data access request is approved, a policy gets auto-generated to grant access to the requestor provided the data source is enabled for Data Policy Enforcement. Currently, self-service data access policy is supported for storage accounts, containers, folders, and files.

A **workflow admin** needs to map a self-service data access workflow to a collection. Collection is logical grouping of data sources that are registered within Microsoft Purview. **Only data source(s) that are registered** for Data Policy Enforcement has self-service policies auto-generated.

## Terminology

- **Data consumer** is anyone who uses the data. Example, a data analyst accessing marketing data for customer segmentation. Data consumer and data requestor will be used interchangeably within this document.
- **Collection** is logical grouping of data sources that are registered within Microsoft Purview.
- **Self-service data access workflow** is the workflow that is initiated when a data consumer requests access to data.
- **Approver** is either a security group, a Microsoft Entra user, or a Microsoft Entra group that can approve self-service access requests.

## How to use Microsoft Purview self-service data access policy

Microsoft Purview allows organizations to catalog metadata about all registered data assets. It allows data consumers to search for or browse to the required data asset.

With self-service data access workflow, data consumers can not only find data assets but also request access to the data assets. When the data consumer requests access to a data asset, the associated self-service data access workflow is triggered.

A default self-service data access workflow template is provided with every Microsoft Purview account. The default template can be amended to add more approvers and/or set the approver's email address. For more details, refer [Create and enable self-service data access workflow](../how-to-workflow-self-service-data-access-hybrid).

Whenever a data consumer requests access to a dataset, the notification is sent to the workflow approver(s). The approver(s) can view the request and approve it either from Microsoft Purview governance portal or from within the email notification. When the request is approved, a policy is auto-generated and applied against the respective data source. Self-service data access policy gets auto-generated only if the data source is registered for **Data Policy Enforcement**. The prerequisites mentioned within the [Data Policy Enforcement](../how-to-enable-data-policy-enforcement#prerequisites) have to be satisfied.

Data consumer can access the requested dataset using tools such as Power BI or Azure Synapse Analytics workspace.

Note

Users won't be able to browse to the asset using the Azure portal or Storage explorer if the only permission granted is read/modify access at the file or folder level of the storage account.

Caution

Folder level permission is required to access data in ADLS Gen 2 using Power BI. Additionally, resource sets aren't supported by self-service policies. Hence, folder level permission needs to be granted to access resource set files such as CSV or parquet.
