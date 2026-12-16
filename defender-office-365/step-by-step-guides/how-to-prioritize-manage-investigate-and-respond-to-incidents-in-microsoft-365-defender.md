---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/how-to-prioritize-manage-investigate-and-respond-to-incidents-in-microsoft-365-defender
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h4Tz8Amnt7ObcbU25UGmEddXM9E="
last_modified: Sat, 05 Dec 2026 09:23:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/how-to-prioritize-manage-investigate-and-respond-to-incidents-in-microsoft-365-defender
sha256: dc3fc72bee97f092c82c0f8cd74ec3c558f671a9d27b59deeb5397cff535cce3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prioritize, manage, investigate, and respond to incidents in Microsoft Defender XDR - Microsoft Defender for Office 365

When alerts are triggered in Microsoft Defender, automated investigation and response (AIR) begins and hunts throughout an organization's subscription, determine the impact and scope of the threat, and collate the information into a single Incident so that admins don't have to manage multiple incidents.

## Prerequisites

Before you begin, make sure you have the following licensing and permissions:

- Microsoft Defender for Office 365 Plan 2 or higher
- Sufficient permissions (Security reader, security operations, or security administrator, plus [Search and purge](../mdo-portal-permissions) role)

## Prioritize & manage Incidents

Navigate to the security portal Incidents page https://security.microsoft.com/incidents.

When the Incident page loads you can filter and prioritize by clicking columns to sort the actions or press Filters to apply a filter such as data source, tags or state.

Now you have a prioritized list of incidents, from which you can select to rename, assign, classify, tag, change the status or add comments via the **Manage incidents** button.

Use the filters to make sure Microsoft Defender for Office 365 items are included.

If you're looking for specific alerts, either use the incident search capability (*Search for name or ID*) or consider using the alert queue filtering by alert title, severity, or another alert attribute.

## Investigate & Respond to Incidents

After you have prioritized your incident queue, select the Incident you'd like to investigate to load the incidents Overview page. You see useful information, such as *MITRE ATT&CK techniques observed* and a *timeline of the attack*.

The tabs at the top of the incident page allow you to explore more details such as the affected users, mailboxes, endpoints, and et cetera.

The *Evidence and Response* tab shows items identified as related to the alert that triggered the investigation.

Any items showing as *Pending Action* on the *Evidence and Response* tab are awaiting approval from an administrator. Sorting by the remediation status column in the *All Evidence* view is recommended, followed by clicking the entity or cluster to load the flyout menu where you can then approve the actions if appropriate.

If you need to understand the evidence and entities involved further, you can use the incident graph to see the visual linkage of the evidence and entities involved. Alternatively, you can review the underlying investigations, which show more of the entities and items involved in the security event.
