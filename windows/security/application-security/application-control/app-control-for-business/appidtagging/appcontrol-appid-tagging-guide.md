---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/appidtagging/appcontrol-appid-tagging-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fSVyPkFgqEzrd/tPbpDb46B7XYU="
last_modified: Sat, 05 Dec 2026 06:50:25 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appidtagging/appcontrol-appid-tagging-guide
sha256: dc481cb478218b1b4a90d644dc181fbc6a642c297963d1d22460829a6e354b1e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Designing, creating, managing, and troubleshooting App Control for Business AppId Tagging policies

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

## AppId Tagging Feature Overview

The Application ID (AppId) Tagging Policy feature, while based off App Control for Business, doesn't control whether applications run. AppId Tagging policies can be used to mark the processes of the running application with a customizable tag defined in the policy. Application processes that pass the AppId policy receive the tag while failing applications don't.

## AppId Tagging Feature Availability

The App Control AppId Tagging feature is available on the following versions of the Windows platform:

Client:

- Windows 10 20H1, 20H2, and 21H1 versions only
- Windows 11

Server:

- Windows Server 2022
