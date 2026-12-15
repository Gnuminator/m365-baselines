---
source: https://learn.microsoft.com/microsoftteams/teams-custom-emojis
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FXOCKZWvOxcjlmSjhbeSk2RPPnw="
last_modified: Fri, 04 Dec 2026 06:53:24 GMT
learn_updated_at: 2026-10-07T08:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-custom-emojis
sha256: fbbb88ed04fe899df525820303354c4bec03b8bcbb96665f047aa5be48479f73
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Custom emojis in Microsoft Teams - Microsoft Teams

Microsoft Teams now allows users to add their own custom emojis and reactions by uploading an image or GIF file. These emojis and reactions are also accessible to all users in the tenant alongside the standard Teams emojis and reactions. Up to 5,000 custom emojis can be added per tenant. This feature is currently not available for EDU tenants.

The new custom emojis and reactions feature will be turned on by default. Users in the tenant will be able to upload emojis. You can preemptively turn this feature off or restrict which users can create new emojis via the Teams Admin Center controls described in this article.

Note

Custom emojis are available in cross-tenant and federated scenarios. Users outside of your tenant can't see your tenant's custom emojis in their own emoji menu, however, they can view any custom emojis that are sent to them. Furthermore, any AAD-authenticated user can access or download an emoji asset if they've obtained the content URL and image ID.

## How to use this feature

Custom emojis and reactions are found in the emoji and reaction menus in the **Custom** category. Users with upload abilities can add new content through the **Plus** (**+**) button. Users with delete abilities can select any custom emoji to delete.

Note

Deleted emojis may take up to 24 hours to reflect for all users in the tenant. Users may clear the cache on their own devices to see the removal sooner.

## How to manage this feature

This feature can be managed through the Teams admin center. Admins have access to the following controls:

- Turn the feature on/off for the whole tenant via the Messaging Settings page (on by default).
- Set which users can create new emojis via the Messaging Policy groups (on for all users by default).
- Set which users can delete emojis via the Messaging Policy groups (off for all users except admins by default).

In the Teams Admin Center controls, go to **Messaging Settings** section and toggle the **use custom emojis** option, found under the **Custom emojis** section, on or off.

The **Messaging policies** section of the Teams admin center will allow you to turn the **Upload custom emojis** and **Delete custom emojis** settings on or off.

Note

Uploading custom emojis is enabled for all users by default, and the deletion of custom emojis is enabled for Admins by default.
