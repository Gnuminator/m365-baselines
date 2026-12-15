---
source: https://learn.microsoft.com/entra/identity/saas-apps/cloud-attendance-management-system-king-of-time-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "M15K9+MJZTnQChRWUDbwsDNb8io="
last_modified: Mon, 07 Dec 2026 10:39:03 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/cloud-attendance-management-system-king-of-time-tutorial
sha256: 89baffecb49a0700133a8203443f713e1c7f0fb75bd109f26dbcd6a8efcb4ed5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME with Microsoft Entra ID. CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME is No.1 in the attendance management system market share "KING OF TIME" reached 2.77 million active users as of April 2023. It's a cloud attendance management system with high satisfaction, recognition, and the No. 1 market share. From offices and stores to teleworking and telecommuting in an emergency. Efficient attendance management that has become complicated by paper time cards and Excel is automatically aggregated. When you integrate CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME.
- Enable your users to be automatically signed-in to CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME in a test environment. CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME supports **SP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME from the Microsoft Entra gallery

Add CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME from the Microsoft Entra application gallery to configure single sign-on with CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type one of the following URLs:

    | **Identifier** |
    | --- |
    | `https://s3.ta.kingoftime.jp/saml/v2.0/acs` |
    | `https://s2.ta.kingoftime.jp/saml/v2.0/acs` |

    b. In the **Reply URL** textbox, type one of the following URLs:

    | **Reply URL** |
    | --- |
    | `https://s2.ta.kingoftime.jp/saml/v2.0/acs` |
    | `https://s3.ta.kingoftime.jp/saml/v2.0/acs` |

    c. In the **Sign on URL** textbox, type one of the following URLs:

    | **Sign on URL** |
    | --- |
    | `https://s2.ta.kingoftime.jp/admin` |
    | `https://s3.ta.kingoftime.jp/admin` |
    | `https://s2.ta.kingoftime.jp/independent/recorder2/personal` |
    | `https://s3.ta.kingoftime.jp/independent/recorder2/personal` |
6. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
7. On the **Set up CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME SSO

To configure single sign-on on **CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME support team](https://www.kingoftime.jp/contact/). They set this setting to have the SAML SSO connection set properly on both sides.

### Create CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME test user

In this section, you create a user called Britta Simon in CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME. Work with [CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME support team](https://www.kingoftime.jp/contact/) to add the users in the CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME Sign-on URL where you can initiate the login flow.
- Go to CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME tile in the My Apps, this option redirects to CLOUD ATTENDANCE MANAGEMENT SYSTEM KING OF TIME Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
