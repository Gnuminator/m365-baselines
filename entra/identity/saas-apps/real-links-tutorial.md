---
source: https://learn.microsoft.com/entra/identity/saas-apps/real-links-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UuS+rWr7vq2nyIqtMS1lqS+Y7GI="
last_modified: Mon, 07 Dec 2026 10:41:18 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/real-links-tutorial
sha256: 260833adfb4f4200aee93aba37660c63892795e51a451eb818bcab78a32d3b66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Real Links for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Real Links with Microsoft Entra ID. When you integrate Real Links with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Real Links.
- Enable your users to be automatically signed-in to Real Links with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Real Links single sign-on enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Real Links supports **SP** initiated SSO.
- Real Links supports [Automated user provisioning](real-links-provisioning-tutorial).

## Add Real Links from the gallery

To configure the integration of Real Links into Microsoft Entra ID, you need to add Real Links from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Real Links** in the search box.
4. Select **Real Links** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Real Links

Configure and test Microsoft Entra SSO with Real Links using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Real Links.

To configure and test Microsoft Entra SSO with Real Links, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Real Links SSO**- to configure the single sign-on settings on application side.
    1. **Create Real Links test user** - to have a counterpart of B.Simon in Real Links that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Real Links** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a value using the following pattern: `urn:amazon:cognito:sp:<SUBDOMAIN>`

    b. In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.reallinks.io`

    Note

    These values aren't real. Update these values with the actual Identifier and Sign on URL. Contact [Real Links Client support team](mailto:support@reallinks.io) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Real Links SSO

To configure single sign-on on **Real Links** side, you need to send the **App Federation Metadata Url** to [Real Links support team](mailto:support@reallinks.io). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Real Links test user

In this section, you create a user called Britta Simon in Real Links. Work with [Real Links support team](mailto:support@reallinks.io) to add the users in the Real Links platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Real Links Sign-on URL where you can initiate the login flow.
- Go to Real Links Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Real Links tile in the My Apps, this option redirects to Real Links Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
