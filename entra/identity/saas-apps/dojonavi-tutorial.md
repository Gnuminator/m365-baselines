---
source: https://learn.microsoft.com/entra/identity/saas-apps/dojonavi-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "loITYWt6h89j+sYMynCKTKxW1UA="
last_modified: Mon, 07 Dec 2026 10:39:22 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/dojonavi-tutorial
sha256: 7c8b0de5ed41253bd75fcc97a6896e91c4a421d094a942bbe319c8b343c543a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure DojoNavi for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate DojoNavi with Microsoft Entra ID. "Dojo Navi" is a next-generation manual solution that greatly contributes to various system operations in a company by providing "navigation functions" and "blocking functions" in system operation that have never existed before, in order to significantly improve system operation efficiency and significantly reduce system operation costs. When you integrate DojoNavi with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to DojoNavi.
- Enable your users to be automatically signed-in to DojoNavi with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for DojoNavi in a test environment. DojoNavi supports **SP** and **IDP** initiated single sign-on.

## Prerequisites

To integrate Microsoft Entra ID with DojoNavi, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- DojoNavi single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the DojoNavi application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add DojoNavi from the Microsoft Entra gallery

Add DojoNavi from the Microsoft Entra application gallery to configure single sign-on with DojoNavi. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **DojoNavi** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using one of the following patterns:

    | **Identifier** |
    | --- |
    | `https://<SUBDOMAIN>.dojo-navi.com/external_sso_service/metadata/` |
    | `https://<SUBDOMAIN>.dojo-sero.tepss.com/external_sso_service/metadata/` |

    b. In the **Reply URL** textbox, type a URL using one of the following patterns:

    | **Reply URL** |
    | --- |
    | `https://<SUBDOMAIN>.dojo-navi.com/external_sso_service/acs/` |
    | `https://<SUBDOMAIN>.dojo-sero.tepss.com/external_sso_service/acs/` |
6. If you wish to configure the application in **SP** initiated mode, then perform the following step:

    In the **Sign on URL** textbox, type a URL using one of the following patterns:

    | **Sign on URL** |
    | --- |
    | `https://<SUBDOMAIN>.dojo-navi.com/external_sso_service/sso/` |
    | `https://<SUBDOMAIN>.dojo-sero.tepss.com/external_sso_service/sso/` |

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [DojoNavi Client support team](mailto:product_support@tenda.co.jp) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
8. On the **Set up DojoNavi** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure DojoNavi SSO

To configure single sign-on on **DojoNavi** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [DojoNavi support team](mailto:product_support@tenda.co.jp). They set this setting to have the SAML SSO connection set properly on both sides.

### Create DojoNavi test user

In this section, you create a user called Britta Simon at DojoNavi. Work with [DojoNavi support team](mailto:product_support@tenda.co.jp) to add the users in the DojoNavi platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to DojoNavi Sign-on URL where you can initiate the login flow.
- Go to DojoNavi Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the DojoNavi for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the DojoNavi tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the DojoNavi for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
