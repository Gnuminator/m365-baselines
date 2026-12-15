---
source: https://learn.microsoft.com/microsoftteams/phones/shared-line-keys-resource-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "F8aP4pfnsN1JiyRmrInsoulUNQ4="
last_modified: Mon, 07 Dec 2026 15:57:12 GMT
learn_updated_at: 2026-12-07T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/phones/shared-line-keys-resource-accounts
sha256: 64789875ef8445279f8920a06ea49fe990224ca71df3e6c2bcf3b8a5a1efc6cb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use shared line keys on Teams phones - Microsoft Teams

Note

Call delegation on resource accounts is available only for customers participating in the private preview. A general availability date hasn't been set.

With call delegation for resource accounts, also known as shared line appearance on resource accounts or office shared line, Teams phones can show a shared call on the same numbered line. Line keys show whether a line is idle, ringing, in use, or on hold. Use the keys to answer a call, make a call for the resource account, pick up a held call, or join an active call, depending on the permissions your admin assigns.

## Before you begin

Use a Teams phone already configured with shared line keys for the resource account you support. If you don't see the shared lines, contact your admin. For resource account settings and delegate permissions, see [Set up call delegation for resource accounts](../call-delegation-resource-accounts-setup).

## How line numbers are assigned

This article uses a resource account named **Front desk**, which could be the main number for a retail store. The common area phones at the front counter are its delegates. If each phone has four keys assigned to this resource account, the keys represent lines 1 through 4 for **Front desk**. Your phones use your resource account's name instead.

- A shared call presented to delegates uses a free line. Phones with a key for that line show the call on the same numbered line.
- A call keeps its line number when you put it on hold, pick it up from another phone, or join it.
- When a call ends, its line becomes free again.

The number of line keys on your phone doesn't set the number of calls the resource account can present to delegates. For more information about that limit, see [How calls are routed with call delegation for resource accounts](../call-delegation-resource-accounts-routing).

## Manage calls on a shared line

| Task | What to do |
| --- | --- |
| Answer an incoming call | Press the ringing line key or select **Answer**. The other delegate phones stop ringing for that call |
| Make a call for the resource account | Press an idle shared line key and dial the number. The call uses the resource account's number as caller ID |
| Pick up a held call | Press the shared line key for the held call. You need permission to pick up held calls |
| Join an active call | Press the shared line key for the active call. You need permission to join active calls |
