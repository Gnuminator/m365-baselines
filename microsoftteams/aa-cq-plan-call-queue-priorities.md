---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-call-queue-priorities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8GrzJDw4Oa/8HrXxgHkctqgZvwA="
last_modified: Fri, 04 Dec 2026 08:58:01 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-call-queue-priorities
sha256: 2af6f29ef3e30992ba6edfffe4f014fa7cb6add975084c0286d9e137bfb000c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Call priorities for Call Queues - Microsoft Teams

This article is for IT pros and administrators who want to implement **call priorities** for call queues.

## Call priorities

**Call priorities** ensure high-priority calls are at the front of the queue and presented to representatives (agents) first, while lower-priority calls are presented later.

When a representative becomes available to take a call, they receive the highest-priority call that has been waiting the longest. If there are multiple calls with the same priority level, the one that has been waiting the longest is presented to the representative first.

There are five different levels of call priority, 1 to 5, with 1 being the highest priority and 5 being the lowest priority:

1. Very High
2. High
3. Normal (default priority)
4. Low
5. Very Low

## Call priority call flow scenarios

### Scenario 1: Priority to callers based on dialed number

In this scenario, Contoso Support has a single Technical Support call queue that's open 24/7. Contoso's website and documentation provide their customers with the general number for all support requests. Customers who sign up for "enhanced support" are given a dedicated number to call. The enhanced support customers are given priority over other customers based on the level of enhanced support purchased.

Contoso Support defines the following call priorities for their resource accounts:

- **Priority 4** - Any customer calling the general support phone number.
- **Priority 3** - Customers calling the Bronze level support phone number.
- **Priority 2** - Customers calling the Silver level support phone number.
- **Priority 1** - Customers calling the Gold level support phone number.

Customers in the call queue are presented to representatives in the order of their priority. The Gold level customers are all presented first, followed by Silver, Bronze, and finally general support customers.

[![Diagram showing Scenario 1: callers to the general, Bronze, Silver, and Gold support numbers are assigned priorities 4, 3, 2, and 1 in the Technical Support call queue.](media/aa-cq/aa-cq-call-priorities-scenario-1.svg)](media/aa-cq/aa-cq-call-priorities-scenario-1.svg#lightbox)

### Scenario 2: Priority to callers based on auto attendant menu choices

In this scenario, Contoso Travel has a single Travel Support call queue for all travel inquiries. This call queue is associated with an auto attendant that provides callers with the following options:

>
> Thank you for calling Contoso Travel. If you are currently traveling and need immediate assistance, press 1. If you are calling to inquire about an existing booking, press 2. To make a new booking, press 3. For all other inquiries, press 4.

Callers who press 1 get top priority and connect to representatives first, followed by callers who press 2, 3, and 4 in decreasing order of priority.

[![Diagram showing Scenario 2: an auto attendant routes callers to the Travel Support call queue with priority set by the menu option pressed, 1 through 4.](media/aa-cq/aa-cq-call-priorities-scenario-2.svg)](media/aa-cq/aa-cq-call-priorities-scenario-2.svg#lightbox)

### Scenario 3: Priority to representatives transferring calls to another call queue

In this scenario, Contoso Finance Customer Service representatives triage calls and often transfer them to Tier 2 Support groups. Tier 2 Support groups can also take calls directly from customers. Contoso wants calls transferred from Customer Service to take priority over calls dialed directly into Tier 2 Support, as these callers have already waited and spoken with a representative.

[![Diagram showing Scenario 3: calls transferred from Customer Service receive higher priority in the Tier 2 Support call queue than calls dialed in directly.](media/aa-cq/aa-cq-call-priorities-scenario-3.svg)](media/aa-cq/aa-cq-call-priorities-scenario-3.svg#lightbox)

## Licensing requirements

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Known issues

None.
