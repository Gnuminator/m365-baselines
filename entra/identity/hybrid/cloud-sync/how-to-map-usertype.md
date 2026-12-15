---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-map-usertype
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "51XoW+HzOUeMcQDU8WqvIKLWVC8="
last_modified: Sat, 05 Dec 2026 09:53:57 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-map-usertype
sha256: 442a08fc9aed8c9770519f0065cf3ae9c4bd3f05330652fd4942afcdf9b991bb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use map UserType with Microsoft Entra Cloud Sync - Microsoft Entra ID

Cloud sync supports synchronization of the **UserType** attribute for User objects.

By default, the **UserType** attribute isn't enabled for synchronization because there's no corresponding **UserType** attribute in on-premises Active Directory. You must manually add this mapping for synchronization. Before you do this step, you must take note of the following behavior enforced by Microsoft Entra ID:

- Microsoft Entra-only accepts two values for the **UserType** attribute: Member and Guest.
- If the **UserType** attribute isn't mapped in cloud sync, Microsoft Entra users created through directory synchronization would have the **UserType** attribute set to Member.

Before you add a mapping for the **UserType** attribute, you must first decide how the attribute is derived from on-premises Active Directory. The following approaches are the most common:

- Designate an unused on-premises Active Directory attribute, such as extensionAttribute1, to be used as the source attribute. The designated on-premises Active Directory attribute should be of the type string, be single-valued, and contain the value Member or Guest.
- If you choose this approach, you must ensure that the designated attribute is populated with the correct value for all existing user objects in on-premises Active Directory that are synchronized to Microsoft Entra ID before you enable synchronization of the **UserType** attribute.

## Add the UserType mapping

To add the **UserType** mapping:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Under **Configuration**, select your configuration.
2. Under **Manage attributes**, select **Click to edit mappings**.

    ![Screenshot that shows editing the attribute mappings.](media/how-to-map-usertype/usertype-1.png)
3. Select **Add attribute mapping**.

    ![Screenshot that shows adding a new attribute mapping.](media/how-to-map-usertype/usertype-2.png)
4. Select the mapping type. You can do the mapping in one of three ways:

- A direct mapping, for example, from an Active Directory attribute
- An expression, such as IIF(InStr([userPrincipalName], "@partners") &gt; 0,"Guest","Member")
- A constant, for example, make all user objects as Guest

    ![Screenshot that shows adding a UserType attribute.](media/how-to-map-usertype/usertype-3.png)

1. In the **Target attribute** dropdown box, select **UserType**.
2. Select **Apply** at the bottom of the page to create a mapping for the Microsoft Entra ID **UserType** attribute.
