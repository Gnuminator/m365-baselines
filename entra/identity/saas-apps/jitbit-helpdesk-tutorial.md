---
source: https://learn.microsoft.com/entra/identity/saas-apps/jitbit-helpdesk-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QzmT5ybo4WP4wLQ8VGkwosU+vnw="
last_modified: Sat, 05 Dec 2026 09:56:44 GMT
learn_updated_at: 2026-06-17T12:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/jitbit-helpdesk-tutorial
sha256: beb422c9a8bb1077c1b627ca5fe5352ed59f7cb42af80f72861b216316fb6033
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Jitbit Helpdesk for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Jitbit Helpdesk with Microsoft Entra ID. When you integrate Jitbit Helpdesk with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Jitbit Helpdesk.
- Enable your users to be automatically signed-in to Jitbit Helpdesk with their Microsoft Entra accounts.
- Manage your accounts in one central location.

Jitbit Helpdesk is available in the following [national cloud deployments](/en-us/graph/deployments).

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

- Jitbit Helpdesk single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Jitbit Helpdesk supports **SP** initiated SSO.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Jitbit Helpdesk from the gallery

To configure the integration of Jitbit Helpdesk into Microsoft Entra ID, you need to add Jitbit Helpdesk from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Jitbit Helpdesk** in the search box.
4. Select **Jitbit Helpdesk** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Jitbit Helpdesk

Configure and test Microsoft Entra SSO with Jitbit Helpdesk using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Jitbit Helpdesk.

To configure and test Microsoft Entra SSO with Jitbit Helpdesk, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Jitbit Helpdesk SSO**- to configure the single sign-on settings on application side.
    1. **Create Jitbit Helpdesk test user** - to have a counterpart of B.Simon in Jitbit Helpdesk that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Jitbit Helpdesk** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Sign on URL** text box, type one of the URLs using the patterns:

    - `https://<hostname>/helpdesk/User/Login`
    - `https://<tenant-name>.Jitbit.com`

    Note

    This value isn't real. Update this value with the actual Sign-On URL. Contact [Jitbit Helpdesk Client support team](https://www.jitbit.com/support/) to get this value.

    b. In the **Identifier (Entity ID)** text box, type the URL: `https://www.jitbit.com/web-helpdesk/`
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. In the **Set up Jitbit Helpdesk** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Jitbit Helpdesk SSO

1. In a different web browser window, sign in to your Jitbit Helpdesk company site as an administrator.
2. In the toolbar on the top, select **Administration**.

    ![Administration](media/jitbit-helpdesk-tutorial/settings.png)
3. Select **General settings**.

    ![Screenshot shows the General Settings link.](media/jitbit-helpdesk-tutorial/general.png)
4. In the **Authentication settings** configuration section, perform the following steps:

    ![Authentication settings](media/jitbit-helpdesk-tutorial/authentication.png)

    a. Select **Enable SAML 2.0 single sign on**, to sign in using single sign-on (SSO), with **OneLogin**.

    b. In the **EndPoint URL** textbox, paste the value of **Login URL**.

    c. Open your **base-64** encoded certificate in notepad, copy the content of it into your clipboard, and then paste it to the **X.509 Certificate** textbox

    d. Select **Save changes**.

### Create Jitbit Helpdesk test user

In order to enable Microsoft Entra users to sign in to Jitbit Helpdesk, they must be provisioned into Jitbit Helpdesk. In the case of Jitbit Helpdesk, provisioning is a manual task.

**To provision a user account, perform the following steps:**

1. Sign in to your **Jitbit Helpdesk** tenant.
2. In the menu on the top, select **Administration**.

    ![Administration](media/jitbit-helpdesk-tutorial/settings.png)
3. Select **Users, companies and permissions**.

    ![Users, companies, and permissions](media/jitbit-helpdesk-tutorial/users.png)
4. Select **Add user**.

    ![Add user](media/jitbit-helpdesk-tutorial/add.png)
5. In the Create section, type the data of the Microsoft Entra account you want to provision as follows:

    ![Create](media/jitbit-helpdesk-tutorial/create-section.png)

    a. In the **Username** textbox, type the username of the user like **BrittaSimon**.

    b. In the **Email** textbox, type email of the user like **BrittaSimon@contoso.com**.

    c. In the **First Name** textbox, type first name of the user like **Britta**.

    d. In the **Last Name** textbox, type the family name of the user like **Simon**.

    e. Select **Create**.

Note

You can use any other Jitbit Helpdesk user account creation tools or APIs provided by Jitbit Helpdesk to provision Microsoft Entra user accounts.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Jitbit Helpdesk Sign-on URL where you can initiate the sign-in flow.
- Go to Jitbit Helpdesk Sign-on URL directly and initiate the sign-in flow from there.
- You can use Microsoft My Apps. When you select the Jitbit Helpdesk tile in the My Apps, this option redirects to Jitbit Helpdesk Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
