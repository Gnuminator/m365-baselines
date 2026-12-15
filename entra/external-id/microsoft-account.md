---
source: https://learn.microsoft.com/entra/external-id/microsoft-account
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dR5p2VKh9pi22rKiHy3mNiILrZQ="
last_modified: Tue, 08 Dec 2026 12:18:59 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/microsoft-account
sha256: 2711e8b8079c245f9842c860058eae825306d0474bdfdbba377477e4b5c73e4a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Accounts - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to workforce tenants.](media/common/applies-to-yes.png) Workforce tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Your B2B guest users can use their own personal Microsoft accounts for B2B collaboration without further configuration. Guest users can redeem your B2B collaboration invitations or complete your sign-up user flows using their personal Microsoft account.

Microsoft accounts are set up by a user to get access to consumer-oriented Microsoft products and cloud services, such as Outlook, OneDrive, Xbox LIVE, or Microsoft 365. The account is created and stored in the Microsoft consumer identity account system, run by Microsoft.

## Guest sign-in using Microsoft accounts

Microsoft account is available by default in the list of **External Identities** &gt; **All identity providers**. No further configuration is needed to allow guest users to sign in with their Microsoft account, using either the invitation flow, or a self-service sign-up user flow.

### Microsoft account in the invitation flow

When you [invite a guest user](add-users-administrator) to B2B collaboration, you can specify their Microsoft account as the email address they'll use to sign in.

![Screenshot of invite using a Microsoft account.](media/microsoft-account/microsoft-account-invite.png)

### Microsoft account in self-service sign-up user flows

Microsoft account is an identity provider option for your self-service sign-up user flows. Users can sign up for your applications using their own Microsoft accounts. First, you'll need to [enable self-service sign-up](self-service-sign-up-user-flow) for your tenant. Then you can set up a user flow for the application, and select Microsoft account as one of the sign-in options.

![Screenshot of the Microsoft account in a self-service sign-up user flow.](media/microsoft-account/microsoft-account-user-flow.png)

## Verifying the application's publisher domain

As of November 2020, new application registrations show up as unverified in the user consent prompt, unless [the application's publisher domain is verified](../identity-platform/howto-configure-publisher-domain), ***and*** the company’s identity has been verified with the Microsoft Partner Network and associated with the application. For Microsoft Entra External ID user flows, the publisher’s domain appears only when using a Microsoft account or another Microsoft Entra tenant as the identity provider. To meet these new requirements, follow the steps below:

1. [Verify your company identity using your Microsoft Partner Network (MPN) account](/en-us/partner-center/verification-responses). This process verifies information about your company and your company’s primary contact.
2. Complete the publisher verification process to associate your MPN account with your app registration using one of the following options:
    - If the app registration for the Microsoft account identity provider is in a Microsoft Entra tenant, [verify your app in the App Registration portal](../identity-platform/mark-app-as-publisher-verified).
    - If your app registration for the Microsoft account identity provider is in an Azure AD B2C tenant, [mark your app as publisher verified using Microsoft Graph APIs](../identity-platform/troubleshoot-publisher-verification#making-microsoft-graph-api-calls) (for example, using Graph Explorer).
