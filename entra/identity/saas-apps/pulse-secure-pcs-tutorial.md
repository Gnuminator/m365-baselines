---
source: https://learn.microsoft.com/entra/identity/saas-apps/pulse-secure-pcs-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1XM+bQ23AUZf8wkH+WAvdep6dIE="
last_modified: Sat, 05 Dec 2026 09:57:41 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/pulse-secure-pcs-tutorial
sha256: 7e541bde54248b0bc412ec27146d9c3ea870b7d8eb456996935e3427136c0ff2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Pulse Secure PCS for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Pulse Secure PCS with Microsoft Entra ID. When you integrate Pulse Secure PCS with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Pulse Secure PCS.
- Enable your users to be automatically signed-in to Pulse Secure PCS with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Pulse Secure PCS single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Pulse Secure PCS supports **SP** initiated SSO

## Adding Pulse Secure PCS from the gallery

To configure the integration of Pulse Secure PCS into Microsoft Entra ID, you need to add Pulse Secure PCS from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Pulse Secure PCS** in the search box.
4. Select **Pulse Secure PCS** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Pulse Secure PCS

Configure and test Microsoft Entra SSO with Pulse Secure PCS using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Pulse Secure PCS.

To configure and test Microsoft Entra SSO with Pulse Secure PCS, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Pulse Secure PCS SSO**- to configure the single sign-on settings on application side.
    1. **Create Pulse Secure PCS test user** - to have a counterpart of B.Simon in Pulse Secure PCS that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Pulse Secure PCS** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the edit/pen icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, enter the values for the following fields:

    a. In the **Sign on URL** text box, type a URL using the following pattern: `https://<FQDN of PCS>/dana-na/auth/saml-consumer.cgi`

    b. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<FQDN of PCS>/dana-na/auth/saml-endpoint.cgi?p=sp1`

    c. In the **Reply URL** text box, type a URL using the following pattern: `https://[FQDN of PCS]/dana-na/auth/saml-consumer.cgi`

    Note

    These values aren't real. Update these values with the actual Sign on URL,Reply URL and Identifier. Contact [Pulse Secure PCS Client support team](mailto:support@pulsesecure.net) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. On the **Set up Pulse Secure PCS** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Pulse Secure PCS SSO

This section covers the SAML configurations required to configure PCS as SAML SP. The other basic configurations like creating Realms and Roles aren't covered.

**Pulse Connect Secure configurations include:**

- Configuring Microsoft Entra ID as SAML Metadata Provider
- Configuring SAML Auth Server
- Assigning to respective Realms and Roles

#### Configuring Microsoft Entra ID as SAML Metadata Provider

Perform the following steps in the following page:

![Pulse Connect Secure configuration](media/pulse-secure-pcs-tutorial/saml-configuration.png)

1. Log into the Pulse Connect Secure admin console
2. Navigate to **System -&gt; Configuration -&gt; SAML**
3. Select **New Metadata Provider**
4. Provide the valid Name in the **Name** textbox
5. Upload the downloaded metadata XML file from Azure portal into the **Microsoft Entra metadata file**.
6. Select **Accept Unsigned Metadata**
7. Select Roles as **Identity Provider**
8. Select **Save changes**.

#### Steps to create a SAML Auth Server:

1. Navigate to **Authentication -&gt; Auth Servers**
2. Select **New: SAML Server** and select **New Server**

    ![Pulse Connect Secure auth server](media/pulse-secure-pcs-tutorial/new-saml-server.png)
3. Perform the following steps in the settings page:

    ![Pulse Connect Secure auth server settings](media/pulse-secure-pcs-tutorial/server-settings.png)

    a. Provide **Server Name** in the textbox.

    b. Select **SAML Version 2.0** and **Configuration Mode** as **Metadata**.

    c. Copy the **Connect Secure Entity Id** value and paste it into the **Identifier URL** box in the **Basic SAML Configuration** dialog box.

    d. Select Microsoft Entra Entity Id value from the **Identity Provider Entity Id drop down list**.

    e. Select Microsoft Entra Login URL value from the **Identity Provider Single Sign-On Service URL drop down list**.

    f. **Single Logout** is an optional setting. If this option is selected, it prompts for a new authentication after logout. If this option isn't selected and you have not closed the browser, you can reconnect without authentication.

    g. Select the **Requested Authn Context Class** as **Password** and the **Comparison Method** as **exact**.

    h. Set the **Metadata Validity** in terms of number of days.

    i. Select **Save Changes**

### Create Pulse Secure PCS test user

In this section, you create a user called Britta Simon in Pulse Secure PCS. Work with [Pulse Secure PCS support team](mailto:support@pulsesecure.net) to add the users in the Pulse Secure PCS platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

1. Select **Test this application**, this option redirects to Pulse Secure PCS Sign-on URL where you can initiate the login flow.
2. Go to Pulse Secure PCS Sign-on URL directly and initiate the login flow from there.
3. You can use Microsoft Access Panel. When you select the Pulse Secure PCS tile in the Access Panel, this option redirects to Pulse Secure PCS Sign-on URL. For more information about the Access Panel, see [Introduction to the Access Panel](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
