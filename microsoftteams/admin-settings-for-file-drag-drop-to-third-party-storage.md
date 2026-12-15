---
source: https://learn.microsoft.com/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ls0Zc1gJRGs0U4T+FQI8fQO4QhQ="
last_modified: Wed, 09 Dec 2026 19:22:49 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/admin-settings-for-file-drag-drop-to-third-party-storage
sha256: 155c9370d21845f7ce380336d5846cc3d6727173ddc96aa3511c660f6880b5cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Admin settings for file drag-drop to third-party storage - Microsoft Teams

To help Teams become an open platform, Teams admins can change the default storage backend of Teams (for OneDrive and SharePoint) to a third-party storage-provider app of their choice. This change gives you:

- **For Teams admins** The ability to change the default storage app for drag-drop when uploading files on the Teams desktop.
- **For Teams app developers (third party)** The ability to use this capability for Teams apps using the Teams SDK.

This functionality works only for Teams apps built to support this configurability. This article explains policy names, syntax, and how tenants can change the default drag-drop storage destination to a third-party storage provider.

## Check the status of your tenant

To view the current status of your tenant's Teams Files policy, use the *Get-CsTeamsFilesPolicy* Cmdlet:

```powershell
Get-CsTeamsFilesPolicy -Identity Global
```

## Configure the third-party app

Admins can use the following PowerShell command to set a third-party cloud storage to handle drag-drop files.

```powershell
Set-CsTeamsFilesPolicy -Identity Global -DefaultFileUploadAppId  "<appId>"
```

Admins can use the following PowerShell command to revert this setting.

```powershell
Set-CsTeamsFilesPolicy -Identity Global -DefaultFileUploadAppId  ""
```

## Remove the policy for your users

To remove the Teams Files policy for your users, use the *Remove-CsTeamsFilesPolicy* Cmdlet:

```powershell
Remove-CsTeamsFilesPolicy -Identity Global
```

### User side-error conditions

A user side error could occur due to the following reasons:

- The app is configured but not installed.
- The configured app doesn't support drag-drop.

### Remove the policy for the complete list of users

To remove the policy for the complete list of users, use the *Remove-CsTeamsFilesPolicy* Cmdlet:

```powershell
Remove-CsTeamsFilesPolicy
```

### Out of scope

Teams Mobile support for the *DefaultFileUploadAppId* policy isn't applicable. Also note that image or media copy and paste is today treated as part of the Teams message payload and not as a cloud file. This policy doesn't impact the image or media copy and paste.

## Documentation for admins

Admins should refer to the app description or third-party app documentation for information about App ID for this policy.

- For new app support, contact your desired third-party storage provider for the compatible app.

## Documentation for developers (third-party storage apps)

For the Teams app developers to implement third-party cloud storage app for the drag-dropped files, see [third-party cloud storage app](/en-us/microsoftteams/platform/concepts/device-capabilities/third-party-storage-capability).

- For more API information, see [thirdPartyCloudStorage module](/en-us/javascript/api/@microsoft/teams-js/thirdpartycloudstorage).
- For more Teams SDK information, see [@microsoft/teams-js package](/en-us/javascript/api/@microsoft/teams-js).
