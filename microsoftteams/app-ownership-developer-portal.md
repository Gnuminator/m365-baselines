---
source: https://learn.microsoft.com/microsoftteams/app-ownership-developer-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Pam+Ce4kuBT7l2X6769LEO1ly9I="
last_modified: Wed, 09 Dec 2026 13:16:29 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/app-ownership-developer-portal
sha256: 34fa111301d98ad7abe0388373bb5f79b18e0b39135b37ad0eb3b97e65f7e133
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ownership of apps in Developer Portal - Microsoft Teams

App developers use [Developer Portal](/en-us/microsoftteams/platform/concepts/build-and-test/teams-developer-portal) to configure, distribute, and manage their Teams apps. Developers who create or import an app in Developer Portal becomes the owner of the app. An app owner can add other org users as owners as well.

An owner may leave the organization or can delete the app from the portal after the app is published. In such cases, a Global Administrator can help in the following ways:

- Take over the ownership of an app and add other developers as owners.
- Import the app if it was created outside of Developer Portal or was deleted from the portal.

The above tasks help admins to let another developer work on the app and manage it, hence maintaining business continuity.

## Admin takes ownership of a custom app

Your organization can use a custom app that is available just within your org and not on the Teams store. It's created for and managed within your org. Admins can take ownership of a custom app in the following scenarios:

- Custom app that is available in the portal.
- Custom app that wasn't created in or is removed from the portal.

### Take ownership of custom app available in the portal

If a custom app exists in the portal, then taking ownership isn't possible for a user. Admins can either import the zip archive or take ownership in the following ways.

| Role | Available option | Outcome on app ownership |
| --- | --- | --- |
| Admin | Import &gt; Replace | Recommended approach if you have the app zip archive. Retains app ID of previous app so the app remains the same. The portal overwrites ownership making you the sole owner. You can add new org users as owners. |
| Admin | Take ownership | Recommended approach if you know the app ID. The portal adds you as yet another app owner. You can add other users as developers. |
| Admin | Import &gt; Replace | Creates a new app ID and makes the admin as owner. No relation to the previous app. |
| User | Import | Creates a new app ID so no relation to the previous app. Uploader is the owner and can add other developers. |

Tip

To know the app ID, use the app details page in the Teams admin center. If the app is deleted from admin center, then import the zip archive of the app.

### Take ownership of custom app not available in the portal

It is possible to create a custom app without using the Developer Portal or to delete it after creation. In this case, your org doesn't have the app available in the portal. You can import or take ownership in the following ways.

| Role | Available option | Outcome on app ownership |
| --- | --- | --- |
| Admin | Import | Provide app ID in the import dialog. The portal makes you the sole owner and you can add other users as owners. There's no impact on the app as it doesn't exist in the portal. |
| Admin | Take ownership | If app was created in the portal, admin can provide app ID and take ownership as the sole owner. It doesn't work if app was created outside the portal. |
| User | - | Not possible for a user to either import or to take ownership. |

## Admin takes ownership of a Store app

An org can publish its app to [Microsoft AppStore](https://appsource.microsoft.com) using Partner Center UI.

In the above cases, you as an admin can reclaim the ownership of the app in Developer Portal by contacting Microsoft Support. To ascertain the ownership, provide the following details to Microsoft Support:

- Proof of ownership of the app: Provide a screenshot of the email approval from Microsoft app validation team. When an org submits a Teams app in Partner Center, Microsoft validates the app and contacts from `teamsubm@microsoft.com` email ID. Microsoft app validation team lets your org know that the app is approved for publishing to the AppStore.
- Your tenant ID.
- Your app's ID.
