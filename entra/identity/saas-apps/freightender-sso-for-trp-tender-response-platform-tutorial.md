---
source: https://learn.microsoft.com/entra/identity/saas-apps/freightender-sso-for-trp-tender-response-platform-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GbLu0PU1HvkR7us4ltt8mC7eVH0="
last_modified: Mon, 07 Dec 2026 10:39:44 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/freightender-sso-for-trp-tender-response-platform-tutorial
sha256: ae276ae13cd7702b3308e70825c4eee9c25be9b2401865d693c5199a5e3dd637
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Freightender SSO for TRP (Tender Response Platform) for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Freightender SSO for TRP (Tender Response Platform) with Microsoft Entra ID. When you integrate Freightender SSO for TRP (Tender Response Platform) with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Freightender SSO for TRP (Tender Response Platform).
- Enable your users to be automatically signed-in to Freightender SSO for TRP (Tender Response Platform) with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Freightender SSO for TRP (Tender Response Platform) single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Freightender SSO for TRP (Tender Response Platform) supports both **SP and IDP** initiated SSO.
- Freightender SSO for TRP (Tender Response Platform) supports **Just In Time** user provisioning.

## Add Freightender SSO for TRP (Tender Response Platform) from the gallery

To configure the integration of Freightender SSO for TRP (Tender Response Platform) into Microsoft Entra ID, you need to add Freightender SSO for TRP (Tender Response Platform) from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Freightender SSO for TRP (Tender Response Platform)** in the search box.
4. Select **Freightender SSO for TRP (Tender Response Platform)** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Freightender SSO for TRP (Tender Response Platform)

Configure and test Microsoft Entra SSO with Freightender SSO for TRP (Tender Response Platform) using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Freightender SSO for TRP (Tender Response Platform).

To configure and test Microsoft Entra SSO with Freightender SSO for TRP (Tender Response Platform), perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Freightender SSO for TRP (Tender Response Platform) SSO**- to configure the single sign-on settings on application side.
    1. **Create Freightender SSO for TRP (Tender Response Platform) test user** - to have a counterpart of B.Simon in Freightender SSO for TRP (Tender Response Platform) that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO in the Microsoft Entra admin center.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Freightender SSO for TRP (Tender Response Platform)** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** text box, type one of the following URL/pattern:

    | **Identifier** |
    | --- |
    | `https://trp.freightender.com` |
    | `https://trp-dev.freightender.com` |
    | `https://<SUBDOMAIN>.freightender.com` |

    b. In the **Reply URL** text box, type one of the following URL/pattern:

    | **Reply URL** |
    | --- |
    | `https://trp.freightender.com` |
    | `https://trp-dev.freightender.com` |
    | `https://<SUBDOMAIN>.freightender.com` |
6. Perform the following step, if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type one of the following URL/pattern:

    | **Sign-on URL** |
    | --- |
    | `https://trp.freightender.com` |
    | `https://trp-dev.freightender.com` |
    | `https://<SUBDOMAIN>.freightender.com` |

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [Freightender SSO for TRP (Tender Response Platform) support team](mailto:support@freightender.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section in the Microsoft Entra admin center.
7. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Raw)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificateraw.png)
8. On the **Set up Freightender SSO for TRP (Tender Response Platform)** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration URLs.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Freightender SSO for TRP (Tender Response Platform) SSO

To configure single sign-on on **Freightender SSO for TRP (Tender Response Platform)** side, you need to send the downloaded **Certificate (Raw)** and appropriate copied URLs from Microsoft Entra admin center to [Freightender SSO for TRP (Tender Response Platform) support team](mailto:support@freightender.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Freightender SSO for TRP (Tender Response Platform) test user

In this section, a user called Britta Simon is created in Freightender SSO for TRP (Tender Response Platform). Freightender SSO for TRP (Tender Response Platform) supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Freightender SSO for TRP (Tender Response Platform), a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application** in Microsoft Entra admin center. this option redirects to Freightender SSO for TRP (Tender Response Platform) Sign-on URL where you can initiate the login flow.
- Go to Freightender SSO for TRP (Tender Response Platform) Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application** in Microsoft Entra admin center and you should be automatically signed in to the Freightender SSO for TRP (Tender Response Platform) for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Freightender SSO for TRP (Tender Response Platform) tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Freightender SSO for TRP (Tender Response Platform) for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
