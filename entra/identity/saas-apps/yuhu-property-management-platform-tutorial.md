---
source: https://learn.microsoft.com/entra/identity/saas-apps/yuhu-property-management-platform-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iKkeZ2ZsGvtXHiOLzFy1SO24v1I="
last_modified: Mon, 07 Dec 2026 10:42:29 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/yuhu-property-management-platform-tutorial
sha256: 606adc9c0d90c08cc2743958bf6eb450cc739740e4629bb91d60d9f1b1b0d6f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Yuhu Property Management Platform for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Yuhu Property Management Platform with Microsoft Entra ID. When you integrate Yuhu Property Management Platform with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Yuhu Property Management Platform.
- Enable your users to be automatically signed-in to Yuhu Property Management Platform with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Yuhu Property Management Platform single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Yuhu Property Management Platform supports **SP** initiated SSO.

## Add Yuhu Property Management Platform from the gallery

To configure the integration of Yuhu Property Management Platform into Microsoft Entra ID, you need to add Yuhu Property Management Platform from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Yuhu Property Management Platform** in the search box.
4. Select **Yuhu Property Management Platform** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Yuhu Property Management Platform

Configure and test Microsoft Entra SSO with Yuhu Property Management Platform using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Yuhu Property Management Platform.

To configure and test Microsoft Entra SSO with Yuhu Property Management Platform, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Yuhu Property Management Platform SSO**- to configure the single sign-on settings on application side.
    1. **Create Yuhu Property Management Platform test user** - to have a counterpart of B.Simon in Yuhu Property Management Platform that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Yuhu Property Management Platform** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a value using the following pattern: `yuhu-<ID>`

    b. In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.yuhu.io/companies`

    Note

    These values aren't real. Update these values with the actual Identifier and Sign on URL. Contact [Yuhu Property Management Platform Client support team](mailto:hello@yuhu.io) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Yuhu Property Management Platform application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot shows the image of attributes configuration.](common/default-attributes.png)
7. In addition to above, Yuhu Property Management Platform application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | firstName | user.givenname |
    | lastName | user.surname |
    | email | user.mail |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Raw)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificateraw.png)
9. On the **Set up Yuhu Property Management Platform** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate U R L.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Yuhu Property Management Platform SSO

To configure single sign-on on **Yuhu Property Management Platform** side, you need to send the downloaded **Certificate (Raw)** and appropriate copied URLs from the application configuration to [Yuhu Property Management Platform support team](mailto:hello@yuhu.io). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Yuhu Property Management Platform test user

In this section, you create a user called B.Simon in Yuhu Property Management Platform. Work with [Yuhu Property Management Platform support team](mailto:hello@yuhu.io) to add the users in the Yuhu Property Management Platform platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Yuhu Property Management Platform Sign-on URL where you can initiate the login flow.
- Go to Yuhu Property Management Platform Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Yuhu Property Management Platform tile in the My Apps, this option redirects to Yuhu Property Management Platform Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
