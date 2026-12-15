---
source: https://learn.microsoft.com/entra/identity/saas-apps/civic-platform-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X1Dlg3qvvvOw20bWkgfE3etI/D4="
last_modified: Sat, 05 Dec 2026 09:55:31 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/civic-platform-tutorial
sha256: 68e4f2d52361a04355b1aaf8c6550691f99b192bad6e5773630eb0acd107206b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Civic Platform for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Civic Platform with Microsoft Entra ID. When you integrate Civic Platform with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Civic Platform.
- Enable your users to be automatically signed-in to Civic Platform with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Civic Platform single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Civic Platform supports **SP** initiated SSO.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Civic Platform from the gallery

To configure the integration of Civic Platform into Microsoft Entra ID, you need to add Civic Platform from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Civic Platform** in the search box.
4. Select **Civic Platform** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Civic Platform

Configure and test Microsoft Entra SSO with Civic Platform using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Civic Platform.

To configure and test Microsoft Entra SSO with Civic Platform, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Civic Platform SSO**- to configure the single sign-on settings on application side.
    1. **Create Civic Platform test user** - to have a counterpart of B.Simon in Civic Platform that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Civic Platform** application integration page, find the **Manage** section and select **Single sign-on**.
3. On the **Select a Single sign-on method** page, select **SAML**.
4. On the **Set up Single Sign-On with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type the value: `civicplatform.accela.com`

    b. In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.accela.com`

    Note

    The Sign on URL value isn't real. Update this value with the actual Sign on URL. Contact [Civic Platform Client support team](mailto:skale@accela.com) to get this value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up Single Sign-On with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows SAML Signing Certificate page where you can copy App Federation Metadata U r l.](common/copy-metadataurl.png)
7. Navigate to **Entra ID** &gt; **App registrations**, select your application.
8. Copy the **Directory (tenant) ID** and store it into Notepad.

    ![Copy the directory (tenant ID) and store it in your app code](media/civic-platform-tutorial/directory.png)
9. Copy the **Application ID** and store it into Notepad.

    ![Copy the application (client) ID](media/civic-platform-tutorial/application.png)
10. Navigate to **Entra ID** &gt; **App registrations**, select your application. Select **Certificates & secrets**.
11. Select **Client secrets -&gt; New client secret**.
12. Provide a description of the secret, and a duration. When done, select **Add**.

    Note

    After saving the client secret, the value of the client secret is displayed. Copy this value because you aren't able to retrieve the key later.

    ![Copy the secret value because you can't retrieve this later](media/civic-platform-tutorial/secret-key.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Civic Platform SSO

1. Open a new web browser window and sign into your Atlassian Cloud company site as an administrator.
2. Select **Standard Choices**.

    ![Screenshot shows Atlassian Cloud site with Standard Choices called out under Administrator Tools.](media/civic-platform-tutorial/standard-choices.png)
3. Create a standard choice **ssoconfig**.
4. Search for **ssoconfig** and submit.

    ![Screenshot shows Standard Choices Search with the name s s o config entered.](media/civic-platform-tutorial/item.png)
5. Expand SSOCONFIG by selecting red dot.

    ![Screenshot shows Standard Choices Browse with S S O CONFIG available.](media/civic-platform-tutorial/details.png)
6. Provide SSO related configuration information in the following step:

    ![Screenshot shows Standard Choices Item Edit for S S O CONFIG.](media/civic-platform-tutorial/values.png)

    1. In the **applicationid** field, enter the **Application ID** value, which you copied previously.
    2. In the **clientSecret** field, enter the **Secret** value, which you copied previously.
    3. In the **directoryId** field, enter the **Directory (tenant) ID** value, which you copied previously.
    4. Enter the idpName. Ex:- `Azure`.

### Create Civic Platform test user

In this section, you create a user called B.Simon in Civic Platform. Work with Civic Platform support team to add the users in the [Civic Platform Client support team](mailto:skale@accela.com). Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Civic Platform Sign-on URL where you can initiate the login flow.
- Go to Civic Platform Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Civic Platform tile in the My Apps, this option redirects to Civic Platform Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
