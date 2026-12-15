---
source: https://learn.microsoft.com/entra/identity/saas-apps/soloinsight-cloudgate-sso-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gpinTxDyjVgZCauRNjFZ0D+8ZLw="
last_modified: Sat, 05 Dec 2026 09:58:13 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/soloinsight-cloudgate-sso-tutorial
sha256: 25efbd4e5c58238989a71589dcecd75acfdc934915d0c9747bc399fdaa63c851
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Soloinsight-CloudGate SSO for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Soloinsight-CloudGate SSO with Microsoft Entra ID. When you integrate Soloinsight-CloudGate SSO with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Soloinsight-CloudGate SSO.
- Enable your users to be automatically signed-in to Soloinsight-CloudGate SSO with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Soloinsight-CloudGate SSO single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Soloinsight-CloudGate SSO supports **SP** initiated SSO.
- Soloinsight-CloudGate SSO supports [Automated user provisioning](soloinsight-cloudgate-sso-provisioning-tutorial).

## Add Soloinsight-CloudGate SSO from the gallery

To configure the integration of Soloinsight-CloudGate SSO into Microsoft Entra ID, you need to add Soloinsight-CloudGate SSO from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Soloinsight-CloudGate SSO** in the search box.
4. Select **Soloinsight-CloudGate SSO** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Soloinsight-CloudGate SSO

Configure and test Microsoft Entra SSO with Soloinsight-CloudGate SSO using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Soloinsight-CloudGate SSO.

To configure and test Microsoft Entra SSO with Soloinsight-CloudGate SSO, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Soloinsight-CloudGate SSO**- to configure the single sign-on settings on application side.
    1. **Create Soloinsight-CloudGate SSO test user** - to have a counterpart of B.Simon in Soloinsight-CloudGate SSO that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

### Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Soloinsight-CloudGate SSO** application integration page, find the **Manage** section and select **Single sign-on**.
3. On the **Select a Single sign-on method** page, select **SAML**.
4. On the **Set up Single Sign-On with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** page, perform the following steps:

    1. In the **Sign on URL** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.sigateway.com/login`
    2. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<SUBDOMAIN>.sigateway.com/process/sso`

    Note

    These values aren't real. Update these values with the actual Sign on URL and Identifier which is explained later in the **Configure Soloinsight-CloudGate SSO Single Sign-On** section of the article.
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. On the **Set up Soloinsight-CloudGate SSO** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Soloinsight-CloudGate SSO

1. In a different web browser window, sign in to your Soloinsight-CloudGate SSO company site as an administrator
2. To get the values that are to be pasted in the Azure portal while configuring Basic SAML, sign in to the CloudGate Web Portal using your credentials then access the SSO settings, which can be found on the following path **Home&gt;Administration&gt;System settings&gt;General**.

    ![CloudGate SSO Settings](media/soloinsight-cloudgate-sso-tutorial/main-settings.png)
3. **SAML Consumer URL**

    - Copy the links available against the **Saml Consumer URL** and the **Redirect URL** fields and paste them in the Azure portal **Basic SAML Configuration** section for **Identifier (Entity ID)** and **Reply URL** fields respectively.

        ![SAMLIdentifier](media/soloinsight-cloudgate-sso-tutorial/identifier.png)
4. **SAML Signing Certificate**

    - Go to the source of the Certificate (Base64) file that was downloaded from Azure portal SAML Signing Certificate lists and right-select it. Choose **Edit with Notepad++** option from the list.

        ![SAMLcertificate](media/soloinsight-cloudgate-sso-tutorial/certificate-file.png)
    - Copy the content in the Certificate (Base64) Notepad++ file.

        ![Certificate copy](media/soloinsight-cloudgate-sso-tutorial/certificate-copy.png)
    - Paste the content in the CloudGate Web Portal SSO settings **Certificate** field and select Save button.

        ![Certificate portal](media/soloinsight-cloudgate-sso-tutorial/certificate-portal.png)
5. **Default Group**

    - Select **Business Admin** from the drop-down list of the **Default Group** option in the CloudGate Web Portal

        ![Default group](media/soloinsight-cloudgate-sso-tutorial/default-group.png)
6. **AD Identifier and Login URL**

    - The copied **Login URL** **Set up Soloinsight-CloudGate SSO** configurations are to be entered in the CloudGate Web Portal SSO settings section.
    - Paste the **Login URL** link from Azure portal in the CloudGate Web Portal **AD Login URL** field.
    - Paste the **Microsoft Entra Identifier** link from Azure portal in the CloudGate Web Portal **AD Identifier** field

        ![Ad login](media/soloinsight-cloudgate-sso-tutorial/ad-login.png)

### Create Soloinsight-CloudGate SSO test user

To Create a test user, Select **Employees** from the main menu of your CloudGate Web Portal and fill out the Add New employee form. The Authority Level that's to be assigned to the test user is **Business Admin** Select **Create** once all the required fields are filled.

![Employee test](media/soloinsight-cloudgate-sso-tutorial/employee-test.png)

Note

Soloinsight-CloudGate SSO also supports automatic user provisioning, you can find more details [here](soloinsight-cloudgate-sso-provisioning-tutorial) on how to configure automatic user provisioning.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Soloinsight-CloudGate SSO Sign-on URL where you can initiate the login flow.
- Go to Soloinsight-CloudGate SSO Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Soloinsight-CloudGate SSO tile in the My Apps, this option redirects to Soloinsight-CloudGate SSO Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
