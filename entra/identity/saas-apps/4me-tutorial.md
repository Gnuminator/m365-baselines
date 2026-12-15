---
source: https://learn.microsoft.com/entra/identity/saas-apps/4me-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3dLoc4MS8Os0dSBgE7XdAV6Cxrk="
last_modified: Sat, 05 Dec 2026 09:54:49 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/4me-tutorial
sha256: e53456a7a8327ae4974620ce663acd4de665d71aa522b897459bacbc4c115cb7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure 4me for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate 4me with Microsoft Entra ID. When you integrate 4me with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to 4me.
- Enable your users to be automatically signed-in to 4me with their Microsoft Entra accounts.
- Manage your accounts in one central location.

4me is available in the following [national cloud deployments](/en-us/graph/deployments).

| Global service | US Government | China operated by 21Vianet |
| --- | --- | --- |
| ✅ | ✅ |  |

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- 4me single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- 4me supports **SP** initiated SSO.
- 4me supports **Just In Time** user provisioning.
- 4me supports [Automated user provisioning](4me-provisioning-tutorial).

## Add 4me from the gallery

To configure the integration of 4me into Microsoft Entra ID, you need to add 4me from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **4me** in the search box.
4. Select **4me** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for 4me

Configure and test Microsoft Entra SSO with 4me using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in 4me.

To configure and test Microsoft Entra SSO with 4me, complete the following building blocks:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure 4me SSO**- to configure the single sign-on settings on application side.
    1. **Create 4me test user** - to have a counterpart of B.Simon in 4me that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **4me** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, enter the values for the following fields:

    a. In the **Sign on URL** text box, type a URL using one of the following patterns:

    | Environment | URL |
    | --- | --- |
    | PRODUCTION | `https://<SUBDOMAIN>.4me.com` |
    | QA | `https://<SUBDOMAIN>.4me.qa` |
    |  |  |

    b. In the **Identifier (Entity ID)** text box, type a URL using one of the following patterns:

    | Environment | URL |
    | --- | --- |
    | PRODUCTION | `https://<SUBDOMAIN>.4me.com` |
    | QA | `https://<SUBDOMAIN>.4me.qa` |
    |  |  |

    Note

    These values aren't real. Update these values with the actual Sign on URL and Identifier. Contact [4me Client support team](mailto:support@4me.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. 4me application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, 4me application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | first\_name | user.givenname |
    | last\_name | user.surname |
8. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Edit SAML Signing Certificate](common/edit-certificate.png)
9. In the **SAML Signing Certificate** section, copy the **THUMBPRINT** and save it on your computer.

    ![Copy Thumbprint value](common/copy-thumbprint.png)
10. On the **Set up 4me** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure 4me SSO

1. In a different web browser window, sign in to 4me as an Administrator.
2. On the top left, select **Settings** logo and on the left side bar select **Single Sign-On**.

    ![4me settings](media/4me-tutorial/settings.png)
3. On the **Single Sign-On** page, perform the following steps:

    ![4me singleasignon](media/4me-tutorial/single-sign-on.png)

    a. Select the **Enabled** option.

    b. In the **Remote logout URL** textbox, paste the value of **Logout URL**, which you copied previously.

    c. Under **SAML** section, in the **SAML SSO URL** textbox, paste the value of **Login URL**, which you copied previously.

    d. In the **Certificate fingerprint** textbox, paste the **THUMBPRINT** value separated by a colon in duplets order (AA:BB:CC:DD:EE:FF:GG:HH:II), which you copied previously.

    e. Select **Save**.

### Create 4me test user

In this section, a user called Britta Simon is created in 4me. 4me supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in 4me, a new one is created after authentication.

Note

If you need to create a user manually, contact [4me support team](mailto:support@4me.com).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to 4me Sign-on URL where you can initiate the login flow.
- Go to 4me Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the 4me tile in the My Apps, this option redirects to 4me Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
