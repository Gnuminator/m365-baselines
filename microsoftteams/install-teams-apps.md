---
source: https://learn.microsoft.com/microsoftteams/install-teams-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YHOOsorZ3jI0LpGu2PFA6xPBQYw="
last_modified: Fri, 04 Dec 2026 02:32:56 GMT
learn_updated_at: 2026-12-01T18:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/install-teams-apps
sha256: 707eed2cdc05e57e58fbf09398f7d4a0508f7df4477a6bca98f4a686de9370a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Preinstall Teams apps for your org users - Microsoft Teams

Admins can install Microsoft Teams apps that work on Microsoft Outlook and the Microsoft 365 app (formerly known as Office.com) for some or all users in their organization. You can easily preinstall the apps on the supported hosts so that your users receive the apps easily. Alternately, users install apps on their own if you [make apps available to users for use](manage-apps#allow-or-block). You can proactively install apps for users so that you help them discover apps easily, ensure app retention, and save user's effort to install. For example, you can install IT helpdesk or ticketing app for all new employees to provide an easy and quick way for the new joiners to seek IT support.

## Preinstall apps in user's Teams client

Unified app management changes a few app governance methods. Previously, you used app setup policy to preinstall apps for users. If your organization is now migrated to use app centric management feature, then you use it to preinstall apps. Follow the applicable method to provide apps to your users, without them having to install apps on their own.

You can't preinstall certain apps for users because many of these apps do not support the scopes required for admin installation. You can't select these apps in the **Setup policies** page and are denoted as -- in the **Manage apps** page when migrated to app centric management.

### Install apps using app setup policy

Note

- Once app centric management is generally available, any installs using app setup policy will be in read only mode. For more information about availability of app centric management, see [Microsoft 365 roadmap ID 394274](https://www.microsoft.com/microsoft-365/roadmap?filters=&amp;searchterms=394274), [Microsoft 365 roadmap ID 500637](https://www.microsoft.com/en-us/microsoft-365/roadmap?filters=&amp;searchterms=500637) and for timeline, see [Message Center post MC795355](https://admin.microsoft.com/Adminportal/Home?ref=MessageCenter/:/messages/MC795355).
- Existing installed apps using app setup policies will remain intact. However, no new additions are permitted, and only deletions are allowed. Instead, you can install Teams apps for selected users, groups, or all users directly from the respective app. Other settings in app setup policies, including Pinned apps, will remain unchanged.

If you aren't using app centric management, then you preinstall apps using app setup policy. To know more, see [overview of app setup policy](teams-app-setup-policies). Ensure that the following prerequisites are met.

- Allow use of apps in your org using the options in the [Org-wide app settings](manage-apps#manage-org-wide-app-settings).
- Allow the required apps. [Admins can block an app](manage-apps#allow-or-block) or [Developers can block their app by default](/en-us/microsoftteams/platform/concepts/deploy-and-publish/add-default-install-scope#block-apps-by-default-for-users-until-an-admin-approves).
- If an app requires permission to access organization information, [grant consent to the app permissions](manage-consent-app-permissions#grant-and-manage-consent-to-teams-app-permissions).
- Make the app available to the required users and groups using app permission policies.

To install apps using the policy, follow these steps:

1. Sign in to Teams admin center, access **Teams apps** &gt; **[Setup policies](https://admin.teams.microsoft.com/policies/app-setup)**.
2. Edit the existing global policy if your change applies to all users. Otherwise, select **Add** to create a new custom policy that you can apply to some users. Provide a name and description of the policy.
3. Under **Installed apps**, select **Add apps**.
4. In the **Add installed apps** pane, search the apps that you want to add in the Teams client of the allowed users. Select **Add**.

    [![Screenshot showing how admins preinstall apps using app setup policy.](media/admin-installed-apps.png)](media/admin-installed-apps-large.png#lightbox)

### Install apps using app centric management

If your organization is using app centric management, then you preinstall apps using its UI. For more information about availability of app centric management, see [Microsoft 365 roadmap ID 394274](https://www.microsoft.com/microsoft-365/roadmap?filters=&amp;searchterms=394274), [Microsoft 365 roadmap ID 500637](https://www.microsoft.com/en-us/microsoft-365/roadmap?filters=&amp;searchterms=500637) and for timeline, see [Message Center post MC795355](https://admin.microsoft.com/Adminportal/Home?ref=MessageCenter/:/messages/MC795355). To start using app centric management, see [use and migrate to app centric management](app-centric-management).

Note

If you previously used app setup policies to install apps and now migrate to app centric management, then your policy settings will not be automatically migrated to the new experience.

Before you preinstall apps using app centric management, ensure that the following prerequisites are met.

- Allow use of apps in your org using the options in the [Org-wide app settings](manage-apps#manage-org-wide-app-settings).
- Allow the required apps. Individual apps can be [blocked by an admin](manage-apps#allow-or-block) or can be [blocked by the developer](/en-us/microsoftteams/platform/concepts/deploy-and-publish/add-default-install-scope#block-apps-by-default-for-users-until-an-admin-approves).
- [Grant consent to the app permissions](manage-consent-app-permissions#grant-and-manage-consent-to-teams-app-permissions) if an app requires permission to access organization information.

To install apps using the app centric management UI, follow these steps:

1. Log into Teams admin center and access **Teams apps** &gt; [**Manage apps**](https://admin.teams.microsoft.com/policies/manage-apps/) page. Do one of the following tasks:

    - Select an app, and click **Edit installs**. Select whom to install the app for and select **Apply**.

        [![Screenshot showing app installation option for admins on the Manage apps page.](media/app-install-manage-apps-page.png)](media/app-install-manage-apps-page.png#lightbox)
    - Alternately, you can install an app from the app details page.

        1. Select **Users and groups** &gt; **Installs** &gt; **Install app**.
        2. Select whom to install the app for and select **Apply**. The app is made available to the selected users and groups and there's no need to separately make the app available for the same users and groups.

        [![Screenshot showing app installation option for admins on the app details page.](media/app-install-app-details-page.png)](media/app-install-app-details-page.png#lightbox)

## Install apps using Microsoft Graph

You can use Microsoft Graph to check whether an app is installed and install it in a user's personal scope. This approach lets you automate installation of an existing app without requiring users to install it themselves.

### App requirements and permissions

Before you begin, ensure that:

- The app is published to your organization's app store or the Teams Store. Microsoft Graph can't install an app that isn't published to either store.
- The app supports personal scope and is [allowed for the target users](manage-apps#allow-or-block).
- The Microsoft Entra application that calls Microsoft Graph has admin consent for the required permissions. These permissions authorize the calling application, not the users who receive the installed app.

For unattended installation, use [app-only authentication](/en-us/graph/auth-v2-service). The requests in this section use the following application permissions:

| Permission | Purpose |
| --- | --- |
| `AppCatalog.Read.All` | Look up an app in the Teams app catalog. |
| `TeamsAppInstallation.ReadWriteForUser.All` | Check installation status and install an app for a user without a signed-in user. |

Use permissions appropriate to the installation scenario. If a Teams app only needs to install itself, use `TeamsAppInstallation.ReadWriteSelfForUser.All` instead of permission to manage other apps. For self-installation, the app manifest must include `webApplicationInfo`, with an `id` that matches the Microsoft Entra application ID used to obtain the access token and a `resource` URL for the app. For other supported permissions, see [Install app for user](/en-us/graph/api/userteamwork-post-installedapps).

### Get the app's catalog ID

For an app published to your organization's app store, look up its catalog ID by using the `id` from its app manifest as the `externalId` filter:

```http
GET https://graph.microsoft.com/v1.0/appCatalogs/teamsApps?$filter=externalId eq '{IdFromManifest}'
Authorization: Bearer {token}
```

Use the `id` of the returned `teamsApp` object as `{teamsAppId}` in subsequent requests. This catalog-generated ID differs from the app manifest ID. For an app published to the Teams Store, the catalog ID is the same as the app manifest ID; don't use the `externalId` filter for that app.

The catalog ID identifies the Teams app, not the Microsoft Entra application used to authenticate requests. For more information, see [List apps in the Teams app catalog](/en-us/graph/api/appcatalogs-list-teamsapps).

### Check whether the app is installed

Replace `{user-id}` with the target user's Microsoft Entra object ID and `{teamsAppId}` with the app's catalog ID:

```http
GET https://graph.microsoft.com/v1.0/users/{user-id}/teamwork/installedApps?$expand=teamsApp&$filter=teamsApp/id eq '{teamsAppId}'
Authorization: Bearer {token}
```

A successful request returns `200 OK`. An empty `value` array means the app isn't installed. If you use `TeamsAppInstallation.ReadWriteSelfForUser.All`, the request also returns an empty array when the `webApplicationInfo` `id` doesn't match the Microsoft Entra application ID used to obtain the access token. Make sure these IDs match before you treat an empty result as not installed.

If the array contains a `teamsAppInstallation` object, the app is already installed. An error response doesn't mean the app is absent. For more information, see [List apps installed for a user](/en-us/graph/api/userteamwork-list-installedapps).

### Install the app for a user

If the app isn't installed, send the following request:

```http
POST https://graph.microsoft.com/v1.0/users/{user-id}/teamwork/installedApps
Authorization: Bearer {token}
Content-Type: application/json

{
  "teamsApp@odata.bind": "https://graph.microsoft.com/v1.0/appCatalogs/teamsApps/{teamsAppId}"
}
```

This example installs an app without granting resource-specific consent (RSC) application permissions. If the app requires those permissions, use an appropriate permission such as `TeamsAppInstallation.ReadWriteAndConsentForUser.All` and include the required `consentedPermissionSet` in the request. For the consent requirements and request body, see [Install an app and consent to its resource-specific permissions](/en-us/graph/api/userteamwork-post-installedapps#example-2-install-an-app-for-a-user-and-consent-to-the-resource-specific-permissions-required-by-the-app).

A successful installation returns `201 Created` with no response body. Repeat the installation check to verify that the app is installed. A user might need to restart Teams to see the app.

## Install apps in an existing team

Apps in teams allow better collaboration for the users. You can also install an app in a team to improve app discovery and usage. To add apps in teams that will be created in the future, [add apps to a teams template](/en-us/microsoftteams/get-started-with-teams-templates-in-the-admin-console). To add apps in the existing teams, follow these steps.

1. On Manage apps page, search for an app and select it.
2. Select **Add to team**.

    [![Screenshot showing the option for admins to add an app to specific teams.](media/add-app-team.png)](media/add-app-team.png#lightbox)
3. In the **Add to team** pane, search for the team you want to add the app to, select the team, and then select **Apply**.

## Preinstall apps in a new team using team creation template

You can create a new team for your users using a team template. Team template lets you, as an admin, to add apps in template so that the new teams that are created, have these apps available from the beginning, for the users of the team. For more info, see [add apps when creating a team template](create-a-team-template) and [get started with team templates](get-started-with-teams-templates-in-the-admin-console).

## Understand how users install apps

If the app installation prerequisites are met, [users can install apps](https://support.microsoft.com/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) on their own. If an app is blocked, then the users can [request admin approval](user-requests-approve-apps).

From the store in their Teams client, users install apps for their personal use by selecting **Add** option or install apps in their teams and channels by selecting **Add to team** option. Option to add an app to a team is available for only those apps that can work in a team scope.
