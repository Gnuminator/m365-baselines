---
source: https://learn.microsoft.com/entra/identity/saas-apps/karlsgate-identity-exchange-kie-sso-add-on-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+ssrJgefkij2N/6u7RiCqUWhiEg="
last_modified: Mon, 07 Dec 2026 10:40:19 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/karlsgate-identity-exchange-kie-sso-add-on-tutorial
sha256: 6a2863fa73c7623aef952252fbc0ce720d22fe6d6ba9ccd3f5df826bbb31957d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Karlsgate Identity Exchange (KIE) SSO Add-on for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate the Karlsgate Identity Exchange (KIE) SSO Add-on with Microsoft Entra ID. Karlsgate provides Privacy Enhancing Technology for protecting data at rest, in transit, & in use. Karlsgate’s zero-trust approach allows the free flow of insights while maintaining custody of sensitive data. When you integrate Karlsgate Identity Exchange (KIE) SSO Add-on with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Karlsgate Identity Exchange (KIE) SSO Add-on.
- Enable your users to be automatically signed-in to Karlsgate Identity Exchange (KIE) SSO Add-on with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Karlsgate Identity Exchange (KIE) SSO Add-on in a test environment. Karlsgate Identity Exchange (KIE) SSO Add-on supports **SP** and **IDP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Karlsgate Identity Exchange (KIE) SSO Add-on, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- An existing Karlsgate Identity Exchange (KIE) SSO Add-on single sign-on (SSO) eligible account.
- At least one (1) user created in your Karlsgate Identity Exchange (KIE) SSO Add-on account.

Note

To be eligible for single sign-on (SSO) access for your Karlsgate Identity Exchange (KIE) SSO Add-on account, your KIE account must have an SSO eligible subscription. If you have questions, please contact the [Karlsgate Identity Exchange (KIE) SSO Add-on support team](mailto:help@karlsgate.com).

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Karlsgate Identity Exchange (KIE) SSO Add-on application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Karlsgate Identity Exchange (KIE) SSO Add-on from the Microsoft Entra gallery

Add Karlsgate Identity Exchange (KIE) SSO Add-on from the Microsoft Entra application gallery to configure single sign-on with Karlsgate Identity Exchange (KIE) SSO Add-on. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Karlsgate Identity Exchange (KIE) SSO Add-on** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, the user doesn't have to perform any step as the app is already pre-integrated with Azure.
6. If you wish to configure the application in **SP** initiated mode, then perform the following step:

    In the **Sign on URL** textbox, type the URL: `https://portal.karlsgate.com/Identity/Account/Login`
7. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

## Configure Karlsgate Identity Exchange (KIE) SSO Add-on SSO

To configure single sign-on on the **Karlsgate Identity Exchange (KIE) SSO Add-on** side, you must send the following information to the [Karlsgate Identity Exchange (KIE) SSO Add-on support team](mailto:help@karlsgate.com).

1. Your KIE account’s configured, non-blank **Public name plate** (as a secondary confirmation of your KIE account) this value is available at: `https://portal.karlsgate.com/Profile/Edit`.
2. Your configured **Identifier (Entity ID)** (to confirm your configured value).
3. Your configured **App Federation Metadata Url**.
4. A list of one (or more) **email domain(s)** (min. 1) for users who's accessing the Karlsgate Identity Exchange (KIE) SSO Add-on, such as `northwind.com`, `de.contoso.com`, `fr.contoso.com`, and so on. (See note below.)

    Note

    Many organizations have one (1) email domain configured for their users. For example, at the fictitious company Northwind, the user "jane.smith@northwind.com" has an email domain of "northwind.com". Some organizations have multiple (2+) email domains configured for their users. For example, at the fictitious company Contoso, the user "erika.mustermann@de.contoso.com" has an email domain of "de.contoso.com", while the user "jean.dupont@fr.contoso.com" has an email domain of "fr.contoso.com".
5. The Karlsgate Identity Exchange (KIE) SSO Add-on support team will use these settings to configure the Karlsgate Identity Exchange (KIE) SSO Add-on application for SAML SSO access.

Note

You must have an existing KIE account with an SSO eligible subscription to configure SAML SSO access. For SSO access, a KIE user’s email address must match their Microsoft Entra ID email address.

If you have questions, please contact the [Karlsgate Identity Exchange (KIE) SSO Add-on support team](mailto:help@karlsgate.com).

### Create Karlsgate Identity Exchange (KIE) SSO Add-on test user

Work with [Karlsgate Identity Exchange (KIE) SSO Add-on support team](mailto:help@karlsgate.com) to create a KIE account and add users to your KIE account.

Note

For SSO access, a KIE user’s email address must match their Microsoft Entra ID email address.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

1. Select **Test this application**, this option redirects to Karlsgate Identity Exchange (KIE) SSO Add-on Sign-on URL where you can initiate the login flow.
2. Go to Karlsgate Identity Exchange (KIE) SSO Add-on Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

1. Select **Test this application**, and you should be automatically signed in to the Karlsgate Identity Exchange (KIE) SSO Add-on for which you set up the SSO.
2. You can also use Microsoft My Apps to test the application in any mode. When you select the Karlsgate Identity Exchange (KIE) SSO Add-on tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Karlsgate Identity Exchange (KIE) SSO Add-on for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
