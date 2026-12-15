---
source: https://learn.microsoft.com/microsoftteams/google-workspace-addon-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UUjPSzjclXaR+FtFUi4+/gLR/xs="
last_modified: Fri, 11 Dec 2026 08:10:30 GMT
learn_updated_at: 2026-12-11T00:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/google-workspace-addon-teams
sha256: 42718d6557fc4f503a7cb6b182e68bc55b812fb8bcbcea3072a5490fb2554ae1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Microsoft Teams meeting add-on for Google Workspace - Microsoft Teams

The Microsoft Teams meeting add-on lets Google calendar users schedule and join a Microsoft Teams meeting directly from Google Workspace. These get access to Teams meetings features including video and audio conferencing, screen sharing, meeting chat, digital whiteboards, and more.

Note

The Microsoft Teams meeting add-on for Google Workspace doesn't support users in government cloud, including Government Community Cloud (GCC High) and Department of Defense (DoD).

The Microsoft Teams meeting add-on for Google Workspace is on by default. To learn about how your users use the Microsoft Teams meeting add-on for Google Workspace, see [Install the Microsoft Teams meeting add-on for Google Workspace](https://support.microsoft.com/office/install-the-microsoft-teams-meeting-add-on-for-google-workspace-bba2dfbe-0b2b-4ee7-be10-261ad80ddb60).

## Turn the Microsoft Teams meeting add-on for Google Workspace on or off in the Azure portal

As an admin, you can turn the Microsoft Teams meeting add-on for Google Workspace on or off using the Azure portal.

1. Sign in to the Azure portal.
2. Select **Enterprise applications** &gt; **All applications**.
3. Search for **Microsoft Teams meeting add-on for Google Workspace**.

    ![Azure portal showing all applications.](media/aad-add-google-workspace.png)
4. Select **Yes**.

    ![Azure portal showing the google workspace properties.](media/google-workspace-properties.png)
5. (Optional) To disable the add-on, select **No** instead of **Yes** in Step 4.

## Turn the Microsoft Teams meeting add-on for Google Workspace off using PowerShell

```powershell
Connect-MgGraph -Scopes "Application.ReadWrite.All"

$displayName = 'Microsoft Teams meeting add-on for Google Workspace'
$appId = '7969c887-ba98-48bb-8832-6c9239929d7c'
```

## Check if a service principal already exists for the app

```powershell
$ServicePrincipalUpdate =@{
  "accountEnabled" = "false"
}

$servicePrincipal = Get-MgServicePrincipal -Filter "appId eq '$appId'"
if ($servicePrincipal) {
    # Service principal exists already, disable it
    Update-MgServicePrincipal -ServicePrincipalId $servicePrincipal.Id -BodyParameter $ServicePrincipalUpdate
    Write-Host "Disabled existing Service Principal \n"
} else {
    # Service principal does not yet exist, create it and disable it at the same time
    $servicePrincipal = New-MgServicePrincipal -AppId $appId -DisplayName $displayName
    Update-MgServicePrincipal -ServicePrincipalId $servicePrincipal.Id -BodyParameter $ServicePrincipalUpdate
    Write-Host "Created and disabled the Service Principal \n"
}
```

For more information, see [Create a service principal with Microsoft Graph PowerShell](/en-us/powershell/module/microsoft.graph.applications/new-mgserviceprincipal).

## Allow add-on authentication within your Google Workspace environment

If you are unable to sign-in to the Microsoft Teams meeting add-on for Google Workspace, check that your Google Workspace security settings allow access to the add-on. Check that the allow list for URLs accessed from Google Apps Script includes the URL for add-on authentication: `https://login.microsoftonline.com/*`

## Delete the Microsoft Teams meeting add-on for Google Workspace

See the Google documentation [Delete a Google Workspace Marketplace app](https://support.google.com/a/answer/6216211?hl=en) for instructions.

## Create the Microsoft Teams meeting add-on for Google Workspace using PowerShell

In case the Microsoft Teams meeting add-on isn't present in your tenant, you can create it using PowerShell:

```powershell
Connect-MgGraph -Scopes "Application.ReadWrite.All"

$displayName = 'Microsoft Teams meeting add-on for Google Workspace'
$appId = '7969c887-ba98-48bb-8832-6c9239929d7c'

# Check if a service principal already exists for the app
$servicePrincipal = Get-MgServicePrincipal -Filter "appId eq '$appId'"
if ($servicePrincipal) {
    # Service principal exists already
    Write-Host "The Service principal already exists"
} else {
    # Service principal does not yet exist, create it
    New-MgServicePrincipal -AppId $appId -DisplayName $displayName
    Write-Host "Created the Service Principal"
}
```
