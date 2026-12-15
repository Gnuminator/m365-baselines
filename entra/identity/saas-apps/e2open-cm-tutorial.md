---
source: https://learn.microsoft.com/entra/identity/saas-apps/e2open-cm-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "j+86b4L9EtYxnx9MnKJjcbZJaXQ="
last_modified: Mon, 07 Dec 2026 10:39:25 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/e2open-cm-tutorial
sha256: b1e5cab11370137e8b86962d2734608c7e1870c3e3bbbbe66a74595b61c7ccda
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure e2open CM-Global for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate e2open CM-Global with Microsoft Entra ID. When you integrate e2open CM-Global with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to e2open CM-Global.
- Enable your users to be automatically signed-in to e2open CM-Global with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- e2open CM-Global single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- e2open CM-Global supports **SP** initiated SSO.

## Add e2open CM-Global from the gallery

To configure the integration of e2open CM-Global into Microsoft Entra ID, you need to add e2open CM-Global from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **e2open CM-Global** in the search box.
4. Select **e2open CM-Global** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for e2open CM-Global

Configure and test Microsoft Entra SSO with e2open CM-Global using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in e2open CM-Global.

To configure and test Microsoft Entra SSO with e2open CM-Global, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure e2open CM-Global SSO**- to configure the single sign-on settings on application side.
    1. **Create e2open CM-Global test user** - to have a counterpart of B.Simon in e2open CM-Global that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **e2open CM-Global** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using the following pattern: `http://pingone.com/<cmglobalCustomGUID>`

    b. In the **Reply URL** textbox, type the URL: `https://sso.connect.pingidentity.com/sso/sp/ACS.saml2`

    c. In the **Sign-on URL** text box, type a URL using the following pattern: `https://sso.connect.pingidentity.com/sso/sp/initsso?saasid=<saasid>&idpid=<idpid>`

    Note

    These values aren't real. Update these values with the actual Identifier and Sign on URL. Contact [e2open CM-Global support team](mailto:customersupport@e2open.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
7. On the **Set up e2open CM-Global** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows how to copy configuration appropriate URL.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure e2open CM-Global SSO

To configure single sign-on on **e2open CM-Global** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [e2open CM-Global support team](mailto:customersupport@e2open.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create e2open CM-Global test user

In this section, you create a user called Britta Simon in e2open CM-Global. Work with [e2open CM-Global support team](mailto:customersupport@e2open.com) to add the users in the e2open CM-Global platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to e2open CM-Global Sign-on URL where you can initiate the login flow.
- Go to e2open CM-Global Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the e2open CM-Global tile in the My Apps, this option redirects to e2open CM-Global Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
