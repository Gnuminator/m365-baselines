---
source: https://learn.microsoft.com/entra/fundamentals/create-new-tenant
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JnauGK1hyoPHO/nu8QoylgHBeZU="
last_modified: Sat, 05 Dec 2026 08:48:30 GMT
learn_updated_at: 2026-08-21T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/create-new-tenant
sha256: 3b8a91cca5487619714482563b2e83afea8c70c0d0de6da034477357c7e460ef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart - Access and create new tenant - Microsoft Entra

## Overview

You can perform all of your administrative tasks using the Microsoft Entra admin center, including creating a new tenant for your organization.

In this quickstart article, you learn how to create a basic tenant for your organization.

Note

Only paid customers can create a new Workforce tenant in Microsoft Entra ID. Customers using a free tenant, or a trial subscription won't be able to create additional tenants from the Microsoft Entra admin center. Customers facing this scenario who need a new tenant can sign up for a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).

## Create a new tenant for your organization

After you sign in to the [Azure portal](https://portal.azure.com), you can create a new tenant for your organization. Your new tenant represents your organization and helps you to manage a specific instance of Microsoft Cloud services for your internal and external users.

Note

- If you're unable to create a Microsoft Entra ID or Azure AD B2C tenant, review your user settings page to ensure that tenant creation isn't switched off. If it isn't enabled you must be assigned at least the [Tenant Creator](../identity/role-based-access-control/permissions-reference#tenant-creator) role.
- This article doesn't cover creating an *external* tenant configuration for consumer-facing apps; learn more about using [Microsoft Entra External ID](../external-id/customers/overview-customers-ciam) for your customer identity and access management (CIAM) scenarios.
- If you're unable to create a Governed Workforce tenant, verify that you have either an [Enterprise Agreement (EA)](/en-us/azure/cost-management-billing/manage/understand-ea-roles) or [Pay-As-You-Go](https://azure.microsoft.com/pricing/offers/ms-azr-0003p?cid=msft_learn) subscription. Both [Microsoft Online Subscription Agreement (MOSA)](/en-us/azure/cost-management-billing/manage/view-all-accounts#microsoft-online-services-program) and [Microsoft Customer Agreement (MCA)](/en-us/azure/cost-management-billing/manage/view-all-accounts#microsoft-customer-agreement) billing accounts are supported. You also need the required Azure Resource Manager (ARM) permissions for the selected subscription through the Tenant Contributor or Subscription Owner/Creator role. To identify your billing account type, see [View your billing accounts in the Azure portal](/en-us/azure/cost-management-billing/manage/view-all-accounts).

### To create a new tenant

# [Workforce / B2C](#tab/workforce)
1. Sign in to the [Azure portal](https://portal.azure.com).
2. From the Azure portal menu, select **Microsoft Entra ID**.
3. Navigate to **Entra ID** &gt; **Overview** &gt; **Manage tenants**.
4. Select **Create**.

    ![Screenshot of Microsoft Entra ID - Overview page - Create a tenant.](media/create-new-tenant/portal.png)
5. On the Basics tab, select the type of tenant you want to create, either **Microsoft Entra ID** or **Microsoft Entra ID (B2C)**.

    Choose **Microsoft Entra ID** to create a workforce tenant for your organization's users and resources. Choose **Microsoft Entra ID (B2C)** only if you need an Azure AD B2C tenant. If **Microsoft Entra ID** is unavailable, review the prerequisites in the previous note, including paid customer requirements, tenant creation settings, and the Tenant Creator role.
6. Select **Next: Configuration** to move to the Configuration tab.
7. On the Configuration tab, enter the following information:

    ![Screenshot of Microsoft Entra ID - Create a tenant page - configuration tab.](media/create-new-tenant/create-new-tenant.png)

    - Type your desired Organization name (for example *Contoso Organization*) into the **Organization name** box.
    - Type your desired Initial domain name (for example *Contosoorg*) into the **Initial domain name** box.
    - Select your desired Country/Region or leave the *United States* option in the **Country or region** box.
8. Select **Next: Review + Create**. Review the information you entered and if the information is correct, select **Create** in the lower left corner.

Your new tenant is created with the domain contoso.onmicrosoft.com.

# [Secure add-on tenant creation](#tab/governed-workforce)
Use the secure add-on tenant creation flow to create a new Governed Workforce tenant. This process creates the tenant and automatically establishes a [governance relationship](../id-governance/tenant-governance/governance-relationships) with your home tenant.

### Define the default governance policy template

In order to automatically establish governance relationships with add-on tenants, you first need to define the default governance policy template.

1. Sign in to the governing tenant as an administrator.
2. Navigate to Templates.
3. Select the default policy template and configure the following options as needed:

    - **Delegated administration**: Select one or more Microsoft Entra built-in roles and assign them to a role assignable security group in the governing tenant. Members of this group can use their governing tenant credentials to sign in to the governed tenant without needing an account in the governed tenant. Each group can have multiple role assignments, and each policy template can have multiple groups defined.
    - **Multitenant application management**: Select a custom, multitenant application. The governed tenant creates a service principal with the same permissions when you establish the relationship.

### Create the tenant

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **Entra ID** &gt; **Overview** &gt; **Manage tenants**.
3. Select **Create**.
4. On the Basics tab, select **Governed Workforce** to access the secure add-on tenant creation feature.
5. Select **Next: Configuration** to move to the Configuration tab.
6. On the Configuration tab, enter the following information:

    - Type your desired Organization name (for example *Contoso Organization*) into the **Organization name** box.
    - Type your desired Initial domain name (for example *Contosoorg*) into the **Initial domain name** box.
    - Select your desired Country/Region or leave the *United States* option in the **Country or region** box.
    - Select your desired cloud subscription and resource group for storing the Microsoft Entra ID Free billing asset for your new tenant.

    Note

    Use either an [Enterprise Agreement (EA)](/en-us/azure/cost-management-billing/manage/understand-ea-roles) or [Pay-As-You-Go](https://azure.microsoft.com/pricing/offers/ms-azr-0003p?cid=msft_learn) subscription. Both [Microsoft Online Subscription Agreement (MOSA)](/en-us/azure/cost-management-billing/manage/view-all-accounts#microsoft-online-services-program) and [Microsoft Customer Agreement (MCA)](/en-us/azure/cost-management-billing/manage/view-all-accounts#microsoft-customer-agreement) billing accounts are supported. You also need the required Azure Resource Manager (ARM) permissions for the selected subscription through the Tenant Contributor or Subscription Owner/Creator role. To identify your billing account type, see [View your billing accounts in the Azure portal](/en-us/azure/cost-management-billing/manage/view-all-accounts).
7. Select **Next: Review + Create**. Review the information you entered and if the information is correct, select **Create** in the lower left corner.

Your new tenant is created with the domain contoso.onmicrosoft.com. If you defined a governance policy template, a tenant governance relationship is automatically formed between your home tenant and your newly created tenant. Your billing account now shows a Microsoft Entra ID Free billing asset linked to your newly created tenant under the selected subscription and resource group.

To learn more about governance relationships and policy templates, see [Governance relationships](../id-governance/tenant-governance/governance-relationships) and [Governance policy templates](../id-governance/tenant-governance/governance-policy-templates).

---

## Your user account in the new tenant

By default, the user who creates a Microsoft Entra tenant is automatically assigned the [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role.

By default, you're also listed as the [technical contact](/en-us/microsoft-365/admin/manage/change-address-contact-and-more#what-do-these-fields-mean) for the tenant. Technical contact information is something you can change in [**Properties**](https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/Properties).

Microsoft recommends that organizations have two cloud-only emergency access accounts permanently assigned the [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role. These accounts are highly privileged and aren't assigned to specific individuals. The accounts are limited to emergency or "break glass" scenarios where normal accounts can't be used or all other administrators are accidentally locked out. These accounts should be created following the [emergency access account recommendations](/en-us/entra/identity/role-based-access-control/security-emergency-access).

## Clean up resources

If you're not going to continue to use this tenant, you can delete the tenant using the following steps:

- Ensure that you're signed in to the directory that you want to delete through the **Directory + subscription** filter in the Azure portal. Switch to the target directory if needed.
- Select **Microsoft Entra ID**, and then on the **Contoso - Overview** page, select **Delete directory**.

    The tenant and its associated information are deleted.

    ![Screenshot of Overview page, with highlighted Delete directory button.](media/create-new-tenant/delete-new-tenant.png)
