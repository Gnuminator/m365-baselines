---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-delete-external-tenant-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NVzCbwaeslWshRpFHwtuypMRUY8="
last_modified: Sat, 05 Dec 2026 09:10:38 GMT
learn_updated_at: 2026-02-06T23:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-delete-external-tenant-portal
sha256: 22262f1db94fdf5aa0ce606c5a1490521b1c761581e12c0b8ea1d59aee3e9ec7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete an external tenant - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

You can't delete an external tenant until it passes several checks. These checks reduce the risk that deleting an external tenant negatively affects user access. For example, if the tenant associated with a subscription is unintentionally deleted, users can't access the Azure resources for that subscription.

## Prerequisites

- A Microsoft Entra External ID external tenant that you want to delete.
- There are no users in the external tenant, except one [Global Administrator](../../identity/role-based-access-control/permissions-reference#global-administrator) who will delete the tenant. You must delete any other users before you can delete the tenant.
- There are no applications in the tenant. Make sure that you remove all applications including the **b2c-extensions-app**. You must delete all apps listed under **App registrations** in the **All applications** section before proceeding with the deletion.

## Delete the external tenant

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to your external tenant from the **Directories + subscriptions** menu.
3. Browse to **Entra ID** &gt; **Overview** &gt; **Manage tenants**.
4. Select the tenant you want to delete, and then select **Delete**.

    ![Screenshot that shows how to delete the tenant.](media/how-to-create-external-tenant-portal/delete-tenant.png)
5. You might need to complete required actions before you can delete the tenant. For example, you might need to delete all user flows in the tenant. If you're ready to delete the tenant, select **Delete**.

The tenant and its associated information are deleted.
