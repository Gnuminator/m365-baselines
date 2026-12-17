---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "QhiMJF4M3MaXAEw/iyml/wtgtnc="
last_modified: Fri, 04 Dec 2026 02:49:39 GMT
learn_updated_at: 2026-07-09T16:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/extensioninstallforcelist
sha256: 692debea01c8e9b693bea801296f856b7acac339ebccc8800112e784d9cec8dd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ExtensionInstallForcelist

## Control which extensions are installed silently

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 149
- iOS: ≥ 149

## Description

Set this policy to specify a list of apps and extensions that install silently, without user interaction. Users can't uninstall or turn off this setting. Permissions are granted implicitly, including the enterprise.deviceAttributes and enterprise.platformKeys extension APIs. Note: These two APIs aren't available to apps and extensions that aren't force-installed.

If you don't set this policy, no apps or extensions are autoinstalled and users can uninstall any app in Microsoft Edge.

This policy supersedes [ExtensionInstallBlocklist](extensioninstallblocklist) policy. If a previously force-installed app or extension is removed from this list, Microsoft Edge automatically uninstalls it.

For Windows instances not joined to a Microsoft Active Directory domain, forced installation is limited to apps and extensions listed in the Microsoft Edge Add-ons website.

On macOS instances, apps and extensions from outside the Microsoft Edge Add-ons website can only be force installed if the instance is managed via MDM, or joined to a domain via MCX.

The source code of any extension can be altered by users with developer tools, potentially rendering the extension unfunctional. If there's a concern, configure the [DeveloperToolsAvailability](developertoolsavailability) policy.

Each list item of the policy is a string that contains an extension ID and, optionally, and an optional "update" URL separated by a semicolon (;). The extension ID is the 32-letter string found, for example, on edge://extensions when in Developer mode. If specified, the "update" URL should point to an Update Manifest XML document ( https://go.microsoft.com/fwlink/?linkid=2095043 ). The update URL should use one of the following schemes: http, https, or file. By default, the Microsoft Edge Add-ons website's update URL is used. The "update" URL set in this policy is only used for the initial installation; subsequent updates of the extension use the update URL in the extension's manifest. The update url for subsequent updates can be overridden using the ExtensionSettings policy. See [A detailed guide to configuring extensions using the ExtensionSettings policy](/en-us/deployedge/microsoft-edge-manage-extensions-ref-guide).

Note: This policy doesn't apply to InPrivate mode. Read about hosting extensions at [Publish and update extensions in the Microsoft Edge Add-ons website](/en-us/microsoft-edge/extensions-chromium/enterprise/hosting-and-updating).

Starting in Microsoft Edge version 149, the [Microsoft365CopilotChatIconEnabled](microsoft365copilotchaticonenabled) policy controls the display of Copilot in the toolbar.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- List of strings

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ExtensionInstallForcelist
- GP name: Control which extensions are installed silently
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
gbchcmhmhahfdphkhkmpfmihenigjmpp;https://edge.microsoft.com/extensionwebstorebase/v1/crx
```

```
abcdefghijklmnopabcdefghijklmnop
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist\1 =

```
gbchcmhmhahfdphkhkmpfmihenigjmpp;https://edge.microsoft.com/extensionwebstorebase/v1/crx
```

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist\2 =

```
abcdefghijklmnopabcdefghijklmnop
```

## Mac information and settings

- Preference Key name: ExtensionInstallForcelist
- Example value:

```xml
<array>
  <string>gbchcmhmhahfdphkhkmpfmihenigjmpp;https://edge.microsoft.com/extensionwebstorebase/v1/crx</string>
  <string>abcdefghijklmnopabcdefghijklmnop</string>
</array>
```

## Android information and settings

- Preference Key name: ExtensionInstallForcelist
- Example value:

```
["gbchcmhmhahfdphkhkmpfmihenigjmpp;https://edge.microsoft.com/extensionwebstorebase/v1/crx", "abcdefghijklmnopabcdefghijklmnop"]
```

## iOS information and settings

- Preference Key name: ExtensionInstallForcelist
- Example value:

```xml
<array>
  <string>gbchcmhmhahfdphkhkmpfmihenigjmpp;https://edge.microsoft.com/extensionwebstorebase/v1/crx</string>
  <string>abcdefghijklmnopabcdefghijklmnop</string>
</array>
```
