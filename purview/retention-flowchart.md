---
source: https://learn.microsoft.com/purview/retention-flowchart
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "aK2OpTmRpMuhsOqn4Grv6CR6yHE="
last_modified: Wed, 09 Dec 2026 06:50:28 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/retention-flowchart
sha256: 4add7208af5f5e62a28425dfe2f27a8aa6f93dd45f1a6305ff0b984276493f64
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Flowchart to determine when an item is retained or deleted

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

Use the following flowchart to apply the [principles of retention](retention#the-principles-of-retention-or-what-takes-precedence) to an item to determine if the system will retain it or permanently delete it as a result of a retention label or retention policy.

This logic flow is used for an item when any of the following conditions apply:

- There's more than one retention policy applied
- There's a retention label and one or more retention policies
- The item isn't subject to [priority cleanup](priority-cleanup)

When an item is subject to an eDiscovery hold (or the older technologies of Litigation hold or In-Place Hold), unless it is also subject to priority cleanup, it is always retained before the decision flows for retention policies and a retention label.

If any of the terms used in this flowchart are unfamiliar to you, see [Learn about retention policies and retention labels](retention).

![Flowchart to determine when an item will be retained or permanently deleted.](media/retention-flowchart.svg)

Note

It's important to distinguish between the longest retention period for the item vs. the longest specified period in a retention policy or label. And similarly, between the shortest expiry date for the item vs. the shortest specified period in a retention policy.

For more information, see the explanation after the graphic in the [principles of retention](retention#the-principles-of-retention-or-what-takes-precedence) section.
