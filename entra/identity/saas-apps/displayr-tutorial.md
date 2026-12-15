---
source: https://learn.microsoft.com/entra/identity/saas-apps/displayr-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JcDei8QES9L8agxH1bG2KFujfRI="
last_modified: Sat, 05 Dec 2026 09:55:51 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/displayr-tutorial
sha256: 716edbc5b7bf329740b8b5b90e6ac227c5cc233186f08e23436d4b9a4a7edaec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Displayr for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Displayr with Microsoft Entra ID. When you integrate Displayr with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Displayr.
- Enable your users to be automatically signed-in to Displayr with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Displayr single sign-on (SSO) enabled company.

## Scenario description

In this article, you learn to configure Microsoft Entra SSO in your Displayr company.

- Displayr supports **SP** initiated SSO.

## Add Displayr from the gallery

To configure the integration of Displayr into Microsoft Entra ID, you need to add Displayr from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Displayr** in the search box.
4. Select **Displayr** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO for Displayr

To configure Microsoft Entra SSO with Displayr, perform the following steps:

1. **Configure Microsoft Entra SSO** to enable your users to use this feature.
2. **Configure Displayr SSO** to configure the SSO settings on application side.
3. **Restrict access to specific users** to restrict which of your Microsoft Entra users can sign in to Displayr.
4. **Test SSO** to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Displayr** application integration page, find the **Manage** section and select **Single sign-on**.
3. On the **Select a Single sign-on method** page, select **SAML**.
4. On the **Set-up Single Sign-On with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a value using the following pattern: `<EntityID>`

    b. In the **Reply URL** text box, type the URL: `<ACS URL>`.

    c. In the **Sign-on URL** text box, type a URL using the following pattern: `https://<YOURDOMAIN>.displayr.com`

    d. Select **Save**.

    Note

    You can find the EntityID and ACS URL on your Displayr account settings page. Navigate to **Account Settings** &gt; **Settings** tab &gt; **Configure Single Sign On (SAML)**, the details are under the **Service Provider Information** heading.
6. On the **Set-up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. Displayr application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes. Select **Edit** icon to open User Attributes dialog.

    ![Screenshot that shows the &quot;User Attributes&quot; section with the &quot;Edit&quot; icon highlighted.](common/edit-attribute.png)
8. In addition to above, Displayr application expects few more attributes to be passed back in SAML response. In the **User Attributes & Claims** section on the **Group Claims (Preview)** dialog, perform the following steps:

    1. Select **Add a group claim**.
    2. Select **All Groups** from the radio list.
    3. Select **Source Attribute** of **Group ID**.
    4. Select **Save**.
9. On the **Set-up Displayr** section, copy one or more appropriate URLs based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

## Configure Displayr SSO

1. In a different web browser window, sign in to your up Displayr company site as an administrator
2. Select the **User** icon, then navigate to **Account settings**.

    ![Screenshot that shows the &quot;Settings&quot; icon and &quot;Account&quot; selected.](media/displayr-tutorial/account.png)
3. Switch to **Settings** from the top menu and scroll down the page to select **Configure Single Sign On (SAML)**.

    ![Screenshot that shows the &quot;Settings&quot; tab selected and the &quot;Configure Single Sign On (S A M L)&quot; action selected.](media/displayr-tutorial/settings.png)
4. On the **Single Sign On (SAML)** page, perform the following steps:

    ![Screenshot that shows the Configuration.](media/displayr-tutorial/configure.png)

    a. Check the **Enable Single Sign On (SAML)** box.

    b. Copy the actual **Identifier** value from the **Basic SAML Configuration** section of Microsoft Entra ID and paste it into the **Issuer** text box.

    c. In the **Login URL** text box, paste the value of **Login URL**.

    d. In the **Logout URL** text box, paste the value of **Logout URL**.

    e. Open the Certificate (Base64) in Notepad, copy its content and paste it into the **Certificate** text box.

    f. **Group mappings** are optional.

    g. Select **Save**.

### Restrict access to specific users

By default, all users in the tenant where you added the Displayr application can sign-in to Displayr by using SSO. If you want to restrict access to specific users or groups, see [Restrict your Microsoft Entra app to a set of users in a Microsoft Entra tenant](../../identity-platform/howto-restrict-your-app-to-a-set-of-users).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Displayr Sign-on URL where you can initiate the sign in flow.
- Go to Displayr Sign-on URL directly and initiate the sign in flow from there.
- You can use Microsoft My Apps. When you select the Displayr tile in the My Apps, this option redirects to Displayr Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
