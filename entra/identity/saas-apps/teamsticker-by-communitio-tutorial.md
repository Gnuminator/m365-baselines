---
source: https://learn.microsoft.com/entra/identity/saas-apps/teamsticker-by-communitio-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dEAva4El+uzUE4qWaspfR6ACZv0="
last_modified: Mon, 07 Dec 2026 10:41:58 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/teamsticker-by-communitio-tutorial
sha256: b42a69c3f1e191f8cc00c81cb9c5d5adb7e33566b78b1830210d95ab97d3950a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure TeamSticker by Communitio for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate TeamSticker by Communitio with Microsoft Entra ID. When you integrate TeamSticker by Communitio with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to TeamSticker by Communitio.
- Enable your users to be automatically signed-in to TeamSticker by Communitio with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- TeamSticker by Communitio single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- TeamSticker by Communitio supports **SP** initiated SSO.
- TeamSticker by Communitio supports **Just In Time** user provisioning.

## Add TeamSticker by Communitio from the gallery

To configure the integration of TeamSticker by Communitio into Microsoft Entra ID, you need to add TeamSticker by Communitio from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **TeamSticker by Communitio** in the search box.
4. Select **TeamSticker by Communitio** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for TeamSticker by Communitio

Configure and test Microsoft Entra SSO with TeamSticker by Communitio using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in TeamSticker by Communitio.

To configure and test Microsoft Entra SSO with TeamSticker by Communitio, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure TeamSticker by Communitio SSO**- to configure the single sign-on settings on application side.
    1. **Create TeamSticker by Communitio test user** - to have a counterpart of B.Simon in TeamSticker by Communitio that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **TeamSticker by Communitio** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://auth.communitio.tech/auth/realms/<Customer_TeamName>`

    b. In the **Sign on URL** text box, type a URL using the following pattern: `https://app.communitio.net/team/<Customer_TeamName>`

    Note

    These values aren't real. Update these values with the actual Identifier and Sign on URL. Contact [TeamSticker by Communitio Client support team](mailto:cs@communitio.net) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. TeamSticker by Communitio application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, TeamSticker by Communitio application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre-populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | tenantid | AD TenantId |
    | objectid | user.objectid |
8. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure TeamSticker by Communitio SSO

To configure single sign-on on **TeamSticker by Communitio** side, you need to send the **App Federation Metadata Url** to [TeamSticker by Communitio support team](mailto:cs@communitio.net). They set this setting to have the SAML SSO connection set properly on both sides.

### Create TeamSticker by Communitio test user

In this section, a user called Britta Simon is created in TeamSticker by Communitio. TeamSticker by Communitio supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in TeamSticker by Communitio, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to TeamSticker by Communitio Sign-on URL where you can initiate the login flow.
- Go to TeamSticker by Communitio Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the TeamSticker by Communitio tile in the My Apps, this option redirects to TeamSticker by Communitio Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
