---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-feeds
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gxBp7hB5xwHAUnh4O4MK27iLUAY="
last_modified: Fri, 04 Dec 2026 05:44:05 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-feeds
sha256: d7c7a8152f7f293d0761a7b7fcbede08c100f713fa9b3037949a2310cd5afa28
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policy CSP - Feeds

## Feeds policies

    - Feeds/FeedsEnabled

**Feeds/FeedsEnabled**

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | No |
| Windows SE | No | No |
| Business | Yes | No |
| Enterprise | Yes | No |
| Education | Yes | No |

[Scope](policy-configuration-service-provider#policy-scope):

- Machine

This policy setting specifies, whether news and interests is allowed on the device.

The values for this policy are 1 and 0. This policy defaults to 1.

- 1 - Default - News and interests feature will be allowed on the taskbar. The settings UI will be present in Taskbar context menu, and users will be able to turn off or switch mode.
- 0 - News and interests feature will be turned off completely, and the settings UI in Taskbar context menu will be removed.

ADMX Info:

- GP Friendly name: *Enable news and interests on the taskbar*
- GP name: *FeedsEnabled*
- GP path: *Windows Components\News and interests*
- GP ADMX file name: *Feeds.admx*
