---
source: https://learn.microsoft.com/entra/identity-platform/howto-remove-app
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "FSL29prhmkiFsVU8HoScol+xPD0="
last_modified: Sat, 05 Dec 2026 09:17:25 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/howto-remove-app
sha256: 76715c618e9933900336fef74411fb5d78ef5a1d35df3fa2ff96a35ecfecee46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to: Remove a registered app from the Microsoft identity platform - Microsoft identity platform

Enterprise developers and software-as-a-service (SaaS) providers who have registered applications with the Microsoft identity platform may need to remove an application's registration.

Tip

Before permanently removing an application, consider [deactivating it](../identity/enterprise-apps/deactivate-application-portal) instead. Deactivation prevents token issuance while preserving the application configuration for investigation or potential reactivation, making it a less destructive alternative to deletion.

In the following sections, you learn how to:

- Remove an application authored by you or your organization
- Remove an application authored by another organization

## Prerequisites

- An [application registered in your Microsoft Entra tenant](quickstart-register-app)

## Remove an application authored by you or your organization

Applications that you or your organization have registered are represented by both an application object and service principal object in your tenant. For more information, see [Application objects and service principal objects](app-objects-and-service-principals).

Note

Deleting an application will also delete its service principal object in the application's home directory. For multitenant applications, service principal objects in other directories will not be deleted.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../identity/role-based-access-control/permissions-reference#cloud-application-administrator).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to the tenant containing the app registration from the **Directories + subscriptions** menu.
3. Browse to **Entra ID** &gt; **App registrations** and then select the application that you want to configure. Once you've selected the app, you see the application's **Overview** page.
4. From the **Overview** page, select **Delete**.
5. Read the deletion consequences. Check the box if one appears at the bottom of the pane.
6. Select **Delete** to confirm that you want to delete the app.

## Remove an application authored by another organization

If you're viewing **App registrations** in the context of a tenant, a subset of the applications that appear under the **All apps** tab are from another tenant and were registered into your tenant during the consent process. More specifically, they're represented by only a service principal object in your tenant, with no corresponding application object. For more information on the differences between application and service principal objects, see [Application and service principal objects in Microsoft Entra ID](app-objects-and-service-principals).

In order to remove an application’s access to your directory (after having granted consent), the company administrator must remove its service principal. The administrator must have at least the [Privileged Role Administrator](../identity/role-based-access-control/permissions-reference#privileged-role-administrator) access. To learn how to delete a service principal, see [Delete an enterprise application](../identity/enterprise-apps/delete-application-portal).
