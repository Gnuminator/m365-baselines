---
source: https://learn.microsoft.com/entra/identity-platform/quickstart-register-app
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "DGC6Yg21bC1GTdiMkh84BdbyTY8="
last_modified: Sat, 05 Dec 2026 08:37:10 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app
sha256: c1afa94404b061bd15d7ba4c036127ab03641325972e822518a1cc68df0fc736
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to Register an App in Microsoft Entra ID" - Microsoft identity platform

In this how-to guide, you learn how to register an application in Microsoft Entra ID. This process is essential for establishing a trust relationship between your application and the Microsoft identity platform. By completing this quickstart, you enable identity and access management (IAM) for your app, allowing it to securely interact with Microsoft services and APIs.

## Prerequisites

- An Azure account that has an active subscription. [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- The Azure account must be at least an [Application Developer](../identity/role-based-access-control/permissions-reference#application-developer).
- A workforce or external tenant. You can use your **Default Directory** for this quickstart. If you need an external tenant, complete [set up an external tenant](/en-us/entra/external-id/customers/quickstart-tenant-setup).

## Register an application

Registering your application in Microsoft Entra establishes a trust relationship between your app and the Microsoft identity platform. The trust is unidirectional. Your app trusts the Microsoft identity platform, and not the other way around. Once created, you can't move the application object between different tenants.

Follow these steps to create the app registration:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Application Developer](../identity/role-based-access-control/permissions-reference#application-developer).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to the tenant in which you want to register the application.
3. Browse to **Entra ID** &gt; **App registrations** and select **New registration**.
4. Enter a meaningful **Name** for your app; for example, *identity-client-app*. App users can see this name, and you can change it at any time. You can have multiple app registrations with the same name.
5. Under **Supported account types**, open the drop-down and select who can use the application. We recommend **Single tenant only - &lt;your tenant&gt;** for most applications. Refer to the table for more information on each option.

    | Supported account types | Description |
    | --- | --- |
    | **Single tenant only - &lt;your tenant&gt;** | For *single-tenant* apps for use only by users (or guests) in *your* tenant. |
    | **Multiple Entra ID tenants** | For *multitenant* apps when you want users in *any* Microsoft Entra tenant to be able to use your application. Ideal for software-as-a-service (SaaS) applications that you intend to provide to multiple organizations. |
    | **Any Entra ID Tenant + Personal Microsoft accounts** | For *multitenant* apps that support both organizational and personal Microsoft accounts (for example, Skype, Xbox, Live, Hotmail). |
    | **Personal accounts only** | For apps used only by personal Microsoft accounts (for example: Xbox, Live, Hotmail). |
6. Select **Register** to complete the app registration.
7. The application's **Overview** page is displayed. Record the **Application (client) ID**, which uniquely identifies your application and is used in your application's code as part of validating the security tokens it receives from the Microsoft identity platform.

Important

New app registrations are hidden to users by default. When you're ready for users to see the app on their [My Apps page](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510) you can enable it. To enable the app, navigate to **Entra ID** &gt; **Enterprise apps** in the Microsoft Entra admin center and select the app. Then set **Visible to users?** to **Yes** on the **Properties** page.

## Grant admin consent (external tenants only)

Once you register your application, it gets assigned the **User.Read** permission. However, for external tenants, the customer users can't consent to permissions themselves. You as the admin must consent to this permission on behalf of all the users in the tenant:

1. Select **API permissions** under **Manage** on your app registration's **Overview** page.
2. Select **Grant admin consent for &lt; tenant name &gt;**, then select **Yes**.
3. Select **Refresh**, then verify that **Granted for &lt; tenant name &gt;** appears under **Status** for the permission.
