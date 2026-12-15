---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-check-web-content-filtering-categories
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nxiTUBKUltsGCP+arZWWsqJa2uc="
last_modified: Sat, 05 Dec 2026 09:50:38 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-check-web-content-filtering-categories
sha256: 9bec8a8aa0c3583b151f0f3ec6feb85e8b50c1d57a56633c817e1b55c5047482
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check web content filtering categories (preview) - Global Secure Access

## Overview

The article shows how to use the web category checker tool to determine which content category a given Uniform Resource Locator (URL) belongs to. The tool is currently available only via Microsoft Graph API.

## How to use the Web category checker

1. Sign in to Graph Explorer at https://aka.ms/ge as a Global Secure Access Administrator.
2. Set the HTTP method to **GET** and the API version to **beta**.
3. Use the following request format, replacing example.com with the host/path you want to check (for example, `msn.com/en-us/sports`):

```http
GET https://graph.microsoft.com/beta/networkaccess/connectivity/microsoft.graph.networkaccess.getWebCategoriesByUrl(url='@url')?@url=example.com
```

Example:

```http
GET https://graph.microsoft.com/beta/networkaccess/connectivity/microsoft.graph.networkaccess.getWebCategoriesByUrl(url='@url')?@url=msn.com/en-us/sports
```

Note

- If the URL contains characters that need encoding (for example, spaces or query strings), URL-encode the `@url` value.
- The feature is API-only at the moment; there's no UI in the Microsoft Entra admin center for this feature.

## Responses

- 200 OK — The API returns JSON containing category information for the supplied URL. Example (illustrative):

```json
{
    "@odata.context": "https://graph.microsoft.com/beta/$metadata#microsoft.graph.networkaccess.webCategory",
    "name": "Sports",
    "displayName": "Sports",
    "group": "GeneralSurfing"
}
```
