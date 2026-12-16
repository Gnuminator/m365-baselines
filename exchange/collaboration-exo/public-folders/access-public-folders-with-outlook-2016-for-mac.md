---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/access-public-folders-with-outlook-2016-for-mac
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jT05PF6akJhEyL180fNxL2tqzWQ="
last_modified: Wed, 09 Dec 2026 22:03:50 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/access-public-folders-with-outlook-2016-for-mac
sha256: 24acc2e91b37fe7041a2b7398d7de6c74c8c01b997db933f78f2ebd855ad019d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Accessing public folders with Outlook 2016 for Mac in Exchange Online

**Summary**: The most recent supported Exchange topologies that allow users to access public folders with Outlook 2016 for Mac.

Users of Outlook 2016 for Mac can now access public folders in Exchange Online in many different topologies.

## Outlook 2016 or 2019 for Mac

With the April 2016 update for Outlook 2016 for Mac, as well as CU14 for Exchange 2013 and CU2 for Exchange 2016, the above scenario will now work for Outlook 2016 or 2019 for Mac clients.

The following table summarizes the supported topologies for users with Outlook 2016 for Mac clients trying to access public folders in Exchange Online.

Note

The scenarios shown in the following table assume that the April 2016 update for Outlook 2016 for Mac has been applied to all clients.

| Public folders are deployed on... | User mailbox is on Exchange 2010 SP3 or later | User mailbox is on Exchange 2013 CU13 or later | User mailbox is on Exchange 2016 CU2 or later | User mailbox is in Microsoft 365, Office 365, or Exchange Online |
| --- | --- | --- | --- | --- |
| Exchange Server 2010 SP3 or later | Supported | Supported | Supported | Not supported |
| Exchange Server 2013 CU13 or later | Not supported | Supported | Supported | Supported |
| Exchange Server 2016 CU2 or later | Not supported | Supported | Supported | Supported |
| Microsoft 365, Office 365, or Exchange Online | Not supported | Supported | Supported | Supported |

The following articles describe how to deploy public folders in your Exchange organization in a coexistence or hybrid topology. As long as your Outlook 2016 for Mac clients have installed the April 2016 update, they'll be able to access public folders in the configurations detailed in these articles:

- [Configure legacy public folders where user mailboxes are on Exchange 2013 servers](../../configure-legacy-public-folders-where-user-mailboxes-are-on-exchange-2013-servers-exchange-2013-help)
- [Configure Exchange 2013 public folders for a hybrid deployment](../../hybrid-deployment/set-up-modern-hybrid-public-folders)
- [Configure Exchange Online public folders for a hybrid deployment](set-up-exo-hybrid-public-folders)
