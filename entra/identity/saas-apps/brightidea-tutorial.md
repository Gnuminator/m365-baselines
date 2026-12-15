---
source: https://learn.microsoft.com/entra/identity/saas-apps/brightidea-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gFzQaMCa7rxMsVpbT78H3vOPdzg="
last_modified: Sat, 05 Dec 2026 09:55:19 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/brightidea-tutorial
sha256: 488dd760386c9e172ce611815a5546984f331ee573a5bd288d614de559f8de4c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Brightidea for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Brightidea with Microsoft Entra ID. When you integrate Brightidea with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Brightidea.
- Enable your users to be automatically signed-in to Brightidea with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Brightidea single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Brightidea supports **SP and IDP** initiated SSO.
- Brightidea supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Brightidea from the gallery

To configure the integration of Brightidea into Microsoft Entra ID, you need to add Brightidea from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Brightidea** in the search box.
4. Select **Brightidea** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Brightidea

Configure and test Microsoft Entra SSO with Brightidea using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Brightidea.

To configure and test Microsoft Entra SSO with Brightidea, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Brightidea SSO**- to configure the single sign-on settings on application side.
    1. **Create Brightidea test user** - to have a counterpart of B.Simon in Brightidea that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Brightidea** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, if you have **Service Provider metadata file** and wish to configure in **IDP** initiated mode perform the following steps:

    a. Select **Upload metadata file**.

    ![Upload metadata file](common/upload-metadata.png)

    b. Select **folder logo** to select the metadata file and select **Upload**.

    ![choose metadata file](common/browse-upload-metadata.png)

    c. After the metadata file is successfully uploaded, the **Identifier** and **Reply URL** values get auto populated in Brightidea section textbox:

    Note

    If the **Identifier** and **Reply URL** values don't get auto populated, then fill in the values manually according to your requirement.
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.brightidea.com`
7. On the **Set-up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Federation Metadata XML** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)
8. On the **Set up Brightidea** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Brightidea SSO

1. In a different web browser window, sign in to Brightidea using the administrator credentials.
2. To get to the SSO feature in your Brightidea system, navigate to **Enterprise Setup** &gt; **Authentication Tab**. There you see two sub tabs: Auth Selection & SAML Profiles.

    ![Screenshot shows the Brightidea site with the Authentication tab selected.](media/brightidea-tutorial/authentication.png)
3. Select **Auth Selection**. By default, it only shows two standard methods: Brightidea Login & Registration. When an SSO method added, it will show up in the list.

    ![Screenshot shows the Brightidea Authentication tab with Auth Selection selected.](media/brightidea-tutorial/selection.png)
4. Select **SAML Profiles** and perform the following steps:

    ![Screenshot shows the Brightidea Authentication tab with SAML Profiles selected, which provides options to Download Metadata and Add New.](media/brightidea-tutorial/profile.png)

    a. Select the **Download Metadata** and upload at the **Basic SAML Configuration** section.

    b. Select the **Add New** button under the **Identity Provider Setting** and perform the following steps:

    ![Screenshot shows the Brightidea Identity Provider Setting where you enter information.](media/brightidea-tutorial/metadata.png)

    - Enter the **SAML Profile Name**, such as `Microsoft Entra SSO`.
    - For **Upload Metadata**, select choose file and upload the downloaded metadata file.

        Note

        After uploading the metadata file, the remaining fields **Single Sign-on Service, Identity Provider Issuer, Upload Public Key** will populate automatically.
    - In the **Email** textbox, enter the value as `mail`.
    - In the **Screen Name** textbox, enter the value as `givenName`.
    - Select **Save Changes**.

### Create Brightidea test user

In this section, a user called Britta Simon is created in Brightidea. Brightidea supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Brightidea, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to Brightidea Sign on URL where you can initiate the login flow.
- Go to Brightidea Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the Brightidea for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Brightidea tile in the My Apps, if configured in SP mode you would be redirected to the application sign on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Brightidea for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
