---
source: https://learn.microsoft.com/entra/identity/saas-apps/ares-for-enterprise-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iZQ4ZMnxi9crTBb6Dr68ql7TO8k="
last_modified: Mon, 07 Dec 2026 10:38:32 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/ares-for-enterprise-tutorial
sha256: c74dc63c9ca59cd33501dfec8de9898073b2bf9174ffeb61b0fc1379812a225a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure ARES for Enterprise for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate ARES for Enterprise with Microsoft Entra ID. When you integrate ARES for Enterprise with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to ARES for Enterprise.
- Enable your users to be automatically signed-in to ARES for Enterprise with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- ARES for Enterprise single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- ARES for Enterprise supports **SP** initiated SSO.
- ARES for Enterprise supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add ARES for Enterprise from the gallery

To configure the integration of ARES for Enterprise into Microsoft Entra ID, you need to add ARES for Enterprise from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **ARES for Enterprise** in the search box.
4. Select **ARES for Enterprise** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for ARES for Enterprise

Configure and test Microsoft Entra SSO with ARES for Enterprise using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in ARES for Enterprise.

To configure and test Microsoft Entra SSO with ARES for Enterprise, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure ARES for Enterprise SSO**- to configure the single sign-on settings on application side.
    1. **Create ARES for Enterprise test user** - to have a counterpart of B.Simon in ARES for Enterprise that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **ARES for Enterprise** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following step:

    In the **Sign on URL** text box, type the URL: `https://login.graebert.com`
6. On the **Set up Single Sign-On with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure ARES for Enterprise SSO

To configure single sign-on on **ARES for Enterprise** side, you need to send the **App Federation Metadata Url** to [ARES for Enterprise support team](mailto:support@graebert.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create ARES for Enterprise test user

In this section, a user called Britta Simon is created in ARES for Enterprise. ARES for Enterprise supports **just-in-time provisioning**, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in ARES for Enterprise, a new one is created when you attempt to access ARES for Enterprise.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to ARES for Enterprise Sign-on URL where you can initiate the login flow.
- Go to ARES for Enterprise Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the ARES for Enterprise tile in the My Apps, this option redirects to ARES for Enterprise Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
