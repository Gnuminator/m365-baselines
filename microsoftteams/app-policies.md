---
source: https://learn.microsoft.com/microsoftteams/app-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3y4lRlVtabyj5dWr7ALZjYrspfA="
last_modified: Wed, 09 Dec 2026 13:19:01 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/app-policies
sha256: 1bd209cc6f62cf776f9de4251c8af2017c17bac7d0b8820311b0ce9a82041937
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of app policies to manage apps in Teams - Microsoft Teams

Microsoft Teams uses app policies to govern access to and use of all apps and upload of custom apps. App policies help Teams Administrator control the following app behavior:

- Configure the access of apps for each individual user or for a group of users. You control the apps that each user can use.
- Pin the allowed apps for the desired users. Also, admins can install apps for users without user intervention. It helps users easily get started with the relevant apps.
- Allow or disallow upload and use of custom apps for a few or all the users.

As an alternate, you can use [app centric management](app-centric-management) to configure the access to apps on a per-app basis. The app centric management feature let admins specify the users and group in their organization who can add Teams apps on a per-app basis, instead of relying on permission policies.

## App permission policies

Important

If your organization is using app centric management feature to manage access to apps, see [Manage access to Teams apps using app centric management](app-centric-management). Permission policies don't apply and you may see this message on the policy page.

![Screenshot showing the permissions policy change for organization that are using app centric management.](media/acm-policy-page.png)

With app permission policies, Teams admin control what apps are available to each user in their organization. You can allow a few apps for all users, you can allow a few apps for a specific group of users, or you can allow specific apps for specific users. App permission policies work in tandem with Org-wide app settings and allow or block status of each individual app.

The app permission policies apply to all the [types of apps available in Teams](apps-in-teams). Some example scenarios in which you use app permission policies are:

- Gradually roll out an app to some users initially and to all users eventually.
- Allow a custom app for recruiting and talent management for only members of your HR department and block it for all other organization users.

![Screenshot of app permission policy.](media/app-permission-policy-trimmed.png)

To learn more, see [how to manage app permission policies](teams-app-permission-policies).

## App setup policies

App setup policies let you configure how and where are apps available for users in their Teams client. You choose the apps that you want to pin to the app bar in the Teams clients and define the order in which apps are displayed.

Pinning or installing apps helps drive awareness and adoption of the desired apps in your organization. The changes apply to web, desktop, and mobile Teams clients.

Some example scenarios in which you use app setup policies are:

- Pin a custom recruiting and talent management app for members of your HR team.
- Change the order of the [Core apps](apps-in-teams#core-apps) using pinning for your organization's users.

[![Screenshot of app setup policy in Teams admin center.](media/app-setup-policy-trimmed.png)](media/app-setup-policy.png#lightbox)

To know more, see [how to manage app setup policies](teams-app-setup-policies).

### Option to upload custom apps

Your organization may commission the creation of custom apps for org-specific requirements. Developers within your organization can build, test, and deploy custom apps for organization's internal users of Teams. You use app setup policy to control who in your organization can upload custom apps. You use Org-wide app settings to allow users to use custom apps. You use permission policies to allow only specific users to use a custom app.

[![Screenshot that shows how to allow custom apps in your organization in the Org-wide app settings panel.](media/custom-app-policy-trimmed.png)](media/custom-app-policy.png#lightbox)

To know more, see [how to manage custom apps](teams-custom-app-policies-and-settings).
