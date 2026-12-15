---
source: https://learn.microsoft.com/entra/identity/saas-apps/appneta-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qI+KftVN0BYXH9bXZMMgLEUdLAM="
last_modified: Sat, 05 Dec 2026 09:55:02 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/appneta-tutorial
sha256: 4308e68797579c84f6a2b9951f07707944e1c1b284da029013c412c3c7c2d142
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure AppNeta Performance Manager for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate AppNeta Performance Manager with Microsoft Entra ID. When you integrate AppNeta Performance Manager with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to AppNeta Performance Manager.
- Enable your users to be automatically signed-in to AppNeta Performance Manager with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- AppNeta Performance Manager single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- AppNeta Performance Manager supports **SP** initiated SSO.
- AppNeta Performance Manager supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Adding AppNeta Performance Manager from the gallery

To configure the integration of AppNeta Performance Manager into Microsoft Entra ID, you need to add AppNeta Performance Manager from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **AppNeta Performance Manager** in the search box.
4. Select **AppNeta Performance Manager** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for AppNeta Performance Manager

Configure and test Microsoft Entra SSO with AppNeta Performance Manager using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in AppNeta Performance Manager.

To configure and test Microsoft Entra SSO with AppNeta Performance Manager, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure AppNeta Performance Manager SSO**- to configure the single sign-on settings on application side.
    1. **Create AppNeta Performance Manager test user** - to have a counterpart of B.Simon in AppNeta Performance Manager that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **AppNeta Performance Manager** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](media/appneta-tutorial/edit-urls.png)
5. On the **Basic SAML Configuration** section, enter the values for the following fields:

    a. In the **Sign on URL** text box, type a URL using the following pattern: `https://<subdomain>.pm.appneta.com`

    b. In the Reply URL (Assertion Consumer Service URL) field, enter: `https://access.broadcom.com/default/saml/v1/sp/acs`

    Note

    The Sign-on URL value above is an example. Update this value with the actual Sign-On URL. Contact [AppNeta Performance Manager customer support team](mailto:support@appneta.com) to get this value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. AppNeta Performance Manager application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes:

    ![Screenshot that shows the default attributes for a SAML token.](media/appneta-tutorial/edit-attribute.png)
7. In addition to above, AppNeta Performance Manager application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirement.

    | Name | Source Attribute |
    | --- | --- |
    | FirstName | user.givenname |
    | LastName | user.surname |
    | Email | user.userprincipalname |
    | Groups | user.assignedroles |
8. In order to properly pass along your "Groups" SAML assertions, you need to configure App roles and set the value to match the role mappings that are set within AppNeta Performance Manager. Under **Entra ID** &gt; **App registrations**, select **AppNeta Performance Manager**.

    ![Screenshot that shows the App Registrations with Appneta Performance Manager at the bottom.](media/appneta-tutorial/app-registrations.png)
9. Select **App roles** in the left pane. The following screen appears:

    ![Screenshot that shows the App Roles with Appneta Performance Manager at the bottom.](media/appneta-tutorial/app-roles.png)
10. Select **Create App role**.
11. On the **Create app role** screen, follow these steps:

    1. In the **Display name** field, enter a name for the role.
    2. In the **Allowed member types** field, select **Users/Groups**.
    3. In the **Value** field, enter the value of the security group set in your AppNeta Performance Manager role mappings.
    4. In the **Description** field, enter a description for the role.
    5. Select **Apply**.

    ![Screenshot of the Create App Role dialog with the fields filled out as described.](media/appneta-tutorial/create-app-role.png)
12. After creating the roles, you need to map them to your users/groups. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Appneta Performance Manger** &gt; **Users and groups**.
13. Select a user/group and then assign your desired App role (created in the previous step).
14. Once you have mapped the App roles, browse to **Entra ID** &gt; **Enterprise apps** &gt; **Appneta Performance Manager** &gt; **Single sign-on**.
15. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure AppNeta Performance Manager SSO

To configure single sign-on on **AppNeta Performance Manager** side, you need to send the downloaded **Federation Metadata XML** to [AppNeta Performance Manager support team](mailto:support@appneta.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create AppNeta Performance Manager test user

In this section, a user called B.Simon is created in AppNeta Performance Manager. AppNeta Performance Manager supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in AppNeta Performance Manager, a new one is created after authentication.

Note

If you need to create a user manually, contact [AppNeta Performance Manager support team](mailto:support@appneta.com).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- In the Azure portal, select **Test this application**. this option redirects to AppNeta Performance Manager Sign-on URL, where you can initiate the login flow.
- Go to AppNeta Performance Manager Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the AppNeta Performance Manager tile in the My Apps portal, this option redirects to AppNeta Performance Manager Sign-on URL. For more information about the My Apps portal, see [Introduction to My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
