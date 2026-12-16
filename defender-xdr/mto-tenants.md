---
source: https://learn.microsoft.com/defender-xdr/mto-tenants
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Gl46QYJSazUL3d2WIUwsSVpPT48="
last_modified: Sat, 05 Dec 2026 09:24:00 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/mto-tenants
sha256: d9d52130a9982b3ef0f4b96351994d76b8c980d8294ba352bdea76845df925c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage tenants with Microsoft Defender multitenant management - Microsoft Defender XDR

Add or remove tenants from the settings page in Microsoft Defender multitenant management.

## View the tenants page

To view the list of tenants that appear in multitenant management, go to [Settings page](https://mto.security.microsoft.com/mtosettings) in Microsoft Defender multitenant management:

[![Screenshot of Microsoft Defender multitenant management](media/mto-tenants/mto-tenant-settings.png)](media/mto-tenants/mto-tenant-settings.png#lightbox)

From the **Settings** page you can:

- **Add a tenant**: Select **Add tenants** &gt; Choose the tenants to want to add &gt; Select **Add tenant**.
- Select a tenant from the list to open the [Microsoft Defender portal](https://security.microsoft.com) for that tenant.
- **Remove a tenant**: Select the tenant you'd like to remove &gt; select **Remove**.

## Multitenant management status indicator

The multitenant management status indicator provides information on whether data issues exist for the page you're viewing, such as data loading issues or permissions issues. The indicator appears in the bottom right corner of the page:

When no issue exists, the status indicator is a green tick:

- ![No data issues](media/mto-tenants/mto_nodata_issue.png)

When an issue exists, the status indicator shows a red warning sign:

- ![data issues](media/mto-tenants/mto-data-issues.png)

Hovering over the red warning sign displays the issues that occurred and the tenant information. By expanding each section, you see all the tenants with this issue.

- ![tenant data issues](media/mto-tenants/mto-tenantdata-issues.png)
