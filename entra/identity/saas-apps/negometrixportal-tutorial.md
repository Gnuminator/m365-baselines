---
source: https://learn.microsoft.com/entra/identity/saas-apps/negometrixportal-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "maQqZSr8hyE1aPAsS5LT5zJ+9m8="
last_modified: Mon, 07 Dec 2026 10:40:47 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/negometrixportal-tutorial
sha256: dc2cadcbdc3f8403be749abc1de02106cc5805ba95313c22451ada9c1ae39409
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure NegometrixPortal Single Sign On (SSO) for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate NegometrixPortal Single Sign On (SSO) with Microsoft Entra ID. When you integrate NegometrixPortal Single Sign On (SSO) with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to NegometrixPortal Single Sign On (SSO).
- Enable your users to be automatically signed-in to NegometrixPortal Single Sign On (SSO) with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- NegometrixPortal Single Sign On (SSO) single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- NegometrixPortal Single Sign On (SSO) supports **SP** initiated SSO.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add NegometrixPortal Single Sign On (SSO) from the gallery

To configure the integration of NegometrixPortal Single Sign On (SSO) into Microsoft Entra ID, you need to add NegometrixPortal Single Sign On (SSO) from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **NegometrixPortal Single Sign On (SSO)** in the search box.
4. Select **NegometrixPortal Single Sign On (SSO)** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for NegometrixPortal Single Sign On (SSO)

Configure and test Microsoft Entra SSO with NegometrixPortal Single Sign On (SSO) using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in NegometrixPortal Single Sign On (SSO).

To configure and test Microsoft Entra SSO with NegometrixPortal Single Sign On (SSO), perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure NegometrixPortal Single Sign On (SSO) SSO**- to configure the single sign-on settings on application side.
    1. **Create NegometrixPortal Single Sign On (SSO) test user** - to have a counterpart of B.Simon in NegometrixPortal Single Sign On (SSO) that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **NegometrixPortal Single Sign On (SSO)** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following step:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://portal.negometrix.com/sso/<CUSTOMURL>`

    Note

    The value isn't real. Update the value with the actual Sign-On URL. Contact [NegometrixPortal Single Sign On (SSO) Client support team](mailto:sander.hoek@negometrix.com) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. NegometrixPortal Single Sign On (SSO) application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, NegometrixPortal Single Sign On (SSO) application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | upn | user.userprincipalname |
8. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure NegometrixPortal Single Sign On (SSO) SSO

To configure single sign-on on **NegometrixPortal Single Sign On (SSO)** side, you need to send the **App Federation Metadata Url** to [NegometrixPortal Single Sign On (SSO) support team](mailto:sander.hoek@negometrix.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create NegometrixPortal Single Sign On (SSO) test user

In this section, you create a user called B.Simon in NegometrixPortal Single Sign On (SSO). Work with [NegometrixPortal Single Sign On (SSO) support team](mailto:sander.hoek@negometrix.com) to add the users in the NegometrixPortal Single Sign On (SSO) platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to NegometrixPortal Single Sign On (SSO) Sign-on URL where you can initiate the login flow.
- Go to NegometrixPortal Single Sign On (SSO) Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the NegometrixPortal Single Sign On (SSO) tile in the My Apps, this option redirects to NegometrixPortal Single Sign On (SSO) Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
