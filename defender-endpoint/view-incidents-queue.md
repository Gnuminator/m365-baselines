---
source: https://learn.microsoft.com/defender-endpoint/view-incidents-queue
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cQ1A8GeMXPw5z33i6yxtJrhYBGM="
last_modified: Mon, 14 Dec 2026 10:19:25 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/view-incidents-queue
sha256: 2ac423043730f6128e718a0227a69ddcd095b6ffec8ed9455b9c3886ae123380
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View and organize the Incidents queue - Microsoft Defender for Endpoint

The **Incidents queue** shows a collection of incidents that were flagged from devices in your network. It helps you sort through incidents to prioritize and create an informed cybersecurity response decision.

By default, the queue displays incidents seen in the last week, with the most recent incident showing at the top of the list, helping you see the most recent incidents first.

There are several options you can choose from to customize the Incidents queue view.

On the top navigation you can:

- Customize columns to add or remove columns
- Modify the number of items to view per page
- Select the items to show per page
- Batch-select the incidents to assign
- Navigate between pages
- Apply filters
- Customize and apply date ranges

[![The Incidents queue](media/atp-incident-queue.png)](media/atp-incident-queue.png#lightbox)

Tip

**Defender Boxed**, a series of cards showcasing your organization's security successes, improvements, and response actions in the past six months/year, appears for a limited time during January and July of each year. Learn how you can share your [Defender Boxed](/en-us/defender-xdr/incident-queue#defender-boxed) highlights.

## Sort and filter the incidents queue

You can apply the following filters to limit the list of incidents and get a more focused view.

### Severity

| Incident severity | Description |
| --- | --- |
| High (Red) | Threats often associated with advanced persistent threats (APT). These incidents indicate a high risk due to the severity of damage they can inflict on devices. |
| Medium (Orange) | Threats rarely observed in the organization, such as anomalous registry change, execution of suspicious files, and observed behaviors typical of attack stages. |
| Low (Yellow) | Threats associated with prevalent malware and hack-tools that don't necessarily indicate an advanced threat targeting the organization. |
| Informational (Grey) | Informational incidents might not be considered harmful to the network but might be good to keep track of. |

## Assigned to

You can choose to filter the list by selecting assigned to anyone or ones that are assigned to you.

### Category

Incidents are categorized based on the description of the stage by which the cybersecurity kill chain is in. This view helps the threat analyst to determine priority, urgency, and corresponding response strategy to deploy based on context.

### Status

You can choose to limit the list of incidents shown based on their status to see which ones are active or resolved.

### Data sensitivity

Use this filter to show incidents that contain sensitivity labels.

## Incident naming

To understand the incident's scope at a glance, incident names are automatically generated based on alert attributes such as the number of endpoints affected, users affected, detection sources, or categories.

For example: *Multi-stage incident on multiple endpoints reported by multiple sources.*

Note

Incidents that existed prior to the rollout of automatic incident naming retains their original name.
