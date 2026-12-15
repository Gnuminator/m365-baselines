---
source: https://learn.microsoft.com/microsoftteams/call-delegation-resource-accounts-routing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IGSk62VMGjo7Z0iXOFitJq5bUQA="
last_modified: Mon, 07 Dec 2026 15:56:04 GMT
learn_updated_at: 2026-12-07T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/call-delegation-resource-accounts-routing
sha256: bc6c770340df87be25eabb30e2720b501289ad5915c9ccc38e350ad64ed67412
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How calls are routed with call delegation for resource accounts - Microsoft Teams

Note

Call delegation on resource accounts is available only for customers participating in the private preview. A general availability date hasn't been set.

This article explains how incoming calls are handled with call delegation for resource accounts, also known as shared line appearance on resource accounts or office shared line. Unless noted, the examples assume the delegates are common area phones that are signed in and idle.

## Standalone resource account

A standalone resource account isn't associated with a Teams Phone Agent, auto attendant, or call queue. It doesn't support time-of-day routing. Set **Call forward type** to **Delegates** to ring delegates with permission to receive calls.

| Call forward type | Unanswered settings | What happens |
| --- | --- | --- |
| **Delegates** | A person | Eligible delegates ring. If no one answers within the configured ring time, the call forwards to that person |
| **Delegates** | A phone number | Eligible delegates ring. If no one answers within the configured ring time, the call forwards to that number |
| **Delegates** | Another resource account | Eligible delegates ring. If no one answers within the configured ring time, the call transfers to that resource account |
| **Delegates** | Shared voicemail via an auto attendant resource account | Eligible delegates ring. If no one answers within the configured ring time, the auto attendant can route the caller to shared voicemail |
| Direct forwarding to a destination | Not applicable | The call goes straight to the forwarding destination without ringing delegates first |

## Resource account associated with a Teams Phone Agent or auto attendant

Set the resource account's **Call forward type** to **None** if you want the Teams Phone Agent or auto attendant to handle incoming calls. Choose **Ring delegates first** separately for the business-hours, after-hours, and holiday call flows.

| Call forward type | Ring delegates first | Unanswered settings | What happens |
| --- | --- | --- | --- |
| **None** | On for the active call flow | An unanswered destination is configured | Eligible delegates ring without the Teams Phone Agent or auto attendant playing its opening menu. If no delegate answers, the call follows the configured unanswered route |
| **None** | Off | Not applicable | The regular Teams Phone Agent or auto attendant call flow runs |
| Direct forwarding to a destination | On or off | Not applicable | Forwarding takes precedence. The Teams Phone Agent or auto attendant call flow doesn't run |

## Send calls to delegates from a voice app

A Teams Phone Agent or auto attendant can use a menu option to direct callers to a standalone resource account that's configured to ring its delegates. This is separate from ringing delegates assigned to the Teams Phone Agent or auto attendant's own resource account.

## Concurrent call limit

**Maximum concurrent calls** controls how many calls the resource account can present to delegates at once. The limit applies to the resource account, not to each phone. If the limit is reached, extra incoming calls aren't presented to delegates. Configure an unanswered destination and verify that calls reach it when the limit is reached.

The number of line keys assigned to a phone doesn't change the concurrent call limit. For more information about what the keys show, see [Use shared line keys on Teams phones](phones/shared-line-keys-resource-accounts).
