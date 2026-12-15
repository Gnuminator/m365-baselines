---
source: https://learn.microsoft.com/entra/identity/saas-apps/arcgisenterprise-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bQ4PV+1CvzQUdBppc1hecMfXYRM="
last_modified: Sat, 05 Dec 2026 09:55:03 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/arcgisenterprise-tutorial
sha256: 90291e80bc5b43f79961cbcbb146753239231b97a7f70a681eb305a1885f8471
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure ArcGIS Enterprise for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate ArcGIS Enterprise with Microsoft Entra ID. When you integrate ArcGIS Enterprise with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to ArcGIS Enterprise.
- Enable your users to be automatically signed-in to ArcGIS Enterprise with their Microsoft Entra accounts.
- Manage your accounts in one central location.

ArcGIS Enterprise is available in the following [national cloud deployments](/en-us/graph/deployments).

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

- ArcGIS Enterprise single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- ArcGIS Enterprise supports **SP and IDP** initiated SSO.
- ArcGIS Enterprise supports **Just In Time** user provisioning.

## Add ArcGIS Enterprise from the gallery

To configure the integration of ArcGIS Enterprise into Microsoft Entra ID, you need to add ArcGIS Enterprise from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **ArcGIS Enterprise** in the search box.
4. Select **ArcGIS Enterprise** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for ArcGIS Enterprise

Configure and test Microsoft Entra SSO with ArcGIS Enterprise using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in ArcGIS Enterprise.

To configure and test Microsoft Entra SSO with ArcGIS Enterprise, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure ArcGIS Enterprise SSO**- to configure the single sign-on settings on application side.
    1. **Create ArcGIS Enterprise test user** - to have a counterpart of B.Simon in ArcGIS Enterprise that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **ArcGIS Enterprise** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps, if you wish to configure the application in **IDP** Initiated mode:

    a. In the **Identifier** text box, type a value using the following pattern: `<EXTERNAL_DNS_NAME>.portal`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<EXTERNAL_DNS_NAME>/portal/sharing/rest/oauth2/saml/signin`

    c. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<EXTERNAL_DNS_NAME>/portal/sharing/rest/oauth2/saml/signin`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign-on URL. Contact [ArcGIS Enterprise Client support team](mailto:support@esri.com) to get these values. You gets the Identifier value from **Set Identity Provider section**, which is explained later in this article.
6. On the **Set up Single Sign-On with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure ArcGIS Enterprise SSO

1. In a different web browser window, sign in to your ArcGIS Enterprise company site as an administrator
2. Select **Organization** &gt; **Edit Settings**.

    ![Screenshot shows the ArcGIS Enterprise Organization tab with Edit settings called out.](media/arcgisenterprise-tutorial/configure-1.png)
3. Select **Security** tab.

    ![Screenshot shows the Security tab selected.](media/arcgisenterprise-tutorial/configure-2.png)
4. Scroll down to the **Enterprise Logins via SAML** section and select **SET ENTERPRISE LOGIN**.

    ![Screenshot shows Enterprise Logins via SAML where you can select Set Enterprise Login.](media/arcgisenterprise-tutorial/configure-3.png)
5. On the **Set Identity Provider** section, perform the following steps:

    a. Kindly provide a name like **Microsoft Entra ID Test** in the **Name** textbox.

    b. In the **URL** textbox, paste the **App Federation Metadata Url** value which you copied previously.

    c. Select **Show advanced settings** and copy the **Entity ID** value and paste it into the **Identifier** textbox in the **ArcGIS Enterprise Domain and URLs** section in Azure portal.

    ![Screenshot shows where to get the Entity I D and update identify provider.](media/arcgisenterprise-tutorial/configure-5.png)

    d. Select **UPDATE IDENTITY PROVIDER**.

### Create ArcGIS Enterprise test user

In this section, a user called Britta Simon is created in ArcGIS Enterprise. ArcGIS Enterprise supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in ArcGIS Enterprise, a new one is created after authentication.

Note

If you need to create a user manually, contact [ArcGIS Enterprise support team](mailto:support@esri.com).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to ArcGIS Enterprise Sign on URL where you can initiate the login flow.
- Go to ArcGIS Enterprise Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the ArcGIS Enterprise for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the ArcGIS Enterprise tile in the My Apps, if configured in SP mode you would be redirected to the application sign on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the ArcGIS Enterprise for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
