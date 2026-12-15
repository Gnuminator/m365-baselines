---
source: https://learn.microsoft.com/windows/security/identity-protection/passwordless-experience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3cVNB0FraXL2aAgZuukp6BvmAjg="
last_modified: Fri, 04 Dec 2026 05:47:41 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/passwordless-experience/
sha256: 121e26a3c9c002ccd1cc566b51b3befcb2cdcf2770226810108ad85b079ec0a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Windows Passwordless Experience With Intune

## Windows passwordless experience at a glance

Windows Hello for Business now supports a fully passwordless experience.

IT admins can configure a policy on Microsoft Entra ID joined machines so users no longer see the option to enter a password when accessing company resources. Once you configure the policy, the Windows user experience removes passwords for both device unlock and in-session authentication scenarios. However, the identity directory still retains passwords. Users are expected to navigate through their core authentication scenarios by using strong, phish-resistant, possession-based credentials like Windows Hello for Business and FIDO2 security keys. If necessary, users can use passwordless recovery mechanisms such as Microsoft PIN reset service or web sign-in.

Users authenticate directly with Microsoft Entra ID, which helps speed access to on-premises applications and other resources.

### Learn more

- [Windows passwordless experience](/en-us/windows/security/identity-protection/passwordless-experience)

## Windows passwordless experience in depth

Starting in Windows 11, version 22H2 with [KB5030310](https://support.microsoft.com/kb/5030310), *Windows passwordless experience* is a security policy that promotes a user experience without passwords on Microsoft Entra joined devices. When the policy is enabled, certain Windows authentication scenarios don't offer users the option to use a password, helping organizations and preparing users to gradually move away from passwords.

With Windows passwordless experience, users who sign in with Windows Hello or a FIDO2 security key:

- Can't use the password credential provider on the Windows lock screen
- Aren't prompted to use a password during in-session authentications (for example, UAC elevation, password manager in the browser, etc.)
- Don't have the option *Accounts &gt; Change password* in the Settings app

    Note

    Users can reset their password using CTRL+ALT+DEL &gt; **Manage your account**

Windows passwordless experience doesn't affect the initial sign-in experience and local accounts. It only applies to subsequent sign-ins for Microsoft Entra accounts. It also doesn't prevent a user from signing in with a password when using the *Other user* option in the lock screen. The password credential provider is hidden only for the last signed in user who signed in Windows Hello or a FIDO2 security key. Windows passwordless experience isn't about preventing users from using passwords, rather to guide and educate them to not use passwords.

This article explains how to enable Windows passwordless experience and describes the user experiences.

Tip

Windows Hello for Business users can achieve passwordless sign-in from the first sign-in using the Web sign-in feature. For more information about Web sign-in, see [Web sign-in for Windows devices](../web-sign-in/).

## System requirements

Windows passwordless experience has the following requirements:

- Windows 11, version 22H2 with [KB5030310](https://support.microsoft.com/kb/5030310) or later
- Microsoft Entra joined
- Windows Hello for Business credentials enrolled for the user, or a FIDO2 security key
- MDM-managed: Microsoft Intune or other MDM solution

Note

Microsoft Entra hybrid joined devices and Active Directory domain joined devices are currently out of scope.

## Windows edition and licensing requirements

The following table lists the Windows editions that support Windows passwordless experience:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Windows passwordless experience license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## Enable Windows passwordless experience with Intune

To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Authentication** | Enable Passwordless Experience | Enabled |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-windows-10) with the [Policy CSP](/en-us/windows/client-management/mdm/policy-csp-authentication#enablepasswordlessexperience).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Authentication/EnablePasswordlessExperience` - **Data type:** int- **Value:** `1` |

## User experiences

### Lock screen experience

**Passwordless experience turned off**: users can sign in using a password, as indicated by the presence of the password credential provider ![](images/key-credential-provider.svg) in the Windows lock screen.

[![Screenshot of the Windows lock screen showing the fingerprint, PIN and password credential providers.](images/lock-screen-off.png)](images/lock-screen-off.png#lightbox)

**Passwordless experience turned on**: the password credential provider ![](images/key-credential-provider.svg) is missing for the last user who signed in with strong credentials. A user can either sign in using a strong credential or opt to use the *Other user* option to sign in with a password.

[![Screenshot of the Windows lock screen showing the fingerprint and PIN credential providers only. The password credential provider is missing.](images/lock-screen-on.png)](images/lock-screen-on.png#lightbox)

### In-session authentication experiences

When Windows passwordless experience is enabled, users can't use the password credential provider for in-session authentication scenarios. In-session authentication scenarios include:

- Password Manager in a web browser
- Connecting to file shares or intranet sites
- User Account Control (UAC) elevation, except if a local user account is used for elevation

Note

RDP sign in defaults to the credential provider used during sign-in. However, a user can select the option *Use a different account* to sign in with a password.

*Run as different user* is not impacted by Windows passwordless experience.

Example of UAC elevation experience:

**Passwordless experience turned off**: UAC elevation allows the user to authenticate using a password.

[![Screenshot of the UAC prompt showing username and password fields.](images/uac-off.png)](images/uac-off.png#lightbox)

**Passwordless experience turned on**: UAC elevation doesn't allow the user to use the password credential provider for the currently logged on user. The user can authenticate using Windows Hello, a FIDO2 security key or a local user account, if available.

[![Screenshot of the UAC prompt showing fingerprint and PIN options only.](images/uac-on.png)](images/uac-on.png#lightbox)

## Recommendations

Here's a list of recommendations to consider before enabling Windows passwordless experience:

- If Windows Hello for Business is enabled, configure the [PIN reset](../hello-for-business/hello-feature-pin-reset) feature to allow users to reset their PIN from the lock screen. The PIN reset experience is improved starting in Windows 11, version 22H2 with [KB5030310](https://support.microsoft.com/kb/5030310)
- Don't configure the security policy *Interactive logon: Don't display last signed-in*, as it prevents Windows passwordless experience from working
- Don't disable the password credential provider using the *Exclude credential providers* policy. The key differences between the two policies are:
    - The Exclude credential providers policy disables passwords for *all accounts*, including local accounts. Windows passwordless experience only applies to Microsoft Entra accounts that sign in with Windows Hello or a FIDO2 security key. It also excludes *Other User* from the policy, so users have a backup sign in option
    - Exclude credential providers policy prevents the use of passwords for RDP and *Run as* authentication scenarios
- To facilitate helpdesk support operations, consider enabling the local administrator account or create a separate one, randomizing its password using the [Windows Local Administrator Password Solution (LAPS)](/en-us/windows-server/identity/laps/laps-overview)

## Known issues

There's a known issue affecting the in-session authentication experience when using FIDO2 security keys, where security keys aren't always an available option. The product group is aware of this behavior and plans to improve this in the future.

### ![](../../images/icons/feedback.svg) Provide feedback

To provide feedback for Windows passwordless experience, open [**Feedback Hub**](feedback-hub://?tabid=2&amp;newFeedback=true&amp;feedbackType=1) and use the category **Security and Privacy &gt; Passwordless experience**.
