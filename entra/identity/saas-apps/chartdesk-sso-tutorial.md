---
source: https://learn.microsoft.com/entra/identity/saas-apps/chartdesk-sso-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rsNTisWmrJ+9zgdJ0AUZpdFQAsU="
last_modified: Mon, 07 Dec 2026 10:38:55 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/chartdesk-sso-tutorial
sha256: 9eac77342cabf48c304425b5dd00c600212b0ba424e921c236abf8e1fdbbf3d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure ChartDesk SSO for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate ChartDesk SSO with Microsoft Entra ID. ChartDesk SSO allows your users to sign in to ChartDesk using Microsoft Entra credentials. When you integrate ChartDesk SSO with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to ChartDesk SSO.
- Enable your users to be automatically signed-in to ChartDesk SSO with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for ChartDesk SSO in a test environment. ChartDesk SSO supports **IDP** initiated single sign-on.

## Prerequisites

To integrate Microsoft Entra ID with ChartDesk SSO, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- ChartDesk SSO single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the ChartDesk SSO application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add ChartDesk SSO from the Microsoft Entra gallery

Add ChartDesk SSO from the Microsoft Entra application gallery to configure single sign-on with ChartDesk SSO. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **ChartDesk SSO** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using one of the following patterns:

    | **Identifier** |
    | --- |
    | `https://<externaltenantid>.staging-api.chartdesk.net/saml/metadata` |
    | `https://<externaltenantid>.prod-api.chartdesk.net/saml/metadata` |
    | `https://<externaltenantid>.prod-api.chartdesk.de/saml/metadata` |

    b. In the **Reply URL** textbox, type a URL using one of the following patterns:

    | **Reply URL** |
    | --- |
    | `https://<externaltenantid>.staging-api.chartdesk.net/saml/consume` |
    | `https://<externaltenantid>.prod-api.chartdesk.net/saml/consume` |
    | `https://<externaltenantid>.prod-api.chartdesk.de/saml/consume` |

    Note

    These values aren't the real. Update these values with the actual Identifier and Reply URL. Contact [ChartDesk SSO Client support team](mailto:support@chartdesk.pro) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

## Configure ChartDesk SSO

To configure single sign-on on **ChartDesk SSO** side, you need to send the **App Federation Metadata Url** to [ChartDesk SSO support team](mailto:support@chartdesk.pro). They set this setting to have the SAML SSO connection set properly on both sides.

### Create ChartDesk SSO test user

In this section, you create a user called Britta Simon in ChartDesk SSO. Work with [ChartDesk SSO support team](mailto:support@chartdesk.pro) to add the users in the ChartDesk SSO platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the ChartDesk SSO for which you set up the SSO.
- You can use Microsoft My Apps. When you select the ChartDesk SSO tile in the My Apps, you should be automatically signed in to the ChartDesk SSO for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
