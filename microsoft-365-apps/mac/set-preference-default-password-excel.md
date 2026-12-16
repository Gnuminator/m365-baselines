---
source: https://learn.microsoft.com/microsoft-365-apps/mac/set-preference-default-password-excel
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ctDcDVwTU+ht9xtuAPk+FjI2RiI="
last_modified: Sat, 05 Dec 2026 21:19:19 GMT
learn_updated_at: 2025-08-20T18:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/set-preference-default-password-excel
sha256: 91fd45e65ef9a2bd4512a33afdf85e37ae3242b7a7898a5d735fd47e8602a58a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set a preference for trying a default decryption password in Excel for Mac - Microsoft 365 Apps

***Applies to:*** *Excel for Mac, Excel Long Term Service Channel (LTSC) for Mac 2024, Excel LTSC for Mac 2021*

By default, when Excel opens an encrypted file, Excel tries to use a default password to decrypt the file. This preference prevents Excel, version 16.20 or later, from trying a default decryption password.

Use the following information to configure a policy:

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.Excel |
| **Key** | TryDefaultPassword |
| **Data Type** | Boolean |
| **Possible values** | No  Yes *(default)* |

The following example sets the option so that Excel doesn't try a default password when opening an encrypted file:

```console
defaults write com.microsoft.Excel TryDefaultPassword -bool No
```

This key is CFPreferences-compatible, which means that it can be set by using enterprise management software for Mac, such as Jamf Pro.
