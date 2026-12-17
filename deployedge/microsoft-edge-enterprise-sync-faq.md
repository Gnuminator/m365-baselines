---
source: https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync-faq
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ixDmjm9BXSl6VcAQTQrRGWW508E="
last_modified: Fri, 04 Dec 2026 14:55:43 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-enterprise-sync-faq
sha256: 75f5b1a98623c99a803a34f981f581786acba5ca49adbb6909f17446667e7201
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge enterprise sync FAQ

This article answers frequently asked questions about enterprise sync for Microsoft Edge version 77 or later.

## Security and Server/Data compliance

### Is the synced data encrypted?

Yes, the data is encrypted in transport using TLS 1.2 or greater. All data types are additionally encrypted at rest in Microsoft's service using AES128. All data types except the data used for open tab and history sync are additionally encrypted before leaving the user's device with keys managed via the [Azure Information Protection](microsoft-edge-policies#restrictsignintopattern) policy.

### Why isn't there more client-side encryption on open tab and history data?

To reduce resource utilization on end-user devices, history data is generated server-side based on open tab roaming data. This process wouldn't be possible with client-side encryption of this data. To disable open tab and history sync, apply the [SavingBrowserHistoryDisabled](microsoft-edge-policies#savingbrowserhistorydisabled) or [SyncTypesListDisabled](microsoft-edge-policies#synctypeslistdisabled) policies.

### Can tenant admins bring their own key?

Yes, through [Microsoft Purview Information Protection | Microsoft Security](https://www.microsoft.com/en-us/security/business/information-protection/microsoft-purview-information-protection).

### Where is Microsoft Edge sync data stored?

Synced data for Microsoft Entra accounts is stored on secure servers according to the tenant ID. For example, the data for a tenant that is registered in the United States is stored in servers geo-located for that region and uses the same storage solution as Office applications.

### Does the data ever leave Microsoft's cloud, aside from syncing to Microsoft Edge?

No.

### What terms of service does enterprise sync fall under?

Terms of service for Microsoft Edge sync fall under the Microsoft software license viewable in Microsoft Edge at *edge://terms*. Your Microsoft Entra subscription and terms of service ultimately fall under Microsoft's [Online Service Terms](https://www.microsoft.com/licensing/product-licensing/products).

### Does Microsoft Edge support Government Community Cloud (GCC) High and Azure Government Department of Defense (DoD) Cloud compliance?

Not today. For customers in the GCC High cloud and Azure Government DoD cloud, Microsoft Edge sync is disabled.

### Does Microsoft Edge sync support Microsoft Azure operated by 21Vianet?

Not today. For customers in Microsoft Azure operated by 21Vianet, Microsoft Edge sync isn't supported.

## Applying Sync

### Is Microsoft Edge sync based on Enterprise State Roaming?

No. ESR can be used to enable sync, but Microsoft Edge sync isn't a part of ESR. For more information, see [Microsoft Edge Sync](/en-us/DeployEdge/microsoft-edge-enterprise-sync) and [Microsoft Edge and Enterprise State Roaming](/en-us/DeployEdge/microsoft-edge-enterprise-state-roaming).

### Will Microsoft Edge ever support syncing between Microsoft Edge and IE?

There are no plans to support this syncing. If you still need IE in your environment to support legacy apps, consider our [new IE mode](edge-ie-mode).

### Will Microsoft Edge sync with Microsoft Edge Legacy?

No, it won't. We believe connecting these two ecosystems lead to compromises in the reliability of sync in the Microsoft Edge. We ensure that existing data is migrated to the Microsoft Edge. Users will also be able to import data from browser of their choice, which also means that Microsoft Edge won't have a way to sync with IE.

## Managing Sync

### Is it possible to stop my users from syncing with a personal tenant?

Not directly, but you can determine which profiles can sign on to Microsoft Edge using the [RestrictSigninToPattern](microsoft-edge-policies#restrictsignintopattern) policy.

### Is it possible to prevent sign-in and sync with an enterprise account on an unmanaged/non-compliant device?

You can prevent users from signing in and syncing with an enterprise account in Microsoft Edge on unmanaged or noncompliant Windows, iOS, and Android devices by using Mobile Application Management (MAM) without requiring device enrollment.

To enforce this, configure a Conditional Access policy targeting the Microsoft Edge app and apply MAM settings. This blocks both sign-in and sync on devices that don't meet compliance or management requirements, while preserving access on managed devices.

**Note:** Blocking Edge sign-in and sync using MAM isn't currently supported on iOS.

For more details, see: [Data protection for Windows MAM | Microsoft Learn](/en-us/intune/intune-service/apps/protect-mam-windows#conditional-access-compliance-1)
