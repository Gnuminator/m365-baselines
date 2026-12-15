---
source: https://learn.microsoft.com/entra/identity/saas-apps/swit-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZWrtghmD2pJ86kUEvfKnTqtN+14="
last_modified: Sat, 05 Dec 2026 09:58:20 GMT
learn_updated_at: 2026-06-19T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/swit-tutorial
sha256: c03db3a58e8375895fa11c4d296ac2cf19f041a5e8a0655412e6700731ffa660
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Swit for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Swit with Microsoft Entra ID. When you integrate Swit with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Swit.
- Enable your users to be automatically signed-in to Swit with their Microsoft Entra accounts.
- Manage your accounts in one central location.

Swit is available in the following [national cloud deployments](/en-us/graph/deployments).

| Global service | US Government | China operated by 21Vianet |
| --- | --- | --- |
| ✅ | ✅ |  |

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Swit single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Swit supports **SP** initiated SSO.

## Add Swit from the gallery

To configure the integration of Swit into Microsoft Entra ID, you need to add Swit from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Swit** in the search box.
4. Select **Swit** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Swit

Configure and test Microsoft Entra SSO with Swit using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Swit.

To configure and test Microsoft Entra SSO with Swit, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Swit SSO**- to configure the single sign-on settings on application side.
    1. **Create Swit test user** - to have a counterpart of B.Simon in Swit that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Swit** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using the following pattern: `https://<OrgName>.swit.io`

    b. In the **Reply URL** textbox, type the URL: `https://saml.swit.io/saml/acs`

    c. In the **Sign on URL** textbox, type a URL using the following pattern: `https://swit.io/auth/login?subdomain=<OrgName>`

    Note

    These values aren't real. Update the values with the actual Identifier and Sign on URL. Contact [Swit support team](mailto:help@swit.io) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Swit application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)

    Note

    From the above list of default attributes, please replace givenname with **firstname**, surname with **lastname**, name with **username** and delete **emailaddress** claim as per requirements of the Swit application.
7. Below are the optional claims, which can be mapped to the user and passed back in the SAML response based on your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | language | user.preferredlanguage |
    | tel | user.telephonenumber |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
9. On the **Set up Swit** section, copy the appropriate URLs based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Swit SSO

1. Log in to your Swit company site as an administrator.
2. Go to **Admin console** in the bottom-left corner of the Administration page, then select **SAML configuration**.
3. In the **SAML configuration** page, perform the following steps:

    ![Screenshot shows the SSO Configuration.](media/swit-tutorial/certificate.png)

    a. Select **Enable single sign-on with SAML** button.

    b. In the **SAML 2.0 Endpoint (HTTP)** textbox, paste the **Login URL** value, which you copied previously.

    c. In the **Identity Provider Issuer (Entity ID)** textbox, paste the **Microsoft Entra Identifier** value, which you copied previously.

    d. Open the downloaded **Certificate (Base64)** into Notepad and paste the content into the **Public Certificate** textbox.

    e. Select **Allowed sign-in methods** from the dropdown.

    f. Select **Save**.

### Create Swit test user

1. In a different web browser window, log in to your Swit company site as an administrator.
2. Go to **Admin console** &gt; **Members&teams** and select **Invitations**.
3. In the **Invitations** page, perform the following steps:

    ![Screenshot shows the SSO members.](media/swit-tutorial/user.png)

    a. In the **Invite people by email** textbox, type a valid email address.

    b. Select **Roles** from the dropdown menu.

    c. Select **Primary team** from the dropdown menu.

    d. Select **Send Invitation**.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Swit Sign-on URL where you can initiate the login flow.
- Go to Swit Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Swit tile in the My Apps, this option redirects to Swit Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
