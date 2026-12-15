---
source: https://learn.microsoft.com/windows/security/identity-protection/web-sign-in
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MePRyb7oxL5AnsVr2EYYihQqGNM="
last_modified: Fri, 04 Dec 2026 03:05:08 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/web-sign-in/
sha256: 9ef03adb5cefcfb494cb9eb0db7ae36934cc98f1e1721eaf64e501c3e1d39f4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Web sign-in

## Web sign-in at a glance

With web sign-in, users can sign in without a password by using the Microsoft Authenticator app or a Temporary Access Pass (TAP). Web sign-in also enables federated sign-in with a SAML-P identity provider.

### 🆕 Web Sign-in Support for Entra Hybrid Joined Devices

Starting in Windows 11, version 24H2 with [KB5312057](https://support.microsoft.com/help/5132057), web sign-in experience is supported on Microsoft Entra Hybrid joined devices.

## Web sign-in in depth

Starting in Windows 11, version 22H2 with [KB5030310](https://support.microsoft.com/kb/5030310), you can enable a web-based sign-in experience on Microsoft Entra Hybrid Joined devices. This feature is called *Web sign-in*, and it unlocks new sign-in options and capabilities.

Web sign-in is a *credential provider*, and it was initially introduced in Windows 10 with support for Temporary Access Pass (TAP) only. With the release of Windows 11, the supported scenarios and capabilities of Web sign-in are expanded. For example, you can sign in with the Microsoft Authenticator app or with a SAML-P federated identity.

This article describes how to configure Web sign-in and the supported key scenarios.

## System requirements

Here are the prerequisites for using Web sign-in:

- Windows 11, version 24h2 with [KB5312057](https://support.microsoft.com/help/5132057) , or later: Web sign-in support expanded to [Microsoft Entra Hybrid Joined devices](/en-us/entra/identity/devices/concept-hybrid-join)
- Windows 11, version 22H2 with [5030310](https://support.microsoft.com/kb/5030310), or later: [Microsoft Entra joined](/en-us/entra/identity/devices/concept-directory-join) only
- Internet connectivity, as the authentication is done over the Internet

Important

Web sign-in is not supported for domain joined devices.

## Windows edition and licensing requirements

The following table lists the Windows editions that support Web sign-in:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Web sign-in license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## Configure web sign-in

To use web sign-in, your devices must be configured with different policies. Review the following instructions to configure your devices using either Microsoft Intune or a provisioning package (PPKG).

Note

Web sign-in uses a system-managed local account called *WsiAccount*. The account is created automatically when you enable Web sign-in, and it's not displayed in the user selection list. Every time a user uses the Web sign-in credential provider, the *WsiAccount* account is enabled. After the user signs in, the account is disabled.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| Authentication | Enable Web Sign In | Enabled |
| Authentication | Configure Web Sign In Allowed Urls | This setting is optional, and it contains a list of domains required for sign in, for example: - `idp.example.com` - `example.com` |
| Authentication | Configure Webcam Access Domain Names | This setting is optional, and it should be configured if you need to use the webcam during the sign-in process. Specify the list of domains that are allowed to use the webcam during the sign-in process, for example: `example.com` |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-windows-10) with the following settings:

| OMA-URI | More information |
| --- | --- |
| `./Vendor/MSFT/Policy/Config/Authentication/EnableWebSignIn` | [EnableWebSignIn](/en-us/windows/client-management/mdm/policy-csp-authentication#enablewebsignin) |
| `./Vendor/MSFT/Policy/Config/Authentication/ConfigureWebSignInAllowedUrls` | [ConfigureWebSignInAllowedUrls](/en-us/windows/client-management/mdm/policy-csp-authentication#configurewebsigninallowedurls) |
| `./Vendor/MSFT/Policy/Config/Authentication/ConfigureWebCamAccessDomainNames` | [ConfigureWebcamAccessDomainNames](/en-us/windows/client-management/mdm/policy-csp-authentication#configurewebcamaccessdomainnames) |

# [PPKG](#tab/ppkg)
Use the following settings to [create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package):

| Path | Setting name | Value |
| --- | --- | --- |
| `Policies/Authentication` | `EnableWebSignIn` | Enabled |
| `Policies/Authentication` | `ConfigureWebSignInAllowedUrls` | This setting is optional, and it contains a semicolon-separated list of domains required for sign in, for example: `idp.example.com;example.com` |
| `Policies/Authentication` | `ConfigureWebCamAccessDomainNames` | This setting is optional, and it should be configured if you need to use the webcam during the sign-in process. Specify the list of domains that are allowed to use the webcam during the sign-in process, separated by a semicolon. For example: `example.com` |

[Apply the provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package) to the devices that you want to configure.

---

## User experiences

Once the devices are configured, a new sign-in experience becomes available, as indicated by the presence of the Web sign-in credential provider ![](images/web-sign-in-credential-provider.svg) in the Windows lock screen.

![Screenshot of the Windows lock screen showing the Web sign-in credential provider.](images/lock-screen.png)

Here's a list of key scenarios supported by Web sign-in, and a brief animation showing the user experience. Select the thumbnail to start the animation.

### Passwordless sign-in

Users can sign in to Windows passwordless, even before enrolling in Windows Hello for Business. For example, by using the Microsoft Authenticator app as a sign-in method.

Tip

When used in conjuction with *Windows Hello for Business passwordless*, you can hide the password credential provider from the lock screen as well as in-session authentication scenarios. This enables a truly passwordless Windows experience.

To learn more:

- [Enable passwordless sign-in with Microsoft Authenticator](/en-us/azure/active-directory/authentication/howto-authentication-passwordless-phone)
- [Passwordless authentication options for Microsoft Entra ID](/en-us/azure/active-directory/authentication/concept-authentication-passwordless)
- [Windows passwordless experience](../passwordless-experience/)

### Windows Hello for Business PIN reset

The Windows Hello PIN reset flow is seamless and more robust than in previous versions.

For more information, see [PIN reset](../hello-for-business/hello-feature-pin-reset).

### Temporary Access Pass (TAP)

A Temporary Access Pass (TAP) is a time-limited passcode granted by an administrator to a user. Users can sign in with a TAP using the Web sign-in credential provider. For example:

- to onboard Windows Hello for Business or a FIDO2 security key
- if lost or forgotten FIDO2 security key and unknown password

For more information, see [Use a Temporary Access Pass](/en-us/azure/active-directory/authentication/howto-authentication-temporary-access-pass).

### Federated authentication

If the Microsoft Entra tenant is federated with a non-Microsoft SAML-P identity provider (IdP), federated users can sign using the Web sign-in credential provider.

Tip

To improve the user experience for federated identities:

- Enable Windows Hello for Business. Once the user signs in, the user can enroll in Windows Hello for Business and then use it to sign in to the device
- Configure the *preferred Microsoft Entra tenant name* feature, which allows users to select the domain name during the sign-in process. The users are then automatically redirected to the identity provider sign-in page ![Screenshot of the Windows lock screen with preferred tenant configured.](images/web-sign-in-preferred-tenant.png)

For more information about preferred tenant name, see [Authentication CSP - PreferredAadTenantDomainName](/en-us/windows/client-management/mdm/policy-csp-authentication#preferredaadtenantdomainname).

## Important considerations

Here's a list of important considerations to keep in mind when configuring or using Web sign-in:

- Cached credentials aren't supported with Web sign-in. If the device is offline, the user can't use the Web sign-in credential provider to sign in
- After sign out, the user isn't displayed in the user selection list
- Once enabled, the Web sign-in credential provider is the default credential provider for new users signing in to the device. To change the default credential provider, you can use the [DefaultCredentialProvider](/en-us/windows/client-management/mdm/policy-csp-admx-credentialproviders#defaultcredentialprovider) ADMX-backed policy
- The user can exit the Web sign-in flow by pressing Ctrl+Alt+Delete to get back to the Windows lock screen

### Known issues

- If you attempt to sign in while the device is offline, you get the following message: *It doesn't look like you're connected to the Internet. Check your connection and try again*. Selecting the *Back to sign-in* option doesn't bring you back to the lock screen. As a workaround, you can press Ctrl+Alt+Delete to get back to the lock screen.

### ![](../../images/icons/feedback.svg) Provide feedback

To provide feedback for web sign-in, open [**Feedback Hub**](feedback-hub://?tabid=2&amp;newFeedback=true&amp;feedbackType=1) and use the category **Security and Privacy &gt; Passwordless experience**.
