---
source: https://learn.microsoft.com/entra/external-id/customers/quickstart-tenant-setup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IwGAoBRb1pc3uohoX52xPs/eYWI="
last_modified: Tue, 08 Dec 2026 09:55:56 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/quickstart-tenant-setup
sha256: c9d661a48bc470b8f445e88a6cda54410a3af63c11dbeac4f436815ad71cd783
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# External Tenant Quickstart - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Microsoft Entra External ID offers a customer identity access management (CIAM) solution that lets you create secure, customized sign-in experiences for your apps and services. You'll need to create a tenant with external configurations in the Microsoft Entra admin center to get started. Once the tenant with external configurations is created, you can access it in both the Microsoft Entra admin center and the Azure portal.

In this quickstart, you'll learn how to create a tenant with external configurations if you already have an Azure subscription.

## Prerequisites

- An Azure subscription.
- An Azure account that's been assigned at least the [Tenant Creator](/en-us/entra/identity/role-based-access-control/permissions-reference#tenant-creator) role scoped to the subscription.

## Create a new tenant with external configurations

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **Entra ID** &gt; **Overview** &gt; **Manage tenants**.
3. Select **Create**.

    ![Screenshot of the create tenant option.](media/how-to-create-external-tenant-portal/create-tenant.png)
4. Select **External**, and then select **Continue**.

    ![Screenshot of the select tenant type screen.](media/how-to-create-external-tenant-portal/select-tenant-type.png)
5. On the **Basics** tab, in the **Create a tenant** page, enter the following information:

    ![Screenshot of the Basics tab.](media/how-to-create-external-tenant-portal/add-basics-to-external-tenant.png)

    - Type your desired **Tenant Name** (for example *Contoso Customers*).
    - Type your desired **Domain Name** (for example *Contosocustomers*).
    - Select your desired **Location**. This selection can't be changed later.
6. Select **Next: Add a subscription**.
7. On the **Add a subscription** tab, enter the following information:

    - Next to **Subscription**, select your subscription from the menu.
    - Next to **Resource group**, select a resource group from the menu. If there are no available resource groups, select **Create new**, add a name, and then select **OK**.
    - If **Resource group location** appears, select the geographic location of the resource group from the menu.

    ![Screenshot that shows the subscription settings.](media/how-to-create-external-tenant-portal/add-subscription.png)
8. Select **Next: Review + create**. If the information that you entered is correct, select **Create**. The tenant creation process can take up to 30 minutes. You can monitor the progress of the tenant creation process in the **Notifications** pane. Once the tenant is created, you can access it in both the Microsoft Entra admin center and the Azure portal.

    ![Screenshot that shows the link to the new tenant.](media/how-to-create-external-tenant-portal/tenant-successfully-created.png)

## Customize your tenant with a guide

Our guide will walk you through the process of setting up a user and configuring a sample app in just a few minutes. This means that you can quickly and easily test out different sign-in and sign-up options and set up a sample app to see what works best for you. This guide is available in any external tenant.

Note

The guide won’t run automatically in external tenants that you created with the steps above. If you want to run the guide, follow the steps below.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to your external tenant from the **Directories + subscriptions** menu.
3. Browse to **Home** &gt; **Tenant overview**.
4. On the Get started tab, select **Start the guide**.

    ![Screenshot that shows how to start the guide.](media/how-to-create-external-tenant-portal/guide-link.png)

This link will take you to the [guide](quickstart-get-started-guide), where you can customize your tenant in three easy steps.

Note

You can also set up and customize your external tenant directly within Visual Studio Code using the [Microsoft Entra External ID extension for Visual Studio Code](https://aka.ms/ciamvscode/quickstarts/marketplace). For more information, see our [quickstart guide](https://aka.ms/ciamvscode/quickstartguide).
