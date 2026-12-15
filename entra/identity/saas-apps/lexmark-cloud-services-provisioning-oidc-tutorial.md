---
source: https://learn.microsoft.com/entra/identity/saas-apps/lexmark-cloud-services-provisioning-oidc-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WEZ9f9ykeg4zQEBOdqVivCVoXTU="
last_modified: Wed, 09 Dec 2026 04:27:39 GMT
learn_updated_at: 2026-12-08T23:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/lexmark-cloud-services-provisioning-oidc-tutorial
sha256: 52281095eed63976d16021942650c4de4f5fa743b0f7c64159e9cc7e765808fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Lexmark Cloud Services (OIDC) for automatic user provisioning with Microsoft Entra ID - Microsoft Entra ID

This article describes the steps you need to perform in both Lexmark Cloud Services (OIDC) and Microsoft Entra ID to configure automatic user provisioning. When configured, Microsoft Entra ID automatically provisions and de-provisions users to Lexmark Cloud Services (OIDC) using the Microsoft Entra provisioning service. For important details on what this service does, how it works, and frequently asked questions, see [Automate user provisioning and deprovisioning to SaaS applications with Microsoft Entra ID](../app-provisioning/user-provisioning).

## Capabilities supported

- Create users in Lexmark Cloud Services (OIDC)
- Disable users in Lexmark Cloud Services (OIDC) when they don't require access anymore
- Keep user attributes synchronized between Microsoft Entra ID and Lexmark Cloud Services (OIDC) [Single sign-on](../enterprise-apps/add-application-portal-setup-oidc-sso) to Lexmark Cloud Services (OIDC) (recommended).
- Client Credentials Authentication authentication supported.

Note

Lexmark Cloud Services (OIDC) application currently only supports user provisioning. Group provisioning isn't supported and is planned for a future release.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- [A Microsoft Entra tenant](../../identity-platform/quickstart-create-new-tenant).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- An OIDC federated organization in Lexmark Cloud Services with Organization Administrator role.
- Review the [lexmark documentation](https://support.lexmark.com/en_us/manuals-guides/online/Lexmark-Cloud-Platform/overview-v54808648.html?toc=2.5.0) on user provisioning.

## Step 1: Plan your provisioning deployment

1. Learn about [how the provisioning service works](../app-provisioning/user-provisioning).
2. Determine who is in [scope for provisioning](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts).
3. Determine what data to [map between Microsoft Entra ID and Lexmark Cloud Services (OIDC)](../app-provisioning/customize-application-attributes).

## Step 2: Configure Lexmark Cloud Services (OIDC) to support provisioning with Microsoft Entra ID

1. Log in to Lexmark Cloud Services.
2. From the Dashboard card or the navigation waffle menu, select **Account Management**.

    ![Screenshot shows OIDC Account Management.](media/lexmark-cloud-services-provisioning-saml-tutorial/account-management.png)
3. If necessary, select your organization, and then select **Next**.

    ![Screenshot shows Organization Menu.](media/lexmark-cloud-services-provisioning-saml-tutorial/select-organization.png)
4. Ensure your organization is configured for SSO with [Lexmark Cloud Services (OIDC) application](lexmark-cloud-services-oidc-tutorial).
5. In the **Select Organization** pane, select **User provisioning**.

    ![Screenshot shows User Provisioning Menu.](media/lexmark-cloud-services-provisioning-saml-tutorial/user-provisioning.png)
6. Select **Enable User Provisioning**.

    ![Screenshot shows Enable User Provisioning.](media/lexmark-cloud-services-provisioning-saml-tutorial/enable-user-provisioning-oidc.png)
7. Provisioning details will be automatically populated when enabled.

    ![Screenshot shows Automatically populated Provisioning Details.](media/lexmark-cloud-services-provisioning-saml-tutorial/user-provisioning-details.png)

## Step 3: Add Lexmark Cloud Services (OIDC) from the Microsoft Entra application gallery

Add Lexmark Cloud Services (OIDC) from the Microsoft Entra application gallery to start managing provisioning to Lexmark Cloud Services (OIDC). If you have previously setup Lexmark Cloud Services (OIDC) for SSO, you can use the same application. However, it is recommended that you create a separate app when testing out the integration initially. Learn more about adding an application from the gallery [here](../enterprise-apps/add-application-portal).

## Step 4: Configure automatic user provisioning to Lexmark Cloud Services (OIDC)

This section guides you through the steps to configure the Microsoft Entra provisioning service to create, update, and disable users and/or groups in Lexmark Cloud Services (OIDC) based on user and/or group assignments in Microsoft Entra ID

### To configure automatic user provisioning for Lexmark Cloud Services (OIDC) in Microsoft Entra ID

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an app owner or a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps**

    ![Screenshot shows the enterprise applications blade.](common/enterprise-applications.png)
3. In the applications list, select **Lexmark Cloud Services (OIDC)**.

    ![Screenshot shows the Lexmark Cloud Services (OIDC) link in the Applications list.](common/all-applications.png)
4. Select the **Provisioning** tab.

    ![Screenshot shows the provisioning tab.](common/provisioning.png)
5. Set **+ New configuration**.

    ![Screenshot of Provisioning tab automatic.](common/application-provisioning.png)
6. In the Tenant URL field, input your Lexmark Cloud Services (OIDC) Tenant URL. Select **Test Connection** to ensure Microsoft Entra ID can connect to Lexmark Cloud Services (OIDC). If the connection fails, ensure your Lexmark Cloud Services (OIDC) account has the required permissions and try again.

    ![Screenshot of Provisioning test connection.](media/lexmark-cloud-services-provisioning-saml-tutorial/provisioning-test-connection.png)
7. In connectivity tab, paste the Tenant URL, Token endpoint, Client identifier, and Client secret which you have copied from Lexmark Cloud Services (OIDC) provisioning page and Select **Test Connection**.

    ![Screenshot of Connectivity test connection.](media/lexmark-cloud-services-provisioning-saml-tutorial/provisioning-connectivity.png)
8. Select **Create** to create your configuration.
9. Select **Properties** in the **Overview** page.
10. Select the pencil to edit the properties:

    1. Enable notification emails and provide an email to receive quarantine emails.
    2. Enable accidental deletions prevention.
    3. Select **Apply** to save the changes.

    ![Screenshot of Provisioning properties.](common/provisioning-properties.png)
11. Select **Attribute Mapping** in the left panel and select users.
12. Review the user attributes that are synchronized from Microsoft Entra ID to Lexmark Cloud Services (OIDC) in the **Attribute-Mapping** section. The attributes selected as **Matching** properties are used to match the user accounts in Lexmark Cloud Services (OIDC) for update operations. If you choose to change the [matching target attribute](../app-provisioning/customize-application-attributes), you need to ensure that the Lexmark Cloud Services (OIDC) API supports filtering users based on that attribute. Select the **Save** button to commit any changes.

    | Attribute | Type | Supported for filtering | Required by Lexmark Cloud Services (OIDC) |
    | --- | --- | --- | --- |
    | userName | String | ✓ | ✓ |
    | active | Boolean |  |  |
    | name.givenName | String |  |  |
    | name.familyName | String |  |  |
    | displayName | String |  |  |
    | preferredLanguage | String |  |  |
    | urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:costCenter | String |  |  |
    | urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department | String |  |  |

    Note

    The sensitive attributes like badge and pin are not supported for mapping.

    Note

    To create and map the custom attributes please follow the instructions in [this article](../../external-id/customers/how-to-define-custom-attributes).
13. To configure scoping filters, refer to the following instructions provided in the [Scoping filter article](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts) article.
14. When you're ready to provision, select **Start Provisioning** from the **Overview** page.

## Step 5: Monitor your deployment

Once you configure provisioning, use the following resources to monitor your deployment:

1. Use the [provisioning logs](../monitoring-health/concept-provisioning-logs) to determine which users are provisioned successfully or unsuccessfully
2. Check the [progress bar](../app-provisioning/application-provisioning-when-will-provisioning-finish-specific-user) to see the status of the provisioning cycle and how close it's to completion
3. If the provisioning configuration seems to be in an unhealthy state, the application goes into quarantine. Learn more about quarantine states the [application provisioning quarantine status](../app-provisioning/application-provisioning-quarantine-status) article.
