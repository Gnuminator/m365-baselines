---
source: https://learn.microsoft.com/entra/identity/saas-apps/nomadic-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rf21cP7gxFYYfSMCnrmzIkOTZ8Y="
last_modified: Mon, 07 Dec 2026 10:40:51 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/nomadic-tutorial
sha256: 36abadc28fc2e86f756f584ff9509484ea030753b49e8fe1af864dc8d381be5c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Nomadic for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Nomadic with Microsoft Entra ID. Integrating Nomadic with Microsoft Entra ID provides you with the following benefits:

- You can control in Microsoft Entra ID who has access to Nomadic.
- You can enable your users to be automatically signed-in to Nomadic (Single Sign-On) with their Microsoft Entra accounts.
- You can manage your accounts in one central location.

If you want to know more details about SaaS app integration with Microsoft Entra ID, see [What is application access and single sign-on with Microsoft Entra ID](../enterprise-apps/what-is-single-sign-on). If you don't have an Azure subscription, [create a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before you begin.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Nomadic single sign-on enabled subscription

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Nomadic supports **SP** initiated SSO

## Adding Nomadic from the gallery

To configure the integration of Nomadic into Microsoft Entra ID, you need to add Nomadic from the gallery to your list of managed SaaS apps.

**To add Nomadic from the gallery, perform the following steps:**

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the search box, type **Nomadic**, select **Nomadic** from result panel then select **Add** button to add the application.

    ![Nomadic in the results list](common/search-new-app.png)

## Configure and test Microsoft Entra single sign-on

In this section, you configure and test Microsoft Entra single sign-on with Nomadic based on a test user called **Britta Simon**. For single sign-on to work, a link relationship between a Microsoft Entra user and the related user in Nomadic needs to be established.

To configure and test Microsoft Entra single sign-on with Nomadic, you need to complete the following building blocks:

1. **Configure Microsoft Entra Single Sign-On** - to enable your users to use this feature.
2. **Configure Nomadic Single Sign-On** - to configure the Single Sign-On settings on application side.
3. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with Britta Simon.
4. **Assign the Microsoft Entra test user** - to enable Britta Simon to use Microsoft Entra single sign-on.
5. **Create Nomadic test user** - to have a counterpart of Britta Simon in Nomadic that's linked to the Microsoft Entra representation of user.
6. **Test single sign-on** - to verify whether the configuration works.

### Configure Microsoft Entra single sign-on

In this section, you enable Microsoft Entra single sign-on.

To configure Microsoft Entra single sign-on with Nomadic, perform the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Nomadic** application integration page, select **Single sign-on**.

    ![Configure single sign-on link](common/select-sso.png)
3. On the **Select a Single sign-on method** dialog, select **SAML/WS-Fed** mode to enable single sign-on.

    ![Single sign-on select mode](common/select-saml-option.png)
4. On the **Set up Single Sign-On with SAML** page, select **Edit** icon to open **Basic SAML Configuration** dialog.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    ![Nomadic Domain and URLs single sign-on information](common/sp-identifier.png)

    a. In the **Sign on URL** text box, type a URL using the following pattern: `https://<company name>.nomadic.fm/signin`

    b. In the **Identifier (Entity ID)** text box, type a URL using the following pattern:

    ```http
    https://<company name>.nomadic.fm/auth/saml2/sp
    https://<company name>.staging.nomadic.fm/auth/saml2/sp
    ```

    Note

    These values aren't real. Update these values with the actual Sign on URL and Identifier. Contact [Nomadic Client support team](mailto:help@nomadic.fm) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Federation Metadata XML** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)
7. On the **Set up Nomadic** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

    a. Login URL

    b. Microsoft Entra Identifier

    c. Logout URL

### Configure Nomadic Single Sign-On

To configure single sign-on on **Nomadic** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [Nomadic support team](mailto:help@nomadic.fm). They set this setting to have the SAML SSO connection set properly on both sides.

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

### Create Nomadic test user

In this section, you create a user called Britta Simon in Nomadic. Work with [Nomadic support team](mailto:help@nomadic.fm) to add the users in the Nomadic platform. Users must be created and activated before you use single sign-on.

### Test single sign-on

In this section, you test your Microsoft Entra single sign-on configuration using the Access Panel.

When you select the Nomadic tile in the Access Panel, you should be automatically signed in to the Nomadic for which you set up SSO. For more information about the Access Panel, see [Introduction to the Access Panel](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
