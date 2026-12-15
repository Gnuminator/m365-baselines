---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-nesting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZjYcMTWDke3wirQ8OX7oqnT21I8="
last_modified: Fri, 04 Dec 2026 03:36:38 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-nesting
sha256: 3dceca8a25f75df15d7e447a4f5b1a32901ab8eb73e50dd76e9e80df34e435e4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Nested Call Flows - Microsoft Teams

This article is for IT pros and administrators who want to link Teams Phone Agents, Auto Attendants, and Call Queues to build multi-level call flows.

## Nested call flows

A nested call flow is when a parent voice application routes calls to another voice application. The second voice application is *nested* behind the first one.

In this example, the Travel call queue is nested behind an auto attendant:

[![Diagram showing a Travel Support call queue nested behind an auto attendant.](media/aa-cq/aa-cq-call-priorities-scenario-2.svg)](media/aa-cq/aa-cq-call-priorities-scenario-2.svg#lightbox)

## How to nest call flows

You can nest Teams Phone Agents, Auto Attendants, and Call Queues in two ways: directly reference the voice application you want nested, or reference the resource account assigned to it. Each method is described in the following sections.

### Directly reference the Teams Phone Agent, Auto Attendant, or Call Queue

The first Teams Phone Agent, Auto Attendant, or Call Queue that answers the calls requires a resource account and associated licensing. Nested Teams Phone Agents, Auto Attendants, or Call Queues that receive calls from the Teams Phone Agent, Auto Attendant, or Call Queue that already answered the call don't need a resource account, even if they end up transferring calls externally.

When you nest Teams Phone Agents, Auto Attendants, or Call Queues this way, license the resource account on the first voice application receiving the call.

Nesting without resource accounts is the recommended approach. This method removes the need to create and license extra resource accounts. It also makes routing flows easier to understand and manage.

However, there might be times when you need to nest with resource accounts. For example, when representatives (agents) in a call queue receive a call, how the call arrived in the queue determines the information in the toast. If the call was transferred to the queue without a resource account, the representative receives the name of the call queue in the toast. If the call was transferred to the queue through a resource account, the representative receives the display name of the resource account.

### Reference the resource account assigned to the Teams Phone Agent, Auto Attendant, or Call Queue

Each resource account must have a Teams Phone Resource Account license.

Important

Nesting without a resource account isn't supported for [Authorized users](aa-cq-plan-authorized-users) in Queues App. If you nest a Teams Phone Agent, Auto Attendant, or Call Queue without a resource account, authorized users can't edit them.

Make sure to review the next article that outlines how your choice of nesting affects historical reporting.
