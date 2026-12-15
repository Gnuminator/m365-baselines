---
source: https://learn.microsoft.com/entra/identity/saas-apps/capriza-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CXimVCK02CD5iP5XVxsSkSfYd/E="
last_modified: Mon, 07 Dec 2026 10:38:52 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/capriza-tutorial
sha256: 6eee056bbe3ee5fbf06aa914b7604611553d9a87639dba6ec7735ca21a9cd906
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Capriza Platform for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Capriza Platform with Microsoft Entra ID. When you integrate Capriza Platform with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Capriza Platform.
- Enable your users to be automatically signed-in to Capriza Platform with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Capriza Platform single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Capriza Platform supports **SP** initiated SSO.
- Capriza Platform supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Capriza Platform from the gallery

To configure the integration of Capriza Platform into Microsoft Entra ID, you need to add Capriza Platform from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Capriza Platform** in the search box.
4. Select **Capriza Platform** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Capriza Platform

Configure and test Microsoft Entra SSO with Capriza Platform using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Capriza Platform.

To configure and test Microsoft Entra SSO with Capriza Platform, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Capriza Platform SSO**- to configure the single sign-on settings on application side.
    1. **Create Capriza Platform test user** - to have a counterpart of B.Simon in Capriza Platform that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Capriza Platform** application integration page, find the **Manage** section and select **single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following step:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<companyname>.capriza.com/<tenantid>`

    Note

    The value isn't real. Update the value with the actual Sign-On URL. Contact [Capriza Platform Client support team](mailto:support@capriza.com) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificatebase64.png)
7. On the **Set up Capriza Platform** section, copy the appropriate URL(s) as per your requirement.

    ![Screenshot shows to copy appropriate configuration U R L.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Capriza Platform SSO

To configure single sign-on on **Capriza Platform** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [Capriza Platform support team](mailto:support@capriza.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Capriza Platform test user

The objective of this section is to create a user called Britta Simon in Capriza. Capriza supports just-in-time provisioning, which is by default enabled. **Please make sure that your domain name is configured with Capriza for user provisioning. After that only the just-in-time user provisioning will work.**

There's no action item for you in this section. A new user is created during an attempt to access Capriza if it doesn't exist yet.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Capriza Platform Sign-on URL where you can initiate the login flow.
- Go to Capriza Platform Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Capriza Platform tile in the My Apps, this option redirects to Capriza Platform Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
