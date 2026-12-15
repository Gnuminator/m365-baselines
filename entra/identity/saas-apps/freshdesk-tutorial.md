---
source: https://learn.microsoft.com/entra/identity/saas-apps/freshdesk-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mZZ2v3zrbFukDG0WITkK85P2KYw="
last_modified: Sat, 05 Dec 2026 09:56:14 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/freshdesk-tutorial
sha256: d1d405bbf7399d3546ff160c181be9ebbfd766284fa77f1dd3a7042b7ab212d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Freshdesk for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Freshdesk with Microsoft Entra ID. When you integrate Freshdesk with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Freshdesk.
- Enable your users to be automatically signed-in to Freshdesk with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- A Freshdesk single sign-on (SSO)-enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Freshdesk supports **SP** initiated SSO

## Add Freshdesk from the gallery

To configure the integration of Freshdesk into Microsoft Entra ID, you need to add Freshdesk from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Freshdesk** in the search box.
4. Select **Freshdesk** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Freshdesk

Configure and test Microsoft Entra SSO with Freshdesk using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Freshdesk.

To configure and test Microsoft Entra SSO with Freshdesk, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with Britta Simon.
    2. **Assign the Microsoft Entra test user** - to enable Britta Simon to use Microsoft Entra single sign-on.
2. **Configure Freshdesk SSO**- to configure the Single Sign-On settings on application side.
    - **Create Freshdesk test user** - to have a counterpart of Britta Simon in Freshdesk that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Freshdesk** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set-up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, enter the values for the following fields:

    1. In the **Sign-on URL** text box, type a URL using the following pattern: `https://<tenant-name>.freshdesk.com` or any other value Freshdesk has suggested.
    2. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<tenant-name>.freshdesk.com` or any other value Freshdesk has suggested.
    3. In the **Reply URL** text box, type a URL using the following pattern: `https://<tenant-name>.freshdesk.com/login/saml`

    Note

    These values aren't real. Update these values with the actual Sign on URL, Identifier and Reply URL. Contact [Freshdesk Client support team](https://freshdesk.com/helpdesk-software?utm_source=Google-AdWords&amp;utm_medium=Search-IND-Brand&amp;utm_campaign=Search-IND-Brand&amp;utm_term=freshdesk&amp;device=c&amp;gclid=COSH2_LH7NICFVUDvAodBPgBZg) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Freshdesk application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes, whereas **Unique User Identifier** is mapped with **user.userprincipalname** but Freshdesk expects this claim to be mapped with **user.mail**, so you need to edit the attribute mapping by selecting Edit icon and change the attribute mapping.

    ![image](common/edit-attribute.png)
7. On the **Set-up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
8. On the **Set-up Freshdesk** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Freshdesk SSO

1. In a different web browser window, log in to your Freshdesk company site as an administrator.
2. Select the **Security icon** and in the **Security** section, perform the following steps:

    ![Single Sign On](media/freshdesk-tutorial/configure-1.png)

    1. For **Single Sign On**, select **On**.
    2. In the **Login Method**, select **SAML SSO**.
    3. In the **Entity ID provided by the IdP** textbox, paste **Entity ID** value, which you copied previously.
    4. In the **SAML SSO URL** textbox, paste **Login URL** value, which you copied previously.
    5. In the **Signing Options**, select **Only Signed Assertions** from the dropdown.
    6. In the **Logout URL** textbox, paste **Logout URL** value, which you copied previously.
    7. In the **Security Certificate** textbox, paste **Certificate (Base64)** value, which you have obtained earlier.
    8. Select **Save**.

## Create Freshdesk test user

In order to enable Microsoft Entra users to log in to Freshdesk, they must be provisioned into Freshdesk. In the case of Freshdesk, provisioning is a manual task.

**To provision a user account, perform the following steps:**

1. Log in to your **Freshdesk** tenant.
2. In the menu on the left, select **Admin** and in the **General Settings** tab, select **Agents**.

    ![Agents](media/freshdesk-tutorial/create-user-1.png)
3. Select **New Agent**.

    ![New Agent](media/freshdesk-tutorial/create-user-2.png)
4. On the Agent Information dialog, enter the required fields and select **Create agent**.

    ![Agent Information](media/freshdesk-tutorial/create-user-3.png)

    Note

    The Microsoft Entra account holder gets an email that includes a link to confirm the account before it's activated.

    Note

    You can use any other Freshdesk user account creation tools or APIs provided by Freshdesk to provision Microsoft Entra user accounts to Freshdesk.

### Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Freshdesk Sign-on URL where you can initiate the login flow.
- Go to Freshdesk Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Freshdesk tile in the My Apps, you should be automatically signed in to the Freshdesk for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
