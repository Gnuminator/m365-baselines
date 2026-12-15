---
source: https://learn.microsoft.com/sharepoint/spo-tenant-admin-readonly
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZtrwZhsgOYT7GBdwCh+AESnWzRA="
last_modified: Thu, 10 Dec 2026 01:08:05 GMT
learn_updated_at: 2026-12-10T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/spo-tenant-admin-readonly
sha256: f33d074410018fe1f943de83ee89f1d4a9aed0ebf3814a3ad1177981effbd7fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prepare for transitioning classic pages in SharePoint admin center - SharePoint in Microsoft 365

As part of this effort of [modernizing](/en-us/sharepoint/classic-user-created-page-deprecation) administration experiences in SharePoint admin center, the classic pages in the tenant admin site will no longer support edits. Depending on the page, the page will either move to read-only mode or be retired.

## Why this change is happening

Classic pages and legacy customization models rely on server-side rendering and custom scripting. These technologies can increase security risk, administrative complexity, and maintenance costs. They also limit the consistency, manageability, and pace of innovation available with modern experiences.

## What is changing

Once rolled out, classic pages in the tenant admin site of the SharePoint admin center will become either read-only or retired.

In-app banners on classic SharePoint admin site pages indicate the intended outcome for that page:

- **This page is becoming read-only**: You will still be able to open and view the page, but you can't save or edit it.
- **This page is being retired**: The page will be removed from active use and will no longer be available.

Note

Banner messaging is the authoritative indicator per page.

Some examples of affected pages are listed below. This is not a complete list, only some of the typically most used pages.

Examples of affected pages

- `adminrecyclebin.aspx`
- `appprincipals.aspx`
- `auditsettings.aspx`
- `contenttypesyndicationhubs.aspx`
- `deleteweb.aspx`
- `designgallery.aspx`
- `enablesearchconfigsettings.aspx`
- `enhancedsearch.aspx`
- `exportsearchconfiguration.aspx`
- `exporttranslations.aspx`
- `htmlfieldsecurity.aspx`
- `importsearchconfiguration.aspx`
- `importtranslations.aspx`
- `listmanagedproperties.aspx`
- `listqueryrules.aspx`
- `managefeatures.aspx`
- `manageresultsources.aspx`
- `manageresulttypes.aspx`
- `mcontent.aspx`
- `mngctype.aspx`
- `mngfield.aspx`
- `mngsiteadmin.aspx`
- `mngsubwebs.aspx`
- `muisetng.aspx`
- `navoptions.aspx`
- `people.aspx`
- `portal.aspx`
- `prjsetng.aspx`
- `quiklnch.aspx`
- `regionalsetng.aspx`
- `reghost.aspx`
- `siteadmin.aspx`
- `sitehealthcheck.aspx`
- `sitemanager.aspx`
- `siterss.aspx`
- `sitesubs.aspx`
- `siteupgrade.aspx`
- `srchvis.aspx`
- `storman.aspx`
- `termstoremanager.aspx`
- `topnav.aspx`
- `user.aspx`
- `vsubwebs.aspx`
- `wrksetng.aspx`

## Take action

- If the banner indicates **read-only**, use that page for reference only.
- If the banner indicates **retired**, use the modern admin experience.

## Impact to admins

- Existing operational workflows that depend on classic page edits might be interrupted after rollout.
- Read-only pages might remain useful for historical/reference visibility where applicable.
- Editing tasks must move to current supported [modern admin experiences](guide-to-sharepoint-modern-experience).

## More information

- [Upcoming changes to classic publishing sites, classic pages, and custom scripting in SharePoint Online](/en-us/sharepoint/classic-user-created-page-deprecation)
- [Guide to the modern experience in SharePoint](guide-to-sharepoint-modern-experience)
