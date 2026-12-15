---
source: https://learn.microsoft.com/entra/identity/saas-apps/coveo-hosted-services-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "isi1Pmh79t1VObngHw5B+Jf/1NQ="
last_modified: Mon, 07 Dec 2026 10:39:12 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/coveo-hosted-services-tutorial
sha256: 4597e467d92d883150c68259f846703e7a046a5d3267dc693bd59b411144b4b2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Coveo Hosted Services for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Coveo Hosted Services with Microsoft Entra ID. Coveo is an enterprise insight engine aimed at providing relevant content in the right context. Access to the Coveo Relevance Platform can be configured through SSO with Microsoft Entra ID. When you integrate Coveo Hosted Services with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Coveo Hosted Services.
- Enable your users to be automatically signed-in to Coveo Hosted Services with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Coveo Hosted Services in a test environment. Coveo Hosted Services supports both **SP** and **IDP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Coveo Hosted Services, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Coveo Hosted Services single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Coveo Hosted Services application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Coveo Hosted Services from the Microsoft Entra gallery

Add Coveo Hosted Services from the Microsoft Entra application gallery to configure single sign-on with Coveo Hosted Services. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Coveo Hosted Services** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type one of the following URLs:

    | **Identifier** |
    | --- |
    | `https://platform.cloud.coveo.com/saml/metadata` |
    | `https://platform-eu.cloud.coveo.com/saml metadata` |
    | `https://platform-au.cloud.coveo.com/saml/metadata` |
    | `https://platformhipaa.cloud.coveo.com/saml/metadata` |

    b. In the **Reply URL** textbox, type one of the following URLs:

    | **Reply URL** |
    | --- |
    | `https://platform.cloud.coveo.com/saml/SSO` |
    | `https://platform-eu.cloud.coveo.com/saml/SSO` |
    | `https://platform-au.cloud.coveo.com/saml/SSO` |
    | `https://platformhipaa.cloud.coveo.com/saml/SSO` |
6. If you want to configure **SP** initiated SSO, then perform the following step:

    In the **Sign on URL** textbox, type one of the following URLs:

    | **Sign on URL** |
    | --- |
    | `https://platform.cloud.coveo.com/login` |
    | `https://platform-eu.cloud.coveo.com/login` |
    | `https://platform-au.cloud.coveo.com/login` |
7. Your Coveo Hosted Services application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows an example for this. The default value of **Unique User Identifier** is **user.userprincipalname** but Coveo Hosted Services expects this to be mapped with the user's email address. For that you can use **user.mail** attribute from the list or use the appropriate attribute value based on your organization configuration.

    ![Screenshot shows the image of attributes configuration.](common/default-attributes.png)
8. In addition to above, Coveo Hosted Services application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | user.email | user.email |
    | user.groups | user.groups |
9. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificatebase64.png)
10. On the **Set up Coveo Hosted Services** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure Coveo Hosted Services SSO

To configure single sign-on on **Coveo Hosted Services** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [Coveo Hosted Services support team](mailto:support@coveo.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Coveo Hosted Services test user

In this section, you create a user called Britta Simon in Coveo Hosted Services. Work with [Coveo Hosted Services support team](mailto:support@coveo.com) to add the users in the Coveo Hosted Services platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to Coveo Hosted Services Sign on URL where you can initiate the login flow.
- Go to Coveo Hosted Services Sign on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the Coveo Hosted Services for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Coveo Hosted Services tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Coveo Hosted Services for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
