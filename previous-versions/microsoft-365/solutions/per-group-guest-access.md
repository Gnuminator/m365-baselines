---
source: https://learn.microsoft.com/previous-versions/microsoft-365/solutions/per-group-guest-access
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "JsvWOlIrois1JyJujz5Aaip4l84="
last_modified: Fri, 04 Dec 2026 12:06:16 GMT
learn_updated_at: 2026-03-13T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/microsoft-365/solutions/per-group-guest-access
sha256: 8a6ea81a09bc1ad9a7243e2207215f335bc693b9bb23b5443af5f371acf684ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prevent guests from being added to a specific group

If you want to allow guest access to most groups and teams but somewhere you want to prevent guest access, you can block guest access for individual groups and teams. (Blocking guest access to a team is done by blocking guest access to the associated group.) This prevents new guests from being added but doesn't remove guests that are already in the group or team.

If you use sensitivity labels in your organization, we recommend using them to control guest access on a per-group basis. For information about how to do this, [Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites](/en-us/purview/sensitivity-labels-teams-groups-sites). This is the recommended approach.

## Change group settings using Microsoft Graph PowerShell

You can also prevent the addition of new guests to individual groups by using PowerShell. (Remember that the team's associated SharePoint site has [separate guest sharing controls](/en-us/sharepoint/change-external-sharing-site).)

You must use the `beta` version of [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/overview) to change the group-level guest access setting:

- If you haven't installed the module before, see [Installing the Microsoft Graph PowerShell module](/en-us/powershell/microsoftgraph/installation) and follow the instructions.
- If you've already installed the `beta` version, run `Update-Module Microsoft.Graph.Beta` to ensure it's the latest version of this module.

Note

You must have the Global Administrator role assigned in order to run these commands. Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role. To learn more, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

Run the following script, changing *&lt;GroupName&gt;* to the name of the group where you want to block guest access.

```PowerShell
Connect-MgGraph

$GroupName = "<GroupName>"
$templateId = (Get-MgBetaDirectorySettingTemplate | ? {$_.displayname -eq "group.unified.guest"}).Id
$groupID = (Get-MgBetaGroup -Filter "DisplayName eq '$GroupName'").Id

$params = @{
    templateId = "$templateId"
    values = @(
        @{
            name = "AllowToAddGuests"
            value = "$false"
        }
    )
}

New-MgBetaGroupSetting -GroupId $groupID -BodyParameter $params

```

To verify your settings, run the following command:

```PowerShell
(Invoke-GraphRequest -Uri https://graph.microsoft.com/beta/Groups/$groupId/settings -Method GET).values.values
```

[![Screenshot that shows the example of a PowerShell command run to verify the group settings.](../media/command-to-verify-settings.png)](../media/command-to-verify-settings.png#lightbox)

If you wish to toggle the setting back to allow guest access to a particular group, run the following script, changing "GroupName" to the name of the group where you want to allow guest access:

```PowerShell
Connect-MgGraph

$GroupName = "<GroupName>"
$templateId = (Get-MgBetaDirectorySettingTemplate | ? {$_.displayname -eq "group.unified.guest"}).Id
$groupID = (Get-MgBetaGroup -Filter "DisplayName eq '$GroupName'").Id

$params = @{
    templateId = "$templateId"
    values = @(
        @{
            name = "AllowToAddGuests"
            value = $true
        }
    )
}

$DirectorySettingId = (Invoke-GraphRequest -Uri https://graph.microsoft.com/beta/Groups/$groupId/settings -Method GET).value.id

Update-MgBetaGroupSetting -GroupId $groupID -BodyParameter $params -DirectorySettingId $DirectorySettingId
```

## Allow or block guest access based on their domain

You can allow or block guests who are using a specific domain. For example, if your business (Contoso) has a partnership with another business (Fabrikam), you can add Fabrikam to your allowlist so that your users can add those guests to their groups.

For more information, see [Allow or block invitations to B2B users from specific organizations](/en-us/azure/active-directory/b2b/allow-deny-list).

## Add guests to the global address list

By default, guests aren't visible in the Exchange Global Address List. Use the steps listed below to make a guest visible in the global address list:

1. Find the guest's ObjectID by running the following command:

    ```PowerShell
    Get-MgBetaUser -All | ?{$_.CreationType -eq "Invitation"}
    ```
2. Run the following using the appropriate values for ObjectID, GivenName, Surname, DisplayName, and TelephoneNumber.

    ```PowerShell
    Update-MgBetaUser -UserId cfcbd1a0-ed18-4210-9b9d-cf0ba93cf6b2 -ShowInAddressList -GivenName 'Megan' -Surname 'Bowen' -DisplayName 'Megan Bowen' -mobilePhone '555-555-5555'
    ```
