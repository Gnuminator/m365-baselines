---
source: https://learn.microsoft.com/entra/identity/saas-apps/oracle-access-manager-for-oracle-ebs-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uyih1rHme5Yee34GrvTcDfLR5DQ="
last_modified: Mon, 07 Dec 2026 10:40:56 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/oracle-access-manager-for-oracle-ebs-tutorial
sha256: d44dd44d10322f92e588ee9c538fef709fc71ae812e3f2b91689739945db258e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Oracle Access Manager for Oracle E-Business Suite for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Oracle Access Manager for Oracle E-Business Suite with Microsoft Entra ID. When you integrate Oracle Access Manager for Oracle E-Business Suite with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Oracle Access Manager for Oracle E-Business Suite.
- Enable your users to be automatically signed-in to Oracle Access Manager for Oracle E-Business Suite with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Oracle Access Manager for Oracle E-Business Suite in a test environment. Oracle Access Manager for Oracle E-Business Suite supports only **SP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Oracle Access Manager for Oracle E-Business Suite, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Oracle Access Manager for Oracle E-Business Suite single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Oracle Access Manager for Oracle E-Business Suite application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Oracle Access Manager for Oracle E-Business Suite from the Microsoft Entra gallery

Add Oracle Access Manager for Oracle E-Business Suite from the Microsoft Entra application gallery to configure single sign-on with Oracle Access Manager for Oracle E-Business Suite. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Oracle Access Manager for Oracle E-Business Suite** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using the following pattern: ` https://<SUBDOMAIN>.oraclecloud.com/`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://<SUBDOMAIN>.oraclecloud.com/v1/saml/<UNIQUEID>>`

    c. In the **Sign on URL** textbox, type a URL using the following pattern: ` https://<SUBDOMAIN>.oraclecloud.com/`
6. Your Oracle Access Manager for Oracle E-Business Suite application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows an example for this. The default value of **Unique User Identifier** is **user.userprincipalname** but Oracle Access Manager for Oracle E-Business Suite expects this to be mapped with the user's email address. For that you can use **user.mail** attribute from the list or use the appropriate attribute value based on your organization configuration.

    ![image](common/default-attributes.png)
7. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![The Certificate download link](common/metadataxml.png)

## Configure Oracle Access Manager for Oracle E-Business Suite SSO

1. Sign to the Oracle Access Manager console as an Administrator.
2. Select the **Federation** tab at the top of the console.
3. In the **Federation** area of the **Launch Pad** tab, select **Service Provider Management**.
4. On the Service Provider Administration tab, select **Create Identity Provider Partner**.
5. In the **General** area, enter a name for the **Identity Provider partner** and select both **Enable Partner and Default Identity Provider Partner**. Go to the next step before saving.
6. In the **Service Information** area:

    a. Select **SAML2.0** as the protocol.

    b. Select **Load from provider metadata**.

    c. Select **Browse** (for Windows) or **Choose File** (for Mac) and select the **Federation Metadata XML** file that you downloaded previously.

    d. Go to the next step before saving.
7. In the **Mapping Options** area:

    a. Select the **User Identity Store** option that's used as the Oracle Access Manager LDAP identity store that's checked for E-Business Suite users. Typically, this is already configured as the Oracle Access Manager identity store.

    b. Leave **User Search Base DN** blank. The search base is automatically picked from the identity store configuration.

    c. Select **Map assertion Name ID to User ID Store attribute** and enter mail in the text box.
8. Select **Save** to save the identity provider partner.
9. After the partner is saved, come back to the **Advanced** area at the bottom of the tab. Ensure that the options are configured as follows:

    a. **Enable global logout** is selected.

    b. **HTTP POST SSO** Response Binding is selected.

### Create Oracle Access Manager for Oracle E-Business Suite test user

In this section, you create a user called Britta Simon at Oracle Access Manager for Oracle E-Business Suite. Work with [Oracle Access Manager for Oracle E-Business Suite support team](https://www.oracle.com/support/advanced-customer-services/cloud/) to add the users in the Oracle Access Manager for Oracle E-Business Suite platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Oracle Access Manager for Oracle E-Business Suite Sign-on URL where you can initiate the login flow.
- Go to Oracle Access Manager for Oracle E-Business Suite Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Oracle Access Manager for Oracle E-Business Suite tile in the My Apps, this option redirects to Oracle Access Manager for Oracle E-Business Suite Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
