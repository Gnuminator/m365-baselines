---
source: https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Go4FlJZC+N4e9egrDq//MFPL3zk="
last_modified: Fri, 04 Dec 2026 03:02:58 GMT
learn_updated_at: 2026-11-25T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/configure-microsoft-copilot-policies
sha256: 1c106d0ee5dbe82b671420225c255222370a6bd4ef61b9c68fe17c796691c5ec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft Copilot policies

The latest version of Microsoft Copilot includes the following policies. You can use these policies to configure how Microsoft Copilot runs in your organization.

Note

This article applies to Microsoft Copilot version 152 or later.

## Available policies

These tables list all of the group policies available in this release of Microsoft Copilot. Use the links in the table to get more details about specific policies.

- Browsing
- Code Tab
- Content settings
- HTTP authentication
- Import
- Network settings
- Printing
- Proxy server
- SmartScreen settings
- Website Typo Protection settings
- Additional

## Browsing

| Policy Name | Caption |
| --- | --- |
| BrowsingEnabled | Enable browsing capabilities |

## Code Tab

| Policy Name | Caption |
| --- | --- |
| CopilotDeviceCodeTabOutboundNetworkAccessMode | Code Tab outbound network access mode |
| CopilotDeviceCodeTabOutboundNetworkAllowedHosts | Code Tab outbound network allowed hosts |
| CopilotDeviceCodeTabPreInstall | Preinstall Copilot Code Tab components |
| CopilotDeviceCodeTabSandbox | Code Tab sandbox required |

## Content settings

| Policy Name | Caption |
| --- | --- |
| CookiesAllowedForUrls | Allow cookies on specific sites |
| CookiesBlockedForUrls | Block cookies on specific sites |
| DefaultCookiesSetting | Configure cookies |
| DefaultImagesSetting | Default images setting |
| DefaultJavaScriptSetting | Default JavaScript setting |
| DefaultNotificationsSetting | Default notification setting |
| DefaultPopupsSetting | Default pop-up window setting |
| NotificationsAllowedForUrls | Allow notifications on specific sites |
| NotificationsBlockedForUrls | Block notifications on specific sites |
| PopupsAllowedForUrls | Allow pop-up windows on specific sites |
| PopupsBlockedForUrls | Block pop-up windows on specific sites |

## HTTP authentication

| Policy Name | Caption |
| --- | --- |
| AuthNegotiateDelegateAllowlist | Specifies a list of servers that Microsoft Copilot can delegate user credentials to |
| AuthSchemes | Supported authentication schemes |
| AuthServerAllowlist | Configure list of allowed authentication servers |
| BasicAuthOverHttpEnabled | Allow Basic authentication for HTTP |
| WindowsHelloForHTTPAuthEnabled | Windows Hello For HTTP Auth Enabled |

## Import

| Policy Name | Caption |
| --- | --- |
| BrowserDataImportEnabled | Enable import of browser data |

## Network settings

| Policy Name | Caption |
| --- | --- |
| LocalNetworkAccessAllowedForUrls | Allow sites to make network requests to local devices and local network endpoints. |

## Printing

| Policy Name | Caption |
| --- | --- |
| PrintPreviewUseSystemDefaultPrinter | Set the system default printer as the default printer |

## Proxy server

| Policy Name | Caption |
| --- | --- |
| ProxySettings | Proxy settings |

## SmartScreen settings

| Policy Name | Caption |
| --- | --- |
| PreventSmartScreenPromptOverride | Prevent bypassing Microsoft Defender SmartScreen prompts for sites |
| PreventSmartScreenPromptOverrideForFiles | Prevent bypassing of Microsoft Defender SmartScreen warnings about downloads |
| SmartScreenAllowListDomains | Configure the list of domains for which Microsoft Defender SmartScreen won't trigger warnings |
| SmartScreenDnsRequestsEnabled | Enable Microsoft Defender SmartScreen DNS requests |
| SmartScreenEnabled | Configure Microsoft Defender SmartScreen |
| SmartScreenForTrustedDownloadsEnabled | Force Microsoft Defender SmartScreen checks on downloads from trusted sources |
| SmartScreenPuaEnabled | Configure Microsoft Defender SmartScreen to block potentially unwanted apps |

## Website Typo Protection settings

| Policy Name | Caption |
| --- | --- |
| PreventTyposquattingPromptOverride | Prevent bypassing Website Typo Protection prompts for sites |
| TyposquattingCheckerEnabled | Configure Website Typo Protection |

## Additional

| Policy Name | Caption |
| --- | --- |
| ApplicationBoundEncryptionEnabled | Enable Application Bound Encryption |
| AskCopilotFileConsentRequiredEnabled | Require file-access consent for Ask Copilot |
| AutoOpenAllowedForURLs | URLs where AutoOpenFileTypes can apply |
| AutoOpenFileTypes | List of file types that should be automatically opened on download |
| BlockThirdPartyCookies | Block third party cookies |
| BuiltInDnsClientEnabled | Use built-in DNS client |
| ComponentUpdatesEnabled | Enable component updates in Microsoft Copilot |
| ComponentUpdatesMode | Configure component updates |
| ConfigureDoNotTrack | Configure Do Not Track |
| CopilotBrowserUseAllowList | Allow Copilot browser use on specified URLs |
| CopilotBrowserUseBlockList | Block Copilot browser use on specified URLs |
| CopilotCoworkToolActionsEnabled | Allow Copilot to take browser actions on your behalf. |
| DNSInterceptionChecksEnabled | DNS interception checks enabled |
| DeveloperToolsAvailability | Control where developer tools can be used |
| DnsOverHttpsMode | Control the mode of DNS-over-HTTPS |
| DownloadRestrictions | Allow download restrictions |
| EdgeEntraCopilotPageContext | Control Copilot access to web page content, browsing history, and video transcript from pages viewed in the in-app browsing pane for Entra account user profiles. |
| EnhanceSecurityMode | Enhance the security state in Microsoft Copilot |
| HardwareAccelerationModeEnabled | Use graphics acceleration when available |
| NetworkPredictionOptions | Enable network prediction |
| PaymentMethodQueryEnabled | Allow websites to query for available payment methods |
| PromptForDownloadLocation | Ask where to save downloaded files |
| QuicAllowed | Allow QUIC protocol |
| SSLErrorOverrideAllowed | Allow users to proceed from the HTTPS warning page |
| SharedArrayBufferUnrestrictedAccessAllowed | Specifies whether SharedArrayBuffers can be used in a non cross-origin-isolated context |
| SitePerProcess | Enable site isolation for every site |
| TrackingPrevention | Block tracking of users' web-browsing activity |
| URLAllowlist | Define a list of allowed URLs |
| URLBlocklist | Block access to a list of URLs |
| VideoCaptureAllowedUrls | Sites that can access video capture devices without requesting permission |

### Browsing policies

#### BrowsingEnabled

Enable browsing capabilities

##### Supported versions for BrowsingEnabled

- On Windows and macOS since 152 or later

##### Description for BrowsingEnabled

This policy controls how web links that users click in Copilot responses are opened in Microsoft Copilot.

If you enable this policy, links can open in the browsing pane within Microsoft Copilot for users signed in with either a personal Microsoft account or a Microsoft Entra ID account.

If you disable this policy, links open externally in the device's default browser instead of within Microsoft Copilot.

If you don't configure this policy, links can open in the browsing pane for users signed in with a personal Microsoft account. For users signed in with a Microsoft Entra ID account, links open externally in the device's default browser unless you enable this policy.

This policy doesn't affect whether Cowork can navigate to websites within Microsoft Copilot when required to complete a task requested by the user. Cowork requires browsing capabilities to operate. To control whether Cowork can take actions on behalf of users, configure the CopilotCoworkToolActionsEnabled policy.

##### Supported features for BrowsingEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for BrowsingEnabled

Boolean

##### Windows information and settings for BrowsingEnabled

Group Policy (ADMX) info

- GP unique name: `BrowsingEnabled`
- GP name: `Enable browsing capabilities`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Browsing`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `BrowsingEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for BrowsingEnabled

Preference Key Name: `BrowsingEnabled`

Example value:

```xml
<true/>
```

### Code Tab policies

#### CopilotDeviceCodeTabOutboundNetworkAccessMode

Code Tab outbound network access mode

##### Supported versions for CopilotDeviceCodeTabOutboundNetworkAccessMode

- On Windows and macOS since 158 or later

##### Description for CopilotDeviceCodeTabOutboundNetworkAccessMode

This policy setting specifies how sandboxed Copilot Code Local agent sessions make outbound network connections.

If you set this policy to 'Disabled' (0), all outbound network connections are blocked.

If you set this policy to 'FullAccess' (1), all outbound network connections are allowed. Users can change the access mode and the allowed hostnames only when the mode is Full access. In all other modes, users cannot change them.

If you set this policy to 'AllowlistOnly' (2) or don't configure this policy, connections required by features allowed by policy, such as Work IQ and plugins, are automatically allowed, and all other connections are limited to the hostnames configured in CopilotDeviceCodeTabOutboundNetworkAllowedHosts. For hostnames typically required for agent operation, see https://go.microsoft.com/fwlink/?LinkId=2379545. Use it as a reference for your environment, for example by adding an internal package registry or omitting hosts you don't need.

It does not affect Copilot Code Cloud agent sessions.

Policy options mapping:

- Disabled (0) = Disabled
- FullAccess (1) = Full access
- AllowlistOnly (2) = Allowlist only

Use the preceding information when configuring this policy.

##### Supported features for CopilotDeviceCodeTabOutboundNetworkAccessMode

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotDeviceCodeTabOutboundNetworkAccessMode

Integer

##### Windows information and settings for CopilotDeviceCodeTabOutboundNetworkAccessMode

Group Policy (ADMX) info

- GP unique name: `CopilotDeviceCodeTabOutboundNetworkAccessMode`
- GP name: `Code Tab outbound network access mode`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Code Tab`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `CopilotDeviceCodeTabOutboundNetworkAccessMode`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for CopilotDeviceCodeTabOutboundNetworkAccessMode

Preference Key Name: `CopilotDeviceCodeTabOutboundNetworkAccessMode`

Example value:

```xml
<integer>2</integer>
```

#### CopilotDeviceCodeTabOutboundNetworkAllowedHosts

Code Tab outbound network allowed hosts

##### Supported versions for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

- On Windows and macOS since 158 or later

##### Description for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

This policy setting specifies the semicolon-delimited list of hostnames (for example, example.com;api.contoso.com) that sandboxed Copilot Code Local agent sessions can connect to when CopilotDeviceCodeTabOutboundNetworkAccessMode is set to 'AllowlistOnly' (2) or not configured. Leading wildcards are supported (for example, \*.contoso.com).

If you don't configure this policy or leave it empty, only connections required by features allowed by policy (such as Work IQ and plugins) are allowed in Allowlist only mode.

For more information, see https://go.microsoft.com/fwlink/?LinkId=2379545.

##### Supported features for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

String

##### Windows information and settings for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

Group Policy (ADMX) info

- GP unique name: `CopilotDeviceCodeTabOutboundNetworkAllowedHosts`
- GP name: `Code Tab outbound network allowed hosts`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Code Tab`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `CopilotDeviceCodeTabOutboundNetworkAllowedHosts`
- Value Type: `REG_SZ`

Example value:

```
"example.com;api.contoso.com"
```

##### Mac information and settings for CopilotDeviceCodeTabOutboundNetworkAllowedHosts

Preference Key Name: `CopilotDeviceCodeTabOutboundNetworkAllowedHosts`

Example value:

```xml
<string>example.com;api.contoso.com</string>
```

#### CopilotDeviceCodeTabPreInstall

Preinstall Copilot Code Tab components

##### Supported versions for CopilotDeviceCodeTabPreInstall

- On Windows and macOS since 158 or later

##### Description for CopilotDeviceCodeTabPreInstall

This policy setting controls whether Code Tab client components are installed when the Microsoft Copilot app starts. Code Tab UX web components, the local runtime, and coding session components are downloaded and installed silently when the Microsoft Copilot app launches, ensuring that Code Tab is ready for use without waiting for a first-use installation.

If you enable this policy setting, the Code Tab client components are downloaded and installed silently when the Microsoft Copilot app launches, so the Code Tab is ready for first use.

If you disable or don't configure this policy setting, Code Tab client components are installed when the user first opens Code Tab.

For more information, see https://aka.ms/copilot-device-tools.

##### Supported features for CopilotDeviceCodeTabPreInstall

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for CopilotDeviceCodeTabPreInstall

Boolean

##### Windows information and settings for CopilotDeviceCodeTabPreInstall

Group Policy (ADMX) info

- GP unique name: `CopilotDeviceCodeTabPreInstall`
- GP name: `Preinstall Copilot Code Tab components`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Code Tab`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `CopilotDeviceCodeTabPreInstall`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for CopilotDeviceCodeTabPreInstall

Preference Key Name: `CopilotDeviceCodeTabPreInstall`

Example value:

```xml
<true/>
```

#### CopilotDeviceCodeTabSandbox

Code Tab sandbox required

##### Supported versions for CopilotDeviceCodeTabSandbox

- On Windows and macOS since 158 or later

##### Description for CopilotDeviceCodeTabSandbox

This policy setting specifies whether the sandbox is required for Copilot Code Local agent sessions. It does not affect Copilot Code Cloud agent sessions.

If you enable or don't configure this policy, the sandbox is always on and users cannot turn it off. File access is limited to the workspace, with read access to required program files and read/write access to temporary files. Network access depends on the CopilotDeviceCodeTabOutboundNetworkAccessMode policy.

If you disable this policy, the sandbox is still on by default, but users can turn it off. Local agent sessions run without these restrictions only if the user turns the sandbox off.

For more information, see https://go.microsoft.com/fwlink/?LinkId=2379545.

##### Supported features for CopilotDeviceCodeTabSandbox

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotDeviceCodeTabSandbox

Boolean

##### Windows information and settings for CopilotDeviceCodeTabSandbox

Group Policy (ADMX) info

- GP unique name: `CopilotDeviceCodeTabSandbox`
- GP name: `Code Tab sandbox required`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Code Tab`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `CopilotDeviceCodeTabSandbox`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for CopilotDeviceCodeTabSandbox

Preference Key Name: `CopilotDeviceCodeTabSandbox`

Example value:

```xml
<true/>
```

### Content settings policies

#### CookiesAllowedForUrls

Allow cookies on specific sites

##### Supported versions for CookiesAllowedForUrls

- On Windows and macOS since 157 or later

##### Description for CookiesAllowedForUrls

Define a list of sites, based on URL patterns, that are allowed to set cookies. URL patterns can be a single URL indicating that the site can use cookies on all top-level sites. Patterns can also be two URLs delimited by a comma. The first specifies the site that should be allowed to use cookies. The second specifies the top-level site that the first value should be applied on. If you use a pair of URLs, the first value in the pair supports \*, but the second value doesn't. Using \* for the first value indicates that all sites can use cookies when the second URL is the top-level site.

If you don't configure this policy, the global default value from the DefaultCookiesSetting policy (if set) or the user's personal configuration is used for all sites.

For more information, see the CookiesBlockedForUrls policy.

Note there can't be conflicting URL patterns set between these two policies:

- CookiesBlockedForUrls
- CookiesAllowedForUrls

For detailed information about valid URL patterns, see https://go.microsoft.com/fwlink/?linkid=2095322. \* isn't an accepted value for this policy.

To allow third-party cookies to be set, specify a pair of URL patterns delimited by a comma. The first value in the pair specifies the third-party site that should be allowed to use cookies. The second value in the pair specifies the top-level site that the first value should be applied on. The first value in the pair supports \* but the second value doesn't.

##### Supported features for CookiesAllowedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CookiesAllowedForUrls

List of strings

##### Windows information and settings for CookiesAllowedForUrls

Group Policy (ADMX) info

- GP unique name: `CookiesAllowedForUrls`
- GP name: `Allow cookies on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\CookiesAllowedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\CookiesAllowedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\CookiesAllowedForUrls\2 = "[*.]contoso.edu"
SOFTWARE\Policies\Microsoft\Copilot\CookiesAllowedForUrls\3 = "https://loaded-as-third-party.fabrikam.com,https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\CookiesAllowedForUrls\4 = "*,https://www.contoso.com"

```

##### Mac information and settings for CookiesAllowedForUrls

Preference Key Name: `CookiesAllowedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
  <string>https://loaded-as-third-party.fabrikam.com,https://www.contoso.com</string>
  <string>*,https://www.contoso.com</string>
</array>
```

#### CookiesBlockedForUrls

Block cookies on specific sites

##### Supported versions for CookiesBlockedForUrls

- On Windows and macOS since 157 or later

##### Description for CookiesBlockedForUrls

Define a list of sites, based on URL patterns, that can't set cookies.

If you don't configure this policy, the global default value from the DefaultCookiesSetting policy (if set) or the user's personal configuration is used for all sites.

See the CookiesAllowedForUrls policy for more information.

Note there can't be conflicting URL patterns set between these two policies:

- CookiesBlockedForUrls
- CookiesAllowedForUrls

For detailed information on valid url patterns, please see https://go.microsoft.com/fwlink/?linkid=2095322. \* isn't an accepted value for this policy.

##### Supported features for CookiesBlockedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CookiesBlockedForUrls

List of strings

##### Windows information and settings for CookiesBlockedForUrls

Group Policy (ADMX) info

- GP unique name: `CookiesBlockedForUrls`
- GP name: `Block cookies on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\CookiesBlockedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\CookiesBlockedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\CookiesBlockedForUrls\2 = "[*.]contoso.edu"

```

##### Mac information and settings for CookiesBlockedForUrls

Preference Key Name: `CookiesBlockedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
</array>
```

#### DefaultCookiesSetting

Configure cookies

##### Supported versions for DefaultCookiesSetting

- On Windows and macOS since 157 or later

##### Description for DefaultCookiesSetting

Control whether websites can create cookies on the user's device. This policy is all or nothing - you can let all websites create cookies, or no websites create cookies. You can't use this policy to enable cookies from specific websites.

Set the policy to 'SessionOnly' to clear cookies when the session closes.

If you don't configure this policy, the default 'AllowCookies' is used, and users can change this setting in Microsoft Copilot Settings. (If you don't want users to be able to change this setting, set the policy.)

Policy options mapping:

- AllowCookies (1) = Let all sites create cookies
- BlockCookies (2) = Don't let any site create cookies
- SessionOnly (4) = Keep cookies for the duration of the session

Use the preceding information when configuring this policy.

##### Supported features for DefaultCookiesSetting

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DefaultCookiesSetting

Integer

##### Windows information and settings for DefaultCookiesSetting

Group Policy (ADMX) info

- GP unique name: `DefaultCookiesSetting`
- GP name: `Configure cookies`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DefaultCookiesSetting`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for DefaultCookiesSetting

Preference Key Name: `DefaultCookiesSetting`

Example value:

```xml
<integer>1</integer>
```

#### DefaultImagesSetting

Default images setting

##### Supported versions for DefaultImagesSetting

- On Windows and macOS since 157 or later

##### Description for DefaultImagesSetting

Set whether websites can display images. You can allow images on all sites ('AllowImages') or block them on all sites ('BlockImages').

If you don't configure this policy, images are allowed by default, and the user can change this setting.

Policy options mapping:

- AllowImages (1) = Allow all sites to show all images
- BlockImages (2) = Don't allow any site to show images

Use the preceding information when configuring this policy.

##### Supported features for DefaultImagesSetting

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DefaultImagesSetting

Integer

##### Windows information and settings for DefaultImagesSetting

Group Policy (ADMX) info

- GP unique name: `DefaultImagesSetting`
- GP name: `Default images setting`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DefaultImagesSetting`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for DefaultImagesSetting

Preference Key Name: `DefaultImagesSetting`

Example value:

```xml
<integer>1</integer>
```

#### DefaultJavaScriptSetting

Default JavaScript setting

##### Supported versions for DefaultJavaScriptSetting

- On Windows and macOS since 157 or later

##### Description for DefaultJavaScriptSetting

Set whether websites can run JavaScript. You can allow it for all sites ('AllowJavaScript') or block it for all sites ('BlockJavaScript').

If you don't configure this policy, all sites can run JavaScript by default, and the user can change this setting.

Policy options mapping:

- AllowJavaScript (1) = Allow all sites to run JavaScript
- BlockJavaScript (2) = Don't allow any site to run JavaScript

Use the preceding information when configuring this policy.

##### Supported features for DefaultJavaScriptSetting

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DefaultJavaScriptSetting

Integer

##### Windows information and settings for DefaultJavaScriptSetting

Group Policy (ADMX) info

- GP unique name: `DefaultJavaScriptSetting`
- GP name: `Default JavaScript setting`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DefaultJavaScriptSetting`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for DefaultJavaScriptSetting

Preference Key Name: `DefaultJavaScriptSetting`

Example value:

```xml
<integer>1</integer>
```

#### DefaultNotificationsSetting

Default notification setting

##### Supported versions for DefaultNotificationsSetting

- On Windows and macOS since 157 or later

##### Description for DefaultNotificationsSetting

Set whether websites can display desktop notifications. You can allow them by default ('AllowNotifications'), deny them by default ('BlockNotifications'), or have the user be asked each time a website wants to show a notification ('AskNotifications').

If you don't configure this policy, notifications are allowed by default, and the user can change this setting.

Policy options mapping:

- AllowNotifications (1) = Allow sites to show desktop notifications
- BlockNotifications (2) = Don't allow any site to show desktop notifications
- AskNotifications (3) = Ask every time a site wants to show desktop notifications

Use the preceding information when configuring this policy.

##### Supported features for DefaultNotificationsSetting

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DefaultNotificationsSetting

Integer

##### Windows information and settings for DefaultNotificationsSetting

Group Policy (ADMX) info

- GP unique name: `DefaultNotificationsSetting`
- GP name: `Default notification setting`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DefaultNotificationsSetting`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for DefaultNotificationsSetting

Preference Key Name: `DefaultNotificationsSetting`

Example value:

```xml
<integer>2</integer>
```

#### DefaultPopupsSetting

Default pop-up window setting

##### Supported versions for DefaultPopupsSetting

- On Windows and macOS since 157 or later

##### Description for DefaultPopupsSetting

Set whether websites can show pop-up windows. You can allow them on all websites ('AllowPopups') or block them on all sites ('BlockPopups').

If you don't configure this policy, pop-up windows are blocked by default, and users can change this setting.

Policy options mapping:

- AllowPopups (1) = Allow all sites to show pop-ups
- BlockPopups (2) = Do not allow any site to show popups

Use the preceding information when configuring this policy.

##### Supported features for DefaultPopupsSetting

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DefaultPopupsSetting

Integer

##### Windows information and settings for DefaultPopupsSetting

Group Policy (ADMX) info

- GP unique name: `DefaultPopupsSetting`
- GP name: `Default pop-up window setting`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DefaultPopupsSetting`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for DefaultPopupsSetting

Preference Key Name: `DefaultPopupsSetting`

Example value:

```xml
<integer>1</integer>
```

#### NotificationsAllowedForUrls

Allow notifications on specific sites

##### Supported versions for NotificationsAllowedForUrls

- On Windows and macOS since 157 or later

##### Description for NotificationsAllowedForUrls

Allows you to create a list of URL patterns to specify sites that are allowed to display notifications.

If you don't set this policy, the global default value is used for all sites. This default value is from the DefaultNotificationsSetting policy if set, or from the user's personal configuration. For detailed information on valid URL patterns, see https://go.microsoft.com/fwlink/?linkid=2095322.

##### Supported features for NotificationsAllowedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for NotificationsAllowedForUrls

List of strings

##### Windows information and settings for NotificationsAllowedForUrls

Group Policy (ADMX) info

- GP unique name: `NotificationsAllowedForUrls`
- GP name: `Allow notifications on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\NotificationsAllowedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\NotificationsAllowedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\NotificationsAllowedForUrls\2 = "[*.]contoso.edu"

```

##### Mac information and settings for NotificationsAllowedForUrls

Preference Key Name: `NotificationsAllowedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
</array>
```

#### NotificationsBlockedForUrls

Block notifications on specific sites

##### Supported versions for NotificationsBlockedForUrls

- On Windows and macOS since 157 or later

##### Description for NotificationsBlockedForUrls

Allows you to create a list of url patterns to specify sites that aren't allowed to display notifications.

If you don't set this policy, the global default value is used for all sites. This default value is from the DefaultNotificationsSetting policy if it's set, or from the user's personal configuration. For detailed information on valid url patterns, see https://go.microsoft.com/fwlink/?linkid=2095322.

##### Supported features for NotificationsBlockedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for NotificationsBlockedForUrls

List of strings

##### Windows information and settings for NotificationsBlockedForUrls

Group Policy (ADMX) info

- GP unique name: `NotificationsBlockedForUrls`
- GP name: `Block notifications on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\NotificationsBlockedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\NotificationsBlockedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\NotificationsBlockedForUrls\2 = "[*.]contoso.edu"

```

##### Mac information and settings for NotificationsBlockedForUrls

Preference Key Name: `NotificationsBlockedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
</array>
```

#### PopupsAllowedForUrls

Allow pop-up windows on specific sites

##### Supported versions for PopupsAllowedForUrls

- On Windows and macOS since 157 or later

##### Description for PopupsAllowedForUrls

Define a list of sites, based on URL patterns, that can open pop-up windows. Wildcards (\*) are allowed.

If you don't configure this policy, the global default value from the DefaultPopupsSetting policy (if set) or the user's personal configuration is used for all sites.

##### Supported features for PopupsAllowedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PopupsAllowedForUrls

List of strings

##### Windows information and settings for PopupsAllowedForUrls

Group Policy (ADMX) info

- GP unique name: `PopupsAllowedForUrls`
- GP name: `Allow pop-up windows on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\PopupsAllowedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\PopupsAllowedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\PopupsAllowedForUrls\2 = "[*.]contoso.edu"

```

##### Mac information and settings for PopupsAllowedForUrls

Preference Key Name: `PopupsAllowedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
</array>
```

#### PopupsBlockedForUrls

Block pop-up windows on specific sites

##### Supported versions for PopupsBlockedForUrls

- On Windows and macOS since 157 or later

##### Description for PopupsBlockedForUrls

Define a list of sites, based on URL patterns, that are blocked from opening pop-up windows. Wildcards (\*) are allowed.

If you don't configure this policy, the global default value from the DefaultPopupsSetting policy (if set) or the user's personal configuration is used for all sites.

##### Supported features for PopupsBlockedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PopupsBlockedForUrls

List of strings

##### Windows information and settings for PopupsBlockedForUrls

Group Policy (ADMX) info

- GP unique name: `PopupsBlockedForUrls`
- GP name: `Block pop-up windows on specific sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Content settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\PopupsBlockedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\PopupsBlockedForUrls\1 = "https://www.contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\PopupsBlockedForUrls\2 = "[*.]contoso.edu"

```

##### Mac information and settings for PopupsBlockedForUrls

Preference Key Name: `PopupsBlockedForUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com</string>
  <string>[*.]contoso.edu</string>
</array>
```

### HTTP authentication policies

#### AuthNegotiateDelegateAllowlist

Specifies a list of servers that Microsoft Copilot can delegate user credentials to

##### Supported versions for AuthNegotiateDelegateAllowlist

- On Windows and macOS since 157 or later

##### Description for AuthNegotiateDelegateAllowlist

Configure the list of servers that Microsoft Copilot can delegate to.

Separate multiple server names with commas. Wildcards (\*) are allowed.

If you don't configure this policy, Microsoft Copilot doesn't delegate user credentials even if a server is detected as Intranet.

##### Supported features for AuthNegotiateDelegateAllowlist

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for AuthNegotiateDelegateAllowlist

String

##### Windows information and settings for AuthNegotiateDelegateAllowlist

Group Policy (ADMX) info

- GP unique name: `AuthNegotiateDelegateAllowlist`
- GP name: `Specifies a list of servers that Microsoft Copilot can delegate user credentials to`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/HTTP authentication`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `AuthNegotiateDelegateAllowlist`
- Value Type: `REG_SZ`

Example value:

```
"contoso.com"
```

##### Mac information and settings for AuthNegotiateDelegateAllowlist

Preference Key Name: `AuthNegotiateDelegateAllowlist`

Example value:

```xml
<string>contoso.com</string>
```

#### AuthSchemes

Supported authentication schemes

##### Supported versions for AuthSchemes

- On Windows and macOS since 157 or later

##### Description for AuthSchemes

Specifies which HTTP authentication schemes are supported.

You can configure the policy by using these values: 'basic', 'digest', 'ntlm', and 'negotiate'. Separate multiple values with commas.

Note: All values for this policy are case sensitive.

If you don't configure this policy, all four schemes are used.

##### Supported features for AuthSchemes

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for AuthSchemes

String

##### Windows information and settings for AuthSchemes

Group Policy (ADMX) info

- GP unique name: `AuthSchemes`
- GP name: `Supported authentication schemes`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/HTTP authentication`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `AuthSchemes`
- Value Type: `REG_SZ`

Example value:

```
"basic,digest,ntlm,negotiate"
```

##### Mac information and settings for AuthSchemes

Preference Key Name: `AuthSchemes`

Example value:

```xml
<string>basic,digest,ntlm,negotiate</string>
```

#### AuthServerAllowlist

Configure list of allowed authentication servers

##### Supported versions for AuthServerAllowlist

- On Windows and macOS since 157 or later

##### Description for AuthServerAllowlist

Specifies which servers to enable for integrated authentication. Integrated authentication is only enabled when Microsoft Copilot receives an authentication challenge from a proxy or from a server in this list.

Separate multiple server names with commas. Wildcards (\*) are allowed.

If you don't configure this policy, Microsoft Copilot tries to detect if a server is on the intranet - only then does it respond to IWA requests. If the server is on the internet, IWA requests from it are ignored by Microsoft Copilot.

##### Supported features for AuthServerAllowlist

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for AuthServerAllowlist

String

##### Windows information and settings for AuthServerAllowlist

Group Policy (ADMX) info

- GP unique name: `AuthServerAllowlist`
- GP name: `Configure list of allowed authentication servers`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/HTTP authentication`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `AuthServerAllowlist`
- Value Type: `REG_SZ`

Example value:

```
"*contoso.com,contoso.com"
```

##### Mac information and settings for AuthServerAllowlist

Preference Key Name: `AuthServerAllowlist`

Example value:

```xml
<string>*contoso.com,contoso.com</string>
```

#### BasicAuthOverHttpEnabled

Allow Basic authentication for HTTP

##### Supported versions for BasicAuthOverHttpEnabled

- On Windows and macOS since 157 or later

##### Description for BasicAuthOverHttpEnabled

If you enable or don't configure this policy, Basic authentication challenges received over nonsecure HTTP are allowed.

If you disable this policy, nonsecure HTTP requests from the Basic authentication scheme are blocked, and only secure HTTPS is allowed.

This policy setting is ignored (and Basic is always forbidden) if the AuthSchemes policy is set and doesn't include Basic.

##### Supported features for BasicAuthOverHttpEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for BasicAuthOverHttpEnabled

Boolean

##### Windows information and settings for BasicAuthOverHttpEnabled

Group Policy (ADMX) info

- GP unique name: `BasicAuthOverHttpEnabled`
- GP name: `Allow Basic authentication for HTTP`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/HTTP authentication`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `BasicAuthOverHttpEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for BasicAuthOverHttpEnabled

Preference Key Name: `BasicAuthOverHttpEnabled`

Example value:

```xml
<false/>
```

#### WindowsHelloForHTTPAuthEnabled

Windows Hello For HTTP Auth Enabled

##### Supported versions for WindowsHelloForHTTPAuthEnabled

- On Windows since 157 or later

##### Description for WindowsHelloForHTTPAuthEnabled

This policy controls whether Windows Credential UI is used to respond to NTLM and Negotiate authentication challenges.

If you enable or don't configure this policy, Microsoft Copilot uses Windows Credential UI.

If you disable this policy, Microsoft Copilot uses its built-in username and password prompt.

##### Supported features for WindowsHelloForHTTPAuthEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for WindowsHelloForHTTPAuthEnabled

Boolean

##### Windows information and settings for WindowsHelloForHTTPAuthEnabled

Group Policy (ADMX) info

- GP unique name: `WindowsHelloForHTTPAuthEnabled`
- GP name: `Windows Hello For HTTP Auth Enabled`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/HTTP authentication`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/HTTP authentication`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `WindowsHelloForHTTPAuthEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

### Import policies

#### BrowserDataImportEnabled

Enable import of browser data

##### Supported versions for BrowserDataImportEnabled

- On Windows since 153 or later

##### Description for BrowserDataImportEnabled

This policy controls whether Microsoft Copilot can regularly import browser data, such as cookies, history, payment info, passwords, and autofill data, from other browsers that are installed on the device. It applies to importing from both Microsoft Edge and Google Chrome.

If you enable this policy or don't configure it, Microsoft Copilot can regularly import browser data from other browsers each time Microsoft Copilot is launched. Enabling this policy doesn't start an import on its own. The import remains turned off by default, and no browser data is imported until the user explicitly consents, either in the consent dialog or from the Microsoft Copilot settings page. Users can turn import on or off at any time.

If you disable this policy, Microsoft Copilot won't import browser data from other browsers, and users can't turn import on.

##### Supported features for BrowserDataImportEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for BrowserDataImportEnabled

Boolean

##### Windows information and settings for BrowserDataImportEnabled

Group Policy (ADMX) info

- GP unique name: `BrowserDataImportEnabled`
- GP name: `Enable import of browser data`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Import`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `BrowserDataImportEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

### Network settings policies

#### LocalNetworkAccessAllowedForUrls

Allow sites to make network requests to local devices and local network endpoints.

##### Supported versions for LocalNetworkAccessAllowedForUrls

- On Windows and macOS since 153 or later

##### Description for LocalNetworkAccessAllowedForUrls

Specifies a list of URL patterns for which requests initiated from matching origins are exempt from Local Network Access restrictions.

Network requests initiated from websites served by matching origins are not subject to Local Network Access checks.

For origins not covered by the patterns specified here, the user's personal configuration and applicable local network access restrictions apply.

There are multiple policies that control origins impacting requests to local device and local network endpoints. If an origin matches more than one of the following policies, the policies take precedence in the following order:

- LocalNetworkBlockedForUrls
- LocalNetworkAllowedForUrls
- LoopbackNetworkBlockedForUrls
- LoopbackNetworkAllowedForUrls
- LocalNetworkAccessBlockedForUrls
- LocalNetworkAccessAllowedForUrls

For detailed information about valid URL pattern syntax, see: [Enterprise policy URL pattern format](/en-us/deployedge/edge-learnmore-ent-policy-url-patterns)

For more information about Local Network Access, see: https://wicg.github.io/local-network-access/

Note: This policy enables controlled exceptions to local network access restrictions. It allows specified public websites to access private IP addresses when required for trusted local communication scenarios.

##### Supported features for LocalNetworkAccessAllowedForUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for LocalNetworkAccessAllowedForUrls

List of strings

##### Windows information and settings for LocalNetworkAccessAllowedForUrls

Group Policy (ADMX) info

- GP unique name: `LocalNetworkAccessAllowedForUrls`
- GP name: `Allow sites to make network requests to local devices and local network endpoints.`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Network settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\LocalNetworkAccessAllowedForUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\LocalNetworkAccessAllowedForUrls\1 = "http://www.example.com:8080"
SOFTWARE\Policies\Microsoft\Copilot\LocalNetworkAccessAllowedForUrls\2 = "[*.]example.edu"
SOFTWARE\Policies\Microsoft\Copilot\LocalNetworkAccessAllowedForUrls\3 = "*"

```

##### Mac information and settings for LocalNetworkAccessAllowedForUrls

Preference Key Name: `LocalNetworkAccessAllowedForUrls`

Example value:

```xml
<array>
  <string>http://www.example.com:8080</string>
  <string>[*.]example.edu</string>
  <string>*</string>
</array>
```

### Printing policies

#### PrintPreviewUseSystemDefaultPrinter

Set the system default printer as the default printer

##### Supported versions for PrintPreviewUseSystemDefaultPrinter

- On Windows and macOS since 157 or later

##### Description for PrintPreviewUseSystemDefaultPrinter

Tells Microsoft Copilot to use the system default printer as the default choice in Print Preview instead of the most recently used printer.

If you disable this policy or don't configure it, Print Preview uses the most recently used printer as the default destination choice.

If you enable this policy, Print Preview uses the OS system default printer as the default destination choice.

##### Supported features for PrintPreviewUseSystemDefaultPrinter

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for PrintPreviewUseSystemDefaultPrinter

Boolean

##### Windows information and settings for PrintPreviewUseSystemDefaultPrinter

Group Policy (ADMX) info

- GP unique name: `PrintPreviewUseSystemDefaultPrinter`
- GP name: `Set the system default printer as the default printer`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Printing`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/Printing`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `PrintPreviewUseSystemDefaultPrinter`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for PrintPreviewUseSystemDefaultPrinter

Preference Key Name: `PrintPreviewUseSystemDefaultPrinter`

Example value:

```xml
<false/>
```

### Proxy server policies

#### ProxySettings

Proxy settings

##### Supported versions for ProxySettings

- On Windows and macOS since 157 or later

##### Description for ProxySettings

Configures the proxy settings for Microsoft Copilot.

If you enable this policy, Microsoft Copilot ignores all proxy-related options specified from the command line.

If you don't configure this policy, users can choose their own proxy settings.

Setting the ProxySettings policy accepts the following fields:

- ProxyMode, which lets you specify the proxy server used by Microsoft Copilot and prevents users from changing proxy settings
- ProxyPacUrl, a URL to a proxy .pac file or a PAC script encoded as a data URL with MIME type application/x-ns-proxy-autoconfig
- ProxyPacMandatory, a boolean flag that prevents the network stack from falling back to direct connections with invalid or unavailable PAC script
- ProxyServer, a URL for the proxy server
- ProxyBypassList, a list of proxy hosts that Microsoft Copilot bypasses

For ProxyMode, the following values when chosen lead to the following results:

- direct, a proxy is never used and all other fields are ignored.
- system, the systems's proxy is used and all other fields are ignored.
- auto\_detect, all other fields are ignored.
- fixed\_servers, the ProxyServer and ProxyBypassList fields are used.
- pac\_script, the ProxyPacUrl, ProxyPacMandatory and ProxyBypassList fields are used.

For more detailed examples, see https://go.microsoft.com/fwlink/?linkid=2094936.

##### Supported features for ProxySettings

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for ProxySettings

Dictionary

##### Windows information and settings for ProxySettings

Group Policy (ADMX) info

- GP unique name: `ProxySettings`
- GP name: `Proxy settings`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Proxy server`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `ProxySettings`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\ProxySettings = {
  "ProxyBypassList": "https://www.example1.com,https://www.example2.com,https://internalsite/",
  "ProxyMode": "pac_script",
  "ProxyPacMandatory": false,
  "ProxyPacUrl": "https://internal.site/example.pac",
  "ProxyServer": "123.123.123.123:8080"
}
```

Compact example value:

```
SOFTWARE\Policies\Microsoft\Copilot\ProxySettings = {"ProxyBypassList": "https://www.example1.com,https://www.example2.com,https://internalsite/", "ProxyMode": "pac_script", "ProxyPacMandatory": false, "ProxyPacUrl": "https://internal.site/example.pac", "ProxyServer": "123.123.123.123:8080"}
```

##### Mac information and settings for ProxySettings

Preference Key Name: `ProxySettings`

Example value:

```xml
<key>ProxySettings</key>
<dict>
  <key>ProxyBypassList</key>
  <string>https://www.example1.com,https://www.example2.com,https://internalsite/</string>
  <key>ProxyMode</key>
  <string>pac_script</string>
  <key>ProxyPacMandatory</key>
  <false/>
  <key>ProxyPacUrl</key>
  <string>https://internal.site/example.pac</string>
  <key>ProxyServer</key>
  <string>123.123.123.123:8080</string>
</dict>
```

### SmartScreen settings policies

#### PreventSmartScreenPromptOverride

Prevent bypassing Microsoft Defender SmartScreen prompts for sites

##### Supported versions for PreventSmartScreenPromptOverride

- On Windows and macOS since 157 or later

##### Description for PreventSmartScreenPromptOverride

This policy setting lets you decide whether users can override the Microsoft Defender SmartScreen warnings about potentially malicious websites.

If you enable this setting, users can't ignore Microsoft Defender SmartScreen warnings and they're blocked from continuing to the site.

If you disable or don't configure this setting, users can ignore Microsoft Defender SmartScreen warnings and continue to the site.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are that are managed via MDM or joined to a domain via MCX.

##### Supported features for PreventSmartScreenPromptOverride

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PreventSmartScreenPromptOverride

Boolean

##### Windows information and settings for PreventSmartScreenPromptOverride

Group Policy (ADMX) info

- GP unique name: `PreventSmartScreenPromptOverride`
- GP name: `Prevent bypassing Microsoft Defender SmartScreen prompts for sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `PreventSmartScreenPromptOverride`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for PreventSmartScreenPromptOverride

Preference Key Name: `PreventSmartScreenPromptOverride`

Example value:

```xml
<true/>
```

#### PreventSmartScreenPromptOverrideForFiles

Prevent bypassing of Microsoft Defender SmartScreen warnings about downloads

##### Supported versions for PreventSmartScreenPromptOverrideForFiles

- On Windows and macOS since 157 or later

##### Description for PreventSmartScreenPromptOverrideForFiles

This policy lets you determine whether users can override Microsoft Defender SmartScreen warnings about unverified downloads.

If you enable this policy, users in your organization can't ignore Microsoft Defender SmartScreen warnings, and they're prevented from completing the unverified downloads.

If you disable or don't configure this policy, users can ignore Microsoft Defender SmartScreen warnings and complete unverified downloads.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are that are managed via MDM or joined to a domain via MCX.

##### Supported features for PreventSmartScreenPromptOverrideForFiles

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PreventSmartScreenPromptOverrideForFiles

Boolean

##### Windows information and settings for PreventSmartScreenPromptOverrideForFiles

Group Policy (ADMX) info

- GP unique name: `PreventSmartScreenPromptOverrideForFiles`
- GP name: `Prevent bypassing of Microsoft Defender SmartScreen warnings about downloads`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `PreventSmartScreenPromptOverrideForFiles`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for PreventSmartScreenPromptOverrideForFiles

Preference Key Name: `PreventSmartScreenPromptOverrideForFiles`

Example value:

```xml
<true/>
```

#### SmartScreenAllowListDomains

Configure the list of domains for which Microsoft Defender SmartScreen won't trigger warnings

##### Supported versions for SmartScreenAllowListDomains

- On Windows and macOS since 157 or later

##### Description for SmartScreenAllowListDomains

Configures the list of Microsoft Defender SmartScreen trusted domains. This means:

- Microsoft Defender SmartScreen won't check for potentially malicious resources like phishing software and other malware if the source URLs match these domains.
- The Microsoft Defender SmartScreen download protection service won't check downloads hosted on these domains.

If you enable this policy, Microsoft Defender SmartScreen trusts these domains. If you disable or don't set this policy, default Microsoft Defender SmartScreen protection is applied to all resources.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10/11 Pro or Enterprise instances that enrolled for device management, or macOS instances that are that are managed via mobile device management (MDM) or joined to a domain via MCX. Note: If your organization has enabled Microsoft Defender for Endpoint, this policy and any allowlists created with the policy are ignored. You must configure your allowlists and blocklists in Microsoft 365 Defender portal using "Indicators" (Settings &gt; Endpoints &gt; Indicators).

##### Supported features for SmartScreenAllowListDomains

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for SmartScreenAllowListDomains

List of strings

##### Windows information and settings for SmartScreenAllowListDomains

Group Policy (ADMX) info

- GP unique name: `SmartScreenAllowListDomains`
- GP name: `Configure the list of domains for which Microsoft Defender SmartScreen won't trigger warnings`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\SmartScreenAllowListDomains`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\SmartScreenAllowListDomains\1 = "mydomain.com"
SOFTWARE\Policies\Microsoft\Copilot\SmartScreenAllowListDomains\2 = "myuniversity.edu"

```

##### Mac information and settings for SmartScreenAllowListDomains

Preference Key Name: `SmartScreenAllowListDomains`

Example value:

```xml
<array>
  <string>mydomain.com</string>
  <string>myuniversity.edu</string>
</array>
```

#### SmartScreenDnsRequestsEnabled

Enable Microsoft Defender SmartScreen DNS requests

##### Supported versions for SmartScreenDnsRequestsEnabled

- On Windows and macOS since 157 or later

##### Description for SmartScreenDnsRequestsEnabled

This policy lets you configure whether to enable DNS requests made by Microsoft Defender SmartScreen. Note: Disabling DNS requests prevent Microsoft Defender SmartScreen from getting IP addresses, and potentially impact the IP-based protections provided.

If you enable or don't configure this setting, Microsoft Defender SmartScreen can make DNS requests.

If you disable this setting, Microsoft Defender SmartScreen can't make any DNS requests.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are managed via MDM or joined to a domain via MCX.

##### Supported features for SmartScreenDnsRequestsEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for SmartScreenDnsRequestsEnabled

Boolean

##### Windows information and settings for SmartScreenDnsRequestsEnabled

Group Policy (ADMX) info

- GP unique name: `SmartScreenDnsRequestsEnabled`
- GP name: `Enable Microsoft Defender SmartScreen DNS requests`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/SmartScreen settings`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `SmartScreenDnsRequestsEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SmartScreenDnsRequestsEnabled

Preference Key Name: `SmartScreenDnsRequestsEnabled`

Example value:

```xml
<true/>
```

#### SmartScreenEnabled

Configure Microsoft Defender SmartScreen

##### Supported versions for SmartScreenEnabled

- On Windows and macOS since 153 or later

##### Description for SmartScreenEnabled

This policy setting lets you configure whether to turn on Microsoft Defender SmartScreen. Microsoft Defender SmartScreen provides warning messages to help protect your users from potential phishing scams and malicious software. By default, Microsoft Defender SmartScreen is turned on.

If you enable this setting, Microsoft Defender SmartScreen is turned on.

If you disable this setting, Microsoft Defender SmartScreen is turned off.

If you don't configure this setting, users can choose whether to use Microsoft Defender SmartScreen.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are that are managed via MDM or joined to a domain via MCX.

##### Supported features for SmartScreenEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for SmartScreenEnabled

Boolean

##### Windows information and settings for SmartScreenEnabled

Group Policy (ADMX) info

- GP unique name: `SmartScreenEnabled`
- GP name: `Configure Microsoft Defender SmartScreen`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/SmartScreen settings`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `SmartScreenEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SmartScreenEnabled

Preference Key Name: `SmartScreenEnabled`

Example value:

```xml
<true/>
```

#### SmartScreenForTrustedDownloadsEnabled

Force Microsoft Defender SmartScreen checks on downloads from trusted sources

##### Supported versions for SmartScreenForTrustedDownloadsEnabled

- On Windows since 153 or later

##### Description for SmartScreenForTrustedDownloadsEnabled

This policy setting lets you configure whether Microsoft Defender SmartScreen checks download reputation from a trusted source.

In Windows, the policy determines a trusted source by checking its Internet zone. If the source comes from the local system, intranet, or trusted sites zone, then the download is considered trusted and safe.

If you enable or don't configure this setting, Microsoft Defender SmartScreen checks the download's reputation regardless of source.

If you disable this setting, Microsoft Defender SmartScreen doesn't check the download's reputation when downloading from a trusted source.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management.

##### Supported features for SmartScreenForTrustedDownloadsEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for SmartScreenForTrustedDownloadsEnabled

Boolean

##### Windows information and settings for SmartScreenForTrustedDownloadsEnabled

Group Policy (ADMX) info

- GP unique name: `SmartScreenForTrustedDownloadsEnabled`
- GP name: `Force Microsoft Defender SmartScreen checks on downloads from trusted sources`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/SmartScreen settings`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `SmartScreenForTrustedDownloadsEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

#### SmartScreenPuaEnabled

Configure Microsoft Defender SmartScreen to block potentially unwanted apps

##### Supported versions for SmartScreenPuaEnabled

- On Windows and macOS since 153 or later

##### Description for SmartScreenPuaEnabled

This policy setting lets you configure whether to turn on blocking for potentially unwanted apps with Microsoft Defender SmartScreen. Potentially unwanted app blocking with Microsoft Defender SmartScreen provides warning messages to help protect users from adware, coin miners, bundleware, and other low-reputation apps that are hosted by websites. Potentially unwanted app blocking with Microsoft Defender SmartScreen is turned off by default.

If you enable this setting, potentially unwanted app blocking with Microsoft Defender SmartScreen is turned on.

If you disable this setting, potentially unwanted app blocking with Microsoft Defender SmartScreen is turned off.

If you don't configure this setting, users can choose whether to use potentially unwanted app blocking with Microsoft Defender SmartScreen.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are managed via Mobile Device Management (MDM) or joined to a domain via MCX.

##### Supported features for SmartScreenPuaEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for SmartScreenPuaEnabled

Boolean

##### Windows information and settings for SmartScreenPuaEnabled

Group Policy (ADMX) info

- GP unique name: `SmartScreenPuaEnabled`
- GP name: `Configure Microsoft Defender SmartScreen to block potentially unwanted apps`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/SmartScreen settings`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/SmartScreen settings`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `SmartScreenPuaEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SmartScreenPuaEnabled

Preference Key Name: `SmartScreenPuaEnabled`

Example value:

```xml
<true/>
```

### Website Typo Protection settings policies

#### PreventTyposquattingPromptOverride

Prevent bypassing Website Typo Protection prompts for sites

##### Supported versions for PreventTyposquattingPromptOverride

- On Windows and macOS since 157 or later

##### Description for PreventTyposquattingPromptOverride

This policy setting lets you decide whether users can override the Website Typo Protection warnings about potential typosquatting websites.

If you enable this setting, users can't ignore Website Typo Protection warnings, and they're blocked from continuing to the site.

If you disable or don't configure this setting, users can ignore Website Typo Protection warnings and continue to the site.

This only takes effect when TyposquattingCheckerEnabled policy isn't set or is set to enabled.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, Windows 10 Pro or Enterprise instances that enrolled for device management, or macOS instances that are managed via MDM or joined to a domain via MCX.

##### Supported features for PreventTyposquattingPromptOverride

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PreventTyposquattingPromptOverride

Boolean

##### Windows information and settings for PreventTyposquattingPromptOverride

Group Policy (ADMX) info

- GP unique name: `PreventTyposquattingPromptOverride`
- GP name: `Prevent bypassing Website Typo Protection prompts for sites`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Website Typo Protection settings`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `PreventTyposquattingPromptOverride`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for PreventTyposquattingPromptOverride

Preference Key Name: `PreventTyposquattingPromptOverride`

Example value:

```xml
<true/>
```

#### TyposquattingCheckerEnabled

Configure Website Typo Protection

##### Supported versions for TyposquattingCheckerEnabled

- On Windows and macOS since 157 or later

##### Description for TyposquattingCheckerEnabled

This policy setting lets you configure whether to turn on Website Typo Protection. Website Typo Protection provides warning messages to help protect your users from potential typosquatting sites. By default, Website Typo Protection is turned on.

If you enable this policy, Website Typo Protection is turned on.

If you disable this policy, Website Typo Protection is turned off.

If you don't configure this policy, Website Typo Protection is turned on but users can choose whether to use Website Typo Protection.

##### Supported features for TyposquattingCheckerEnabled

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for TyposquattingCheckerEnabled

Boolean

##### Windows information and settings for TyposquattingCheckerEnabled

Group Policy (ADMX) info

- GP unique name: `TyposquattingCheckerEnabled`
- GP name: `Configure Website Typo Protection`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/Website Typo Protection settings`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/Website Typo Protection settings`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `TyposquattingCheckerEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for TyposquattingCheckerEnabled

Preference Key Name: `TyposquattingCheckerEnabled`

Example value:

```xml
<true/>
```

### Additional policies

#### ApplicationBoundEncryptionEnabled

Enable Application Bound Encryption

##### Supported versions for ApplicationBoundEncryptionEnabled

- On Windows since 157 or later

##### Description for ApplicationBoundEncryptionEnabled

Enabling this policy or leaving it unset binds the encryption keys used for local data storage to Microsoft Copilot whenever possible.

Disabling this policy has a detrimental effect on Microsoft Copilot's security because unknown and potentially hostile apps can retrieve the encryption keys used to secure data.

Only turn off this policy if there are compatibility issues, such as scenarios where other applications need legitimate access to Microsoft Copilot's data. Encrypted user data is expected to be fully portable between different computers or the integrity and location of Microsoft Copilot's executable files isn’t consistent.

##### Supported features for ApplicationBoundEncryptionEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for ApplicationBoundEncryptionEnabled

Boolean

##### Windows information and settings for ApplicationBoundEncryptionEnabled

Group Policy (ADMX) info

- GP unique name: `ApplicationBoundEncryptionEnabled`
- GP name: `Enable Application Bound Encryption`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `ApplicationBoundEncryptionEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

#### AskCopilotFileConsentRequiredEnabled

Require file-access consent for Ask Copilot

##### Supported versions for AskCopilotFileConsentRequiredEnabled

- On Windows since 159 or later

##### Description for AskCopilotFileConsentRequiredEnabled

This policy controls whether Microsoft Copilot must show the file-access consent dialog for authenticated Ask Copilot launches from the Windows File Explorer context menu.

If you enable this policy, Microsoft Copilot always asks for consent before attaching a file from this context menu, even when authenticated launch validation succeeds.

If you disable or don't configure this policy, eligible authenticated context-menu launches can skip the dialog when the authenticated-launch feature is enabled. Unverified launches continue to require consent.

This policy applies to the unified Microsoft Copilot app on Windows. It does not change Windows Share, OnHover, or files selected within the app.

##### Supported features for AskCopilotFileConsentRequiredEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for AskCopilotFileConsentRequiredEnabled

Boolean

##### Windows information and settings for AskCopilotFileConsentRequiredEnabled

Group Policy (ADMX) info

- GP unique name: `AskCopilotFileConsentRequiredEnabled`
- GP name: `Require file-access consent for Ask Copilot`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `AskCopilotFileConsentRequiredEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

#### AutoOpenAllowedForURLs

URLs where AutoOpenFileTypes can apply

##### Supported versions for AutoOpenAllowedForURLs

- On Windows and macOS since 157 or later

##### Description for AutoOpenAllowedForURLs

A list of URLs to which AutoOpenFileTypes applies to. This policy has no impact on automatically open values set by users via the download shelf ... &gt; "Always open files of this type" menu entry.

If you set URLs in this policy, files will only automatically open by policy if the URL is part of this set and the file type is listed in AutoOpenFileTypes. If either condition is false, the download won't automatically open by policy.

If you don't set this policy, all downloads where the file type is in AutoOpenFileTypes automatically opens.

A URL pattern has to be formatted according to https://go.microsoft.com/fwlink/?linkid=2095322.

This policy doesn't work as expected with file://\* wildcards.

##### Supported features for AutoOpenAllowedForURLs

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for AutoOpenAllowedForURLs

List of strings

##### Windows information and settings for AutoOpenAllowedForURLs

Group Policy (ADMX) info

- GP unique name: `AutoOpenAllowedForURLs`
- GP name: `URLs where AutoOpenFileTypes can apply`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs\1 = "example.com"
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs\2 = "https://ssl.server.com"
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs\3 = "hosting.com/good_path"
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs\4 = "https://server:8080/path"
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenAllowedForURLs\5 = ".exact.hostname.com"

```

##### Mac information and settings for AutoOpenAllowedForURLs

Preference Key Name: `AutoOpenAllowedForURLs`

Example value:

```xml
<array>
  <string>example.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/good_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
</array>
```

#### AutoOpenFileTypes

List of file types that should be automatically opened on download

##### Supported versions for AutoOpenFileTypes

- On Windows and macOS since 157 or later

##### Description for AutoOpenFileTypes

This policy sets a list of file types that should be automatically opened on download. Note: The leading separator shouldn't be included when listing the file type, so list "txt" instead of ".txt".

By default, these file types are automatically opened on all URLs. You can use the AutoOpenAllowedForURLs policy to restrict the URLs on which these file types are automatically opened.

Files with types that should be automatically opened are still subject to the enabled Microsoft Defender SmartScreen checks and won't be opened if they fail those checks.

File types that a user has already specified to automatically be opened continue to do so when downloaded. The user continues to be able to specify other file types to be automatically opened.

If you don't set this policy, only file types that a user has already specified to automatically be opened will do so when downloaded.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, joined to Microsoft Azure Active Directory or instances that enrolled for device management, or macOS instances managed via MDM or joined to a domain via MCX.

##### Supported features for AutoOpenFileTypes

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for AutoOpenFileTypes

List of strings

##### Windows information and settings for AutoOpenFileTypes

Group Policy (ADMX) info

- GP unique name: `AutoOpenFileTypes`
- GP name: `List of file types that should be automatically opened on download`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\AutoOpenFileTypes`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenFileTypes\1 = "exe"
SOFTWARE\Policies\Microsoft\Copilot\AutoOpenFileTypes\2 = "txt"

```

##### Mac information and settings for AutoOpenFileTypes

Preference Key Name: `AutoOpenFileTypes`

Example value:

```xml
<array>
  <string>exe</string>
  <string>txt</string>
</array>
```

#### BlockThirdPartyCookies

Block third party cookies

##### Supported versions for BlockThirdPartyCookies

- On Windows and macOS since 157 or later

##### Description for BlockThirdPartyCookies

This policy controls whether third-party cookies are blocked in regular browsing sessions.

If you enable this policy, web page elements that are not from the domain shown in the address bar can't set cookies.

If you disable this policy, third-party cookies are allowed, including from domains other than the one shown in the address bar.

If you don't configure this policy, third-party cookies are allowed by default, but users can change this setting.

##### Supported features for BlockThirdPartyCookies

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for BlockThirdPartyCookies

Boolean

##### Windows information and settings for BlockThirdPartyCookies

Group Policy (ADMX) info

- GP unique name: `BlockThirdPartyCookies`
- GP name: `Block third party cookies`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `BlockThirdPartyCookies`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for BlockThirdPartyCookies

Preference Key Name: `BlockThirdPartyCookies`

Example value:

```xml
<false/>
```

#### BuiltInDnsClientEnabled

Use built-in DNS client

##### Supported versions for BuiltInDnsClientEnabled

- On Windows and macOS since 153 or later

##### Description for BuiltInDnsClientEnabled

Controls whether to use the built-in DNS client.

This policy controls which software stack is used to communicate with the DNS server: the operating system DNS client, or Microsoft Copilot's built-in DNS client. This policy doesn't affect which DNS servers are used: if, for example, the operating system is configured to use an enterprise DNS server, that same server would be used by the built-in DNS client. It also does not control if DNS-over-HTTPS is used; Microsoft Copilot always uses the built-in resolver for DNS-over-HTTPS requests. See the DnsOverHttpsMode policy for information on controlling DNS-over-HTTPS.

If you enable this policy or you don't configure this policy, the built-in DNS client is used.

If you disable this policy, the built-in DNS client is only used when DNS-over-HTTPS is in use.

##### Supported features for BuiltInDnsClientEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for BuiltInDnsClientEnabled

Boolean

##### Windows information and settings for BuiltInDnsClientEnabled

Group Policy (ADMX) info

- GP unique name: `BuiltInDnsClientEnabled`
- GP name: `Use built-in DNS client`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `BuiltInDnsClientEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for BuiltInDnsClientEnabled

Preference Key Name: `BuiltInDnsClientEnabled`

Example value:

```xml
<true/>
```

#### ComponentUpdatesEnabled

Enable component updates in Microsoft Copilot

##### Supported versions for ComponentUpdatesEnabled

- On Windows and macOS since 152 or later

##### Description for ComponentUpdatesEnabled

Starting with version 158, if ComponentUpdatesMode is configured with a supported value, it takes precedence over this policy. Otherwise, this policy continues to control component updates.

If you enable or don't configure this policy, component updates are enabled in Microsoft Copilot.

If you disable this policy or set it to false, component updates are disabled for all components in Microsoft Copilot.

However, some components are exempt from this policy. This includes any component that doesn't contain executable code, doesn't significantly alter the behavior of the browser, or that's critical for security. That is, updates that are deemed "critical for security" are still applied even if you disable this policy.

Examples of such components include the certificate revocation lists and security lists like tracking prevention lists.

Disabling this policy can potentially prevent the Microsoft Copilot developers from providing critical security fixes in a timely manner and is thus not recommended.

##### Supported features for ComponentUpdatesEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for ComponentUpdatesEnabled

Boolean

##### Windows information and settings for ComponentUpdatesEnabled

Group Policy (ADMX) info

- GP unique name: `ComponentUpdatesEnabled`
- GP name: `Enable component updates in Microsoft Copilot`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `ComponentUpdatesEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for ComponentUpdatesEnabled

Preference Key Name: `ComponentUpdatesEnabled`

Example value:

```xml
<true/>
```

#### ComponentUpdatesMode

Configure component updates

##### Supported versions for ComponentUpdatesMode

- On Windows and macOS since 158 or later

##### Description for ComponentUpdatesMode

Specifies what component updates are allowed in Microsoft Copilot.

If you set this policy to 'AllComponentUpdates' (0), updates are enabled for all components.

If you set this policy to 'CriticalComponentUpdatesOnly' (1), updates are enabled only for critical components. This preserves the existing component exemptions that apply when ComponentUpdatesEnabled is set to false.

If you set this policy to 'NoComponentUpdates' (2), updates are disabled for all components, including critical components. Disabling all component updates prevents updates to critical components, including certificate revocation lists and security lists. This may prevent timely delivery of security fixes and is not recommended.

When this policy is configured with a supported value, it takes precedence over ComponentUpdatesEnabled, whether that policy is enabled, disabled, or not configured. If you don't configure this policy or configure it with an unsupported value, ComponentUpdatesEnabled controls component updates. If neither policy is configured, updates are enabled for all components.

This policy applies to scheduled and on-demand component updates. Already installed components are not removed.

Policy options mapping:

- AllComponentUpdates (0) = Enable updates for all components
- CriticalComponentUpdatesOnly (1) = Enable updates for only critical components
- NoComponentUpdates (2) = Disable updates for all components (not recommended)

Use the preceding information when configuring this policy.

##### Supported features for ComponentUpdatesMode

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for ComponentUpdatesMode

Integer

##### Windows information and settings for ComponentUpdatesMode

Group Policy (ADMX) info

- GP unique name: `ComponentUpdatesMode`
- GP name: `Configure component updates`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `ComponentUpdatesMode`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for ComponentUpdatesMode

Preference Key Name: `ComponentUpdatesMode`

Example value:

```xml
<integer>0</integer>
```

#### ConfigureDoNotTrack

Configure Do Not Track

##### Supported versions for ConfigureDoNotTrack

- On Windows and macOS since 157 or later

##### Description for ConfigureDoNotTrack

Specify whether to send Do Not Track requests to websites that ask for tracking info. Do Not Track requests let the websites you visit know that you don't want your browsing activity to be tracked. By default, Microsoft Copilot doesn't send Do Not Track requests, but users can turn on this feature to send them.

If you enable this policy, Do Not Track requests are always sent to websites asking for tracking info.

If you disable this policy, requests are never sent.

If you don't configure this policy, users can choose whether to send these requests.

##### Supported features for ConfigureDoNotTrack

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for ConfigureDoNotTrack

Boolean

##### Windows information and settings for ConfigureDoNotTrack

Group Policy (ADMX) info

- GP unique name: `ConfigureDoNotTrack`
- GP name: `Configure Do Not Track`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `ConfigureDoNotTrack`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for ConfigureDoNotTrack

Preference Key Name: `ConfigureDoNotTrack`

Example value:

```xml
<false/>
```

#### CopilotBrowserUseAllowList

Allow Copilot browser use on specified URLs

##### Supported versions for CopilotBrowserUseAllowList

- On Windows and macOS since 158 or later

##### Description for CopilotBrowserUseAllowList

Defines the URLs where Copilot browser use is allowed. Users can't modify this policy.

If you don't configure this policy, all URLs are allowed unless they match an entry in the CopilotBrowserUseBlockList policy.

If you configure this policy with a non-empty list, a URL must match an allow rule that takes precedence over any matching block rule. A configured but empty list allows no URLs. To allow all URLs, include '\*'. A more specific block list rule still blocks access when the allow list contains '\*'.

URL patterns use the same syntax as the URLAllowlist and URLBlocklist policies. Patterns can specify schemes, hosts, ports, paths, and query conditions. A hostname such as contoso.com also matches its subdomains. Start the hostname with a dot, such as .contoso.com, to match only that host. Don't use '[\*.]contoso.com' or '\*.contoso.com'; these forms don't match URLs.

Paths match by prefix, not by path segment. For example, contoso.com/team matches both /team/report and /teamwork.

The most specific matching rule determines whether a URL is allowed or blocked. Exact-host rules take precedence over rules that include subdomains, followed by longer hostnames, longer paths, and more query conditions. If allow and block rules are equally specific, the allow rule wins. Schemes and ports restrict matching but don't increase a rule's precedence.

Only the first 1,000 entries in each list are used; later entries are ignored.

This policy doesn't enable Copilot browser use. The private-network and intranet check also reads this allow list using content-settings patterns, which differ from the URL syntax above. Entries that win under that grammar exempt destinations from that check; '\*' can exempt private IP addresses, localhost and intranet hosts. '[\*.]contoso.com' can grant that exemption but doesn't match the browser-use URL list, while contoso.com includes subdomains for the URL list but exempts only the exact host from the private-network check. Other safety checks still apply. For guidance on formatting URL patterns, see https://go.microsoft.com/fwlink/?linkid=2095322.

##### Supported features for CopilotBrowserUseAllowList

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotBrowserUseAllowList

List of strings

##### Windows information and settings for CopilotBrowserUseAllowList

Group Policy (ADMX) info

- GP unique name: `CopilotBrowserUseAllowList`
- GP name: `Allow Copilot browser use on specified URLs`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseAllowList`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseAllowList\1 = "https://www.contoso.com/approved"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseAllowList\2 = "contoso.edu"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseAllowList\3 = "contoso.net"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseAllowList\4 = ".login.contoso.us"

```

##### Mac information and settings for CopilotBrowserUseAllowList

Preference Key Name: `CopilotBrowserUseAllowList`

Example value:

```xml
<array>
  <string>https://www.contoso.com/approved</string>
  <string>contoso.edu</string>
  <string>contoso.net</string>
  <string>.login.contoso.us</string>
</array>
```

#### CopilotBrowserUseBlockList

Block Copilot browser use on specified URLs

##### Supported versions for CopilotBrowserUseBlockList

- On Windows and macOS since 158 or later

##### Description for CopilotBrowserUseBlockList

Defines the URLs where Copilot browser use is blocked. Users can't modify this policy.

A matching block rule blocks access unless a more specific or equally specific allow rule takes precedence. Blocking can still apply when the CopilotBrowserUseAllowList policy isn't configured or contains '\*'. For example, you can allow all URLs with '\*' and block paths starting with /private on contoso.com and its subdomains with this policy.

If you don't configure this policy or configure an empty list, this policy blocks no URLs. The allow list still applies: an unconfigured allow list allows all URLs, a configured empty allow list allows none, and a populated allow list allows only listed URLs.

URL patterns use the same syntax as the URLAllowlist and URLBlocklist policies. Patterns can specify schemes, hosts, ports, paths, and query conditions. A hostname such as contoso.com also matches its subdomains. Start the hostname with a dot, such as .contoso.com, to match only that host. Don't use '[\*.]contoso.com' or '\*.contoso.com'; these forms don't match URLs.

Paths match by prefix, not by path segment. For example, contoso.com/private matches both /private/report and /private-old.

The most specific matching rule determines whether a URL is allowed or blocked. Exact-host rules take precedence over rules that include subdomains, followed by longer hostnames, longer paths, and more query conditions. If allow and block rules are equally specific, the allow rule wins. Schemes and ports restrict matching but don't increase a rule's precedence.

Only the first 1,000 entries in each list are used; later entries are ignored.

This policy doesn't enable Copilot browser use. Other safety checks still apply. For guidance on formatting URL patterns, see https://go.microsoft.com/fwlink/?linkid=2095322.

##### Supported features for CopilotBrowserUseBlockList

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotBrowserUseBlockList

List of strings

##### Windows information and settings for CopilotBrowserUseBlockList

Group Policy (ADMX) info

- GP unique name: `CopilotBrowserUseBlockList`
- GP name: `Block Copilot browser use on specified URLs`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseBlockList`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseBlockList\1 = "https://www.contoso.com/private"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseBlockList\2 = "contoso.edu"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseBlockList\3 = "contoso.net"
SOFTWARE\Policies\Microsoft\Copilot\CopilotBrowserUseBlockList\4 = ".login.contoso.us"

```

##### Mac information and settings for CopilotBrowserUseBlockList

Preference Key Name: `CopilotBrowserUseBlockList`

Example value:

```xml
<array>
  <string>https://www.contoso.com/private</string>
  <string>contoso.edu</string>
  <string>contoso.net</string>
  <string>.login.contoso.us</string>
</array>
```

#### CopilotCoworkToolActionsEnabled

Allow Copilot to take browser actions on your behalf.

##### Supported versions for CopilotCoworkToolActionsEnabled

- On Windows and macOS since 152 or later

##### Description for CopilotCoworkToolActionsEnabled

This policy controls whether Copilot is allowed to take browsing actions on behalf of the user. When in Microsoft Copilot, it allows Copilot to work in Edge. When in the Copilot desktop app, it allows Copilot to work in the built-in browser.

If you enable this policy, Copilot can take browsing actions on behalf of the user, and users can't change this setting on the Settings page.

If you disable this policy, Copilot can't take browsing actions on behalf of the user, and users can't change this setting on the Settings page.

If you don't configure this policy, users can turn this setting on or off on the Settings page.

##### Supported features for CopilotCoworkToolActionsEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for CopilotCoworkToolActionsEnabled

Boolean

##### Windows information and settings for CopilotCoworkToolActionsEnabled

Group Policy (ADMX) info

- GP unique name: `CopilotCoworkToolActionsEnabled`
- GP name: `Allow Copilot to take browser actions on your behalf.`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `CopilotCoworkToolActionsEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for CopilotCoworkToolActionsEnabled

Preference Key Name: `CopilotCoworkToolActionsEnabled`

Example value:

```xml
<true/>
```

#### DNSInterceptionChecksEnabled

DNS interception checks enabled

##### Supported versions for DNSInterceptionChecksEnabled

- On Windows and macOS since 157 or later

##### Description for DNSInterceptionChecksEnabled

This policy configures a local switch that can be used to disable DNS interception checks. These checks attempt to discover whether the browser is behind a proxy that redirects unknown host names.

This detection might not be necessary in an enterprise environment where the network configuration is known. It can be disabled to avoid additional DNS and HTTP traffic on start-up and each DNS configuration change.

If you enable or don't set this policy, the DNS interception checks are performed.

If you disable this policy, DNS interception checks aren't performed.

##### Supported features for DNSInterceptionChecksEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DNSInterceptionChecksEnabled

Boolean

##### Windows information and settings for DNSInterceptionChecksEnabled

Group Policy (ADMX) info

- GP unique name: `DNSInterceptionChecksEnabled`
- GP name: `DNS interception checks enabled`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DNSInterceptionChecksEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for DNSInterceptionChecksEnabled

Preference Key Name: `DNSInterceptionChecksEnabled`

Example value:

```xml
<true/>
```

#### DeveloperToolsAvailability

Control where developer tools can be used

##### Supported versions for DeveloperToolsAvailability

- On Windows and macOS since 157 or later

##### Description for DeveloperToolsAvailability

Controls whether users can access developer tools in Microsoft Copilot.

This policy also applies to direct Chrome DevTools Protocol (CDP) connections (for example, connections that use --remote-debugging-port or --remote-debugging-pipe) and CDP connections through the chrome.debugger extension API. When remote debugging is allowed, this policy still controls which targets can be inspected.

If you set this policy to 'DeveloperToolsDisallowedForForceInstalledExtensions' (default), users can access developer tools and the JavaScript console, except in the context of extensions installed by enterprise policy.

If you set this policy to 'DeveloperToolsAllowed', users can access developer tools and the JavaScript console in all contexts, including extensions installed by enterprise policy.

If you set this policy to 'DeveloperToolsDisallowed', users cannot access developer tools or inspect website elements. Keyboard shortcuts, menu options, and context menu entries that open developer tools or the JavaScript console are disabled.

This policy also controls access to the 'View page source' feature. If you set this policy to 'DeveloperToolsDisallowed', users cannot view page source through keyboard shortcuts or the context menu. To fully block source viewing, add 'view-source:\*' to the URLBlocklist policy.

This policy also controls whether developer mode for Isolated Web Apps can be enabled.

Policy options mapping:

- DeveloperToolsDisallowedForForceInstalledExtensions (0) = Block Edge DevTools on extensions installed by enterprise policy, allow in other contexts
- DeveloperToolsAllowed (1) = Allow using Edge DevTools
- DeveloperToolsDisallowed (2) = Don't allow using Edge DevTools

Use the preceding information when configuring this policy.

##### Supported features for DeveloperToolsAvailability

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DeveloperToolsAvailability

Integer

##### Windows information and settings for DeveloperToolsAvailability

Group Policy (ADMX) info

- GP unique name: `DeveloperToolsAvailability`
- GP name: `Control where developer tools can be used`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DeveloperToolsAvailability`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for DeveloperToolsAvailability

Preference Key Name: `DeveloperToolsAvailability`

Example value:

```xml
<integer>2</integer>
```

#### DnsOverHttpsMode

Control the mode of DNS-over-HTTPS

##### Supported versions for DnsOverHttpsMode

- On Windows and macOS since 153 or later

##### Description for DnsOverHttpsMode

Control the mode of the DNS-over-HTTPS resolver. This policy only sets the default mode for each query. The mode can be overridden for special types of queries such as requests to resolve a DNS-over-HTTPS server hostname.

The "off" mode disables DNS-over-HTTPS.

The "automatic" mode sends DNS-over-HTTPS queries first if a DNS-over-HTTPS server is available, and falls back to sending insecure queries on error.

The "secure" mode only sends DNS-over-HTTPS queries and will fail to resolve on error.

If you don't configure this policy for managed devices, DNS-over-HTTPS queries aren't sent. Instead, the browser may send DNS requests to a resolver associated with the user's system resolver. This could lead to a less secure or private DNS resolution process, depending on the resolver in use.

Policy options mapping:

- off (off) = Disable DNS-over-HTTPS
- automatic (automatic) = Enable DNS-over-HTTPS with insecure fallback
- secure (secure) = Enable DNS-over-HTTPS without insecure fallback

Use the preceding information when configuring this policy.

##### Supported features for DnsOverHttpsMode

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for DnsOverHttpsMode

String

##### Windows information and settings for DnsOverHttpsMode

Group Policy (ADMX) info

- GP unique name: `DnsOverHttpsMode`
- GP name: `Control the mode of DNS-over-HTTPS`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `DnsOverHttpsMode`
- Value Type: `REG_SZ`

Example value:

```
"off"
```

##### Mac information and settings for DnsOverHttpsMode

Preference Key Name: `DnsOverHttpsMode`

Example value:

```xml
<string>off</string>
```

#### DownloadRestrictions

Allow download restrictions

##### Supported versions for DownloadRestrictions

- On Windows and macOS since 157 or later

##### Description for DownloadRestrictions

Configures the type of downloads that Microsoft Copilot completely blocks, without letting users override the security decision.

Set 'BlockDangerousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of known dangerous downloads or that have dangerous file type extensions.

Set 'BlockPotentiallyDangerousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of potentially dangerous or unwanted downloads or that have dangerous file type extensions.

Set 'BlockAllDownloads' to block all downloads.

Set 'BlockMaliciousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of known malicious downloads.

If you don't configure this policy or set the 'DefaultDownloadSecurity' option, the downloads go through the usual security restrictions based on Microsoft Defender SmartScreen analysis results.

Note that these restrictions apply to downloads from web page content, as well as the 'download link...' context menu option. These restrictions don't apply to saving or downloading the currently displayed page, nor do they apply to the Save as PDF option from the printing options.

See https://go.microsoft.com/fwlink/?linkid=2094934 for more info on Microsoft Defender SmartScreen.

Policy options mapping:

- DefaultDownloadSecurity (0) = No special restrictions
- BlockDangerousDownloads (1) = Block malicious downloads and dangerous file types
- BlockPotentiallyDangerousDownloads (2) = Block potentially dangerous or unwanted downloads and dangerous file types
- BlockAllDownloads (3) = Block all downloads
- BlockMaliciousDownloads (4) = Block malicious downloads

Use the preceding information when configuring this policy.

##### Supported features for DownloadRestrictions

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for DownloadRestrictions

Integer

##### Windows information and settings for DownloadRestrictions

Group Policy (ADMX) info

- GP unique name: `DownloadRestrictions`
- GP name: `Allow download restrictions`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `DownloadRestrictions`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for DownloadRestrictions

Preference Key Name: `DownloadRestrictions`

Example value:

```xml
<integer>2</integer>
```

#### EdgeEntraCopilotPageContext

Control Copilot access to web page content, browsing history, and video transcript from pages viewed in the in-app browsing pane for Entra account user profiles.

##### Supported versions for EdgeEntraCopilotPageContext

- On Windows and macOS since 159 or later

##### Description for EdgeEntraCopilotPageContext

This policy controls whether Copilot can access page content, browsing history, and video transcript from pages viewed in the in-app browsing pane. This includes page summarization, video summarization, and other contextual queries.

This policy applies only to users who are signed in to Copilot with a Microsoft Entra account and are browsing web pages in the in-app browsing pane.

If you enable this policy, Copilot can access page content, browsing history, and video transcript when users initiate contextual queries while browsing web pages in the in-app browsing pane.

If you disable this policy, Copilot can't access page content, browsing history, or video transcript.

If you don't configure this policy:

- Access is enabled by default in non-EU regions.
- Access is disabled by default in EU regions.
- Users can turn this setting on or off in Copilot settings.

For more information about Copilot data usage and consent, see https://go.microsoft.com/fwlink/?linkid=2288056

##### Supported features for EdgeEntraCopilotPageContext

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for EdgeEntraCopilotPageContext

Boolean

##### Windows information and settings for EdgeEntraCopilotPageContext

Group Policy (ADMX) info

- GP unique name: `EdgeEntraCopilotPageContext`
- GP name: `Control Copilot access to web page content, browsing history, and video transcript from pages viewed in the in-app browsing pane for Entra account user profiles.`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `EdgeEntraCopilotPageContext`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for EdgeEntraCopilotPageContext

Preference Key Name: `EdgeEntraCopilotPageContext`

Example value:

```xml
<true/>
```

#### EnhanceSecurityMode

Enhance the security state in Microsoft Copilot

##### Supported versions for EnhanceSecurityMode

- On Windows and macOS since 157 or later

##### Description for EnhanceSecurityMode

This policy lets you enhance the security state in Microsoft Copilot.

If you set this policy to 'StandardMode', the enhanced mode is turned off, and Microsoft Copilot falls back to its standard security mode.

If you set this policy to 'BalancedMode', the security state is in balanced mode.

If you set this policy to 'StrictMode', the security state is in strict mode.

Note: Sites that use WebAssembly (WASM) aren't supported on 32-bit systems when EnhanceSecurityMode is enabled. If you require access to a site that uses WASM, consider adding it to your exception list as described in https://go.microsoft.com/fwlink/?linkid=2183321.

For detailed information about Enhanced Security Mode, see https://go.microsoft.com/fwlink/?linkid=2185895.

Policy options mapping:

- StandardMode (0) = Standard mode
- BalancedMode (1) = Balanced mode
- StrictMode (2) = Strict mode

Use the preceding information when configuring this policy.

##### Supported features for EnhanceSecurityMode

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for EnhanceSecurityMode

Integer

##### Windows information and settings for EnhanceSecurityMode

Group Policy (ADMX) info

- GP unique name: `EnhanceSecurityMode`
- GP name: `Enhance the security state in Microsoft Copilot`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `EnhanceSecurityMode`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for EnhanceSecurityMode

Preference Key Name: `EnhanceSecurityMode`

Example value:

```xml
<integer>0</integer>
```

#### HardwareAccelerationModeEnabled

Use graphics acceleration when available

##### Supported versions for HardwareAccelerationModeEnabled

- On Windows and macOS since 157 or later

##### Description for HardwareAccelerationModeEnabled

If you enable this policy, or leave it unconfigured, graphics acceleration is utilized if it’s available. If you disable this policy, turns off graphics acceleration.

##### Supported features for HardwareAccelerationModeEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for HardwareAccelerationModeEnabled

Boolean

##### Windows information and settings for HardwareAccelerationModeEnabled

Group Policy (ADMX) info

- GP unique name: `HardwareAccelerationModeEnabled`
- GP name: `Use graphics acceleration when available`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `HardwareAccelerationModeEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for HardwareAccelerationModeEnabled

Preference Key Name: `HardwareAccelerationModeEnabled`

Example value:

```xml
<true/>
```

#### NetworkPredictionOptions

Enable network prediction

##### Supported versions for NetworkPredictionOptions

- On Windows and macOS since 157 or later

##### Description for NetworkPredictionOptions

Enables network prediction and prevents users from changing this setting.

This controls DNS prefetching, TCP and SSL preconnection, and prerendering of web pages.

If you don't configure this policy, network prediction is enabled but the user can change it.

Policy options mapping:

- NetworkPredictionAlways (0) = Predict network actions on any network connection
- NetworkPredictionWifiOnly (1) = Not supported, if this value is used it will be treated as if 'Predict network actions on any network connection' (0) was set
- NetworkPredictionNever (2) = Don't predict network actions on any network connection

Use the preceding information when configuring this policy.

##### Supported features for NetworkPredictionOptions

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes

##### Data Type for NetworkPredictionOptions

Integer

##### Windows information and settings for NetworkPredictionOptions

Group Policy (ADMX) info

- GP unique name: `NetworkPredictionOptions`
- GP name: `Enable network prediction`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `Administrative Templates/Microsoft Copilot - Default Settings (users can override)/`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `SOFTWARE\Policies\Microsoft\Copilot\Recommended`
- Value Name: `NetworkPredictionOptions`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for NetworkPredictionOptions

Preference Key Name: `NetworkPredictionOptions`

Example value:

```xml
<integer>2</integer>
```

#### PaymentMethodQueryEnabled

Allow websites to query for available payment methods

##### Supported versions for PaymentMethodQueryEnabled

- On Windows and macOS since 157 or later

##### Description for PaymentMethodQueryEnabled

Allows you to set whether websites can check if the user has payment methods saved.

If you disable this policy, websites that use PaymentRequest.canMakePayment or PaymentRequest.hasEnrolledInstrument API will be informed that no payment methods are available.

If you enable this policy or don't set this policy, websites can check if the user has payment methods saved.

##### Supported features for PaymentMethodQueryEnabled

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PaymentMethodQueryEnabled

Boolean

##### Windows information and settings for PaymentMethodQueryEnabled

Group Policy (ADMX) info

- GP unique name: `PaymentMethodQueryEnabled`
- GP name: `Allow websites to query for available payment methods`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `PaymentMethodQueryEnabled`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for PaymentMethodQueryEnabled

Preference Key Name: `PaymentMethodQueryEnabled`

Example value:

```xml
<true/>
```

#### PromptForDownloadLocation

Ask where to save downloaded files

##### Supported versions for PromptForDownloadLocation

- On Windows and macOS since 157 or later

##### Description for PromptForDownloadLocation

Set whether to ask where to save a file before downloading it.

If you enable this policy, the user is asked where to save each file before downloading; if you don't configure it, files are saved automatically to the default location, without asking the user.

If you don't configure this policy, the user can change this setting.

##### Supported features for PromptForDownloadLocation

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for PromptForDownloadLocation

Boolean

##### Windows information and settings for PromptForDownloadLocation

Group Policy (ADMX) info

- GP unique name: `PromptForDownloadLocation`
- GP name: `Ask where to save downloaded files`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `PromptForDownloadLocation`
- Value Type: `REG_DWORD`

Example value:

```
0x00000000
```

##### Mac information and settings for PromptForDownloadLocation

Preference Key Name: `PromptForDownloadLocation`

Example value:

```xml
<false/>
```

#### QuicAllowed

Allow QUIC protocol

##### Supported versions for QuicAllowed

- On Windows and macOS since 157 or later

##### Description for QuicAllowed

Allows use of the QUIC protocol in Microsoft Copilot.

If you enable this policy or don't configure it, the QUIC protocol is allowed.

If you disable this policy, the QUIC protocol is blocked.

QUIC is a transport layer network protocol that can improve performance of web applications that currently use TCP.

##### Supported features for QuicAllowed

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for QuicAllowed

Boolean

##### Windows information and settings for QuicAllowed

Group Policy (ADMX) info

- GP unique name: `QuicAllowed`
- GP name: `Allow QUIC protocol`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `QuicAllowed`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for QuicAllowed

Preference Key Name: `QuicAllowed`

Example value:

```xml
<true/>
```

#### SSLErrorOverrideAllowed

Allow users to proceed from the HTTPS warning page

##### Supported versions for SSLErrorOverrideAllowed

- On Windows and macOS since 157 or later

##### Description for SSLErrorOverrideAllowed

Microsoft Copilot shows a warning page when users visit sites that have SSL errors.

If you enable or don't configure (default) this policy, users can click through these warning pages.

If you disable this policy, users are blocked from clicking through any warning page.

##### Supported features for SSLErrorOverrideAllowed

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for SSLErrorOverrideAllowed

Boolean

##### Windows information and settings for SSLErrorOverrideAllowed

Group Policy (ADMX) info

- GP unique name: `SSLErrorOverrideAllowed`
- GP name: `Allow users to proceed from the HTTPS warning page`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `SSLErrorOverrideAllowed`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SSLErrorOverrideAllowed

Preference Key Name: `SSLErrorOverrideAllowed`

Example value:

```xml
<true/>
```

#### SharedArrayBufferUnrestrictedAccessAllowed

Specifies whether SharedArrayBuffers can be used in a non cross-origin-isolated context

##### Supported versions for SharedArrayBufferUnrestrictedAccessAllowed

- On Windows and macOS since 157 or later

##### Description for SharedArrayBufferUnrestrictedAccessAllowed

Specifies whether SharedArrayBuffers can be used in a non-cross-origin-isolated context. A SharedArrayBuffer is a binary data buffer that's used to create views on shared memory. SharedArrayBuffers have a memory access vulnerability in several popular CPUs.

If you enable this policy, sites are allowed to use SharedArrayBuffers with no restrictions.

If you disable or don't configure this policy, sites are allowed to use SharedArrayBuffers only when cross-origin isolated.

##### Supported features for SharedArrayBufferUnrestrictedAccessAllowed

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for SharedArrayBufferUnrestrictedAccessAllowed

Boolean

##### Windows information and settings for SharedArrayBufferUnrestrictedAccessAllowed

Group Policy (ADMX) info

- GP unique name: `SharedArrayBufferUnrestrictedAccessAllowed`
- GP name: `Specifies whether SharedArrayBuffers can be used in a non cross-origin-isolated context`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `SharedArrayBufferUnrestrictedAccessAllowed`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SharedArrayBufferUnrestrictedAccessAllowed

Preference Key Name: `SharedArrayBufferUnrestrictedAccessAllowed`

Example value:

```xml
<true/>
```

#### SitePerProcess

Enable site isolation for every site

##### Supported versions for SitePerProcess

- On Windows and macOS since 157 or later

##### Description for SitePerProcess

The 'SitePerProcess' policy can be used to prevent users from opting out of the default behavior of isolating all sites.

If you enable this policy, users can't opt out of the default behavior where each site runs in its own process.

If you disable or don't configure this policy, a user can opt out of site isolation. Disabling the policy or not configuring the policy doesn't turn off Site Isolation.

##### Supported features for SitePerProcess

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart

##### Data Type for SitePerProcess

Boolean

##### Windows information and settings for SitePerProcess

Group Policy (ADMX) info

- GP unique name: `SitePerProcess`
- GP name: `Enable site isolation for every site`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `SitePerProcess`
- Value Type: `REG_DWORD`

Example value:

```
0x00000001
```

##### Mac information and settings for SitePerProcess

Preference Key Name: `SitePerProcess`

Example value:

```xml
<true/>
```

#### TrackingPrevention

Block tracking of users' web-browsing activity

##### Supported versions for TrackingPrevention

- On Windows and macOS since 157 or later

##### Description for TrackingPrevention

Lets you decide whether to block websites from tracking users' web-browsing activity.

If you disable this policy or don't configure it, users set their own level of tracking prevention.

Policy options mapping:

- TrackingPreventionOff (0) = Off (no tracking prevention)
- TrackingPreventionBasic (1) = Basic (blocks harmful trackers, content and ads will be personalized)
- TrackingPreventionBalanced (2) = Balanced (blocks harmful trackers and trackers from sites user has not visited; content and ads will be less personalized)
- TrackingPreventionStrict (3) = Strict (blocks harmful trackers and majority of trackers from all sites; content and ads will have minimal personalization. Some parts of sites might not work)

Use the preceding information when configuring this policy.

##### Supported features for TrackingPrevention

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for TrackingPrevention

Integer

##### Windows information and settings for TrackingPrevention

Group Policy (ADMX) info

- GP unique name: `TrackingPrevention`
- GP name: `Block tracking of users' web-browsing activity`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot`
- Path (Recommended): `N/A`
- Value Name: `TrackingPrevention`
- Value Type: `REG_DWORD`

Example value:

```
0x00000002
```

##### Mac information and settings for TrackingPrevention

Preference Key Name: `TrackingPrevention`

Example value:

```xml
<integer>2</integer>
```

#### URLAllowlist

Define a list of allowed URLs

##### Supported versions for URLAllowlist

- On Windows and macOS since 157 or later

##### Description for URLAllowlist

Setting the policy provides access to the listed URLs as exceptions to URLBlocklist.

Format the URL pattern according to https://go.microsoft.com/fwlink/?linkid=2095322.

You can use this policy to open exceptions to restrictive blocklists. For example, you can include '\*' in the blocklist to block all requests, and then use this policy to allow access to a limited list of URLs. You can use this policy to open exceptions to certain schemes, subdomains of other domains, ports, or specific paths.

The most specific filter determines if a URL is blocked or allowed. The allowed list takes precedence over the blocked list.

This policy is limited to 1000 entries; subsequent entries are ignored.

This policy also allows the browser to automatically invoke external applications registered as protocol handlers for protocols like "tel:" or "ssh:".

If you don't configure this policy, there are no exceptions to the blocklist in the URLBlocklist policy.

This policy doesn't work as expected with file://\* wildcards.

##### Supported features for URLAllowlist

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for URLAllowlist

List of strings

##### Windows information and settings for URLAllowlist

Group Policy (ADMX) info

- GP unique name: `URLAllowlist`
- GP name: `Define a list of allowed URLs`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist\1 = "contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist\2 = "https://ssl.server.com"
SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist\3 = "hosting.com/good_path"
SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist\4 = "https://server:8080/path"
SOFTWARE\Policies\Microsoft\Copilot\URLAllowlist\5 = ".exact.hostname.com"

```

##### Mac information and settings for URLAllowlist

Preference Key Name: `URLAllowlist`

Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/good_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
</array>
```

#### URLBlocklist

Block access to a list of URLs

##### Supported versions for URLBlocklist

- On Windows and macOS since 153 or later

##### Description for URLBlocklist

Defines a list of sites, based on URL patterns, that are blocked (your users can't load them).

Format the URL pattern according to https://go.microsoft.com/fwlink/?linkid=2095322.

You can define exceptions in the URLAllowlist policy. These policies are limited to 1000 entries; subsequent entries are ignored.

Blocking internal 'copilot://\*' URLs isn't recommended - this may lead to unexpected errors.

This policy doesn't prevent the page from updating dynamically through JavaScript. For example, if you block 'contoso.com/abc', users can visit 'contoso.com' and select on a link to visit 'contoso.com/abc', as long as the page doesn't refresh.

If you don't configure this policy, no URLs are blocked.

This policy doesn't work as expected with file://\* wildcards.

##### Supported features for URLBlocklist

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for URLBlocklist

List of strings

##### Windows information and settings for URLBlocklist

Group Policy (ADMX) info

- GP unique name: `URLBlocklist`
- GP name: `Block access to a list of URLs`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\1 = "contoso.com"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\2 = "https://ssl.server.com"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\3 = "hosting.com/bad_path"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\4 = "https://server:8080/path"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\5 = ".exact.hostname.com"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\6 = "custom_scheme:*"
SOFTWARE\Policies\Microsoft\Copilot\URLBlocklist\7 = "*"

```

##### Mac information and settings for URLBlocklist

Preference Key Name: `URLBlocklist`

Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/bad_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
  <string>custom_scheme:*</string>
  <string>*</string>
</array>
```

#### VideoCaptureAllowedUrls

Sites that can access video capture devices without requesting permission

##### Supported versions for VideoCaptureAllowedUrls

- On Windows and macOS since 153 or later

##### Description for VideoCaptureAllowedUrls

Specify websites, based on URL patterns, that can use video capture devices without asking the user for permission. Patterns in this list are matched against the security origin of the requesting URL. If they match, the site is automatically granted access to video capture devices. However, the pattern "\*", which matches any URL, isn't supported by this policy.

##### Supported features for VideoCaptureAllowedUrls

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes

##### Data Type for VideoCaptureAllowedUrls

List of strings

##### Windows information and settings for VideoCaptureAllowedUrls

Group Policy (ADMX) info

- GP unique name: `VideoCaptureAllowedUrls`
- GP name: `Sites that can access video capture devices without requesting permission`
- GP path (Mandatory): `Administrative Templates/Microsoft Copilot/`
- GP path (Recommended): `N/A`
- GP ADMX file name: `CopilotApp.admx`

Windows Registry Settings

- Path (Mandatory): `SOFTWARE\Policies\Microsoft\Copilot\VideoCaptureAllowedUrls`
- Path (Recommended): `N/A`
- Value Name: `1, 2, 3, ...`
- Value Type: `REG_SZ`

Example value:

```
SOFTWARE\Policies\Microsoft\Copilot\VideoCaptureAllowedUrls\1 = "https://www.contoso.com/"
SOFTWARE\Policies\Microsoft\Copilot\VideoCaptureAllowedUrls\2 = "https://[*.]contoso.edu/"

```

##### Mac information and settings for VideoCaptureAllowedUrls

Preference Key Name: `VideoCaptureAllowedUrls`

Example value:

```xml
<array>
  <string>https://www.contoso.com/</string>
  <string>https://[*.]contoso.edu/</string>
</array>
```
