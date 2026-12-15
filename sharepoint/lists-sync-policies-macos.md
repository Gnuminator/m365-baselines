---
source: https://learn.microsoft.com/sharepoint/lists-sync-policies-macos
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zE+djbEy+1UeKKk51h4dAU5TSJg="
last_modified: Fri, 04 Dec 2026 19:27:42 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/lists-sync-policies-macos
sha256: 9a276a6965a3770929f22d0e8831cc80c87e9c6f01c4b479c90a3ae86e0229b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure lists sync on Mac - SharePoint in Microsoft 365

This article describes macOS preferences for Microsoft Lists (and SharePoint lists). For info about controlling OneDrive sync settings on macOS, see [Deploy and configure OneDrive on macOS](/en-us/sharepoint/deploy-and-configure-on-macos).

## Manage Lists sync settings on macOS using property list files

Lists sync gets packaged, installed, and updated through the OneDrive sync standalone (non-App Store) app's existing update mechanism. As a result, some Lists sync preferences are listed under the OneDrive group domain. After the OneDrive sync app for Mac is installed, users can configure settings for Lists sync. As an administrator, you might want to provide users in your organization with a standard set of preferences. Preferences for the Lists sync app for Mac are stored in property list `.plist` files.

| - | Lists sync preferences | OneDrive group preferences |
| --- | --- | --- |
| **.plist location** | ~/Library/Preferences/com.microsoft.SharePoint-mac.plist | ~/Library/Group Containers/UBF8T346G9.OneDriveStandaloneSuite/Library/Preferences/UBF8T346G9.OneDriveStandaloneSuite.plist |

## List of policies by string ID

- `DisableNucleusSync` - [Prevent Lists sync from running on the device](lists-sync-policies-macos#prevent-lists-sync-from-running-on-the-device)
- `BlockExternalListSync` - [Prevent users from syncing lists shared from other organizations](lists-sync-policies-macos#prevent-users-from-syncing-lists-shared-from-other-organizations)
- `DisableNucleusSilentConfig` - [Prevent users from getting silently signed in to Lists sync with existing Microsoft account credentials being used across Microsoft apps on macOS](lists-sync-policies-macos#prevent-users-from-getting-silently-signed-in-to-lists-sync-with-existing-microsoft-account-credentials-being-used-across-microsoft-apps-on-macos)

### Prevent Lists sync from running on the device

By default, Lists sync is turned on for users of Microsoft Lists. If you set this preference, Lists sync will be blocked from running on the device.

**Location**: [Lists Sync preferences](lists-sync-policies-macos#manage-lists-sync-settings-on-macos-using-property-list-files)

Prevent Lists sync from running on the device:

```xml
<key>DisableNucleusSync</key>
<integer>1</integer>
```

Re-enable Lists sync on the device:

```xml
<key>DisableNucleusSync</key>
<integer>0</integer>
```

### Prevent users from syncing lists shared from other organizations

Enabling this setting prevents users at your organization from syncing lists that are shared from other organizations. After the setting is enabled (value 1) on a computer, lists shared from other organizations won't sync. Disable the setting (value 0) to allow your users to sync external lists.

**Location**: [Lists Sync preferences](lists-sync-policies-macos#manage-lists-sync-settings-on-macos-using-property-list-files)

Prevent external List sync with:

```xml
<key>BlockExternalListSync</key>
<integer>1</integer>
```

Restore external List sync with:

```xml
<key>BlockExternalListSync</key>
<integer>0</integer>
```

### Prevent users from getting silently signed in to Lists sync with existing Microsoft account credentials being used across Microsoft apps on macOS

Lists sync is set up to automatically sign users in with credentials being used across other Microsoft apps on macOS like OneDrive. If you enable this setting, automatic sign-in and Lists sync setup wouldn't occur.

**Location**: [OneDrive group preferences](lists-sync-policies-macos#manage-lists-sync-settings-on-macos-using-property-list-files)

Prevent Lists sync silent configuration:

```xml
<key>DisableNucleusSilentConfig</key>
<integer>1</integer>
```

Restore Lists sync silent configuration with:

```xml
<key>DisableNucleusSilentConfig</key>
<integer>0</integer>
```
