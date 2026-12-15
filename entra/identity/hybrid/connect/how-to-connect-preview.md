---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-preview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JYGqs3j0PboWBf2LAqwXk7SuKKI="
last_modified: Tue, 08 Dec 2026 19:52:49 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-preview
sha256: d793ed22de4d32d61eb1946cc9d7f389f52d54064f9cb32cac82bcb4f48e805d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: Features in preview - Microsoft Entra ID

This topic describes how to use features currently in preview.

## Microsoft Entra Connect Sync V2 endpoint API

We've deployed a new endpoint (API) for Microsoft Entra Connect that improves the synchronization service operations performance for Microsoft Entra ID. By utilizing the new V2 endpoint, you'll experience noticeable performance gains on export and import to Microsoft Entra ID. This new endpoint also supports syncing groups with up to 250k members. Using this endpoint also allows you to write back Microsoft 365 unified groups, with no maximum membership limit, to your on-premises Active Directory, when group writeback is enabled. For more information, see [Microsoft Entra Connect Sync V2 endpoint API](how-to-connect-sync-endpoint-api-v2).

## User writeback

Important

The user writeback preview feature was removed in the August 2015 update to Microsoft Entra Connect. If you have enabled it, then you should disable this feature.
