---
source: https://learn.microsoft.com/entra/identity/saas-apps/broadcom-dx-saas-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Lm6pKK0GU6X99evi+ik1YLXuOsI="
last_modified: Sat, 05 Dec 2026 09:55:20 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/broadcom-dx-saas-tutorial
sha256: 44638b630c8f33759d184c09a9f519261dbba67c61416d73a38bae49bcf32a46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Broadcom DX SaaS for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Broadcom DX SaaS with Microsoft Entra ID. When you integrate Broadcom DX SaaS with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Broadcom DX SaaS.
- Enable your users to be automatically signed-in to Broadcom DX SaaS with their Microsoft Entra accounts.
- Manage your accounts in one central location.

Broadcom DX SaaS is available in the following [national cloud deployments](/en-us/graph/deployments).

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

- Broadcom DX SaaS single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Broadcom DX SaaS supports **IDP** initiated SSO.
- Broadcom DX SaaS supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Broadcom DX SaaS from the gallery

To configure the integration of Broadcom DX SaaS into Microsoft Entra ID, you need to add Broadcom DX SaaS from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Broadcom DX SaaS** in the search box.
4. Select **Broadcom DX SaaS** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Broadcom DX SaaS

Configure and test Microsoft Entra SSO with Broadcom DX SaaS using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Broadcom DX SaaS.

To configure and test Microsoft Entra SSO with Broadcom DX SaaS, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Broadcom DX SaaS SSO**- to configure the single sign-on settings on application side.
    1. **Create Broadcom DX SaaS test user** - to have a counterpart of B.Simon in Broadcom DX SaaS that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Broadcom DX SaaS** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Set up single sign-on with SAML** page, perform the following steps:

    a. In the **Identifier** text box, type a value using the following pattern: `DXI_<TENANT_NAME>`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://axa.dxi-na1.saas.broadcom.com/ess/authn/<TENANT_NAME>`

    Note

    These values aren't real. Update these values with the actual Identifier and Reply URL. Contact [Broadcom DX SaaS Client support team](mailto:dxi-na1@saas.broadcom.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Broadcom DX SaaS application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, Broadcom DX SaaS application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | Group | user.groups |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
9. On the **Set up Broadcom DX SaaS** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Broadcom DX SaaS SSO

1. Log in to your Broadcom DX SaaS company site as an administrator.
2. Go to the **Settings** and select **Users** tab.

    ![Users](media/broadcom-dx-saas-tutorial/settings.png)
3. In the **User management** section, select ellipses and select **SAML**.

    ![User management](media/broadcom-dx-saas-tutorial/local.png)
4. In the **Identify SAML account** section, perform the following steps.

    ![Account](media/broadcom-dx-saas-tutorial/broadcom-1.png)

    a. In the **Issuer** textbox, paste the **Microsoft Entra Identifier** value which you copied previously.

    b. In the **Identity Provider (IDP) Login URL** textbox, paste the **Login URL** value which you copied previously.

    c. In the **Identity Provider (IDP) Logout URL** textbox, paste the **Logout URL** value which you copied previously.

    d. Open the downloaded **Certificate (Base64)** into Notepad and paste the content into the **Identity provider certificate** textbox.

    e. Select **NEXT**.
5. In the **Map attributes** section, fill the required SAML attributes in the following page and select **NEXT**.

    ![Attributes](media/broadcom-dx-saas-tutorial/broadcom-2.png)
6. In the **Identify user group** section, enter the object ID of that group and select **NEXT**.

    ![Add group](media/broadcom-dx-saas-tutorial/broadcom-3.png)
7. In the **Populate SAML Account** section, verify the populated values and select **SAVE**.

    ![SAML Account](media/broadcom-dx-saas-tutorial/broadcom-4.png)

### Create Broadcom DX SaaS test user

In this section, a user called Britta Simon is created in Broadcom DX SaaS. Broadcom DX SaaS supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Broadcom DX SaaS, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Broadcom DX SaaS for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Broadcom DX SaaS tile in the My Apps, you should be automatically signed in to the Broadcom DX SaaS for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
