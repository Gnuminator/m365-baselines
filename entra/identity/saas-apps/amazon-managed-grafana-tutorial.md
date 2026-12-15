---
source: https://learn.microsoft.com/entra/identity/saas-apps/amazon-managed-grafana-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oIL9/6Exq7EhOIzdIo4svRrcK78="
last_modified: Sat, 05 Dec 2026 09:54:59 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/amazon-managed-grafana-tutorial
sha256: c8d555cf29703ef937c90f1ceca1cb340069d60f67e5749eca9db4a18e5dc50b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Amazon Managed Grafana for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Amazon Managed Grafana with Microsoft Entra ID. When you integrate Amazon Managed Grafana with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Amazon Managed Grafana.
- Enable your users to be automatically signed-in to Amazon Managed Grafana with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Amazon Web Services (AWS) [free account](https://aws.amazon.com/free/).
- Amazon Managed Grafana single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Amazon Managed Grafana supports **SP** initiated SSO.
- Amazon Managed Grafana supports **Just In Time** user provisioning.

## Add Amazon Managed Grafana from the gallery

To configure the integration of Amazon Managed Grafana into Microsoft Entra ID, you need to add Amazon Managed Grafana from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Amazon Managed Grafana** in the search box.
4. Select **Amazon Managed Grafana** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Amazon Managed Grafana

Configure and test Microsoft Entra SSO with Amazon Managed Grafana using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Amazon Managed Grafana.

To configure and test Microsoft Entra SSO with Amazon Managed Grafana, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Amazon Managed Grafana SSO**- to configure the single sign-on settings on application side.
    1. **Create Amazon Managed Grafana test user** - to have a counterpart of B.Simon in Amazon Managed Grafana that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Amazon Managed Grafana** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using the following pattern: `https://<namespace>.grafana-workspace.<region>.amazonaws.com/saml/metadata`

    b. In the **Sign on URL** text box, type a URL using the following pattern: `https://<namespace>.grafana-workspace.<region>.amazonaws.com/login/saml`

    Note

    These values aren't real. Update these values with the actual Identifier and Sign on URL. Contact [Amazon Managed Grafana Client support team](https://aws.amazon.com/contact-us/) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. Amazon Managed Grafana application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![image](common/default-attributes.png)
7. In addition to above, Amazon Managed Grafana application expects few more attributes to be passed back in SAML response which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source attribute |
    | --- | --- |
    | displayName | user.displayname |
    | mail | user.userprincipalname |
8. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)
9. On the **Set up Amazon Managed Grafana** section, copy the appropriate URL(s) based on your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Amazon Managed Grafana SSO

1. Log in to your Amazon Managed Grafana Console as an administrator.
2. Select **Create workspace**.

    ![Screenshot shows creating workspace.](media/amazon-managed-grafana-tutorial/console.png)
3. In the **Specify workspace details** page, type a unique **Workspace name** and select **Next**.

    ![Screenshot shows workspace details.](media/amazon-managed-grafana-tutorial/details.png)
4. In the **Configure settings** page, select **Security Assertion Markup Language(SAML)** checkbox and enable **Service managed** as permission type and select **Next**.

    ![Screenshot shows workspace settings.](media/amazon-managed-grafana-tutorial/security.png)
5. In the **Service managed permission settings**, select **Current account** and select **Next**.

    ![Screenshot shows permission settings.](media/amazon-managed-grafana-tutorial/setting.png)
6. In the **Review and create** page, verify all the workspace details and select **Create workspace**.

    ![Screenshot shows review and create page.](media/amazon-managed-grafana-tutorial/review-workspace.png)
7. After creating workspace, select **Complete setup** to complete the SAML configuration.

    ![Screenshot shows SAML configuration.](media/amazon-managed-grafana-tutorial/setup.png)
8. In the **Security Assertion Markup Language(SAML)** page, perform the following steps.

    ![Screenshot shows SAML Setup.](media/amazon-managed-grafana-tutorial/configuration.png)

    1. Copy **Service provider identifier(Entity ID)** value, paste this value into the **Identifier** text box in the **Basic SAML Configuration** section.
    2. Copy **Service provider reply URL(Assertion consumer service URL)** value, paste this value into the **Reply URL** text box in the **Basic SAML Configuration** section.
    3. Copy **Service provider login URL** value, paste this value into the **Sign on URL** text box in the **Basic SAML Configuration** section.
    4. Open the downloaded **Federation Metadata XML** into Notepad and upload the XML file by selecting **Choose file** option.
    5. In the **Assertion mapping** section, fill the required values according to your requirement.
    6. Select **Save SAML configuration**.

### Create Amazon Managed Grafana test user

In this section, a user called Britta Simon is created in Amazon Managed Grafana. Amazon Managed Grafana supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Amazon Managed Grafana, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Amazon Managed Grafana Sign-on URL where you can initiate the login flow.
- Go to Amazon Managed Grafana Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Amazon Managed Grafana tile in the My Apps, this option redirects to Amazon Managed Grafana Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
