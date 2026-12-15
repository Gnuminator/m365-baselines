---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-create-custom-sync-rule
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8U0MVxWMrsuZv35ZpYJ3uQ9nRu4="
last_modified: Sat, 05 Dec 2026 09:54:04 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-create-custom-sync-rule
sha256: fa21d9907d45554ae7c7ee8ed45901055ab05980c5a66b0f25850584e187dafe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to customize a synchronization rule in Microsoft Entra Connect' - Microsoft Entra ID

## **Recommended Steps**

You can use the synchronization rule editor to edit or create a new synchronization rule. You need to be an advanced user to make changes to synchronization rules. Any wrong changes may result in deletion of objects from your target directory. Please review the Recommended Documents section. To modify a synchronization rule, go through following steps:

- Launch the synchronization editor from the application menu in desktop as shown below:

    ![Synchronization Rule Editor Menu](media/how-to-connect-create-custom-sync-rule/how-to-connect-create-custom-sync-rule/syncruleeditormenu.png)
- In order to customize a default synchronization rule, clone the existing rule by clicking the “Edit” button on the Synchronization Rules Editor, which will create a copy of the standard default rule and disable it. Save the cloned rule with a precedence less than 100. Precedence determines what rule wins(lower numeric value) a conflict resolution if there's an attribute flow conflict.

    ![Synchronization Rule Editor](media/how-to-connect-create-custom-sync-rule/how-to-connect-create-custom-sync-rule/clonerule.png)
- When modifying a specific attribute, ideally you should only keep the modifying attribute in the cloned rule. Then enable the default rule so that modified attribute comes from cloned rule and other attributes are picked from default standard rule.
- In the case where the calculated value of the modified attribute is NULL, in your cloned rule, and isn't NULL in the default standard rule then, the not NULL value will win and will replace the NULL value. If you don’t want a NULL value to be replaced with a not NULL value, then assign AuthoritativeNull in your cloned rule.
- To modify an **Outbound** rule, change filter from the synchronization rule editor.

## **Recommended Documents**

- [Microsoft Entra Connect Sync: Technical Concepts](how-to-connect-sync-technical-concepts)
- [Microsoft Entra Connect Sync: Understanding the architecture](concept-azure-ad-connect-sync-architecture)
- [Microsoft Entra Connect Sync: Understanding Declarative Provisioning](concept-azure-ad-connect-sync-declarative-provisioning)
- [Microsoft Entra Connect Sync: Understanding Declarative Provisioning Expressions](concept-azure-ad-connect-sync-declarative-provisioning-expressions)
- [Microsoft Entra Connect Sync: Understanding the default configuration](concept-azure-ad-connect-sync-default-configuration)
- [Microsoft Entra Connect Sync: Understanding Users, Groups, and Contacts](concept-azure-ad-connect-sync-user-and-contacts)
- [Microsoft Entra Connect Sync: Shadow attributes](how-to-connect-syncservice-shadow-attributes)
