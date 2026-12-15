---
source: https://learn.microsoft.com/entra/identity/saas-apps/igrafx-platform-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LUWSE/i8h7KVDOeFiUX/CyteRA4="
last_modified: Mon, 07 Dec 2026 10:40:05 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/igrafx-platform-tutorial
sha256: 16573835eabf0ce478dcde0a463f565fe241bdba87bb25eb4badd4ce68ac786e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure iGrafx Platform for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate iGrafx Platform with Microsoft Entra ID. When you integrate iGrafx Platform with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to iGrafx Platform.
- Enable your users to be automatically signed-in to iGrafx Platform with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- iGrafx Platform single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- iGrafx Platform supports **SP** initiated SSO.
- iGrafx Platform supports **Just In Time** user provisioning.

## Add iGrafx Platform from the gallery

To configure the integration of iGrafx Platform into Microsoft Entra ID, you need to add iGrafx Platform from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **iGrafx Platform** in the search box.
4. Select **iGrafx Platform** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for iGrafx Platform

Configure and test Microsoft Entra SSO with iGrafx Platform using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in iGrafx Platform.

To configure and test Microsoft Entra SSO with iGrafx Platform, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure iGrafx Platform SSO**- to configure the single sign-on settings on application side.
    1. **Create iGrafx Platform test user** - to have a counterpart of B.Simon in iGrafx Platform that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **iGrafx Platform** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier (Entity ID)** text box, type a URL using one of the following patterns:

    | **Identifier** |
    | --- |
    | `https://<SUBDOMAIN>.igrafxcloud.com/saml/metadata` |
    | `https://<SUBDOMAIN>.igrafxdemo.com/saml/metadata` |
    | `https://<SUBDOMAIN>.igrafxtraining.com/saml/metadata` |
    | `https://<SUBDOMAIN>.igrafx.com/saml/metadata` |

    b. In the **Reply URL** text box, type a URL using one of the following patterns:

    | **Reply URL** |
    | --- |
    | `https://<SUBDOMAIN>.igrafxcloud.com/` |
    | `https://<SUBDOMAIN>.igrafxdemo.com/` |
    | `https://<SUBDOMAIN>.igrafxtraining.com/` |
    | `https://<SUBDOMAIN>.igrafx.com/` |

    c. In the **Sign on URL** text box, type a URL using one of the following patterns:

    | **Sign on URL** |
    | --- |
    | `https://<SUBDOMAIN>.igrafxcloud.com/` |
    | `https://<SUBDOMAIN>.igrafxdemo.com/` |
    | `https://<SUBDOMAIN>.igrafxtraining.com/` |
    | `https://<SUBDOMAIN>.igrafx.com/` |

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign on URL. Contact [iGrafx Platform Client support team](mailto:support@igrafx.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, In the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure iGrafx Platform SSO

To configure single sign-on on **iGrafx Platform** side, you need to send the **App Federation Metadata Url** to [iGrafx Platform support team](mailto:support@igrafx.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create iGrafx Platform test user

In this section, a user called B.Simon is created in iGrafx Platform. iGrafx Platform supports just-in-time provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in iGrafx Platform, a new one is created when you attempt to access iGrafx Platform.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to iGrafx Platform Sign-on URL where you can initiate the login flow.
- Go to iGrafx Platform Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the iGrafx Platform tile in the My Apps, this option redirects to iGrafx Platform Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
