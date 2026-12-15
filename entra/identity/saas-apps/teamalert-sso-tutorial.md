---
source: https://learn.microsoft.com/entra/identity/saas-apps/teamalert-sso-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UAyZnmOoZRY2ySA3sEEw4ESr1lo="
last_modified: Sat, 05 Dec 2026 09:58:25 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/teamalert-sso-tutorial
sha256: d0d9e827c8a1882d3252a74a76f45593ac4934c5b5bc48a35014ce58fff5a847
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure TeamAlert SSO for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate TeamAlert SSO with Microsoft Entra ID. When you integrate TeamAlert SSO with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to TeamAlert SSO.
- Enable your users to be automatically signed-in to TeamAlert SSO with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- TeamAlert SSO single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- TeamAlert SSO supports only **SP** initiated SSO.
- TeamAlert SSO supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add TeamAlert SSO from the gallery

To configure the integration of TeamAlert SSO into Microsoft Entra ID, you need to add TeamAlert SSO from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **TeamAlert SSO** in the search box.
4. Select **TeamAlert SSO** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for TeamAlert SSO

Configure and test Microsoft Entra SSO with TeamAlert SSO using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in TeamAlert SSO.

To configure and test Microsoft Entra SSO with TeamAlert SSO, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Create a Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure TeamAlert SSO**- to configure the single sign-on settings on application side.
    1. **Create TeamAlert SSO test user** - to have a counterpart of B.Simon in TeamAlert SSO that's linked to the Microsoft Entra ID representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO in the Microsoft Entra admin center.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **TeamAlert SSO** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `urn:amazon:cognito:sp:us-east-1_<ID>`

    b. In the **Reply URL** text box, type the URL: `https://teamalert-prod.auth.us-east-1.amazoncognito.com/saml2/idpresponse`

    c. In the **Sign on URL** text box, type the URL: `https://manage.teamalert.com/`
6. TeamAlert SSO application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot shows the image of attributes configuration.](common/default-attributes.png)
7. In addition to above, TeamAlert SSO application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | family\_name | user.surname |
    | email | user.mail |
    | username | user.userprincipalname |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure TeamAlert SSO

To configure single sign-on on **TeamAlert SSO** side, you need to send the **App Federation Metadata Url** to [TeamAlert SSO support team](mailto:info@teamalert.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create TeamAlert SSO test user

In this section, a user called Britta Simon is created in TeamAlert SSO. TeamAlert SSO supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in TeamAlert SSO, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application** in Microsoft Entra admin center. this option redirects to TeamAlert SSO Sign-on URL where you can initiate the login flow.
- Go to TeamAlert SSO Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the TeamAlert SSO tile in the My Apps, this option redirects to TeamAlert SSO Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
