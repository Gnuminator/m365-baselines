---
source: https://learn.microsoft.com/entra/identity/saas-apps/linkedin-talent-solutions-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GLdDt0IZIP9ZwoRgcOWfgvG7Vpk="
last_modified: Sat, 05 Dec 2026 09:56:58 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/linkedin-talent-solutions-tutorial
sha256: a877ce6b4bc8b9e1ed34a6ba35d1cf608d84667196b48a40d9d82b49ccd4f055
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure LinkedIn Talent Solutions for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate LinkedIn Talent Solutions with Microsoft Entra ID. When you integrate LinkedIn Talent Solutions with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to LinkedIn Talent Solutions.
- Enable your users to be automatically signed-in to LinkedIn Talent Solutions with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Access to Account Center in your LinkedIn Talent Solutions dashboard

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- LinkedIn Talent Solutions supports **SP and IDP** initiated SSO
- LinkedIn Talent Solutions supports **Just In Time** user provisioning

## Adding LinkedIn Talent Solutions from the gallery

To configure the integration of LinkedIn Talent Solutions into Microsoft Entra ID, you need to add LinkedIn Talent Solutions from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **LinkedIn Talent Solutions** in the search box.
4. Select **LinkedIn Talent Solutions** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for LinkedIn Talent Solutions

Configure and test Microsoft Entra SSO with LinkedIn Talent Solutions using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in LinkedIn Talent Solutions.

To configure and test Microsoft Entra SSO with LinkedIn Talent Solutions, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure LinkedIn Talent Solutions SSO**- to configure the single sign-on settings on application side.
    1. **Create LinkedIn Talent Solutions test user** - to have a counterpart of B.Simon in LinkedIn Talent Solutions that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **LinkedIn Talent Solutions** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the edit/pen icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, if you have **Service Provider metadata file**, perform the following steps:

    a. Select **Upload metadata file**.

    ![image1](common/upload-metadata.png)

    b. Select **folder logo** to select the metadata file and select **Upload**.

    ![image2](common/browse-upload-metadata.png)

    c. Once the metadata file is successfully uploaded, the **Identifier** and **Reply URL** values get auto populated in Basic SAML Configuration section:

    ![image3](common/idp-intiated.png)

    Note

    If the **Identifier** and **Reply URL** values aren't getting auto populated, then fill in the values manually according to your requirement.
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type the URL: `https://www.linkedin.com/talent/`
7. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)
8. On the **Set up LinkedIn Talent Solutions** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure LinkedIn Talent Solutions SSO

1. Sign into LinkedIn Talent Solutions website as an administrator.
2. Navigate to **Account Center**.
3. Select **Settings** tab from the navigation bar.

    ![settings page](media/linkedin-talent-solutions-tutorial/settings.png)
4. Expand the **Single Sign-On (SSO)** section.
5. Select **Download** button to download the **metadata file** or select **or select here to load and copy individual fields from the form** link to reveal the configuration data.

    ![configuration data](media/linkedin-talent-solutions-tutorial/sso-settings.png)
6. Perform the following steps to copy the individual fields from the form.

    ![configuration with input data](media/linkedin-talent-solutions-tutorial/configuration.png)

    a. Copy **Entity ID** value, paste this value into the **Microsoft Entra Identifier** text box in the **Basic SAML Configuration** section.

    b. Copy **ACS URL** value, paste this value into the **Reply URL** text box in the **Basic SAML Configuration** section.

    c. Copy the content of the **SP X.509 Certificate(signing)** textbox into the notepad and save it in your computer.
7. Select **Upload XML file** to upload the **Federation Metadata XML** file which you copied previously.

### Create LinkedIn Talent Solutions test user

In this section, a user called Britta Simon is created in LinkedIn Talent Solutions. LinkedIn Talent Solutions supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in LinkedIn Talent Solutions, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to LinkedIn Talent Solutions Sign on URL where you can initiate the login flow.
- Go to LinkedIn Talent Solutions Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the LinkedIn Talent Solutions for which you set up the SSO

You can also use Microsoft My Apps to test the application in any mode. When you select the LinkedIn Talent Solutions tile in the My Apps, if configured in SP mode you would be redirected to the application sign on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the LinkedIn Talent Solutions for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
