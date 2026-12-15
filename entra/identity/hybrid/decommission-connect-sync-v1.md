---
source: https://learn.microsoft.com/entra/identity/hybrid/decommission-connect-sync-v1
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "7DvgjmMRcL6+oe2ncqZx7PnWDfI="
last_modified: Tue, 08 Dec 2026 09:48:51 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/decommission-connect-sync-v1
sha256: f1e08423c5ac685283f2b3f0dc33fd6040720ef7ed8bc21643a8c86c394d3a3a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Decommissioning Azure AD Connect V1 - Microsoft Entra ID

The one-year advanced notice of Azure AD Connect V1's retirement was announced in August 2021. As of August 31, 2022, all V1 versions went out of support and were subject to stop working unexpectedly at any point.

On **October 1, 2023**, Microsoft Entra cloud services stopped accepting connections from Azure AD Connect V1 servers, and identities no longer synchronize.

If you're still using Azure AD Connect V1, you must take action immediately.

## Migrate to cloud sync

Before moving to Microsoft Entra Connect Sync, you should see if cloud sync is right for you instead. Cloud sync uses a light-weight provisioning agent and is fully configurable through the portal. To choose the best sync tool for your situation, use the [supported sync scenarios comparison.](common-scenarios)

Based on your environment and needs, you may qualify for moving to cloud sync. For a comparison of cloud sync and connect sync, see [Comparison between cloud sync and connect sync](cloud-sync/connect-to-cloud-sync-decision-guide#comparison-between-microsoft-entra-connect-and-cloud-sync). To learn more, read [What is cloud sync?](cloud-sync/what-is-cloud-sync) and [What is the provisioning agent?](cloud-sync/what-is-provisioning-agent)

## Migrating to Microsoft Entra Connect V2

If you aren't yet eligible to move to cloud sync, use this table for more information on migrating to V2.

| Title | Description |
| --- | --- |
| [Information on deprecation](connect/deprecated-azure-ad-connect) | Information on Azure AD Connect V1 deprecation |
| [What is Microsoft Entra Connect V2?](connect/whatis-azure-ad-connect-v2) | Information on the latest version of Microsoft Entra Connect |
| [Upgrading from a previous version](connect/how-to-upgrade-previous-version) | Information on moving from one version of Microsoft Entra Connect to another |

## Frequently asked questions
