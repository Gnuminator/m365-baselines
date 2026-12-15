---
source: https://learn.microsoft.com/entra/identity/saas-apps/cybozu-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nxdSI2t66GlG6Idkuf5NAB74dJY="
last_modified: Mon, 07 Dec 2026 10:39:15 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/cybozu-tutorial
sha256: e5c6867b237857e2a8a484eff2b65508b1d6bdeb8c79a4cc035c44303e31c534
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Cybozu(cybozu.com) for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Cybozu(cybozu.com) with Microsoft Entra ID. Cybozu.com(kintone, Cybozu Office, Garoon, Mailwise) is the cloud service provided by Cybozu, Inc. The integration with Microsoft Entra ID enables SSO. When you integrate Cybozu(cybozu.com) with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Cybozu(cybozu.com).
- Enable your users to be automatically signed-in to Cybozu(cybozu.com) with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Cybozu(cybozu.com) in a test environment. Cybozu(cybozu.com) supports only **SP** initiated single sign-on. Cybozu also supports [Automated user provisioning](cybozu-provisioning-tutorial).

## Prerequisites

To integrate Microsoft Entra ID with Cybozu(cybozu.com), you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Cybozu(cybozu.com) single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Cybozu(cybozu.com) application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Cybozu(cybozu.com) from the Microsoft Entra gallery

Add Cybozu(cybozu.com) from the Microsoft Entra application gallery to configure single sign-on with Cybozu(cybozu.com). For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Cybozu(cybozu.com)** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier URL** text box, type a URL using the following pattern: `https://<CustomerName>.cybozu.com`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<CustomerName>.cybozu.com/saml/acs`

    c. In the **Sign-on URL** text box, type the URL: `https://CustomerName.cybozu.com/`

    Note

    The Identifier and Reply URL values aren't real. Update these values with the actual Identifier and Reply URL. Contact [Cybozu(cybozu.com) Client support team](mailto:se@cybozu.co.jp) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificatebase64.png)
7. On the **Set up Cybozu(cybozu.com)** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows how to copy configuration URL.](common/copy-configuration-urls.png)

## Configure Cybozu(cybozu.com) SSO

To configure single sign-on on **Cybozu(cybozu.com)** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [Cybozu(cybozu.com) support team](mailto:se@cybozu.co.jp). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Cybozu(cybozu.com) test user

In this section, you create a user called Britta Simon in Cybozu(cybozu.com). Work with [Cybozu(cybozu.com) support team](mailto:se@cybozu.co.jp) to add the users in the Cybozu(cybozu.com) platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Cybozu(cybozu.com) Sign-on URL where you can initiate the login flow.
- Go to Cybozu(cybozu.com) Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Cybozu(cybozu.com) tile in the My Apps, this option redirects to Cybozu(cybozu.com) Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
