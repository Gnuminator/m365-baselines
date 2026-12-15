---
source: https://learn.microsoft.com/entra/identity/hybrid/exchange-hybrid-writeback
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "cV3uqmdNM+Ur9h0u47sc8o5DvA0="
last_modified: Sat, 05 Dec 2026 09:54:22 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/exchange-hybrid-writeback
sha256: e30f0c2ebe56b128e98a2c79c4331c175f071afd66b5493602e5fb96e1687650
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange hybrid writeback with sync - Microsoft Entra ID

A hybrid deployment offers organizations the ability to extend the feature-rich experience and administrative control they have with their existing on-premises Microsoft Exchange organization to the cloud. A hybrid deployment provides the seamless look and feel of a single Exchange organization between an on-premises Exchange organization and Exchange Online.

To accomplish this scenario and allow your on-premises users to take full advantage of Exchange online, attributes from the cloud, must be written back to your on-premises users. Both cloud sync or connect sync can write back the attributes.

[![Conceptual image of exchange hybrid scenario.](cloud-sync/media/exchange-hybrid/exchange-hybrid.png)](cloud-sync/media/exchange-hybrid/exchange-hybrid.png#lightbox)

## Cloud sync

You can enable this scenario using cloud sync by ensuring you're using the latest provisioning agent and following the documentation. For more information, see [Exchange hybrid writeback with cloud sync](cloud-sync/exchange-hybrid)

## Connect sync

You can enable the connect sync scenario through the installer. By selecting custom install, you can choose Exchange hybrid writeback. For more information, see [custom install for connect sync](connect/how-to-connect-install-custom)
