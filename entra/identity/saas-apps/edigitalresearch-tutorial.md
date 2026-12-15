---
source: https://learn.microsoft.com/entra/identity/saas-apps/edigitalresearch-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZJJ/iPNi+MmE8+fy0NEtRtimoSE="
last_modified: Mon, 07 Dec 2026 10:39:27 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/edigitalresearch-tutorial
sha256: c81b8b59badc6bf0f3d6c3700e395696ddf972b3bc265e355b17d55efb97a60c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure eDigitalResearch for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate eDigitalResearch with Microsoft Entra ID. Integrating eDigitalResearch with Microsoft Entra ID provides you with the following benefits:

- You can control in Microsoft Entra ID who has access to eDigitalResearch.
- You can enable your users to be automatically signed-in to eDigitalResearch (Single Sign-On) with their Microsoft Entra accounts.
- You can manage your accounts in one central location.

If you want to know more details about SaaS app integration with Microsoft Entra ID, see [What is application access and single sign-on with Microsoft Entra ID](../enterprise-apps/what-is-single-sign-on). If you don't have an Azure subscription, [create a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before you begin.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- eDigitalResearch single sign-on enabled subscription

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- eDigitalResearch supports **IDP** initiated SSO

## Adding eDigitalResearch from the gallery

To configure the integration of eDigitalResearch into Microsoft Entra ID, you need to add eDigitalResearch from the gallery to your list of managed SaaS apps.

**To add eDigitalResearch from the gallery, perform the following steps:**

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the search box, type **eDigitalResearch**, select **eDigitalResearch** from result panel then select **Add** button to add the application.

    ![eDigitalResearch in the results list](common/search-new-app.png)

## Configure and test Microsoft Entra single sign-on

In this section, you configure and test Microsoft Entra single sign-on with eDigitalResearch based on a test user called **Britta Simon**. For single sign-on to work, a link relationship between a Microsoft Entra user and the related user in eDigitalResearch needs to be established.

To configure and test Microsoft Entra single sign-on with eDigitalResearch, you need to complete the following building blocks:

1. **Configure Microsoft Entra Single Sign-On** - to enable your users to use this feature.
2. **Configure eDigitalResearch Single Sign-On** - to configure the Single Sign-On settings on application side.
3. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with Britta Simon.
4. **Assign the Microsoft Entra test user** - to enable Britta Simon to use Microsoft Entra single sign-on.
5. **Create eDigitalResearch test user** - to have a counterpart of Britta Simon in eDigitalResearch that's linked to the Microsoft Entra representation of user.
6. **Test single sign-on** - to verify whether the configuration works.

### Configure Microsoft Entra single sign-on

In this section, you enable Microsoft Entra single sign-on.

To configure Microsoft Entra single sign-on with eDigitalResearch, perform the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **eDigitalResearch** application integration page, select **Single sign-on**.

    ![Configure single sign-on link](common/select-sso.png)
3. On the **Select a Single sign-on method** dialog, select **SAML/WS-Fed** mode to enable single sign-on.

    ![Single sign-on select mode](common/select-saml-option.png)
4. On the **Set up Single Sign-On with SAML** page, select **Edit** icon to open **Basic SAML Configuration** dialog.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Set up Single Sign-On with SAML** page, perform the following steps:

    ![eDigitalResearch Domain and URLs single sign-on information](common/idp-intiated.png)

    a. In the **Identifier** text box, type a URL using the following pattern: `https://<company-name>.edigitalresearch.com`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<company-name>.edigitalresearch.com/login/consume`

    Note

    These values aren't real. Update these values with the actual Identifier and Reply URL. Contact [eDigitalResearch Client support team](https://www.maruedr.com/contact) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. On the **Set up eDigitalResearch** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

    a. Login URL

    b. Microsoft Entra Identifier

    c. Logout URL

### Configure eDigitalResearch Single Sign-On

To configure single sign-on on **eDigitalResearch** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [eDigitalResearch support team](https://www.maruedr.com/contact). They set this setting to have the SAML SSO connection set properly on both sides.

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

### Create eDigitalResearch test user

In this section, you create a user called Britta Simon in eDigitalResearch. Work with [eDigitalResearch support team](https://www.maruedr.com/contact) to add the users in the eDigitalResearch platform. Users must be created and activated before you use single sign-on.

Note

The Microsoft Entra account holder receives an email and follows a link to confirm their account before it becomes active.

### Test single sign-on

In this section, you test your Microsoft Entra single sign-on configuration using the Access Panel.

When you select the eDigitalResearch tile in the Access Panel, you should be automatically signed in to the eDigitalResearch for which you set up SSO. For more information about the Access Panel, see [Introduction to the Access Panel](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
