---
source: https://learn.microsoft.com/windows/client-management/mdm/cleanpc-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8rKTrLOUP4oPczbiPsaGGfCP5ZA="
last_modified: Fri, 04 Dec 2026 05:46:31 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/cleanpc-csp
sha256: 953e2ba74ec1faa742ec7bca59e42d461da4bb66725acea033df658f173579d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# CleanPC CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | No | No |
| Windows SE | No | No |
| Business | No | No |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The CleanPC configuration service provider (CSP) allows removal of user-installed and pre-installed applications, with the option to persist user data. This CSP was added in Windows 10, version 1703.

The following shows the CleanPC configuration service provider in tree format.

```
./Device/Vendor/MSFT
CleanPC
----CleanPCWithoutRetainingUserData
----CleanPCRetainingUserData
```

**./Device/Vendor/MSFT/CleanPC**

The root node for the CleanPC configuration service provider.

**CleanPCWithoutRetainingUserData**

An integer specifying a CleanPC operation without any retention of user data.

The only supported operation is Execute.

**CleanPCRetainingUserData**

An integer specifying a CleanPC operation with retention of user data.

The only supported operation is Execute.
