---
source: https://learn.microsoft.com/entra/identity/saas-apps/verasmart-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "o6jJe0YmcVpmgrZGbHvsbqtFsvA="
last_modified: Mon, 07 Dec 2026 10:42:15 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/verasmart-tutorial
sha256: 0fd7ba5afa8c2982792e6dc5fd641399dd3cad3ebc000c3b7113a6073d01f452
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure VeraSMART for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate VeraSMART with Microsoft Entra ID. When you integrate VeraSMART with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to VeraSMART.
- Enable your users to be automatically signed-in to VeraSMART with their Microsoft Entra accounts.
- Manage your accounts in one central location.

To learn more about SaaS app integration with Microsoft Entra ID, see [What is application access and single sign-on with Microsoft Entra ID](../enterprise-apps/what-is-single-sign-on).

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- VeraSMART single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- VeraSMART supports **SP and IDP** initiated SSO
- VeraSMART supports **Just In Time** user provisioning
- Once you configure VeraSMART you can enforce session control, which protects exfiltration and infiltration of your organization’s sensitive data in real time. Session control extends from Conditional Access. [Learn how to enforce session control with Microsoft Defender for Cloud Apps](/en-us/cloud-app-security/proxy-deployment-any-app).

## Adding VeraSMART from the gallery

To configure the integration of VeraSMART into Microsoft Entra ID, you need to add VeraSMART from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **VeraSMART** in the search box.
4. Select **VeraSMART** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for VeraSMART

Configure and test Microsoft Entra SSO with VeraSMART using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in VeraSMART.

To configure and test Microsoft Entra SSO with VeraSMART, complete the following building blocks:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure VeraSMART SSO**- to configure the single sign-on settings on application side.
    1. **Create VeraSMART test user** - to have a counterpart of B.Simon in VeraSMART that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **VeraSMART** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the edit/pen icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, if you wish to configure the application in **IDP** initiated mode, enter the values for the following fields:

    a. In the **Identifier** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.calero.com/<DOMAIN_NAME>/VeraSMART`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.calero.com/<DOMAIN_NAME>/VeraSMART/Saml2/Acs`
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.calero.com/<DOMAIN_NAME>/VeraSMART/SSO`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign-on URL. Contact [VeraSMART Client support team](mailto:support@calero.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![The Certificate download link](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure VeraSMART SSO

1. Log in to the VeraSMART as an administrator.
2. Go to the **Administration** &gt; **Security** &gt; **Authentication Configuration**.

    ![Screenshot shows VeraSMART with Administration, then Security, then Authentication Configuration selected.](media/verasmart-tutorial/configuration.png)
3. Perform the following steps in the following page:

    ![Configuration](media/verasmart-tutorial/upload-metadata.png)

    a. Select **SAML2** as **Single sign-on method** from the dropdown.

    b. In the **Metadata location** textbox, enter the metadata file URL.

    c. Select **Process IDP metadata**.

    Note

    Alternatively you can also upload the **Metadata** file by selecting the **Choose File** option.

    d. Select the **Entity ID** value from the Entity ID dropdown.

    e. Select **Save**.

### Create VeraSMART test user

In this section, a user called B.Simon is created in VeraSMART. VeraSMART supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in VeraSMART, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration using the Access Panel.

When you select the VeraSMART tile in the Access Panel, you should be automatically signed in to the VeraSMART for which you set up SSO. For more information about the Access Panel, see [Introduction to the Access Panel](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
