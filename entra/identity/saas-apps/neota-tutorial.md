---
source: https://learn.microsoft.com/entra/identity/saas-apps/neota-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d0927+zPnxGnZEO6jti9XloLW3g="
last_modified: Mon, 07 Dec 2026 10:40:47 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/neota-tutorial
sha256: eeee358f28f0f09766a92f6377011bf2d689377d9c0245245150d0b8a3e93f31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Neota for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Neota with Microsoft Entra ID. When you integrate Neota with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Neota.
- Enable your users to be automatically signed-in to Neota with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Neota single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Neota supports both **SP** and **IDP** initiated SSO.

## Add Neota from the gallery

To configure the integration of Neota into Microsoft Entra ID, you need to add Neota from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Neota** in the search box.
4. Select **Neota** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Neota

Configure and test Microsoft Entra SSO with Neota using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Neota.

To configure and test Microsoft Entra SSO with Neota, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Neota SSO**- to configure the single sign-on settings on application side.
    1. **Create Neota test user** - to have a counterpart of B.Simon in Neota that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Neota** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.neotalogic.com/wb`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.neotalogic.com/sso/callback?client_name=<Integration_ID>`
6. Perform the following step, if you wish to configure the application in **SP** initiated mode:

    In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.neotalogic.com/wb`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [Neota Client support team](https://neota.com/contact) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. Neota application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot shows the image of assertions.](common/default-attributes.png)
8. In addition to above, Neota application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | first\_name | user.givenname |
    | family\_name | user.surname |
    | email | user.mail |
    | organization | user.companyname |
9. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Neota SSO

To configure single sign-on on **Neota** side, you need to send the **App Federation Metadata Url** to [Neota support team](https://neota.com/contact). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Neota test user

In this section, you create a user called Britta Simon in Neota. Work with [Neota support team](https://neota.com/contact) to add the users in the Neota platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Neota Sign-on URL where you can initiate the login flow.
- Go to Neota Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Neota tile in the My Apps, this option redirects to Neota Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
