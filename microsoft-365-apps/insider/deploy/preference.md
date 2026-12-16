---
source: https://learn.microsoft.com/microsoft-365-apps/insider/deploy/preference
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "slIEhnD2VikQMdu8sySJP/RTYmk="
last_modified: Sat, 05 Dec 2026 21:18:59 GMT
learn_updated_at: 2025-08-22T20:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/insider/deploy/preference
sha256: b539760544ae3992dc287e5d5fc759de6dafcf766f4f80b6b87fa7ef19bbd100
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provide Mac users with Microsoft 365 Insider by using a preference - Microsoft 365 Insider

As the admin, you might want to choose which Mac users have Microsoft 365 Insider. You can make that choice by using a preference.

The following table provides the information needed to set the preference.

| Category | Details |
| --- | --- |
| Domain | com.microsoft.autoupdate2 |
| Key | ChannelName |
| Possible values | Current  Preview  Beta |

For example, if you want certain Mac users to have Current Channel (Preview), set the value to Preview. If you no longer want Mac users to have Microsoft 365 Insider, change the value to Current.

Note

- Keep in mind that Beta Channel isn't supported.
- This key is CFPreferences-compatible, which means that it can be set by using enterprise management software for Mac, such as Jamf Pro.
- If you want to let your Mac users choose their Microsoft 365 Insider channel for themselves, they can use [Microsoft AutoUpdate](microsoft-autoupdate).
