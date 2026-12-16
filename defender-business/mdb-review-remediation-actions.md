---
source: https://learn.microsoft.com/defender-business/mdb-review-remediation-actions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FvoZAb2I9vH5sczcqRK3ncIxl7A="
last_modified: Sat, 05 Dec 2026 08:44:56 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-review-remediation-actions
sha256: 887703b2fcd0579a0e3ba1e364d5e8fdbdc2f5dac4d0bfeee2da30c3f7a29b1b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review Remediation Actions in Microsoft Defender for Business - Microsoft Defender for Business

As the system detects threats, remediation actions address them. Depending on the particular threat and your security settings, the system might take remediation actions automatically or wait for your approval. Examples of remediation actions include stopping a process from running or removing a scheduled task.

The Action Center tracks all remediation actions.

[![Screenshot of the location of the Action Center in the Microsoft Defender portal.](media/mdb-actioncenter.png)](media/mdb-actioncenter.png#lightbox)

Use the Action Center to review pending and completed remediation actions in Microsoft Defender for Business.

## How to use the Action Center

Use the following steps to open and review the Action Center.

1. In the [Defender portal](https://security.microsoft.com), go to **Actions & submissions** &gt; **Action Center**. Or, go directly to the **Action Center** [page](https://security.microsoft.com/action-center).
2. On the **Action Center** page, use the available tabs:

    - **Pending**: View and approve or reject any pending actions. Actions on the **Pending** tab can arise from virus protection, malware protection, automated investigations, manual response activities, or live response sessions.
    - **History**: View completed actions.

## Remediation actions

Defender for Business includes several remediation actions. These actions include manual response actions, actions following automated investigation, and live response actions.

The following table lists remediation actions that are available.

| Source | Actions |
| --- | --- |
| [Automatic attack disruption](mdb-attack-disruption) | - Contain a device<br>- Contain a user account on a device<br>- Disable a user account |
| [Automated investigations](/en-us/defender-endpoint/automated-investigations) | - Quarantine a file<br>- Remove a registry key<br>- Kill a process<br>- Stop a service<br>- Disable a driver<br>- Remove a scheduled task |
| [Manual response actions](/en-us/defender-endpoint/respond-machine-alerts) | - Run antivirus scan<br>- Isolate a device<br>- Add an indicator to block or allow a file |
| [Live response](/en-us/defender-endpoint/live-response) | - Collect forensic data<br>- Analyze a file<br>- Run a script<br>- Send a suspicious entity to Microsoft for analysis<br>- Remediate a file<br>- Proactively hunt for threats |

## Related concepts

- [Respond to and mitigate threats in Defender for Business](mdb-respond-mitigate-threats)
- [Manage devices in Defender for Business](mdb-manage-devices)
