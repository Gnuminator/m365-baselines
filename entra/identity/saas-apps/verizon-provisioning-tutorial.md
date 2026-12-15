---
source: https://learn.microsoft.com/entra/identity/saas-apps/verizon-provisioning-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XLWt9/HOiIDIvItf0BfXz/AAUiE="
last_modified: Mon, 07 Dec 2026 10:42:15 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/verizon-provisioning-tutorial
sha256: deaf76788c6cde31ac7a409a711175a79889fdb302f07bdfdcf3046bed7d8df4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Verizon Provisioning for automatic user provisioning with Microsoft Entra ID - Microsoft Entra ID

This article describes the steps you need to perform in both Verizon User Provisioning and Microsoft Entra ID to configure automatic user provisioning. When configured, Microsoft Entra ID automatically provisions and deprovisions users to [Verizon User Provisioning](https://www.verizon.com) using the Microsoft Entra provisioning service. For important details on what this service does, how it works, and frequently asked questions, see [Automate user provisioning and deprovisioning to SaaS applications with Microsoft Entra ID](../app-provisioning/user-provisioning).

## Capabilities supported

- Create users in Verizon Provisioning
- Remove users in Verizon Provisioning when they don't require access anymore
- Keep user attributes synchronized between Microsoft Entra ID and Verizon Provisioning
- Provision groups and group memberships in Verizon.
- Verizon supports Client Credentials Authentication.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- [A Microsoft Entra tenant](../../identity-platform/quickstart-create-new-tenant)
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A user account in Verizon User Provisioning with Admin permissions.

## Step 1: Plan your provisioning deployment

- Learn about [how the provisioning service works](../app-provisioning/user-provisioning).
- Determine who's in [scope for provisioning](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts).
- Determine what data to [map between Microsoft Entra ID and Verizon User Provisioning](../app-provisioning/customize-application-attributes).

## Step 2: Configure Verizon Provisioning to support provisioning with Microsoft Entra ID

1. Log in to the Verizon On Site Network Dashboard with your administrator credentials.
2. Navigate to **SIM Management &gt; Directory Sync** and make sure **Discovery Sync** is toggled **ON** (toggle button will show green).

    ![Screenshot of showing verizon configuration.](media/verizon-provisioning-tutorial/configuration.png)
3. Copy the **URL Endpoint**, the **Token URL endpoint** and **Client ID** required for configuration and you will need to enter these in Microsoft Entra side.
4. Select any **additional attributes** you want to synchronize with Verizon’s Private Network.

    Note

    Certain mandatory attributes (e.g. ICCID) are preselected and grayed out.
5. Click **Save**.

## Step 3: Add Verizon Provisioning from the Microsoft Entra application gallery

Add Verizon from the Microsoft Entra application gallery to start managing provisioning to Verizon. If you have previously setup Verizon OSND, you can use the same application. However, we recommend that you create a separate app when testing out the integration initially. Learn more about adding an application from the gallery here. [here](../enterprise-apps/add-application-portal).

## Step 4: Define who is in scope for provisioning

The Microsoft Entra provisioning service allows you to scope who is provisioned based on assignment to the application, or based on attributes of the user or group. If you choose to scope who is provisioned to your app based on assignment, you can use the [steps to assign users and groups to the application](../enterprise-apps/assign-user-or-group-access-portal). If you choose to scope who is provisioned based solely on attributes of the user or group, you can [use a scoping filter](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts).

- Start small. Test with a small set of users and groups before rolling out to everyone. When scope for provisioning is set to assigned users and groups, you can control this by assigning one or two users or groups to the app. When scope is set to all users and groups, you can specify an [attribute based scoping filter](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts).
- If you need extra roles, you can [update the application manifest](../../identity-platform/howto-add-app-roles-in-apps) to add new roles.

## Step 5: Configure automatic user provisioning to Verizon Provisioning

This section guides you through the steps to configure the Microsoft Entra provisioning service to create, update, and disable users in Verizon Provisioning based on user assignments in Microsoft Entra ID.

### Configure automatic user provisioning for Verizon Provisioning in Microsoft Entra ID

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an app owner or a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps**

    ![Screenshot shows the enterprise applications blade.](common/enterprise-applications.png)
3. In the applications list, select **Verizon**.

    ![Screenshot shows the Verizon link in the Applications list.](common/all-applications.png)
4. Select the **Provisioning** tab.

    ![Screenshot shows the provisioning tab configuration.](common/provisioning.png)
5. Select **+ New configuration**.

    ![Screenshot of new configuration Provisioning tab automatic.](common/application-provisioning.png)
6. In the Tenant URL field, input your Verizon **Tenant URL, Client identifier, Client secret** and **OAuth token endpoint**. Select **Test connection** to ensure Microsoft Entra ID can connect to Verizon. If the connection fails, ensure your Verizon account has Admin permissions and try again.

    ![Screenshot of Provisioning test connection.](common/provisioning-test-button.png)
7. Select **Create** to create your configuration.
8. Select **Properties** in the **Overview** page.
9. Select the **Edit** icon to edit the properties. Enable notification emails and provide an email to receive quarantine emails. Enable accidental deletions prevention. Click **Apply** to save the changes.

    ![Screenshot of Provisioning properties.](common/provisioning-properties.png)
10. Select **Attribute Mapping** in the left panel and select users.
11. Review the user attributes that are synchronized from Microsoft Entra ID to Verizon in the **Attribute-Mapping** section. The attributes selected as **Matching** properties are used to match the user accounts in Verizon for update operations. If you choose to change the [matching target attribute](../app-provisioning/customize-application-attributes), you need to ensure that the Verizon API supports filtering users based on that attribute. Select the **Save** button to commit any changes.

    | Attribute | Type | Supported for filtering | Required by Verizon |
    | --- | --- | --- | --- |
    | userName | String | ✓ | ✓ |
    | displayname | String |  |  |
    | active | Boolean |  |  |
    | urn:ietf:params:scim:schemas:extension:vzosnd:2.0:User:iccid | String |  | ✓ |
    | urn:ietf:params:scim:schemas:extension:vzosnd:2.0:User:profile | String |  | ✓ |
    | urn:ietf:params:scim:schemas:extension:vzosnd:2.0:User:imei | String |  |  |
    | urn:ietf:params:scim:schemas:extension:vzosnd:2.0:User:ipv4address | String |  |  |
12. Select **groups**.
13. Review the group attributes that are synchronized from Microsoft Entra ID to Verizon in the **Attribute-Mapping** section. The attributes selected as **Matching** properties are used to match the groups in Verizon for update operations. Select the **Save** button to commit any changes.
14. To configure scoping filters, refer to the following instructions provided in the [Scoping filter article](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts).
15. When you're ready to provision, select **Start Provisioning** from the **Overview** page.

## Step 6: Monitor your deployment

Once you configure provisioning, use the following resources to monitor your deployment:

1. Use the [provisioning logs](../monitoring-health/concept-provisioning-logs) to determine which users are provisioned successfully or unsuccessfully
2. Check the [progress bar](../app-provisioning/application-provisioning-when-will-provisioning-finish-specific-user) to see the status of the provisioning cycle and how close it's to completion
3. If the provisioning configuration seems to be in an unhealthy state, the application goes into quarantine. Learn more about quarantine states the [application provisioning quarantine status](../app-provisioning/application-provisioning-quarantine-status) article.
