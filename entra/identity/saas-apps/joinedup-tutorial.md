---
source: https://learn.microsoft.com/entra/identity/saas-apps/joinedup-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1sRja3W/iMk1ayhbkoLPoJ4mUiw="
last_modified: Mon, 07 Dec 2026 10:40:17 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/joinedup-tutorial
sha256: 32f7796f2243fbc77ed5284b9eee3ffc0d7a35a55c450cc20e919f2c57d771f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure JoinedUp for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate JoinedUp with Microsoft Entra ID. When you integrate JoinedUp with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to JoinedUp.
- Enable your users to be automatically signed-in to JoinedUp with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- JoinedUp single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- JoinedUp supports **SP** initiated SSO.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add JoinedUp from the gallery

To configure the integration of JoinedUp into Microsoft Entra ID, you need to add JoinedUp from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **JoinedUp** in the search box.
4. Select **JoinedUp** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for JoinedUp

Configure and test Microsoft Entra SSO with JoinedUp using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in JoinedUp.

To configure and test Microsoft Entra SSO with JoinedUp, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure JoinedUp SSO**- to configure the single sign-on settings on application side.
    1. **Create JoinedUp test user** - to have a counterpart of B.Simon in JoinedUp that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **JoinedUp** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following step:

    a. In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.joinedup.com`

    Note

    This value isn't real. Update this value with the actual Sign on URL. Contact [JoinedUp Client support team](mailto:support@joinedup.com) to get this value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure JoinedUp SSO

To configure single sign-on on **JoinedUp** side, you need to send the **App Federation Metadata Url** to [JoinedUp support team](mailto:support@joinedup.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create JoinedUp test user

In this section, you create a user called Britta Simon in JoinedUp. Work with [JoinedUp support team](mailto:support@joinedup.com) to add the users in the JoinedUp platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to JoinedUp Sign-on URL where you can initiate the login flow.
- Go to JoinedUp Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the JoinedUp tile in the My Apps, this option redirects to JoinedUp Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
