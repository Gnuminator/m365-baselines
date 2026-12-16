---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yhQV4eJhIHlgDjHC4BN+kmiJnT8="
last_modified: Sat, 05 Dec 2026 21:19:46 GMT
learn_updated_at: 2025-07-16T05:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions
sha256: 56b1a21c884a5e35cd48a9f6c0cf6820bcedefda866c3bb5c9fe016e316e0ae0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restrict users from changing folder permissions in Outlook

In Microsoft Outlook or Outlook on the web, users who have owner permissions on a mailbox folder can change those permissions to grant access to other users. As an administrator, you might want to restrict this ability to maintain consistent permissions on mailbox and calendar folders.

## Restrict users from changing folder permissions in classic Outlook only

Important

This section, method, or task contains steps that tell you how to modify the registry. However, serious problems might occur if you modify the registry incorrectly. Therefore, make sure that you follow these steps carefully. For protection, back up the registry before you modify it so that you can restore it if a problem occurs. For more information about how to back up and restore the registry, see [How to back up and restore the registry in Windows](https://support.microsoft.com/help/322756).

Either directly or through Group Policy, set the value of the following registry entries to `1`:

- `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\Options\Folders\DisableEditPermissions`
- `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\Options\Folders\DisableEditDefaultUserPermissions`

Note

If these entries don't exist, create them. When you create the `DisableEditPermissions` and `DisableEditDefaultUserPermissions` values, set their type to **DWORD (32-bit)**.

After you set these registry values, users can still view the **Permissions** tab in a folder's **Properties** dialog box. However, the options to modify folder permissions are disabled (grayed out).

## Restrict users from changing folder permissions in classic Outlook, new Outlook, and Outlook on the Web

Use the following steps to remove the **Permissions** tab from the folder context menu for the targeted users:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com/).
2. To view a list of policy configurations, select **Customization** &gt; **Policy Management**.

    Note

    A policy configuration is a set of policies from [Cloud Policy service for Microsoft 365](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy). Each policy configuration is scoped to a set of users.
3. [Create a new policy configuration](/en-us/microsoft-365-apps/admin-center/overview-cloud-policy), and select the applicable scope.
4. Enable each of the following policies:

    - **Turn off sharing recommendation**
    - **Do not allow users to change permissions on folders**
    - **Control Calendar Sharing**
5. To apply the policy configuration, select **Update**.

Note

After a policy configuration is created or changed, it can take up to 90 minutes for the change to be applied to the Outlook clients.
