---
source: https://learn.microsoft.com/entra/identity-platform/howto-modify-supported-accounts
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "dqQlaBZr6k62rKlnf0TZtCxxNXk="
last_modified: Sat, 05 Dec 2026 08:49:46 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/howto-modify-supported-accounts
sha256: c815762401bbc98f954a807bfd4838900b29641d763eeda8244c1e9f57cd63b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to: Change the account types supported by an application - Microsoft identity platform

When you registered your application with the Microsoft identity platform, you specified who--which account types--can access it. For example, you might've specified accounts only in your organization, which is a *single-tenant* app. Or, you might've specified accounts in any organization (including yours), which is a *multi-tenant* app.

In the following sections, you learn how to modify your app's registration to change who, or what types of accounts, can access the application.

## Prerequisites

- An [application registered in your Microsoft Entra tenant](quickstart-register-app)

## Change the application registration to support different accounts

To specify a different setting for the account types supported by an existing app registration:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Application Developer](../identity/role-based-access-control/permissions-reference#application-developer).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to the tenant containing the app registration from the **Directories + subscriptions** menu.
3. Browse to **Entra ID** &gt; **App registrations**.
4. Select your application, and then select **Manifest** to use the manifest editor.
5. Download the manifest JSON file locally.
6. Now, specify who can use the application, sometimes referred to as the *sign-in audience*. Find the *signInAudience* property in the manifest JSON file and set it to one of the following property values:

    | Property value | Supported account types | Description |
    | --- | --- | --- |
    | **AzureADMyOrg** | Accounts in this organizational directory only (Microsoft only - Single tenant) | All user and guest accounts in your directory can use your application or API. Use this option if your target audience is internal to your organization. |
    | **AzureADMultipleOrgs** | Accounts in any organizational directory (Any Microsoft Entra directory - Multitenant) | All users with a work or school account from Microsoft can use your application or API. This includes schools and businesses that use Office 365. Use this option if your target audience is business or educational customers and to enable multitenancy. |
    | **AzureADandPersonalMicrosoftAccount** | Accounts in any organizational directory (Any Microsoft Entra directory - Multitenant) and personal Microsoft accounts (such as Skype, Xbox) | All users with a work or school, or personal Microsoft account can use your application or API. It includes schools and businesses that use Office 365 as well as personal accounts that are used to sign in to services like Xbox and Skype. Use this option to target the widest set of Microsoft identities and to enable multitenancy. |
    | **PersonalMicrosoftAccount** | Personal Microsoft accounts only | Personal accounts that are used to sign in to services like Xbox and Skype. Use this option to target the widest set of Microsoft identities. |
7. Save your changes to the JSON file locally, then select **Upload** in the manifest editor to upload the updated manifest JSON file.

### Why changing to multi-tenant can fail

Switching an app registration from single- to multi-tenant can sometimes fail due to Application ID URI (App ID URI) name collisions. An example App ID URI is `https://contoso.onmicrosoft.com/myapp`.

The App ID URI is one of the ways an application is identified in protocol messages. For a single-tenant application, the App ID URI need only be unique within that tenant. For a multi-tenant application, it must be globally unique so Microsoft Entra ID can find the app across all tenants. Global uniqueness is enforced by requiring that the App ID URI's host name matches one of the Microsoft Entra tenant's [verified publisher domains](howto-configure-publisher-domain).

For example, if the name of your tenant is *contoso.onmicrosoft.com*, then `https://contoso.onmicrosoft.com/myapp` is a valid App ID URI. If your tenant has a verified domain of *contoso.com*, then a valid App ID URI would also be `https://contoso.com/myapp`. If the App ID URI doesn't follow the second pattern, `https://contoso.com/myapp`, converting the app registration to multi-tenant fails.

For more information about configuring a verified publisher domain, see [Configure a verified domain](howto-configure-publisher-domain).
