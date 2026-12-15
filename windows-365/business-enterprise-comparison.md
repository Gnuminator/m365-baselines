---
source: https://learn.microsoft.com/windows-365/business-enterprise-comparison
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WQ/zDmibVTrzcVJKMYdPyJtAvbM="
last_modified: Fri, 04 Dec 2026 03:32:41 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business-enterprise-comparison
sha256: e2a5534c506710c9f0522243542aab2e02e05e99803acb183ef6462d20135f5b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Compare Windows 365 Business and Enterprise

This article compares two editions: [Windows 365 Business](business/) and [Windows 365 Enterprise](enterprise/).

## General comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Domain Join | Microsoft Entra join without Azure Virtual Network (VNet) support. | Microsoft Entra join without VNet support. Microsoft Entra join with VNet support. Hybrid Microsoft Entra ID with VNet support. For other domain support, see [In development for Windows 365 Enterprise](enterprise/in-development). |

## Purchasing and licensing comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Purchase channels | Web direct, self-service, Cloud Solution Provider (CSP). | Web direct, Enterprise Agreements (EA), CSP. |
| License assignment | Microsoft 365 Admin Center or the Microsoft Entra admin center. | Microsoft 365 Admin Center or the Microsoft Entra portal. |
| Licensing requirements | No licensing pre-requirements to buy and deploy Windows 365 Business. Other features (like device management) can be used if users are licensed for Microsoft Endpoint Management. | Each user must be licensed for Windows 10 or 11 Enterprise (when available), Microsoft Intune, and Microsoft Entra ID P1. |
| Networking costs | Outbound data/month is based on the RAM of the Cloud PC:- 2-GB RAM = 12-GB outbound data- 4-GB or 8-GB RAM = 20-GB outbound data- 16-GB RAM = 40-GB outbound data- 32-GB RAM = 70-GB outbound data Data bandwidth may be restricted when these levels are exceeded. | When providing a network, Networking goes through the customer's Azure VNet and isn't included in the license. [Azure bandwidth pricing](https://azure.microsoft.com/pricing/details/bandwidth/) applies for these network usage costs. If using a Microsoft-hosted network, the same charges (as described in Windows 365 Business networking charges) apply. |
| User limits | Capped to 300 users per tenant. [Commercial Licensing Terms](https://www.microsoft.com/licensing/terms/productoffering/Windows365/MOSA) | No user per tenant. [Commercial Licensing Terms](https://www.microsoft.com/licensing/terms/productoffering/Windows365/MOSA) |

## Administrative comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Provisioning | Provisioning is simplified and uses default configurations. Cloud PCs are automatically provisioned with a standard image after a Cloud PC license is assigned. | Provisioning is configurable and customizable to the needs of the organization. Admins select the network, configure user permissions (local admin or not), and assign the policy to a Microsoft Entra group. Cloud PCs are then provisioned by using standard gallery images or custom images (admin choice). |
| Policy management | Not Supported. | Group Policy Objects (GPO) and Intune MDM are supported. |
| Application deployment | Supported only if you have Intune license. | Supported. |
| Windows updates | Default Windows Update client policies are configured for users. With an Intune license, these settings can be edited. | Can be managed by using Intune. |
| Device management | Device management is limited to assigning and unassigning of Cloud PC licenses in the Microsoft Admin Center. Some device management is possible in Microsoft Intune if you have an Intune license but Cloud PCs won't be visible in the Windows 365 page. | Microsoft Intune admin center options, including image management, link and access on-premises resources, granular targeting of policies, resizing Cloud PCs, other user experience settings, and all the policy-based management options available to physical devices. |
| Monitoring | Not supported. | Endpoint Analytics reporting and monitoring, service health, and operational health alerts. |
| Troubleshooting | Not supported | Microsoft Intune troubleshooting including the Troubleshooting page, device management actions, and reprovisioning of Cloud PCs to their initial state. |
| Partner/programmatic access | Not supported | Partners can manage Cloud PCs through Microsoft 365 Lighthouse or restful web APIs (Graph) to support Managed Service Provider tooling for up to 300 seats. |
| Universal Print | Not supported. | Supported. |

## End user comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Management | Users can [restart, reset, rename, and troubleshoot](end-user-access-cloud-pc#user-actions) their Cloud PCs on the Windows 365 homepage. | Users can [restart, rename, and troubleshoot](end-user-access-cloud-pc) their Cloud PCs on the Windows 365 homepage. |
| Role | By default, each user is a Standard User on their Cloud PC. To grant Local Administrator permissions to a specific user on a Cloud PC, see [Remote management actions](business/remotely-manage-business-cloud-pcs#remote-management-actions). To grant Local Administrator permissions for Cloud PCs that you create in the future, see [Change organizational default settings](business/change-organization-default-settings). | By default, each user is assigned a standard user role on their Cloud PC. This role can be changed by the admin in the Microsoft Intune admin center. |
| Access | Users can access their Cloud PC at windows365.microsoft.com or by using Microsoft Remote Desktop or the Windows app. | Users can access their Cloud PC at windows.cloud.microsoft or by using Microsoft Remote Desktop or the Windows app. |
| Platform | Any platform that supports [Microsoft Remote Desktop clients](/en-us/windows-server/remote/remote-desktop-services/clients/remote-desktop-clients) or the Windows app. | Any platform that supports [Microsoft Remote Desktop clients](/en-us/windows-server/remote/remote-desktop-services/clients/remote-desktop-clients) or the Windows app. |

## Security comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Conditional Access | Conditional Access policies can be deployed only by using Microsoft Entra ID with a Microsoft Entra ID P1 license. | Conditional Access policies can be deployed by using the Microsoft Intune admin center or Microsoft Entra ID. |
| [Per-user multi-factor authentication (MFA)](/en-us/azure/active-directory/authentication/howto-mfa-userstates) | Only MFA using [Microsoft Entra Conditional Access](/en-us/azure/active-directory/authentication/tutorial-enable-azure-mfa) is supported. Legacy per-user MFA isn't supported. | Legacy per-user MFA is supported for user connections to Microsoft Entra hybrid joined Cloud PCs. It's not supported for user connections to Microsoft Entra joined Cloud PCs. |
| Security baselines | Not supported. | Dedicated Security Baselines can be edited and deployed by using Microsoft Intune. |
| Microsoft Defender for Endpoint | Supported if the customer separately has the requisite E5 license. | Integration with Defender for Endpoint. If the customer has an E5 license, all Cloud PCs will respond to Defender for Endpoint policies and show up in MDE dashboards. |

## Support comparisons

| Capability | Windows 365 Business | Windows 365 Enterprise |
| --- | --- | --- |
| Support channels | Support tickets can be filed through the Microsoft 365 Admin Center. | Support tickets can be filed through Microsoft Intune (recommended) and the Microsoft 365 Admin Center. |
