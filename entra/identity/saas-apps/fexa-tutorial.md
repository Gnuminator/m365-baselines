---
source: https://learn.microsoft.com/entra/identity/saas-apps/fexa-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LXc1y3Hal0XbZ8HSq07/vgL6yvA="
last_modified: Mon, 07 Dec 2026 10:39:38 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/fexa-tutorial
sha256: 6b5e05723860250df8a62782926d3ea4406b6bb839c57f3a05e477bd29c775b5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Fexa for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Fexa with Microsoft Entra ID. When you integrate Fexa with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Fexa.
- Enable your users to be automatically signed-in to Fexa with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Fexa single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Fexa supports **IDP** initiated SSO.
- Fexa supports **Just In Time** user provisioning.

## Add Fexa from the gallery

To configure the integration of Fexa into Microsoft Entra ID, you need to add Fexa from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Fexa** in the search box.
4. Select **Fexa** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Fexa

Configure and test Microsoft Entra SSO with Fexa using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Fexa.

To configure and test Microsoft Entra SSO with Fexa, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Fexa SSO**- to configure the single sign-on settings on application side.
    1. **Create Fexa test user** - to have a counterpart of B.Simon in Fexa that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Fexa** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.fexa.io`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.fexa.io/users/saml/auth`

    Note

    These values aren't real. Update these values with the actual Identifier and Reply URL. Contact [Fexa Client support team](mailto:support@fexa.io) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Fexa application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, Fexa application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | First Name | user.givenname |
    | Last Name | user.surname |
8. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Edit SAML Signing Certificate](common/edit-certificate.png)
9. In the **SAML Signing Certificate** section, copy the **Thumbprint Value** and save it on your computer.

    ![Copy Thumbprint value](common/copy-thumbprint.png)
10. On the **Set up Fexa** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Fexa SSO

To configure single sign-on on **Fexa** side, you need to send the **Thumbprint Value** and appropriate copied URLs from the application configuration to [Fexa support team](mailto:support@fexa.io). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Fexa test user

In this section, a user called B.Simon is created in Fexa. Fexa supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Fexa, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Fexa for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Fexa tile in the My Apps, you should be automatically signed in to the Fexa for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
