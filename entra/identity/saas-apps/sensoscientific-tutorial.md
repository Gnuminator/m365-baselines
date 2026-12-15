---
source: https://learn.microsoft.com/entra/identity/saas-apps/sensoscientific-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aRq6FKWCRfAarT90w2Cll1DGdkE="
last_modified: Sat, 05 Dec 2026 09:58:02 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/sensoscientific-tutorial
sha256: b84c0217129f00490b44730cc5ec3426691d404fb73dffe77eeb16b0a46baea8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure SensoScientific Wireless Temperature Monitoring System for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate SensoScientific Wireless Temperature Monitoring System with Microsoft Entra ID. When you integrate SensoScientific Wireless Temperature Monitoring System with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to SensoScientific Wireless Temperature Monitoring System.
- Enable your users to be automatically signed-in to SensoScientific Wireless Temperature Monitoring System with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To configure Microsoft Entra integration with SensoScientific Wireless Temperature Monitoring System, you need the following items:

- A Microsoft Entra subscription. If you don't have a Microsoft Entra environment, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- SensoScientific Wireless Temperature Monitoring System single sign-on enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- SensoScientific Wireless Temperature Monitoring System supports **IDP** initiated SSO.

## Add SensoScientific Wireless Temperature Monitoring System from the gallery

To configure the integration of SensoScientific Wireless Temperature Monitoring System into Microsoft Entra ID, you need to add SensoScientific Wireless Temperature Monitoring System from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **SensoScientific Wireless Temperature Monitoring System** in the search box.
4. Select **SensoScientific Wireless Temperature Monitoring System** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for SensoScientific Wireless Temperature Monitoring System

Configure and test Microsoft Entra SSO with SensoScientific Wireless Temperature Monitoring System using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in SensoScientific Wireless Temperature Monitoring System.

To configure and test Microsoft Entra SSO with SensoScientific Wireless Temperature Monitoring System, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure SensoScientific Wireless Temperature Monitoring System SSO**- to configure the single sign-on settings on application side.
    1. **Create SensoScientific Wireless Temperature Monitoring System test user** - to have a counterpart of B.Simon in SensoScientific Wireless Temperature Monitoring System that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **SensoScientific Wireless Temperature Monitoring System** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, the user doesn't have to perform any step as the app is already pre-integrated with Azure.
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificatebase64.png)
7. On the **Set up SensoScientific Wireless Temperature Monitoring System** section, copy the appropriate URL(s) as per your requirement.

    ![Screenshot shows to copy configuration appropriate U R L.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure SensoScientific Wireless Temperature Monitoring System SSO

1. Sign on to your SensoScientific Wireless Temperature Monitoring System application as an administrator.
2. In the navigation menu on the top, select **Configuration** and goto **Configure** under **Single Sign On** to open the Single Sign On Settings and perform the following steps:

    ![Screenshot shows to Configure Single Sign-On.](media/sensoscientific-tutorial/admin.png)

    a. Select **Issuer Name** as Microsoft Entra ID.

    b. In the **Issuer URL** textbox, paste the **Microsoft Entra Identifier**..

    c. In the **Single Sign-On Service URL** textbox, paste the **Login URL**..

    d. In the **Single Sign-Out Service URL** textbox, paste the **Logout URL**..

    e. Browse the certificate which you have downloaded from Azure portal and upload here.

    f. Select **Save**.

### Create SensoScientific Wireless Temperature Monitoring System test user

To enable Microsoft Entra users to sign in to SensoScientific Wireless Temperature Monitoring System, they must be provisioned into SensoScientific Wireless Temperature Monitoring System. Work with [SensoScientific Wireless Temperature Monitoring System support team](https://www.sensoscientific.com/contact-us/) to add the users in the SensoScientific Wireless Temperature Monitoring System platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the SensoScientific Wireless Temperature Monitoring System for which you set up the SSO.
- You can use Microsoft My Apps. When you select the SensoScientific Wireless Temperature Monitoring System tile in the My Apps, you should be automatically signed in to the SensoScientific Wireless Temperature Monitoring System for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
