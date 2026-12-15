---
source: https://learn.microsoft.com/entra/identity/domain-services/delete
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lQcKeqiQa3Gs3RB3LkG//Yyav2M="
last_modified: Sat, 05 Dec 2026 09:53:29 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/domain-services/delete
sha256: 0c1afef59f71e819f9ba4bb248b45f0b6cc868906f2c06cc0a89f1851fb26f5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete Microsoft Entra Domain Services - Microsoft Entra ID

If you no longer need a Microsoft Entra Domain Services managed domain, you can delete it. There's no way to turn off or temporarily disable a Domain Services managed domain. Deleting the managed domain doesn't delete or have any other impact on the Microsoft Entra tenant.

This article shows you how to use the Microsoft Entra admin center to delete a managed domain.

Warning

**Deletion is permanent and can't be reversed.** When you delete a managed domain, the following steps occur:

- Domain controllers for the managed domain are deprovisioned and removed from the virtual network.
- Data on the managed domain is deleted permanently. This data includes custom OUs, GPOs, custom DNS records, service principals, GMSAs, and so on. that you created.
- Machines joined to the managed domain lose their trust relationship with the domain and need to be unjoined from the domain.
- You can't sign in to these machines using corporate AD credentials. Instead, you must use the local administrator credentials for the machine.

## Delete the managed domain

To delete a managed domain, complete the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Administrator](../role-based-access-control/permissions-reference#global-administrator).
2. Search for and select **Microsoft Entra Domain Services**.
3. Select the name of your managed domain, such as *aaddscontoso.com*.
4. On the **Overview** page, select **Delete**. To confirm the deletion, type the domain name of the managed domain again, then select **Delete**.

It can take 15-20 minutes or more to delete the managed domain.
