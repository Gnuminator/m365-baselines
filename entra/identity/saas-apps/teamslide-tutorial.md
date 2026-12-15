---
source: https://learn.microsoft.com/entra/identity/saas-apps/teamslide-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PjTIsBeHoes7Jm2S+QpF3YUoTgc="
last_modified: Sat, 05 Dec 2026 09:58:25 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/teamslide-tutorial
sha256: a89ba4db8a6a47db73fc5fd8188002e693dda95cb38d27d87425d7aff3ccc8de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure TeamSlide for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate TeamSlide with Microsoft Entra ID. When you integrate TeamSlide with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to TeamSlide.
- Enable your users to be automatically signed-in to TeamSlide with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- TeamSlide single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- TeamSlide supports **SP** initiated SSO.
- TeamSlide supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add TeamSlide from the gallery

To configure the integration of TeamSlide into Microsoft Entra ID, you need to add TeamSlide from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **TeamSlide** in the search box.
4. Select **TeamSlide** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for TeamSlide

Configure and test Microsoft Entra SSO with TeamSlide using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in TeamSlide.

To configure and test Microsoft Entra SSO with TeamSlide, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure TeamSlide SSO**- to configure the single sign-on settings on application side.
    1. **Create TeamSlide test user** - to have a counterpart of B.Simon in TeamSlide that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **TeamSlide** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

![Screenshot shows to edit Basic SAML Configuration.](common/edit-urls.png)

1. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type the URL: `https://www.teamslide.io/AuthServices/`

    b. In the **Reply URL** textbox, type the URL: `https://www.teamslide.io/AuthServices/Acs`

    c. In the **Sign-on URL** text box, type a URL using the following pattern: `https://www.teamslide.io/ChooseSso?domain=<CustomerDomain>`

    Note

    The Sign-on URL isn't real. Update the value with the actual Sign-on URL. Contact [TeamSlide Client support team](mailto:support@aploris.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
2. TeamSlide application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot showing the list of default attributes.](common/default-attributes.png)
3. In addition to above, TeamSlide application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | displayname | user.displayname |
    | groups | user.groups [All] |
4. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot showing the Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure TeamSlide SSO

1. Log in to your TeamSlide company site as an administrator.
2. Go to **Global Settings** &gt; **SSO Settings** tab.
3. In the **Single sign-on settings** page, perform the following steps:

    ![Screenshot that shows the Configuration Settings.](media/teamslide-tutorial/settings.png)

    a. In the **Entity ID** textbox, paste the **Microsoft Entra Identifier** value which you copied previously.

    b. In the **Sign-On URL** textbox, paste the **Login URL** value which you copied previously.

    c. In the **Metadata location** textbox, paste the **App Federation Metadata Url** value which you copied previously.

    d. Select **Save Changes**.

### Create TeamSlide test user

In this section, a user called B.Simon is created in TeamSlide. TeamSlide supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in TeamSlide, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to TeamSlide Sign-on URL where you can initiate the login flow.
- Go to TeamSlide Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the TeamSlide tile in the My Apps, this option redirects to TeamSlide Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
