---
source: https://learn.microsoft.com/entra/external-id/current-limitations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aoF0bdJ4ompTvEfFyz7rgFuKJEI="
last_modified: Tue, 08 Dec 2026 11:15:05 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/current-limitations
sha256: f459fe3fed152309ce53f7e1ceb0a104ebb0c2a1c7daf48fdbd38c9d45792b41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Limitations of B2B collaboration - Microsoft Entra External ID

Microsoft Entra B2B collaboration is currently subject to the limitations described in this article.

## Possible double multifactor authentication

With Microsoft Entra B2B, you can enforce multifactor authentication at the resource organization (the inviting organization). The reasons for this approach are detailed in [Conditional Access for B2B collaboration users](authentication-conditional-access). If a partner already has multifactor authentication set up and enforced, their users might have to perform the authentication once in their home organization and then again in yours.

## Instant-on

In the B2B collaboration flows, we add users to the directory and dynamically update them during invitation redemption, app assignment, and so on. The updates and writes ordinarily happen in one directory instance and must be replicated across all instances. Replication is completed once all instances are updated. Sometimes when the object is written or updated in one instance and the call to retrieve this object is to another instance, replication latencies can occur. If that happens, refresh or retry to help. If you're writing an app using our API, then retries with some back-off is a good, defensive practice to alleviate this issue.

## Microsoft Entra directories

Microsoft Entra B2B is subject to Microsoft Entra service directory limits. For details about the number of directories a user can create and the number of directories to which a user or guest user can belong, see [Microsoft Entra service limits and restrictions](../identity/users/directory-service-limits-restrictions).
