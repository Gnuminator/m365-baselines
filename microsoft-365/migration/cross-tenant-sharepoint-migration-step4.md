---
source: https://learn.microsoft.com/microsoft-365/migration/cross-tenant-sharepoint-migration-step4
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "x7isG3v5uj2e9PIYXI4NjYo8J7w="
last_modified: Tue, 15 Dec 2026 17:37:14 GMT
learn_updated_at: 2026-12-15T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration-step4?view=o365-worldwide
sha256: 3b40b798dc18b39a26f990a1e0a26e9e8d99fb921ed393cd87471d17837c8663
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SharePoint Cross-tenant SharePoint migration Step 4

This article is Step 4 in a solution designed to complete a Cross-tenant SharePoint migration. To learn more, see [Cross-tenant SharePoint migration overview](cross-tenant-sharepoint-migration).

- Step 1: [Connect to the source and the target tenants](cross-tenant-sharepoint-migration-step1)
- Step 2: [Establish trust between the source and the target tenant](cross-tenant-sharepoint-migration-step2)
- Step 3: [Verify trust is established](cross-tenant-sharepoint-migration-step3)
- **Step 4: [Precreate users and groups](cross-tenant-sharepoint-migration-step4)**
- Step 5: [Prepare identity mapping](cross-tenant-sharepoint-migration-step5)
- Step 6: [Start a Cross-tenant SharePoint migration](cross-tenant-sharepoint-migration-step6)
- Step 7: [Post migration steps](cross-tenant-sharepoint-migration-step7)

## Identify users and groups to be migrated

To ensure that SharePoint permissions are retained as part of the migration, a mapping file needs to be created to align users from the source tenant to the target tenant.

1. Identify the full list of SharePoint users and sites to be migrated from the source to the target tenant.
2. Identify the list of Microsoft 365 Groups connected to any Group-connected SharePoint sites migrating as part of your project.
3. Prepare a complete list of users, groups, and Microsoft 365 groups that to be migrated to the target tenant.

## Precreate users, groups, and Microsoft 365 groups on the target tenant

- Precreate users and groups as needed in the target tenant's directory.
- All users who are migrating to the target tenant must have new user identities created for them in the target tenant.

    Note

    If these users are also having their OneDrive migrated, make sure that these new users don't attempt to sign-in to their new target OneDrive until their corresponding OneDrive migration is complete.
- Users whose SharePoint accounts are migrating to the target tenant must be assigned the appropriate SharePoint license.
- Users who remain in the source tenant but need access to resources migrating to the target tenant should have new guest identities created for them in the target tenant.
- Precreated users must be added as members of any appropriate security groups or unified groups before the SharePoint migration begins.
- If the user or group name already exists in the target tenant, create a user or group with a different name and make a note of it for the next step.
- We recommend that SharePoint site creations are restricted in the target tenant to prevent users from creating SharePoint sites.

    Note

    To learn more on restricting SharePoint site creation, see [Disable SharePoint creation for some users](/en-us/sharepoint/manage-user-profiles#disable-SharePoint-creation-for-some-users).

## Precreate Microsoft 365 groups connect to SharePoint sites

1. Install the beta module of Microsoft Graph.

    ```PowerShell
    Install-Module Microsoft.Graph.Beta -Repository PSGallery -Force
    ```

[Install the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/installation)

1. Sign in to the Microsoft Graph Management Shell as an Microsoft 365 admin with rights to make changes with graph. Enter the password for target tenant when prompted.

    ```PowerShell
    Connect-MgGraph -Scopes "User.ReadWrite.All"
    ```

[Get started with the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/get-started)

1. Create the appropriate Microsoft 365 groups, where AccessType matches the access type of the corresponding Microsoft 365 group on the source tenant.

    ```PowerShell
    New-mgBetaGroup -GroupTypes Unified -MailNickname <Group Alias> -DisplayName "Group Name" -ResourceBehaviorOptions "ProvisionSiteOnDemand" -MailEnabled:$False -SecurityEnabled
    ```

    Note

    Microsoft 365 Groups connected to SharePoint sites MUST be precreated using this method. Precreating Microsoft 365 groups using any other methods &gt;will cause SharePoint site migrations to fail. Capture the group ObjectID to add to the mapping file.

    Important

    Microsoft 365 Groups connected to SharePoint sites **MUST be precreated using this method**. Precreating Microsoft 365 groups using any other methods will cause SharePoint site migrations to fail.

    Warning

    If the Microsoft 365 Group name contains a period character (.), the migration fails with an **Invalid character** error.

## For tenants with Multi-Geo

When creating Microsoft 365 group objects, we recommend you assign the group to the geo instance the site's to be migrated to at the time of creation. The "MailboxRegion" is used to set the residency of the group object.

```PowerShell
New-mgBetaGroup -GroupTypes Unified -MailNickname <Group Alias> -DisplayName "Group Name" -ResourceBehaviorOptions "ProvisionSiteOnDemand" -MailEnabled:$False -SecurityEnabled -PreferredDataLocation <EUR,GBR,CAN...>
```

Note

The **-PreferredDataLocation** used **only** in multi-geo scenarios to set the PDL for the Microsoft 365 Group to ensure the PDL aligns of the new group aligns with the proper data location.

Note

If the group site is outside the default instance, the MailboxRegion (PDL) must be set. For more information, see [Create a Microsoft 365 Group with a specific preferred data location](/en-us/microsoft-365/data-residency/multi-geo-add-group-with-pdl).

## Step 5: [Prepare the identity mapping file](cross-tenant-sharepoint-migration-step5)
