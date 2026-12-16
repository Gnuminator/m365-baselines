---
source: https://learn.microsoft.com/exchange/new-features/discontinued-features-2019
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "h8+ZlGSyQHNdnOkUl0F66XaS8W4="
last_modified: Wed, 09 Dec 2026 22:26:12 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/new-features/discontinued-features-2019
sha256: c1cdd0e96f2e11725118f517b4a2e4837820d600aaa52e7a5a07b7ad0ed02077
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's discontinued in Exchange Server 2019

**APPLIES TO:**![no-img-16](../exchangeserver/media/no.png)2016 ![yes-img-19](../exchangeserver/media/yes.png)2019 ![no-img-se](../exchangeserver/media/no.png)Subscription Edition

Tip

Looking for what's discontinued in Exchange Server 2016? See [What's discontinued in Exchange Server 2016](discontinued-features-2016).

This topic discusses the components, features, and functionality that's been removed, discontinued, or replaced in Exchange 2019.

## Discontinued features from Exchange 2016 to Exchange 2019

This section lists the Exchange 2016 features that are no longer available in Exchange 2019.

### Architecture

| Feature | Comments and mitigation |
| --- | --- |
| Unified Messaging (UM) | Unified Messaging has been removed from Exchange 2019. We recommend that Exchange 2019 organizations transition to Skype for Business Cloud Voice Mail. |

## Discontinued features from Exchange 2013 to Exchange 2019

This section lists the Exchange 2013 features that are no longer available in Exchange 2019.

### Architecture

| Feature | Comments and mitigation |
| --- | --- |
| Unified Messaging (UM) | Unified Messaging has been removed from Exchange 2019. We recommend that Exchange 2019 organizations transition to Skype for Business Cloud Voice Mail. |
| Client Access server role | Client Access services that run on the Mailbox server role replaced the Client Access server role. The Mailbox server role now performs all functionality that was previously included with the Client Access server role. For more information about the new Mailbox server role, see [Exchange Server architecture](../architecture/architecture). |
| MAPI/CDO library | The MAPI/CDO library was replaced by Exchange Web Services (EWS), Exchange ActiveSync (EAS), and Representational State Transfer (REST) APIs. If an application uses the MAPI/CDO library, it needs to move to EWS or EAS to communicate with Exchange 2019. |

## De-emphasized features in Exchange 2019

The following features are being de-emphasized in Exchange 2019 and may not be included in future versions of Exchange.

- Third-party replication APIs
- RPC over HTTP
- Database availability group (DAG) support for failover cluster administrative access points
