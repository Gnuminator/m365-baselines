---
source: https://learn.microsoft.com/sharepoint/caution-changing-time-zone-sharepoint-admin-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bSBRrn1I0orkrimDGjF3w9iZOdo="
last_modified: Fri, 04 Dec 2026 08:08:53 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/caution-changing-time-zone-sharepoint-admin-center
sha256: 6a0363b80b660f07cec80311d26f01b4f3d95cf9a25ffeb4acb02898c706ccda
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Best practices for changing site creation time zone display in SharePoint admin center - SharePoint in Microsoft 365

As a SharePoint admin, sometimes you may have the need to change the displayed creation time zone of the **Active sites** page in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219). Instead of changing the time zone setting of the SharePoint admin center itself, we recommend using [user-level settings](https://support.microsoft.com/office/change-your-personal-language-and-region-settings-caa1fccc-bcdb-42f3-9e5b-45957647ffd7) for time zone and locale change.

[![Screenshot showing creation dates in SharePoint admin center.](sharepointonline/media/spac/creation-dates-sharepoint-admin-center.png)](sharepointonline/media/spac/creation-dates-sharepoint-admin-center.png#lightbox)

## What can happen when you change the time zone in SharePoint admin center

You can change the time zone for the SharePoint admin center by adding `"_layouts/15/regionalsetting.aspx"` to the end of your admin center URL. For example: `https://contoso-admin.sharepoint.com/_layouts/15/regionalsetting.aspx`.

By default, the SharePoint admin center uses Pacific Time (PST). When you create a new SharePoint site, it inherits the current time zone setting from the admin center. If you change the time zone of the SharePoint admin center after sites have already been created, new sites will use the updated time zone, but existing sites will keep their original time zone for creation dates. This can lead to confusion and reporting issues, as older sites may display creation timestamps based on the previous time zone, while newer sites reflect the new setting.

## What we recommend: use user-level settings for Time Zone and Locale

To avoid time stamp misalignments on the **Active sites** page in SharePoint admin center, we recommend using [user-level settings](https://support.microsoft.com/office/change-your-personal-language-and-region-settings-caa1fccc-bcdb-42f3-9e5b-45957647ffd7) for time zone and locale instead of directly changing the SharePoint admin center's time zone settings. User-level time zone and locale settings affect how times are displayed in Outlook, SharePoint, and other Microsoft 365 services.

Note

If your organization enforces tenant-level time zone settings, personal changes may be overridden. Changes may take a few minutes to propagate across services.
