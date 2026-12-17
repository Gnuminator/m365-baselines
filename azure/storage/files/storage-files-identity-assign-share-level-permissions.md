---
source: https://learn.microsoft.com/azure/storage/files/storage-files-identity-assign-share-level-permissions
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "gDbG060zikCFTP258dAUSdcQH4c="
last_modified: Fri, 04 Dec 2026 04:41:58 GMT
learn_updated_at: 2026-11-26T06:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-assign-share-level-permissions
sha256: 7646d5274b762fdfe8f25ccdba00fe4c08c09a4677f2a35ea6196cf1b4d0afdf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign Share-Level Permissions for Azure Files

**Applies to:** ✔️ SMB file shares

After you enable an identity source for your storage account, you must configure share-level permissions to access your file share. You can assign share-level permissions in two ways: to specific Microsoft Entra users or groups, or to all authenticated identities as a default share-level permission.

## Choose how to assign share-level permissions

You configure share-level permissions on Azure file shares for Microsoft Entra users, groups, or service principals. Directory-level and file-level permissions are enforced through Windows access control lists (ACLs). Assign share-level permissions to the Microsoft Entra identity that represents the user, group, or service principal needing access.

Most users assign share-level permissions to specific Microsoft Entra users or groups and use Windows ACLs for granular access control at the directory and file levels. This configuration is the most secure.

Use a default share-level permission to grant role-based access to all authenticated identities in these scenarios:

- You can't sync your on-premises Active Directory Domain Services (AD DS) deployment to Microsoft Entra ID. Assigning a default share-level permission works around the sync requirement because you don't need to specify the permission to identities in Microsoft Entra ID. Then you can use Windows ACLs for granular permission enforcement on your files and directories.

    Identities that are tied to an Active Directory but aren't syncing to Microsoft Entra ID can also use the default share-level permission. This condition can include standalone Managed Service Accounts (sMSAs), group Managed Service Accounts (gMSAs), and computer accounts.
- The on-premises AD DS deployment that you're using is synced to a Microsoft Entra ID deployment that's different from the one where the file share is deployed.

    This condition is typical when you're managing multitenant environments. By using a default share-level permission, you bypass the requirement for a Microsoft Entra ID [hybrid identity](/en-us/entra/identity/hybrid/whatis-hybrid-identity). You can still use Windows ACLs on your files and directories for granular permission enforcement.
- You prefer to enforce authentication only by using Windows ACLs at the file and directory levels.

## Azure RBAC roles for Azure Files

Several built-in Azure role-based access control (RBAC) roles are intended for use with Azure Files. Some of these roles grant share-level permissions to users and groups. If you're using Azure Storage Explorer, you also need the [Reader and Data Access](../../role-based-access-control/built-in-roles#reader-and-data-access) role to read and access the Azure file share.

Note

Because computer accounts don't have an identity in Microsoft Entra ID, you can't configure Azure RBAC for them. However, computer accounts can access a file share by using a default share-level permission.

| **Built-in Azure RBAC role** | **Description** |
| --- | --- |
| [Storage File Data SMB Share Reader](../../role-based-access-control/built-in-roles#storage-file-data-smb-share-reader) | Grants read access to files and directories in Azure Files. This role is similar to a file share ACL of *read* on Windows file servers. |
| [Storage File Data SMB Share Contributor](../../role-based-access-control/built-in-roles#storage-file-data-smb-share-contributor) | Grants read, write, and delete access on files and directories in Azure Files. |
| [Storage File Data SMB Share Elevated Contributor](../../role-based-access-control/built-in-roles#storage-file-data-smb-share-elevated-contributor) | Grants read, write, delete, and modify-ACLs access on files and directories in Azure Files. This role is similar to a file share ACL of *change* on Windows file servers. |
| [Storage File Data Privileged Contributor](../../role-based-access-control/built-in-roles/storage#storage-file-data-privileged-contributor) | Grants read, write, delete, and modify-ACLs access in Azure Files by overriding existing ACLs. |
| [Storage File Data Privileged Reader](../../role-based-access-control/built-in-roles/storage#storage-file-data-privileged-reader) | Grants read access in Azure Files by overriding existing ACLs. |
| [Storage File Data SMB Admin](../../role-based-access-control/built-in-roles/storage#storage-file-data-smb-admin) | Grants admin access equivalent to a storage account key for users over SMB. |
| [Storage File Data SMB Take Ownership](../../role-based-access-control/built-in-roles/storage#storage-file-data-smb-take-ownership) | Allows users to assume ownership of a file/directory. |

## Share-level permissions for specific Microsoft Entra users or groups

To access Azure file share resources, use a specific Microsoft Entra user or group as the identity. This identity can be either a cloud-only identity (Microsoft Entra ID only) or a [hybrid identity](/en-us/entra/identity/hybrid/whatis-hybrid-identity) that exists in both on-premises AD DS and Microsoft Entra ID.

Assigning specific share-level permissions to *cloud-only identities* is currently supported only for Microsoft Entra Kerberos authentication and is available in all public regions. If the region you want to deploy in isn't supported, use a default share-level permission.

For *hybrid identities*, if you have a user in Active Directory named user1@onprem.contoso.com and you sync to Microsoft Entra ID as user1@contoso.com by using Microsoft Entra Connect Sync or Microsoft Entra Connect Cloud Sync, the user must have the share-level permissions assigned to user1@contoso.com to access the file share. The same concept applies to groups and service principals.

Important

Assign permissions by explicitly declaring actions and data actions instead of using a wildcard (\*) character.

If a custom role definition for a data action contains a wildcard character, all identities assigned to that role are granted access for all possible data actions. This access includes any new data action added to the platform. The additional access and permissions granted through new actions or data actions might be unwanted behavior for customers who use wildcards.

For share-level permissions to work for hybrid identities, you must take the following actions:

- If your identity source is AD DS or Microsoft Entra Kerberos, sync the users *and* the groups from your local Active Directory deployment to Microsoft Entra ID by using either [Microsoft Entra Connect Sync](/en-us/entra/identity/hybrid/connect/how-to-connect-sync-whatis) or [Microsoft Entra Cloud Sync](/en-us/entra/identity/hybrid/cloud-sync/what-is-cloud-sync). Microsoft Entra Cloud Sync is a lightweight agent that you can install from the Microsoft Entra admin center.
- Add Active Directory-synced groups to the RBAC role so they can access your storage account.

Tip

Optional: To migrate SMB server root folder permissions to RBAC permissions, use the `Move-OnPremSharePermissionsToAzureFileShare` PowerShell cmdlet from the [AzFilesHybrid module](https://github.com/Azure-Samples/azure-files-samples/tree/master/AzFilesHybrid). This cmdlet gets the directory permissions of the root directory of an on-premises file share and updates the RBAC definition on the Azure file share to grant access to users/groups listed in the root directory ACL.

The cmdlet only converts the root directory into RBAC assignments. Users who have access to sub-files and directories without access to the root aren't added to RBAC. Also, the cmdlet grants the RBAC role that's equivalent to what's on the root. Users who have read-only access to the root but write access to some sub-files or directories will only get read access in RBAC. You need to manually adjust RBAC in those cases.

To grant share-level permissions, use the Azure portal, Azure PowerShell, or the Azure CLI to assign one of the built-in roles to the Microsoft Entra ID identity of a user.

Share-level permission changes usually take effect within 30 minutes, but in some cases they can take longer. Wait for permissions to propagate before you connect to the file share by using your credentials.

# [Portal](#tab/azure-portal)
To assign an Azure role to a Microsoft Entra identity by using the [Azure portal](https://portal.azure.com), follow these steps:

1. In the Azure portal, go to your file share, or [create an SMB file share](storage-how-to-create-file-share).
2. Select **Access Control (IAM)**.
3. Select **Add a role assignment**.
4. In the **Add role assignment** pane, select the appropriate built-in role from the **Role** list.
5. Keep **Assign access to** at the default setting: **Microsoft Entra user, group, or service principal**. Select the target Microsoft Entra identity by name or email address.
6. Select **Save** to complete the role assignment operation.

# [Azure PowerShell](#tab/azure-powershell)
The following PowerShell sample shows how to assign an Azure role to a Microsoft Entra identity, based on sign-in name. For more information about assigning Azure roles by using PowerShell, see [Add or remove Azure role assignments by using the Azure PowerShell module](../../role-based-access-control/role-assignments-powershell).

Before you run the following sample script, replace placeholder values (including brackets) with your values.

```powershell
#Get the name of the role
$FileShareContributorRole = Get-AzRoleDefinition "<role-name>" #Use one of the built-in roles: Storage File Data SMB Share Reader, Storage File Data SMB Share Contributor, Storage File Data SMB Share Elevated Contributor, Storage File Data Privileged Contributor, Storage File Data Privileged Reader, Storage File Data SMB Admin
#Constrain the scope to the target file share
$scope = "/subscriptions/<subscription-id>/resourceGroups/<resource-group>/providers/Microsoft.Storage/storageAccounts/<storage-account>/fileServices/default/fileshares/<share-name>"
#Assign the role to the target identity with the specified scope.
New-AzRoleAssignment -SignInName <user-principal-name> -RoleDefinitionName $FileShareContributorRole.Name -Scope $scope
```

# [Azure CLI](#tab/azure-cli)
The following Azure CLI command assigns an Azure role to a Microsoft Entra identity based on sign-in name. For more information about assigning Azure roles by using the Azure CLI, see [Add or remove Azure role assignments by using the Azure CLI](../../role-based-access-control/role-assignments-cli).

Before you run the following command, replace placeholder values (including brackets) with your own values.

```azurecli
#Assign one of the built-in roles to the target identity: Storage File Data SMB Share Reader, Storage File Data SMB Share Contributor, Storage File Data SMB Share Elevated Contributor, Storage File Data Privileged Contributor, Storage File Data Privileged Reader, Storage File Data SMB Admin

az role assignment create --role "<role-name>" --assignee <user-principal-name> --scope "/subscriptions/<subscription-id>/resourceGroups/<resource-group>/providers/Microsoft.Storage/storageAccounts/<storage-account>/fileServices/default/fileshares/<share-name>"
```

---

## Share-level permissions for all authenticated identities

You can add a default share-level permission on your storage account, instead of configuring share-level permissions for Microsoft Entra users or groups. A default share-level permission assigned to your storage account applies to all file shares contained in the storage account.

Important

If you set a default share-level permission on the storage account, you don't need to sync your on-premises identities to Microsoft Entra ID.

When you set a default share-level permission, all authenticated users and groups have the same permission. Authenticated users or groups are identified as the identity that can be authenticated against the AD DS deployment that the storage account is associated with.

The default share-level permission is set to **None** at initialization. This setting means no access is allowed to files or directories in the Azure file share.

# [Portal](#tab/azure-portal)
To configure default share-level permissions on your storage account by using the [Azure portal](https://portal.azure.com), follow these steps:

1. In the Azure portal, go to the storage account that contains your file shares. From the service menu, under **Data storage**, select **Classic file shares**.
2. You must enable an identity source on your storage account before assigning default share-level permissions. If you already enabled an identity source, select **Configured** next to **Identity-based access**, and proceed to the next step. Otherwise, select **Not configured**, select **Set up** under the desired identity source, and enable the identity source.
3. After you enable an identity source, **Step 2: Set share-level permissions** is available for configuration. Select **Enable permissions for all authenticated users and groups**.

    [![Screenshot that shows how to set a default share-level permission by using the Azure portal.](media/storage-files-identity-assign-share-level-permissions/set-default-share-level-permission.png)](media/storage-files-identity-assign-share-level-permissions/set-default-share-level-permission.png#lightbox)
4. In the dropdown list, select the appropriate role to enable as the default share permission.
5. Select **Save**.

# [Azure PowerShell](#tab/azure-powershell)
Use the following script to configure default share-level permissions on your storage account. You can enable default share-level permission on only storage accounts that have an identity source enabled for Azure Files authentication.

Before you run the following script, make sure your Az.Storage module is version 3.7.0 or newer. Update to the [latest version](https://www.powershellgallery.com/packages/Az.Storage/) if needed. Replace `<resource-group-name>` and `<storage-account-name>` with your own values.

```azurepowershell
$defaultPermission = "None|StorageFileDataSmbShareContributor|StorageFileDataSmbShareReader|StorageFileDataSmbShareElevatedContributor|StorageFileDataPrivilegedContributor|StorageFileDataPrivilegedReader|StorageFileDataSmbAdmin" # Set the default permission of your choice. Specify only one of the built-in roles.

$account = Set-AzStorageAccount -ResourceGroupName "<resource-group-name>" -AccountName "<storage-account-name>" -DefaultSharePermission $defaultPermission

$account.AzureFilesIdentityBasedAuth
```

# [Azure CLI](#tab/azure-cli)
Use the following script to configure default share-level permissions on your storage account. You can enable default share-level permission on only storage accounts that have an identity source enabled for Azure Files authentication.

Before you run the following script, make sure your Azure CLI version is 2.24.1 or later.

```azurecli
# Declare variables
storageAccountName="YourStorageAccountName"
resourceGroupName="YourResourceGroupName"
defaultPermission="None|StorageFileDataSmbShareContributor|StorageFileDataSmbShareReader|StorageFileDataSmbShareElevatedContributor|StorageFileDataPrivilegedContributor|StorageFileDataPrivilegedReader|StorageFileDataSmbAdmin" # Set the default permission of your choice. Specify only one of the built-in roles.

az storage account update --name $storageAccountName --resource-group $resourceGroupName --default-share-permission $defaultPermission
```

---

## Behavior when both permission types are assigned

You can assign permissions to all authenticated Microsoft Entra users and to specific Microsoft Entra users or groups. When you use this configuration, a specific user or group gets the higher-level permission between the default share-level permission and the RBAC assignment.

For example, suppose you grant a user the Storage File Data SMB Share Reader role on the target file share. You also grant the default share-level permission Storage File Data SMB Share Elevated Contributor to all authenticated users. With this configuration, that particular user has Storage File Data SMB Share Elevated Contributor access to the file share. Higher-level permissions always take precedence.

## Group-based access for non-synced AD DS users

This section applies only to storage accounts that use AD DS authentication. Use this approach if you have users who can't be synced individually to Microsoft Entra ID but whose AD DS group memberships can be synced.

Users who aren't synced to Microsoft Entra ID can still access Azure file shares through group membership. If a user belongs to an on-premises AD DS group that's synced to Microsoft Entra ID and has an Azure RBAC role assignment, the user gets the group's permissions, even though they don't appear as a group member in the Microsoft Entra admin center.

Here's how it works:

- Only the group needs to be synced to Microsoft Entra ID, not individual users.
- When a user authenticates, the on-premises domain controller sends a Kerberos ticket that includes all the user's group memberships.
- Azure Files reads the group security identifiers (SIDs) from the Kerberos ticket.
- If any of those groups are synced to Microsoft Entra ID, Azure Files applies the matching RBAC role assignments.

Because of this process, authorization is based on the groups listed in the Kerberos ticket, not on what appears in the Microsoft Entra admin center. Non-synced users can access file shares through their synced AD DS group memberships without needing individual syncing to Microsoft Entra ID.
