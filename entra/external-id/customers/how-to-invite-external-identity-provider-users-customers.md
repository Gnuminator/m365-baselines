---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-invite-external-identity-provider-users-customers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Jm6fKpIgO/oU5yAIfSpx/srIu7M="
last_modified: Tue, 08 Dec 2026 09:19:52 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-invite-external-identity-provider-users-customers
sha256: bc720f9e10ac14d79c04e5ad6eb394dd419668a30e62aec39b9fd8c1310364c1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Route Invited Users to an External Identity Provider - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

You can invite consumers, business customers, and admins to a Microsoft Entra external tenant. By default, the [invitation redemption flow](../redemption-experience#invitation-redemption-flow) determines how an invited user authenticates. This article describes how to explicitly route an invited user to a configured external identity provider (IdP), such as a social provider, custom OpenID Connect (OIDC) provider, or Security Assertion Markup Language (SAML)/WS-Federation provider.

Explicit identity provider routing is useful when:

- Only invited users should be able to access your application (no self-service sign-up).
- Users must authenticate with a specific external identity provider.
- You want full control over the invitation experience and communication.

Before you begin, ensure you have an external tenant, registered application, associated user flow, configured identity provider, and the provider's `domain_hint` value.

## Prerequisites

- A [Microsoft Entra External ID tenant](how-to-create-external-tenant-portal).
- A configured external identity provider: [Custom OIDC](how-to-custom-oidc-federation-customers), [Microsoft Entra ID](how-to-entra-id-federation-customers), [SAML/WS-Fed](../direct-federation), or a social provider ([Google](how-to-google-federation-customers), [Facebook](how-to-facebook-federation-customers), [Apple](how-to-apple-federation-customers)).
- A [registered application](/en-us/entra/identity-platform/quickstart-register-app) in your external tenant.
- A [user flow](how-to-user-flow-sign-up-sign-in-customers) associated with your application. The user flow is required even if sign-up is disabled. You don't need to add the identity provider to the user flow when you route invited users by using `domain_hint`.
- The `domain_hint` value for the identity provider, as described in [Issuer acceleration](concept-authentication-methods-customers#issuer-acceleration).

Important

The `domain_hint` parameter changes authentication routing during invitation redemption. It isn't required to invite a user, doesn't determine who is eligible for an invitation, and doesn't grant access to an application. When you use `domain_hint` to route a user from another Microsoft Entra tenant to custom OIDC federation, the sign-in doesn't use the native Microsoft Entra business-to-business (B2B) federation path or its home-tenant multifactor authentication (MFA) trust.

## Disable self-service sign-up (optional)

If you want only explicitly invited users to access your application, disable sign-up in your user flow. This prevents users who aren't invited from creating accounts through self-service registration. Your application still controls authorization for invited users.

For detailed steps on finding your user flow ID and disabling sign-up, see [Disable sign-up in a user flow](how-to-disable-sign-up-user-flow).

## Invite users

You can invite users by using either the Microsoft Graph API or the admin center. Configure the invitation not to send the default email. Instead, send a custom email with an application link after you create the invitation (next step).

Regardless of which option you use, when the invitation is created:

- A user object is created in the external tenant with `externalUserState` set to `PendingAcceptance`.
- No identity provider is yet associated with the user object.

Note

Unlike self-service sign-up users, invited users aren't prompted for additional attributes during sign-in. Their user properties are based on the invitation and claims received from the external identity provider.

### Option 1: Use the Microsoft Graph invitation API

Create a user in the External ID tenant using the [Microsoft Graph Invitation API](/en-us/graph/api/invitation-post).

```http
POST https://graph.microsoft.com/v1.0/invitations
Content-Type: application/json

{
    "invitedUserEmailAddress": "user@contoso.com",
    "inviteRedirectUrl": "https://your-app-url.com",
    "sendInvitationMessage": false
}
```

### Option 2: Use the admin center

You can also invite users through the Microsoft Entra admin center using the [Invite external user](../../fundamentals/how-to-create-delete-users#invite-an-external-user) option. To use this pattern, disable the default Microsoft invitation email and send your own custom invitation containing the `domain_hint` parameter as described in the next step.

## Send a custom invitation email with the `domain_hint` parameter

After creating the user, send your own email with a link to an application route that starts the External ID authorization request. Configure the application route to pass the `domain_hint` parameter in the authorization request so that External ID routes the user to the specified identity provider.

The application route depends on your application. For example:

```text
https://<app-url>/<sign-in-route>?domain_hint=<identity-provider-domain>
```

Use the `domain_hint` value specified for your provider in [Issuer acceleration](concept-authentication-methods-customers#issuer-acceleration). For example, for custom OIDC, use the domain part of the issuer URI. For a Microsoft Entra ID tenant configured as a custom OIDC provider, use the tenant domain, such as `contoso.onmicrosoft.com`.

Include this link in your custom invitation email. For example:

>
> **Subject**: You're invited to access [Your Application Name]
>
> Hello,
>
> You've been invited to access [Your Application Name]. Select the following link to get started:
>
> [Accept invitation and sign in](https://your-app-url.com/signin?domain_hint=contoso.onmicrosoft.com)
>
> You'll be asked to sign in with your existing credentials.

Note

If you use the default Microsoft invitation email, the [invitation redemption flow](../redemption-experience#invitation-redemption-flow) determines how the user authenticates and might not route the user to your intended identity provider.

## End-user experience

After you complete the configuration and send the invitation, here's what the invited user experiences.

### First sign-in (invitation redemption)

1. The user receives your custom invitation email and selects the link that includes the `domain_hint` parameter.
2. The application starts the External ID authorization request with the `domain_hint` parameter, and the user is routed to the specified identity provider.
3. The user authenticates with their existing credentials at the identity provider.
4. The invitation is redeemed. In your external tenant, the user object is updated:
    - A federated identity is added to the `identities` collection.
    - The `externalUserState` changes to `Accepted`.

Note

The `domain_hint` parameter is only required during this initial invitation redemption step.

### Subsequent sign-ins

After the user completes invitation redemption:

1. The user navigates to your application (no `domain_hint` parameter is needed).
2. The user enters their email address on the sign-in page.
3. The user is recognized as an existing user and is redirected to the identity provider used during invitation redemption.
