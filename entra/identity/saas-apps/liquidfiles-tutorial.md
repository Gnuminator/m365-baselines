---
source: https://learn.microsoft.com/entra/identity/saas-apps/liquidfiles-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/XrY7rwvASMga3WCVXU54ZXFcbM="
last_modified: Sat, 05 Dec 2026 09:56:59 GMT
learn_updated_at: 2026-06-17T12:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/liquidfiles-tutorial
sha256: 7af6c8ac9eaa4560455520604c20daa8ae7e54f93b2c2223523f165b2156d19d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure LiquidFiles for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate LiquidFiles with Microsoft Entra ID. When you integrate LiquidFiles with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to LiquidFiles.
- Enable your users to be automatically signed-in to LiquidFiles with their Microsoft Entra accounts.
- Manage your accounts in one central location.

LiquidFiles is available in the following [national cloud deployments](/en-us/graph/deployments).

| Global service | US Government | China operated by 21Vianet |
| --- | --- | --- |
| ✅ | ✅ |  |

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- LiquidFiles single sign-on enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- LiquidFiles supports **SP** initiated SSO.

## Add LiquidFiles from the gallery

To configure the integration of LiquidFiles into Microsoft Entra ID, you need to add LiquidFiles from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **LiquidFiles** in the search box.
4. Select **LiquidFiles** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for LiquidFiles

Configure and test Microsoft Entra SSO with LiquidFiles using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in LiquidFiles.

To configure and test Microsoft Entra SSO with LiquidFiles, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure LiquidFiles SSO**- to configure the single sign-on settings on application side.
    1. **Create LiquidFiles test user** - to have a counterpart of B.Simon in LiquidFiles that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **LiquidFiles** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<YOUR_SERVER_URL>`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://<YOUR_SERVER_URL>/saml/consume`

    c. In the **Sign on URL** text box, type a URL using the following pattern: `https://<YOUR_SERVER_URL>/saml/init`

    Note

    These values aren't real. Update these values with the actual Identifier,Reply URL and Sign on URL. Contact [LiquidFiles Client support team](https://www.liquidfiles.com/support.html) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Edit SAML Signing Certificate](common/edit-certificate.png)
7. In the **SAML Signing Certificate** section, copy the **THUMBPRINT** and save it on your computer.

    ![Copy Thumbprint value](common/copy-thumbprint.png)
8. On the **Set up LiquidFiles** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure LiquidFiles SSO

1. Sign-on to your LiquidFiles company site as administrator.
2. Select **Single Sign-On** in the **Admin &gt; Configuration** from the menu.
3. On the **Single Sign-On Configuration** page, perform the following steps.

    ![Configure Single Sign-On](media/liquidfiles-tutorial/configuration.png)

    a. As **Single Sign On Method**, select **SAML 2**.

    b. In the **IDP Login URL** textbox, paste the value of **Login URL**.

    c. In the **IDP Logout URL** textbox, paste the value of **Logout URL**.

    d. In the **IDP Cert Fingerprint** textbox, paste the **THUMBPRINT** value..

    e. In the Name Identifier Format textbox, type the value `urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress`.

    f. In the Authn Context textbox, type the value `urn:oasis:names:tc:SAML:2.0:ac:classes:PasswordProtectedTransport`.

    g. Select **Save**.

### Create LiquidFiles test user

The objective of this section is to create a user called Britta Simon in LiquidFiles. Work with your LiquidFiles server administrator to get yourself added as a user before logging in to your LiquidFiles application.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to LiquidFiles Sign-on URL where you can initiate the login flow.
- Go to LiquidFiles Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the LiquidFiles tile in the My Apps, this option redirects to LiquidFiles Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
