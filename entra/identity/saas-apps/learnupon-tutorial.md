---
source: https://learn.microsoft.com/entra/identity/saas-apps/learnupon-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tMbLiPcyfQiYRTZwD/iSTU2UHvU="
last_modified: Sat, 05 Dec 2026 09:56:56 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/learnupon-tutorial
sha256: 17858a04c2339f07c6bf15a554159b9f4436fb09109d8c0daf1a3c4d3655e55e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure LearnUpon for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate LearnUpon with Microsoft Entra ID. When you integrate LearnUpon with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to LearnUpon.
- Enable your users to be automatically signed-in to LearnUpon with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- LearnUpon single sign-on enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- LearnUpon supports **IDP** initiated SSO.
- LearnUpon supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add LearnUpon from the gallery

To configure the integration of LearnUpon into Microsoft Entra ID, you need to add LearnUpon from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **LearnUpon** in the search box.
4. Select **LearnUpon** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for LearnUpon

Configure and test Microsoft Entra SSO with LearnUpon using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in LearnUpon.

To configure and test Microsoft Entra SSO with LearnUpon, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure LearnUpon SSO**- to configure the single sign-on settings on application side.
    1. **Create LearnUpon test user** - to have a counterpart of B.Simon in LearnUpon that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **LearnUpon** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    In the **Reply URL** text box, type a URL using the following pattern: `https://<companyname>.learnupon.com/saml/consumer`

    Note

    The value isn't real. Update the value with the actual Reply URL. Contact [LearnUpon Client support team](https://www.learnupon.com/contact/) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, locate the **THUMBPRINT** - This are added to your LearnUpon SAML Settings.

    ![The Certificate download link](common/certificateraw.png)
7. On the **Set up LearnUpon** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure LearnUpon SSO

1. Open another browser instance and sign in into LearnUpon with an administrator account.
2. Select the **settings** tab.

    ![Screenshot shows the settings tab.](media/learnupon-tutorial/settings.png)
3. Select **Single Sign On - SAML**, and then select **General Settings** to configure SAML settings.

    ![Screenshot shows Single Sign On - SAML selected with General Settings selected.](media/learnupon-tutorial/general-settings.png)
4. In the **General Settings** section, perform the following steps:

    ![Screenshot shows the General Settings section where you can enter the values described.](media/learnupon-tutorial/values.png)

    a. Select **Enabled**.

    b. Select **Version** as **2.0**.

    c. Select **Skip conditions** as **No**.

    d. In the **SAML Token Post param name** textbox, type the name of request post parameter to the SAML consumer URL indicated above that contains the SAML Assertion to be verified and authenticated - for example **SAMLResponse**.

    e. In the **Name Identifier Format** textbox, type the value that indicates where in your SAML Assertion the users identifier (Email address) resides - for example `urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress`.

    f. In the **Identify Provider Location** textbox, type the value that indicates where the users are sent to if they select your uploaded icon from your Azure portal login screen.

    g. In the **Sign out URL** textbox, paste the **Logout URL** value, which you copied previously.

    h. Select **Manage finger prints**, and then upload the finger print of your downloaded certificate.
5. Select **User Settings**, and then perform the following steps:

    ![Screenshot shows the User Settings section where you can enter the values described.](media/learnupon-tutorial/user-settings.png)

    a. In the **First Name Identifier Format** textbox, type the value that tells us where in your SAML Assertion the users firstname resides - for example: `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname`.

    b. In the **Last Name Identifier Format** textbox, type the value that tells us where in your SAML Assertion the users lastname resides - for example: `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname`.

### Create LearnUpon test user

In this section, a user called Britta Simon is created in LearnUpon. LearnUpon supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in LearnUpon, a new one is created after authentication. If you need to create a user manually, you need to contact [LearnUpon support team](https://www.learnupon.com/contact/).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the LearnUpon for which you set up the SSO.
- You can use Microsoft My Apps. When you select the LearnUpon tile in the My Apps, you should be automatically signed in to the LearnUpon for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
