---
source: https://learn.microsoft.com/office365/servicedescriptions/azure-information-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lqFXoPajQLjcTpnYYJMTubfShLU="
last_modified: Fri, 04 Dec 2026 02:52:18 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/azure-information-protection
sha256: 81de2dc8166238825d098e702288119135bd6872e39a570631987bb75558667f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Azure Information Protection service description - Service Descriptions

Note

The AIP P1 standalone offer is no longer available for new customers as of January 2024. Customers who previously relied on AIP Premium P1 standalone can access classification and labeling capabilities through Microsoft Purview Information Protection offerings available within Microsoft 365.

Microsoft Azure Information Protection (AIP) is part of Microsoft Purview Information Protection (MIP) and helps organizations discover, classify, protect, and govern sensitive information wherever it lives or travels. For more information, see [What is Microsoft Purview Information Protection?](/en-us/azure/information-protection/what-is-information-protection).

Azure Information Protection (AIP) has been on a multi-year modernization and integration journey with the goal of providing an advanced classification, labeling, and protection stack for our customers with Microsoft Purview Information Protection and Microsoft 365. As part of this journey, we have retired the AIP Unified Labeling add-in for Office in April 2024 and are encouraging customers who use it to migrate to the built-in labeling features within Office for better performance, reliability, and classification capabilities.

For more information on the AIP Unified Labeling add-in retirement, see this [blog](https://techcommunity.microsoft.com/t5/security-compliance-and-identity/retirement-notification-for-the-azure-information-protection/ba-p/3791908). For information on how to migrate from AIP to Microsoft Information Protection, go here. For information on moving from Azure Information Protection to built‑in sensitivity labeling in Microsoft 365, see [Manage sensitivity labels in Office apps](/en-us/purview/sensitivity-labels-office-apps).

## Available plans

For detailed plan information on subscriptions that enable users to utilize AIP service plans, see the [Microsoft 365 business plan comparison](https://aka.ms/M365BusinessPlans), [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans), and [Microsoft 365 Education plan comparison](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-product-and-services/microsoft-education/downloadables/Modern_Work_Plan_Comparison-Education.pdf) pages.

## Feature availability

The table below lists the Azure Information Protection features available across plans (certain caveats apply -- see the footnotes for further information).

| Feature | Purview Information Protection for Office 365 | Azure Information Protection Premium P1 | Azure Information Protection Premium P2 |
| --- | --- | --- | --- |
| Microsoft Purview Information Protection content consumption by using work or school accounts from policy-aware apps and services | Yes | Yes | Yes |
| Bring Your Own Key (BYOK) for customer-managed key provisioning life cycle^1^ | Yes | Yes | Yes |
| Custom templates, including departmental templates | Yes | Yes | Yes |
| Protection for on-premises Exchange and SharePoint content via Rights Management connector | Yes | Yes | Yes |
| Microsoft Purview Information Protection content creation by using work or school accounts | Yes | Yes | Yes |
| Integration with Microsoft Purview Message Encryption | Yes | Yes | Yes |
| Administrative controls^2^ | Yes | Yes | Yes |
| Protection for non-Microsoft Office file formats, including PTXT, PJPG, and PFILE (generic protection) | No | Yes | Yes |
| Manual, default, and mandatory document classification | No | Yes | Yes |
| Microsoft Purview Information Protection scanner for content discovery of on-premises files matching any of the sensitive information types | No | Yes | Yes |
| Microsoft Purview Information Protection scanner to apply a label to all files in an on-premises file server or repository | No | Yes | Yes |
| Document tracking and revocation | No | Yes | Yes |
| Microsoft Purview Information Protection software developer kit (SDK) to apply labels and protection to emails and files for all platforms – Windows, iOS, Mac OSX, Android, and Linux | No | Yes | Yes |
| Configure conditions for automatic and recommended classification | No | No | Yes |
| Microsoft Purview Double Key Encryption | No | No | Yes |
| Microsoft Purview Information Protection scanner for automated classification, labeling, and protection of supported on-premises files | No | No | Yes |

>
> ^1^ Azure subscription required to use configured key for Bring Your Own Key (BYOK). ^2^ Includes activating/deactivating the Rights Management service, onboarding controls for a phased deployment, usage logging, super user capability for eDiscovery and data recovery, bulk protect/unprotect of files using the client-side PowerShell on Windows.

## Learn more

### Microsoft Purview Information Protection details

- **Azure RMS**: The [Azure Rights Management service (Azure RMS)](/en-us/azure/information-protection/what-is-azure-rms) provides the data protection technology for Microsoft Purview Information Protection. Azure RMS is used with classification and labeling.
- **Microsoft Purview Information Protection scanner or client**: You must have an Information Protection plan for classification, labeling, and protection using the Information Protection scanner or client. For more information, see: [Microsoft 365 licensing guidance for security & compliance](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#information-protection), [Modern Work Plan Comparison](https://go.microsoft.com/fwlink/?linkid=2139145) (PDF download), [Microsoft Entra pricing | Microsoft Security](https://www.microsoft.com/security/business/identity-access-management/azure-ad-pricing).
- [**Calculator**](https://azure.microsoft.com/pricing/calculator/?service=information-protection): Estimate your monthly costs for Azure services.
- [**Documentation**](/en-us/azure/information-protection/): Review technical tutorials, videos, and more resources.
- **Double Key Encryption**: For more information regarding Double Key Encryption, go to [Information Protection: Double Key Encryption.](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#information-protection-double-key-encryption-for-microsoft-365)
- **Power BI** is included with Microsoft 365 E5/A5/G5; in all other plans, Power BI must be licensed separately.
- [**Product Details**](https://azure.microsoft.com/services/information-protection/): Learn more about Microsoft Purview Information Protection.
- [**Purchase FAQ**](https://azure.microsoft.com/pricing/faq/): Review Azure pricing frequently asked questions.
- **Scoping**: Except when using the Information Protection scanner feature, policies can be scoped to specific groups or users and registries can be edited to prevent unlicensed users from running classification or labeling features.
- **Sensitivity labeling**: For more information, go to [Information Protection: Sensitivity labeling](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#information-protection-sensitivity-labeling).
- **Subscription plans**: For more information about how you can purchase or evaluate Microsoft Purview Information Protection, and the different features that are available for the subscription plans, see the [Microsoft Purview Information Protection](/en-us/purview/information-protection) site.

### General information

- **Accessibility**: Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).
- **For questions**: If your question is not answered here, review the [Frequently asked questions for Microsoft Purview Information Protection](/en-us/azure/information-protection/faqs).
- **Licensing terms**: For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).
- **Messaging**: To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).
- **Support & SLA**: If you have any questions or need help, visit [Azure Support](https://azure.microsoft.com/support/options) and open a support case. We guarantee that end users will be able to create and consume IRM documents and emails 99.9% of the time. To learn more, visit the [SLA](/en-us/training/modules/choose-azure-services-sla-lifecycle) page. For support and SLA in Sovereign clouds, contact your local account.
