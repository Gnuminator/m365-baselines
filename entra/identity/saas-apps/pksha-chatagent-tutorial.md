---
source: https://learn.microsoft.com/entra/identity/saas-apps/pksha-chatagent-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zoj2esNv2z2iM2glbA+lbZ5r0Bs="
last_modified: Mon, 07 Dec 2026 10:41:05 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/pksha-chatagent-tutorial
sha256: 79c60d3d4ef66212307e85850c340043ad17dc0262ea465f8aaad9e9ddc91169
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure PKSHA ChatAgent for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate PKSHA ChatAgent with Microsoft Entra ID. PKSHA ChatAgent is an AI-based interaction solution with a chat interface that can be embedded in a website. When you integrate PKSHA ChatAgent with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to PKSHA ChatAgent.
- Enable your users to be automatically signed-in to PKSHA ChatAgent with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for PKSHA ChatAgent in a test environment. PKSHA ChatAgent supports only **SP** initiated single sign-on and **Just In Time** user provisioning.

## Prerequisites

To integrate Microsoft Entra ID with PKSHA ChatAgent, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- PKSHA ChatAgent single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the PKSHA ChatAgent application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add PKSHA ChatAgent from the Microsoft Entra gallery

Add PKSHA ChatAgent from the Microsoft Entra application gallery to configure single sign-on with PKSHA ChatAgent. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **PKSHA ChatAgent** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a value using the following pattern: `urn:auth0:bedore-idp-production:<CONNECTION_NAME>`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://login.admin.workplace.bedore.jp/login/callback?connection=<CONNECTION_NAME>`

    c. In the **Sign on URL** textbox, type a URL using the following pattern: `https://admin.workplace.bedore.jp?organization=<ORGANIZATION_CODE>`

    Note

    These values aren't the real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [PKSHA ChatAgent Client support team](mailto:bedore-support@pkshatech.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
7. On the **Set up PKSHA ChatAgent** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows how to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure PKSHA ChatAgent SSO

To configure single sign-on on **PKSHA ChatAgent** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [PKSHA ChatAgent support team](mailto:isd.bedore-support@pkshatech.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create PKSHA ChatAgent test user

In this section, a user called B.Simon is created in PKSHA ChatAgent. PKSHA ChatAgent supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in PKSHA ChatAgent, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to PKSHA ChatAgent Sign on URL where you can initiate the login flow.
- Go to PKSHA ChatAgent Sign on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the PKSHA ChatAgent tile in the My Apps, this option redirects to PKSHA ChatAgent Sign on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
