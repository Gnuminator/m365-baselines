---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-user-flow-sign-up-sign-in-customers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+tUJ5DFRbluIbcrGI1tGSC3ryww="
last_modified: Sat, 05 Dec 2026 08:41:42 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-user-flow-sign-up-sign-in-customers
sha256: 67276e82af5c0197190d240f4a5a936a620e0e11040b58812f926f15f9ccfae4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a Sign-up and Sign-in User Flow - Microsoft Entra External ID

A user flow defines how customers sign up and sign in to your application and which attributes you collect.

**Applies to external tenants:** Feature support varies by authentication approach and API or SDK version. Compare Microsoft-hosted authentication, Embedded native authentication, and Bring Your Own UX (BYO UX) in the [authentication approach overview](concept-choose-authentication-approach). Check feature availability in the [authentication support matrix](concept-supported-features-customers#authentication-approach-supportability).

Configure methods such as email and password, one-time passcodes, social accounts from [Google](how-to-google-federation-customers), [Facebook](how-to-facebook-federation-customers), or [Apple](how-to-apple-federation-customers), or custom [OpenID Connect (OIDC) federation](how-to-custom-oidc-federation-customers). Confirm availability for your integration in the [methods and journeys comparison](concept-supported-features-customers#methods-and-journeys-by-approach).

Page layout settings and the **Stay signed in?** prompt guidance in this article apply to Microsoft-hosted pages.

Before you begin, review the Prerequisites for your external tenant and optional sign-in methods. After you create the user flow, [add your application to the user flow](how-to-user-flow-add-application). Multiple applications can share a user flow, but each application can have only one user flow.

## Prerequisites

- **A Microsoft Entra external tenant**: Before you begin, create your Microsoft Entra external tenant. You can set up a [free trial](https://aka.ms/ciam-free-trial?wt.mc_id=ciamcustomertenantfreetrial_linkclick_content_cnl), or you can create a new external tenant in Microsoft Entra ID.
- **Email one-time passcode enabled (optional)**: If you want customers to use their email address and a one-time passcode each time they sign in, make sure Email one-time passcode is enabled at the tenant level (in the [Microsoft Entra admin center](https://entra.microsoft.com/), navigate to **External Identities** &gt; **All Identity Providers** &gt; **Email One-time-passcode**).
- **Custom attributes defined (optional)**: User attributes are values collected from the user during self-service sign-up. Microsoft Entra ID comes with a built-in set of attributes, but you can [define custom attributes to collect during sign-up](how-to-define-custom-attributes). Define custom attributes in advance so they're available when you set up your user flow. Or you can create and add them later.
- **Identity providers defined (optional)**: You can set up federation with [Google](how-to-google-federation-customers), [Facebook](how-to-facebook-federation-customers) or an [OIDC identity provider](how-to-custom-oidc-federation-customers) in advance, and then select them as sign-in options as you create the user flow.

## Create and customize a user flow

Follow these steps to create a user flow a customer can use to sign in or sign up for an application. These steps describe how to add a new user flow, select the attributes you want to collect, and change the order of the attributes on the sign-up page.

### To add a new user flow

Create the user flow in your external tenant:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. If you have access to multiple tenants, use the **Settings** icon ![](media/common/admin-center-settings-icon.png) in the top menu to switch to your external tenant from the **Directories + subscriptions** menu.
3. Browse to **Entra ID** &gt; **External Identities** &gt; **User flows**.
4. Select **New user flow**.

    ![Screenshot of the new user flow option.](media/how-to-user-flow-sign-up-sign-in-customers/new-user-flow.png)
5. On the **Create** page, enter a **Name** for the user flow (for example, "SignUpSignIn").
6. Under **Identity providers**, select the **Email Accounts** check box, and then select one of these options:

    - **Email with password**: Allows new users to sign up and sign in using an email address as the sign-in name and a password as their first-factor authentication method. On Microsoft-hosted pages, you can also [customize the self-service password reset link](how-to-customize-branding-customers#to-customize-self-service-password-reset). If you plan to require multifactor authentication, this option lets you choose from email one-time passcodes, SMS text codes, or both as second-factor methods.
    - **Email one-time passcode**: Allows new users to sign up and sign in using an email address as the sign-in name and email one-time passcode as their first-factor authentication method. If you plan to require multifactor authentication, you can enable SMS text codes as a second-factor method.

    Note

    The **Microsoft Entra ID Sign up** option is unavailable because although customers can sign up for a local account using an email from another Microsoft Entra organization, Microsoft Entra federation isn't used to authenticate them. **[Google](how-to-google-federation-customers)** and **[Facebook](how-to-facebook-federation-customers)** become available only after you set up federation with them. [Learn more about authentication methods and identity providers](concept-authentication-methods-customers).

    ![Screenshot of Identity provider options on the Create a user flow page.](media/how-to-user-flow-sign-up-sign-in-customers/create-user-flow-identity-providers.png)
7. Under **User attributes**, choose the attributes you want to collect from the user during sign-up.

    [![Screenshot of the user attribute options on the Create a user flow page.](media/how-to-user-flow-sign-up-sign-in-customers/user-attributes.png)](media/how-to-user-flow-sign-up-sign-in-customers/user-attributes.png#lightbox)
8. Select **Show more** to choose from the full list of attributes, including **Job Title**, **Display Name**, and **Postal Code**.

    This list also includes any [custom attributes you defined](how-to-define-custom-attributes). Select the checkbox next to each attribute you want to collect from the user during sign-up.

    [![Screenshot of the user attribute pane after selecting Show more.](media/how-to-user-flow-sign-up-sign-in-customers/user-attributes-show-more.png)](media/how-to-user-flow-sign-up-sign-in-customers/user-attributes-show-more.png#lightbox)
9. Select **OK**.
10. Select **Create** to create the user flow.

## Control the 'Stay signed in?' prompt

For Microsoft-hosted authentication, after a customer signs in to an app that uses your user flow, they see a **Stay signed in?** prompt by default. The prompt asks whether to stay signed in across browser sessions. If the user selects **Yes**, a persistent authentication cookie is issued and they remain signed in across browser sessions. If they select **No**, a non-persistent cookie is issued.

For Microsoft-hosted pages, applying custom branding or requiring multifactor authentication doesn't change whether the prompt appears. To override the default prompt behavior, use a Conditional Access policy.

The prompt isn't a user flow setting. To change or suppress it, configure the **Persistent browser session** session control in a Conditional Access policy that targets your customers and apps:

- **Always persistent**: The browser session is always persisted. The **Stay signed in?** prompt isn't shown.
- **Never persistent**: The browser session ends when the browser is closed. The **Stay signed in?** prompt isn't shown.

For details about the session control and how to apply it, see [Conditional Access: Session - Persistent browser session](../../identity/conditional-access/concept-conditional-access-session#persistent-browser-session) and [Configure authentication session management](../../identity/conditional-access/concept-session-lifetime#persistence-of-browsing-sessions).
