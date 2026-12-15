---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-multifactor-authentication-customers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DYVWBk3MjSf45CwAMCRDsaRCUeo="
last_modified: Sat, 05 Dec 2026 08:43:01 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-multifactor-authentication-customers
sha256: 38f6007e8ef788c06e48bede5d3d5516d1199a8aa79bef75a41c459f8cc958e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add multifactor authentication (MFA) to a customer app - Microsoft Entra External ID

Multifactor authentication (MFA) adds a layer of security to your applications by requiring users to provide a second method for verifying their identity during sign-up or sign-in.

**Applies to external tenants:** Feature support varies by authentication approach and API or SDK version. Compare Microsoft-hosted authentication, Embedded native authentication, and Bring Your Own UX (BYO UX) in the [authentication approach overview](concept-choose-authentication-approach). Check feature availability in the [authentication support matrix](concept-supported-features-customers#authentication-approach-supportability).

The following user experiences describe Microsoft-hosted authentication. Tenant policy configuration is shared, but runtime method and enrollment support varies by integration.

- **Email one-time passcode**: After the user signs in with their email and password, they are prompted for a passcode that is sent to their email. To allow the use of email one-time passcodes for MFA, set your local account authentication method to *Email with password*. If you choose *Email with one-time passcode*, customers who use this method for primary sign-in won't be able to use it for MFA secondary verification.
- **SMS-based authentication**: While SMS isn't an option for first factor authentication, it's available as a second factor for MFA. Users who sign in with email and password, email and one-time passcode, or social identities like Google, Facebook or Apple, are prompted for second verification using SMS. SMS MFA includes automatic fraud checks. On Microsoft-hosted pages, these checks can require a CAPTCHA before an SMS code is sent. It also provides safeguards against [telephony fraud](how-to-region-code-opt-in). SMS is an add-on feature. Your tenant must be [linked](../external-identities-pricing#link-an-external-tenant-to-a-subscription) to an active, valid subscription. [Learn more](concept-multifactor-authentication-customers#sms-based-authentication)
- **Time-based one-time password (TOTP)**: Users register Microsoft Authenticator or a supported third-party authenticator app. When MFA is required, they enter the temporary verification code from the app.
- **Passkey (FIDO2)**: Passkeys provide phishing-resistant, passwordless authentication that satisfies MFA in a single gesture (face, fingerprint, PIN, or security key). Users can also use a passkey as a primary, passwordless sign-in method. For setup, see [Sign in with passkeys](how-to-sign-in-with-passkey).

This article describes how to enforce MFA for your customers by creating a Microsoft Entra Conditional Access policy and adding MFA to your sign-up and sign-in user flow.

## Prerequisites

- A Microsoft Entra external tenant.
- A [sign-up and sign-in user flow](how-to-user-flow-sign-up-sign-in-customers).
- An app that's registered in your external tenant and added to the sign-up and sign-in user flow.
- An account with at least the Security Administrator role to configure Conditional Access policies and MFA.
- SMS is an add-on feature and requires a [linked subscription](../external-identities-pricing#link-an-external-tenant-to-a-subscription). If your subscription expires or is canceled, end users will no longer be able to authenticate using SMS, which could block them from signing in depending on your MFA policy.

## Create a Conditional Access policy

Create a Conditional Access policy in your external tenant that prompts users for MFA when they sign up or sign in to your app. (For more information, see [Common Conditional Access policy: Require MFA for all users](../../identity/conditional-access/policy-all-users-mfa-strength)).

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#security-administrator).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to your external tenant from the **Directories + subscriptions** menu.
3. Browse to **Entra ID** &gt; **Conditional Access** &gt; **Policies**, and then select **New policy**.

    [![Screenshot of the new policy button.](media/how-to-multifactor-authentication-customers/new-policy.png)](media/how-to-multifactor-authentication-customers/new-policy.png#lightbox)
4. Give your policy a name. We recommend that organizations create a meaningful standard for the names of their policies.
5. Under **Assignments**, select the link under **Users**.

    a. On the **Include** tab, select **All users**.

    b. On the **Exclude** tab, select **Users and groups** and choose your organization's emergency access or break-glass accounts. Then choose **Select**.

    [![Screenshot of assigning users to the new policy.](media/how-to-multifactor-authentication-customers/new-policy-users.png)](media/how-to-multifactor-authentication-customers/new-policy-users.png#lightbox)
6. Select the link under **Target resources**.

    a. On the **Include** tab, choose one of the following options:

    - Choose **All resources (formerly 'All cloud apps')**.
    - Choose **Select resources** and select the link under **Select**. Find your app, select it, and then choose **Select**.

    b. On the **Exclude** tab, select any applications that don't require multifactor authentication.

    [![Screenshot of assigning apps to the new policy.](media/how-to-multifactor-authentication-customers/new-policy-apps.png)](media/how-to-multifactor-authentication-customers/new-policy-apps.png#lightbox)
7. Under **Access controls** select the link under **Grant**. Select **Grant access**, select **Require multifactor authentication**, and then choose **Select**.

    [![Screenshot of requiring MFA.](media/how-to-multifactor-authentication-customers/new-policy-grant-require-mfa.png)](media/how-to-multifactor-authentication-customers/new-policy-grant-require-mfa.png#lightbox)
8. Confirm your settings and set **Enable policy** to **On**.
9. Select **Create** to create to enable your policy.

## Enable email one-time passcode as an MFA method

Enable the email one-time passcode authentication method in your external tenant for all users.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#security-administrator).
2. Browse to **Entra ID** &gt; **Authentication methods**.
3. In the **Method** list, select **Email OTP**.

    [![Screenshot of the email one-time passcode option.](media/how-to-multifactor-authentication-customers/auth-methods-eotp.png)](media/how-to-multifactor-authentication-customers/auth-methods-eotp.png#lightbox)
4. Under **Enable and Target**, turn the **Enable** toggle on.
5. Under **Include**, next to **Target**, select **All users**.

    [![Screenshot of enabling email one-time passcode.](media/how-to-multifactor-authentication-customers/enable-eotp.png)](media/how-to-multifactor-authentication-customers/enable-eotp.png#lightbox)
6. Select **Save**.

## Enable TOTP as an MFA method

Enable the authentication method policies that apply to the authenticator apps your customers use.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Authentication Policy Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#authentication-policy-administrator).
2. Browse to **Entra ID** &gt; **Authentication methods**.
3. To allow TOTP from Microsoft Authenticator:

    1. In the **Method** list, select **Microsoft Authenticator**.
    2. Under **Enable and Target**, turn the **Enable** toggle on and include the users who can use the method.
    3. Under **Configure**, set **Allow use of Microsoft Authenticator OTP** to **Yes**.
    4. Select **Save**.
4. To allow TOTP from supported third-party authenticator apps:

    1. In the **Method** list, select **Third-party software OATH tokens**.
    2. Under **Enable and Target**, turn the **Enable** toggle on and include the users who can use the method.
    3. Select **Save**.

## Enable SMS as an MFA method

Enable the SMS authentication method in your external tenant for all users.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#security-administrator).
2. Browse to **Entra ID** &gt; **Authentication methods**.
3. In the **Method** list, select **SMS**.

    [![Screenshot of the SMS option.](media/how-to-multifactor-authentication-customers/auth-methods-sms.png)](media/how-to-multifactor-authentication-customers/auth-methods-sms.png#lightbox)
4. Under **Enable and Target**, turn the **Enable** toggle on.
5. Under **Include**, next to **Target**, select **All users**.

    [![Screenshot of enabling SMS.](media/how-to-multifactor-authentication-customers/enable-sms.png)](media/how-to-multifactor-authentication-customers/enable-sms.png#lightbox)
6. Select **Save**.

### Activate telecom for opt-in regions

Starting January 2025, certain country codes will be deactivated by default for SMS verification. If you want to allow traffic from deactivated regions, you need to activate them for your application using the Microsoft Graph `onPhoneMethodLoadStartevent` policy. See [Regions requiring opt-in for SMS verification](how-to-region-code-opt-in).

## Test the sign-in

In a private browser, open your application and select **Sign-in**. You should be prompted for another authentication method.
