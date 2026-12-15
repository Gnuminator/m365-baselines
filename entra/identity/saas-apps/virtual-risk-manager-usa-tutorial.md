---
source: https://learn.microsoft.com/entra/identity/saas-apps/virtual-risk-manager-usa-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g2e/JmG758LCwkoLzuICXvA1Z8w="
last_modified: Mon, 07 Dec 2026 10:42:16 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/virtual-risk-manager-usa-tutorial
sha256: 9c43255c2a0a985a78fa79399091215f32cb0c4c396fbe44083496cee67efd76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Virtual Risk Manager - USA for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Virtual Risk Manager - USA with Microsoft Entra ID. When you integrate Virtual Risk Manager - USA with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Virtual Risk Manager - USA.
- Enable your users to be automatically signed-in to Virtual Risk Manager - USA with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Virtual Risk Manager - USA single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Virtual Risk Manager - USA supports **IDP** initiated SSO.
- Virtual Risk Manager - USA supports **Just In Time** user provisioning.

## Add Virtual Risk Manager - USA from the gallery

To configure the integration of Virtual Risk Manager - USA into Microsoft Entra ID, you need to add Virtual Risk Manager - USA from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Virtual Risk Manager - USA** in the search box.
4. Select **Virtual Risk Manager - USA** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Virtual Risk Manager - USA

Configure and test Microsoft Entra SSO with Virtual Risk Manager - USA using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Virtual Risk Manager - USA.

To configure and test Microsoft Entra SSO with Virtual Risk Manager - USA, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Virtual Risk Manager - USA SSO**- to configure the single sign-on settings on application side.
    1. **Create Virtual Risk Manager - USA test user** - to have a counterpart of B.Simon in Virtual Risk Manager - USA that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Virtual Risk Manager - USA** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section the application is pre-configured in **IDP** initiated mode and the necessary URLs are already pre-populated with Azure. The user needs to save the configuration by selecting the **Save** button.
6. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Virtual Risk Manager - USA SSO

To configure single sign-on on **Virtual Risk Manager - USA** side, you need to send the **App Federation Metadata Url** to [Virtual Risk Manager - USA support team](mailto:globalsupport@edriving.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Virtual Risk Manager - USA test user

In this section, a user called Britta Simon is created in Virtual Risk Manager - USA. Virtual Risk Manager - USA supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Virtual Risk Manager - USA, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Virtual Risk Manager - USA for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Virtual Risk Manager - USA tile in the My Apps, you should be automatically signed in to the Virtual Risk Manager - USA for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
