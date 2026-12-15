---
source: https://learn.microsoft.com/entra/identity/saas-apps/smartkargo-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zzsDnRY+jvy0vd1i5jr9XdGlAEI="
last_modified: Mon, 07 Dec 2026 10:41:43 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/smartkargo-tutorial
sha256: fd98dff00e42470fcd527179738e7fccc3f4ba3129164ff02d9e52bb35a9e444
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure SmartKargo for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate SmartKargo with Microsoft Entra ID. When you integrate SmartKargo with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to SmartKargo.
- Enable your users to be automatically signed-in to SmartKargo with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- SmartKargo single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- SmartKargo supports **SP** initiated SSO.

## Add SmartKargo from the gallery

To configure the integration of SmartKargo into Microsoft Entra ID, you need to add SmartKargo from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **SmartKargo** in the search box.
4. Select **SmartKargo** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for SmartKargo

Configure and test Microsoft Entra SSO with SmartKargo using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in SmartKargo.

To configure and test Microsoft Entra SSO with SmartKargo, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure SmartKargo SSO**- to configure the single sign-on settings on application side.
    1. **Create SmartKargo test user** - to have a counterpart of B.Simon in SmartKargo that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **SmartKargo** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<CUSTOMER_NAME>.smartkargo.com/`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<CUSTOMER_NAME>.smartkargo.com/SamlResponse.aspx`

    c. In the **Sign-on URL** text box, type a URL using the following pattern: `https://<CUSTOMER_NAME>.smartkargo.com/`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [SmartKargo Client support team](https://www.smartkargo.com/contactus) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)
7. On the **Set up SmartKargo** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure SmartKargo SSO

To configure single sign-on on **SmartKargo** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [SmartKargo platform support team](https://www.smartkargo.com/contactus). They set this setting to have the SAML SSO connection set properly on both sides.

### Create SmartKargo test user

In this section, you create a user called B.Simon in SmartKargo. Please with [SmartKargo platform support team](https://www.smartkargo.com/contactus) to add the users in the SmartKargo platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to SmartKargo Sign-on URL where you can initiate the login flow.
- Go to SmartKargo Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the SmartKargo tile in the My Apps, this option redirects to SmartKargo Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
