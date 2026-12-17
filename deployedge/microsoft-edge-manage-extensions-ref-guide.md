---
source: https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-ref-guide
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "u4WMlhw6FzJPQbqAGIRSCenX+GM="
last_modified: Fri, 04 Dec 2026 04:24:12 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-manage-extensions-ref-guide
sha256: 77f42bed2b7b7e679e54639c206ac2220bd27cd8fab1dcdf6b69398021a10543
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Detailed guide to the ExtensionSettings policy

Microsoft Edge offers multiple ways to manage extensions. A common way is to set multiple policies in one place with a JSON string in the Windows Group Policy Editor or in the Windows Registry using the [ExtensionSettings](/en-us/deployedge/microsoft-edge-policies#extensionsettings) policy.

Note

The Microsoft Edge management service, a dedicated and simplified management tool in the Microsoft 365 admin center, is rolling out now. [Learn more](/en-us/deployedge/microsoft-edge-management-service).

## Before you begin

Decide if you want to set all extension management settings in the ExtensionSettings policy or set these controls through other policies.

The ExtensionSettings policy can overwrite other policies that you've set elsewhere in group policy, including the following policies:

- [ExtensionAllowedTypes](/en-us/DeployEdge/microsoft-edge-policies#extensionallowedtypes)
- [ExtensionInstallBlocklist](/en-us/DeployEdge/microsoft-edge-policies#extensioninstallblocklist)
- [ExtensionInstallForcelist](/en-us/DeployEdge/microsoft-edge-policies#extensioninstallforcelist)
- [ExtensionInstallSources](/en-us/DeployEdge/microsoft-edge-policies#extensioninstallsources)
- [ExtensionInstallAllowlist](/en-us/DeployEdge/microsoft-edge-policies#extensioninstallsources)

## ExtensionSettings policy fields

This policy can control settings such as Update URL, where the extension is downloaded from for initial installation, and Blocked permissions. You can also use this policy to identify which permissions aren't allowed to run. The available policy fields are described in the following table.

| Policy field | Description |
| --- | --- |
| **allowed\_types** | Can only be used to configure the default configuration, \*. Specifies what types of app or extension users are allowed to install on Microsoft Edge. The value is a list of strings, each of which should be one of the following types: "extension", "theme", "user\_script", and "hosted\_app". |
| **blocked\_install\_message** | If you block users from installing certain extensions, you can specify a custom message to display in the browser if users try to install them. Append text to the generic error message that is displayed on the Microsoft Edge Add-ons website. For example, you can tell users how to contact their IT department or why a particular extension is unavailable. The message can be up to 1,000 characters long. |
| **blocked\_permissions** | Prevents users from installing and running extensions that request certain API permissions that your organization doesn't allow. For example, you can block extensions that access cookies. If an extension requires a permission that you blocked, the users can't install it. If users installed the extension previously, it won't load. If an extension contains a blocked permission as an optional requirement, it installs as usual. Then, while the extension is running, blocked permissions are automatically declined. For a list of available permissions, see [declare permissions](/en-us/microsoft-edge/extensions-chromium/enterprise/declare-permissions). |
| **file\_url\_navigation\_allowed** | *Edge browser version 120 and later* Allows extensions to navigate to specified file URLs. |
| **installation\_mode** | Controls if and how extensions that you specify are added to Microsoft Edge. You can set the installation mode to one of the following options: - `allowed`: Users can install the extension. If no installation mode is defined, this setting is the default. - `blocked`: Users can't install the extension. - `force_installed`: Automatically install the extension without user interaction. Users can't remove it. You also need to define the extension download location using "update\_url". **Note**: You can't use this setting with \* because Microsoft Edge wouldn't know which extension to automatically install. - `normal_installed`: Automatically install the extension without user interaction. Users can disable it. You also need to define the extension download location using "update\_url". **Note**: You can't use this setting with \* because Microsoft Edge wouldn't know which extension to automatically install. - `removed`: Users can't install the extension. If users installed the extension previously, Microsoft Edge removes it. |
| **install\_sources** | Can be used only to configure the default configuration, \*. Specifies which URLs are allowed to install extensions. Both the location of the \*.crx file and the page where the download is started from (the referrer) must be allowed by these patterns. For URL pattern examples, see the [match patterns](/en-us/microsoft-edge/extensions-chromium/enterprise/match-patterns). |
| **minimum\_version\_required** | Microsoft Edge disables extensions, including force-installed extensions, with a version older than the specified minimum version. The format of the version string is the same as the one used in the extension manifest. |
| **update\_url** | Only applies to `force_installed` and `normal_installed`. Specifies where Microsoft Edge should download an extension from. If the extension is hosted in the Microsoft Edge Add-ons website, use this location: `https://edge.microsoft.com/extensionwebstorebase/v1/crx`. Microsoft Edge uses the URL that you specify for the initial extension installation. For subsequent extension updates, Microsoft Edge uses the URL in the extension's manifest. |
| **runtime\_allowed\_hosts** | Allows extensions to interact with specified websites, even if they're also defined in runtime\_blocked\_hosts. You can specify up to 100 entries. Extra entries are discarded. The host pattern format is similar to [match patterns](/en-us/microsoft-edge/extensions-chromium/enterprise/match-patterns) except you can't define the path. For example: - *://*.example.com - *://example.*—eTLD wildcards are supported |
| **runtime\_blocked\_hosts** | Prevent extensions from interacting with or modifying websites that you specify. Modifications include blocking JavaScript injection, cookie access, and web-request modifications. You can specify up to 100 entries. Extra entries are discarded. The host pattern format is similar to match patterns ex'cept you can't define the path. For example: - *://*.example.com - *://example.*—eTLD wildcards are supported |
| **override\_update\_url** | Available from Microsoft Edge 93If this field is set to `true`, Microsoft Edge uses the update URL specified in the ExtensionSettings policy or in the ExtensionInstallForcelist policy, for subsequent extension updates. If this field isn't set or is set to `false`, Microsoft Edge uses the URL specified in the extension's manifest for updates. |
| **toolbar\_state** | Available from Microsoft Edge 103 This policy setting lets you force show an installed extension to the toolbar. The default state is `default_hidden` for all extensions. The following values are possible for this setting: - `force_shown`: You can choose to force show an installed extension on the toolbar. Users won't be able to hide the specified extension icon from the toolbar. - `default_hidden`: This is the default setting for all the installed extensions on the browser. - `default_shown`: In this state, extensions are shown on the toolbar on installation. Users can hide them from the toolbar, if needed. |
| **sidebar\_auto\_open\_blocked** | Available from Microsoft Edge 119If this field is set to `true`, any sidebar app with the specified extension ID will be prevented from automatically opening. |

The following keys are allowed at the global scope (\*):

- blocked\_permissions
- installation\_mode - only `"blocked"`, `"allowed"`, or `"removed"` are the valid values in this scope.
- runtime\_blocked\_hosts
- blocked\_install\_message
- allowed\_types
- runtime\_allowed\_hosts
- install\_sources

The following keys are allowed at an individual extension scope:

- blocked\_permissions
- minimum\_version\_required
- blocked\_install\_message
- installation\_mode - `"blocked"`, `"allowed"`, `"removed"`, `"force_installed"`, and `"normal_installed"` are the possible values.
- runtime\_allowed\_hosts
- update\_url
- override\_update\_url
- runtime\_blocked\_hosts
- toolbar\_state
- sidebar\_auto\_open\_blocked

The following keys are allowed at an update URL scope:

- blocked\_permissions
- installation\_mode - only `"blocked"`, `"allowed"`, or `"removed"` are the valid values in this scope.

## Configure using a JSON string in Windows Group Policy Editor

The steps to use the extension settings policy using GPO assume that you've already imported the ADM/ADMX for Microsoft Edge Policies.

1. Open the group policy editor and go to **Microsoft Edge &gt; Extensions &gt; Configure extension management setting policy**.
2. Enable the policy and enter its compact JavaScript Object Notation (JSON) data in the text box as a single line without line breaks.
3. To validate the policy and compact it into a single line, use a JSON compression tool.

### Properly format JSON for the extension settings policy

You need to understand the two parts to this policy—the default scope and the individual scope. The default scope is a catch-all for extensions without their own scope. The individual scope is applied to that extension only.

The default scope is identified by the asterisk (\*). The next example defines a default scope and an individual extension scope.

```json
{
   "*": {},
   "nckgahadagoaajjgafhacjanaoiihapd": {}
}
```

An extension will only get its settings from one scope. If there's an individual extension scope for that extension, those will be the settings that apply to that extension. If no individual extension scope exists, then the extension will use the default scope.

The next JSON example blocks any extension from running on `.example.com` and blocks any extension that requires the permission "USB".

```json
{
  "*": {
    "runtime_blocked_hosts": ["*://*.example.com"],
    "blocked_permissions": ["usb"]
  }
}
```

**Compact JSON**

```json
{"*":{"runtime_blocked_hosts":["*://*.example.com"],"blocked_permissions":["usb"]}}
```

### A few more JSON examples for extension settings

#### Using installation\_mode property to allow and block extensions

- User can install all extensions - the default setting

    `{ "*": {"installation_mode": "allowed" }}`
- User can't install any extensions.

    `{ "*": {"installation_mode": "blocked" }}`
- Specify a custom message to display when installation is blocked.

    `{"*": {"blocked_install_message": "Call IT(408 - 555 - 1234) for an exception"}}`

#### Using installation\_mode property to force install extensions

When using installation\_mode as "force\_installed", the extension is automatically installed without user interaction. A user can't disable or remove the extension. If an extension is "normal" or "force" installed, the **update\_url** field must also be defined. This field points to the location where the extension can be installed from. Use the following locations for the **update\_url** field:

- If the extension you're downloading is hosted on the Microsoft Edge Add-ons store, use the location in the following JSON example:

    `{"nckgahadaanghapdoaajjgafhacjaoii": {"installation_mode": "force_installed","update_url": "https://edge.microsoft.com/extensionwebstorebase/v1/crx"}}`
- If the extension you're downloading is hosted on the Chrome Web Store, use the location in the following JSON example:

    `{"nckgiihapdoaajjgafhacjgahadaanao": {"installation_mode": "force_installed","update_url": "https://clients2.google.com/service/update2/crx"}}`
- If you're hosting the extension on your own server, use the URL where Microsoft Edge can download the packed extension (.crx file). JSON example:

    `{"nckgahadagoaajjgafhacjanaoiihapd": {"installation_mode": "force_installed","update_url": "https://edge.microsoft.com/extensionwebstorebase/v1/crx"}}`

In the previous example, if you use "normal\_installed" instead of "force\_installed", then the extension is automatically installed without user interaction, but they can disable the extension.

Tip

Formatting a JSON string correctly can be tricky. Use a JSON checker before implementing the policy. Or try the early version of [Extension Settings Generator Tool](https://microsoft.github.io/edge-extension-settings-generator/minimal)

## Configure using the Windows Registry

The ExtensionSettings policy should be written to the registry under this key:

`HKLM\Software\Policies\Microsoft\Edge\`

Note

It's possible to use HKCU instead of HKLM. The equivalent path can be configured with Group Policy Object (GPO).

For Microsoft Edge, all settings will start under this key:

`HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Edge\`

The next key that you'll create is either the Extension ID for individual scope or an asterisk (\*) for the Default Scope. For example, you'd use the following location in the registry for settings that apply to Google Hangouts:

`HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Edge\ExtensionSettings\nckgahadagoaajjgafhacjanaoiihapd`

For settings that apply to the Default Scope (asterisk), use the following location in the registry:

`HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Edge\ExtensionSettings\*`

Different settings will require different formats, depending on whether they're a string or an array of strings. Array values require [＂value＂]. String values can be entered as is. The following list shows which settings are arrays or strings:

- Installation\_mode = String
- update\_url = String
- blocked\_permissions = Array of strings
- allowed\_permissions = Array of Strings
- minimum\_version\_required = String
- runtime\_blocked\_hosts = Array of strings
- runtime\_allowed\_hosts = Array of Strings
- blocked\_install\_message = String
