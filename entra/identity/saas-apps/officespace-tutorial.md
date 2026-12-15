---
source: https://learn.microsoft.com/entra/identity/saas-apps/officespace-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "L07K6LdAE4D/qpo4fFgZUvfJfY0="
last_modified: Sat, 05 Dec 2026 09:57:21 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/officespace-tutorial
sha256: 8582026d114bea9a16cd1885f9a54401c741672410c3a9f9dd850203ff7eb464
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure OfficeSpace Software for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- OfficeSpace Software single sign-on (SSO) enabled subscription.

## Configure and test Microsoft Entra SSO for OfficeSpace Software

Configure and test Microsoft Entra SSO with OfficeSpace Software using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in OfficeSpace Software.

To configure and test Microsoft Entra SSO with OfficeSpace Software, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure OfficeSpace Software SSO** - to configure the single sign-on settings on application side.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **OfficeSpace Software** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Sign on URL** text box, type a URL using the following pattern: `https://<company name>.officespacesoftware.com/users/sign_in/saml`

    b. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `<company name>.officespacesoftware.com`

    Note

    These values aren't real. Update these values with the actual Sign-on URL and Identifier. Contact the [OfficeSpace Software Client support team](mailto:support@officespacesoftware.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. OfficeSpace Software application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes, whereas **nameidentifier** is mapped with **user.userprincipalname**. OfficeSpace Software application expects **nameidentifier** to be mapped with **user.mail**, so you need to edit the attribute mapping by selecting **Edit** icon and change the attribute mapping.

    ![image](common/edit-attribute.png)
7. In addition to above, OfficeSpace Software application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also prepopulated but you can review them as per your requirement.

    | Name | Source Attribute |
    | --- | --- |
    | email | user.mail |
    | name | user.displayname |
    | first\_name | user.givenname |
    | last\_name | user.surname |
8. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Edit SAML Signing Certificate](common/edit-certificate.png)
9. In the **SAML Signing Certificate Section**, download the PEM certificate.
10. In the **Set up OfficeSpace Software** section, copy one or more appropriate URLs based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure OfficeSpace Software SSO

1. In a different web browser window, sign in to your OfficeSpace Software tenant as an administrator.
2. Go to **Settings** and select **Connectors**.

    ![Screenshot that shows the &quot;Settings&quot; drop-down with &quot;Connectors&quot; selected.](media/officespace-tutorial/settings.png)
3. Select **SAML Authentication**.

    ![Screenshot that shows the &quot;Authentication&quot; section with the &quot;S A M L Authentication&quot; action selected.](media/officespace-tutorial/authentication.png)
4. In the **SAML Authentication** section, perform the following steps:

    ![Configure Single Sign-On On App Side](media/officespace-tutorial/configuration.png)

    a. In the **Logout provider url** textbox, paste the value of **Logout URL**..

    b. In the **Client idp target url** textbox, paste the value of **Login URL**..

    c. Paste the **Thumbprint** value., into the **Client IDP certificate fingerprint** textbox.

    d. Select **Save Settings**.

### Create OfficeSpace Software test user

In this section, a user called B.Simon is created in OfficeSpace Software. OfficeSpace Software supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in OfficeSpace Software, a new one is created after authentication.

Note

If you need to create a user manually, you need to Contact [OfficeSpace Software support team](mailto:support@officespacesoftware.com).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to OfficeSpace Software Sign-on URL where you can initiate the sign-in flow.
- Go to OfficeSpace Software Sign-on URL directly and initiate the sign-in flow from there.
- You can use Microsoft My Apps. When you select the OfficeSpace Software tile in the My Apps, this option redirects to OfficeSpace Software Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
