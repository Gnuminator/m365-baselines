---
source: https://learn.microsoft.com/entra/identity/saas-apps/ezofficeinventory-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wNiSg+Jz0SI4aRlJGNuCPkY/A4Y="
last_modified: Sat, 05 Dec 2026 09:56:06 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/ezofficeinventory-tutorial
sha256: 9f533b44a73b585017952b69eb8eee6b5f213b38dc4ca53f7819cb2ec0de3c32
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure EZOfficeInventory for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate EZOfficeInventory with Microsoft Entra ID. When you integrate EZOfficeInventory with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to EZOfficeInventory.
- Enable your users to be automatically signed-in to EZOfficeInventory with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- EZOfficeInventory single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- EZOfficeInventory supports **SP** initiated SSO.
- EZOfficeInventory supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add EZOfficeInventory from the gallery

To configure the integration of EZOfficeInventory into Microsoft Entra ID, you need to add EZOfficeInventory from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **EZOfficeInventory** in the search box.
4. Select **EZOfficeInventory** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for EZOfficeInventory

Configure and test Microsoft Entra SSO with EZOfficeInventory using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in EZOfficeInventory.

To configure and test Microsoft Entra SSO with EZOfficeInventory, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure EZOfficeInventory SSO**- to configure the single sign-on settings on application side.
    1. **Create EZOfficeInventory test user** - to have a counterpart of B.Simon in EZOfficeInventory that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **EZOfficeInventory** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, enter the values for the following fields:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.ezofficeinventory.com/users/sign_in`

    Note

    The value isn't real. Update the value with the actual Sign-On URL. Contact [EZOfficeInventory Client support team](mailto:support@ezofficeinventory.com) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. EZOfficeInventory application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, EZOfficeInventory application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirement.

    | Name | Source Attribute |
    | --- | --- |
    | first\_name | user.givenname |
    | last\_name | user.surname |
    | email | user.mail |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
9. On the **Set up EZOfficeInventory** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure EZOfficeInventory SSO

1. In a different web browser window, sign in to your EZOfficeInventory company site as an administrator
2. On the top-right corner of the page, select **Profile** and then navigate to **Settings** &gt; **Add Ons**.

    ![Screenshot that shows the &quot;Settings&quot; page with the &quot;Add Ons&quot; action selected.](media/ezofficeinventory-tutorial/settings.png)
3. Scroll down up to the **SAML Integration** section, perform the following steps:

    ![EZOfficeInventory configuration](media/ezofficeinventory-tutorial/integration.png)

    a. Check the **Enabled** option.

    b. In the **Identity Provider URL** text box, Paste the **Login URL** value, which you copied previously.

    c. Open the Base64 encoded certificate in notepad, copy its content and paste it into the **Identity Provider Certificate** text box.

    d. In **Login Button Text** text box, enter the text of login button.

    e. In **First Name** text box, enter **first\_name**.

    f. In **Last Name** text box, enter **last\_name**.

    g. In **Email** text box, enter **email**.

    h. Select your role as per your requirement from the **EZOfficeInventory Role By default** option.

    i. Select **Update**.

### Create EZOfficeInventory test user

In this section, a user called Britta Simon is created in EZOfficeInventory. EZOfficeInventory supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in EZOfficeInventory, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to EZOfficeInventory Sign-on URL where you can initiate the login flow.
- Go to EZOfficeInventory Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the EZOfficeInventory tile in the My Apps, this option redirects to EZOfficeInventory Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
