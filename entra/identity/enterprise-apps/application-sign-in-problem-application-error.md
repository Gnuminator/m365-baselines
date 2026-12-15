---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/application-sign-in-problem-application-error
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "FMJVvJZ8sbHEVQ4NpFBkV0iikV8="
last_modified: Mon, 07 Dec 2026 09:53:40 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/application-sign-in-problem-application-error
sha256: 15e0dc1f109f5e0561fc1c5173099b17222fb1ab06b03b98e91ab5123db2fbdd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# An app page shows an error message after the user signs in - Microsoft Entra ID

In this scenario, Microsoft Entra ID signs the user in. But the application displays an error message and doesn't let the user finish the sign-in flow. The problem is that the app didn't accept the response that Microsoft Entra ID issued.

There are several possible reasons why the app didn't accept the response from Microsoft Entra ID. If there's an error message or code displayed, use the following resources to diagnose the error:

- [Microsoft Entra authentication and authorization error codes](../../identity-platform/reference-error-codes)
- [Troubleshooting consent prompt errors](application-sign-in-unexpected-user-consent-error)

If the error message doesn't clearly identify what's missing from the response, try the following steps:

- If the app is in the Microsoft Entra gallery, verify that you followed the steps in [How to debug SAML-based single sign-on to applications in Microsoft Entra ID](debug-saml-sso-issues).
- Use a tool like [Fiddler](https://www.telerik.com/fiddler) to capture the SAML request, response, and token.
- Send the SAML response to the app vendor and ask them what's missing.

## Attributes are missing from the SAML response

To add an attribute in the Microsoft Entra configuration that is sent in the Microsoft Entra response, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Enter the name of the existing application in the search box, and then select the application that you want to configure for single sign-on.
4. After the app loads, select **Single sign-on** in the navigation pane.
5. In the **User Attributes** section, select **View and edit all other user attributes**. Here you can change which attributes to send to the app in the SAML token when users sign in.

    To add an attribute:

    1. Select **Add attribute**. Enter the **Name**, and select the **Value** from the drop-down list.
    2. Select **Save**. You see the new attribute in the table.
6. Save the configuration.

    The next time that the user signs in to the app, Microsoft Entra ID will send the new attribute in the SAML response.

## The app can't identify the user

Signing in to the app fails because the SAML response is missing an attribute such as a role. Or it fails because the app expects a different format or value for the **NameID** (User Identifier) attribute.

If you're using [Microsoft Entra ID automated user provisioning](../app-provisioning/user-provisioning) to create, maintain, and remove users in the app, verify that the user is provisioned to the SaaS app. For more information, see [No users are being provisioned to a Microsoft Entra Gallery application](../app-provisioning/application-provisioning-config-problem-no-users-provisioned).

### Add an attribute to the Microsoft Entra app configuration

To change the User Identifier value, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Select the app that you want to configure for SSO.
4. After the app loads, select **Single sign-on** in the navigation pane.
5. Under **User attributes**, select the unique identifier for the user from the **User Identifier** drop-down list.

### Change the NameID format

If the application expects another format for the **NameID** (User Identifier) attribute, see the [Edit nameID](../../identity-platform/saml-claims-customization#edit-nameid) section to change the NameID format.

Microsoft Entra ID selects the format for the **NameID** attribute (User Identifier) based on the value selected or the format that's requested by the app in the SAML AuthRequest. For more information, see the "NameIDPolicy" section of [Single sign-on SAML protocol](../../identity-platform/single-sign-on-saml-protocol#nameidpolicy).

## The app expects a different signature method for the SAML response

To change which parts of the SAML token are digitally signed by Microsoft Entra ID, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Select the application that you want to configure for single sign-on.
4. After the application loads, select **Single sign-on** in the navigation pane.
5. Under **SAML Signing Certificate**, select **Show advanced certificate signing settings**.
6. Select the **Signing Option** that the app expects from among these options:

    - **Sign SAML response**
    - **Sign SAML response and assertion**
    - **Sign SAML assertion**

    The next time that the user signs in to the app, Microsoft Entra ID will sign the part of the SAML response that you selected.

## The app expects the SHA-1 signing algorithm

By default, Microsoft Entra ID signs the SAML token by using the most-secure algorithm. We recommend that you don't change the signing algorithm to *SHA-1* unless the app requires SHA-1.

To change the signing algorithm, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Select the app that you want to configure for single sign-on.
4. After the app loads, select **Single sign-on** from the navigation pane on the left side of the app.
5. Under **SAML Signing Certificate**, select **Show advanced certificate signing settings**.
6. Select **SHA-1** as the **Signing Algorithm**.

    The next time that the user signs in to the app, Microsoft Entra ID will sign the SAML token by using the SHA-1 algorithm.
