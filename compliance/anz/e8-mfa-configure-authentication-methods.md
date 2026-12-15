---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-configure-authentication-methods
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TfwwKyb9sK3j3MnQN+AFmLMu8SI="
last_modified: Sat, 05 Dec 2026 06:39:21 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-configure-authentication-methods
sha256: a1721aa90a3e54c93a7852b906604843311fdd2524632302f511dba0bc20fd7a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Essential Eight MFA authentication methods - Essential Eight

The authentication methods policy defines the options that are made available to a user when they visit the My Security Info page to set up their preferred MFA methods.

Note

The following configuration guidance assumes the Microsoft Entra tenant has been migrated from the legacy MFA/SSPR policy settings to the unified authentication methods policy. Use the guide [How to migrate to the Authentication methods policy](/en-us/azure/active-directory/authentication/how-to-authentication-methods-manage) to complete the migration.

For maturity level 1, Microsoft recommends enabling Passwordless and utilizing features such as [Registration campaign](/en-us/azure/active-directory/authentication/how-to-mfa-registration-campaign) to enable users for strong authentication methods.

Use the following steps to configure the authentication methods for a given maturity level.

- Browser to the [Microsoft Entra admin center](https://entra.microsoft.com/) &gt; **Microsoft Entra admin center**.
- Select **Protection** &gt; **Authentication methods** &gt; **Policies**.
- **Configure the authentication methods** for the required maturity level using the following table as a guide.

This table outlines the authentication methods that are available for each maturity level.

| Authentication method | Maturity level 1 | Maturity levels 2 & 3 |
| --- | --- | --- |
| Certificate-based authentication (Multi factor) | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
| FIDO2 security key | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
| Temporary Access Pass (TAP)^1^ | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
| Microsoft Authenticator | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Hardware OATH tokens | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Third-party software OATH tokens | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| SMS | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Voice call | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Certificate-based authentication (Single factor) | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |
| Email OTP | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |

Important

^1^[Temporary Access Pass (TAP)](/en-us/azure/active-directory/authentication/howto-authentication-temporary-access-pass)

- TAP is not a phishing resistant authentication method, however it is required to bootstrap a user's access to set up a permitted authentication method.
- Common scenarios for TAP usage include: New starters who don't have any configured authentication methods. A user that lost access to all authentication methods.
- Help desk staff must adequately verify the identity of the user when issuing the Temporary Access Pass.
