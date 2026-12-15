---
source: https://learn.microsoft.com/entra/identity/saas-apps/tracker-software-technologies-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nuD8I+iFq6vX1cKHZhWAG0FfV2c="
last_modified: Mon, 07 Dec 2026 10:42:06 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/tracker-software-technologies-tutorial
sha256: 5cbc47ccd05eb2afa1c40575f03edaa01cc0c40135bd2fc46b90d048e138dbb7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Tracker Software Technologies for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Tracker Software Technologies with Microsoft Entra ID. When you integrate Tracker Software Technologies with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Tracker Software Technologies.
- Enable your users to be automatically signed-in to Tracker Software Technologies with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Tracker Software Technologies single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Tracker Software Technologies supports **IDP** initiated SSO.
- Tracker Software Technologies supports **Just In Time** user provisioning.

## Add Tracker Software Technologies from the gallery

To configure the integration of Tracker Software Technologies into Microsoft Entra ID, you need to add Tracker Software Technologies from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Tracker Software Technologies** in the search box.
4. Select **Tracker Software Technologies** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Tracker Software Technologies

Configure and test Microsoft Entra SSO with Tracker Software Technologies using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Tracker Software Technologies.

To configure and test Microsoft Entra SSO with Tracker Software Technologies, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Tracker Software Technologies SSO**- to configure the single sign-on settings on application side.
    1. **Create Tracker Software Technologies test user** - to have a counterpart of B.Simon in Tracker Software Technologies that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Tracker Software Technologies** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** text box, type a URL using the following pattern: `https://<Environment>.at-sw.com`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<Environment>.at-sw.com/users/auth/<CustomerName>/callback`

    Note

    These values aren't real. Update these values with the actual Identifier and Reply URL. Contact [Tracker Software Technologies Client support team](mailto:admin@gtglobaltracker.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Tracker Software Technologies SSO

To configure single sign-on on **Tracker Software Technologies** side, you need to send the **App Federation Metadata Url** to [Tracker Software Technologies support team](mailto:admin@gtglobaltracker.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Tracker Software Technologies test user

In this section, a user called Britta Simon is created in Tracker Software Technologies. Tracker Software Technologies supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Tracker Software Technologies, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Tracker Software Technologies for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Tracker Software Technologies tile in the My Apps, you should be automatically signed in to the Tracker Software Technologies for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
