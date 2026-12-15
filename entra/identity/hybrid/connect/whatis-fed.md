---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/whatis-fed
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "vsvvLDS/G3HYfGnm53DDFPlCjcY="
last_modified: Tue, 08 Dec 2026 13:48:16 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-fed
sha256: 2102154e7d6b9af313a2d6614cf5105df8ac17f5002d7de0011844aa2b936b84
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is federation with Microsoft Entra ID? - Microsoft Entra ID

Federation is a collection of domains that have established trust. The level of trust may vary, but typically includes authentication and almost always includes authorization. A typical federation might include several organizations with established trust for shared access to a set of resources.

You can federate your on-premises environment with Microsoft Entra ID and use this federation for authentication and authorization. This sign-in method ensures that all user authentication occurs on-premises. This method allows administrators to implement more rigorous levels of access control. Federation with AD FS and PingFederate is available.

![Federated identity](../media/whatis-hybrid-identity/federated-identity.png)

Tip

If you decide to use Federation with Active Directory Federation Services (AD FS), you can optionally set up password hash synchronization as a backup in case your AD FS infrastructure fails.
