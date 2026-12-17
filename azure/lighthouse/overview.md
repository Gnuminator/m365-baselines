---
source: https://learn.microsoft.com/azure/lighthouse/overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "a1nbx5h0Z2jPs1gmeLmZNgsJqIA="
last_modified: Fri, 04 Dec 2026 05:14:12 GMT
learn_updated_at: 2026-01-21T23:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/lighthouse/overview
sha256: e9dfdda1cbb57fe2f37c2a9181814947eb044cdb08eed5b360cfe06573f99b9c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Azure Lighthouse? - Azure Lighthouse

Azure Lighthouse enables multitenant management with scalability, higher automation, and enhanced governance across resources.

By using Azure Lighthouse, service providers can deliver managed services through [comprehensive and robust tooling built into the Azure platform](concepts/architecture). Customers maintain control over who has access to their tenant, which resources they can access, and what actions they can take. [Enterprise organizations](concepts/enterprise) managing resources across multiple tenants can use Azure Lighthouse to streamline management tasks.

By using [cross-tenant management experiences](concepts/cross-tenant-management-experience), you can work more efficiently with Azure services such as [Azure Policy](how-to/policy-at-scale), [Microsoft Sentinel](how-to/manage-sentinel-workspaces), [Azure Arc](how-to/manage-hybrid-infrastructure-arc), and many more. Users can see what changes were made and by whom [in the customer tenant's activity log](how-to/view-service-provider-activity).

![Diagram showing an overview of how Azure Lighthouse works.](media/azure-lighthouse-overview.jpg)

## Benefits of Azure Lighthouse

Azure Lighthouse helps service providers efficiently build and deliver managed services. Benefits include:

- **Management at scale**: Customer engagement and life-cycle operations to manage customer resources are easier and more scalable. Use existing APIs, management tools, and workflows with delegated resources, including [machines hosted outside of Azure](how-to/manage-hybrid-infrastructure-arc), regardless of the regions in which they're located.
- **Greater visibility and control for customers**: Customers have precise control over the scopes they delegate and the permissions that are allowed. They can [audit service provider actions](how-to/view-service-provider-activity) and [remove access completely](how-to/remove-delegation) at any time.
- **Comprehensive and unified platform tooling**: Azure Lighthouse works with existing tools and APIs, [Azure managed applications](concepts/managed-applications), and partner programs like the [Cloud Solution Provider (CSP) program](concepts/cloud-solution-provider). This flexibility supports key service provider scenarios, including multiple licensing models such as EA, CSP, and pay-as-you-go. You can integrate Azure Lighthouse into your existing workflows and applications, and track your impact on customer engagements by [linking your partner ID](/en-us/azure/cost-management-billing/manage/link-partner-id).

## Azure Lighthouse capabilities

Azure Lighthouse includes multiple ways to streamline engagement and management:

- **Azure delegated resource management**: [Manage your customers' Azure resources securely from within your own tenant](concepts/architecture), without having to switch context and control planes. Customers can delegate subscriptions and resource groups to specified users and roles in the managing tenant, with the ability to remove access as needed.
- **New Azure portal experiences**: View cross-tenant information in the [**My customers** page](how-to/view-manage-customers) in the Azure portal, or [work directly in the context of a delegated subscription](how-to/view-manage-customers#work-in-the-context-of-a-delegated-subscription). Customers can view and manage provider access in the [**Service providers** page](how-to/view-manage-service-providers).
- **Azure Resource Manager templates**: Use ARM templates to [onboard delegated customer resources](how-to/onboard-customer) and [perform cross-tenant management tasks](samples/).
- **Managed Service offers in Microsoft Marketplace**: [Offer your services to customers](concepts/managed-services-offers) through private or public offers, and automatically onboard them to Azure Lighthouse.

Tip

A similar offering, [Microsoft 365 Lighthouse](/en-us/microsoft-365/lighthouse/m365-lighthouse-overview), helps service providers onboard, monitor, and manage their Microsoft 365 customers at scale.

## Azure Lighthouse pricing and availability

There's no extra cost for using Azure Lighthouse to manage Azure resources. Any Azure customer or partner can use Azure Lighthouse.

## Azure Lighthouse cross-region and cloud considerations

Azure Lighthouse is a nonregional service. You can manage delegated resources that are located in different [regions](/en-us/azure/cloud-adoption-framework/ready/azure-setup-guide/regions). However, you can't delegate resources across a [national cloud](/en-us/entra/identity-platform/authentication-national-cloud) and the Azure public cloud, or across two separate national clouds.

## Support for Azure Lighthouse

For help with Azure Lighthouse, [open a support request](../azure-portal/supportability/how-to-create-azure-support-request) in the Azure portal. Describe your problem to get solutions and support. Choose **Lighthouse** (under **Monitoring & Management**) as the service if it isn't automatically selected.
