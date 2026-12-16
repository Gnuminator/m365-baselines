---
source: https://learn.microsoft.com/defender-xdr/defender-experts/defender-experts-hunting-hunts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FIC66x2hais9hk0lpihH2o3pPac="
last_modified: Fri, 04 Dec 2026 08:25:12 GMT
learn_updated_at: 2026-10-05T07:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-hunting-hunts
sha256: 1b66ff0ae12e2c13ed34c37bfb8cfe7f143f900b5d0e919fd68dc3ea4ae0e610
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hunts in Microsoft Defender Experts Hunting overview - Microsoft Defender XDR

**Hunts** is an experience in Microsoft Defender Experts Hunting that gives security teams a centralized view of threat hunts Microsoft experts conduct in their environment. Use Hunts to see expert threat hunting activities while they're both in progress to see what threats we're currently tracking, and after completion to review the outcome and supporting details.

Hunts provides a record of proactive hunting activity, including investigations that don't result in uncovering an undetected threat. This visibility helps you understand what Defender Experts hunted, what they found, and whether your team needs to take follow-up action.

Hunts is generally available to Defender Experts customers. Before you use Hunts, your organization must be enrolled in Defender Experts Hunting, Plan 1, or Plan 2, and your account must have at least the **Security Reader** role in Microsoft Defender role-based access control (RBAC).

**Applies to:**

- [Microsoft Defender](../microsoft-365-defender)

## Prerequisites

- Your organization must be enrolled in [Microsoft Defender Experts Hunting](defender-experts-hunting-prerequisites).
- Your account must have the **Security Reader** role in Microsoft Defender RBAC.

## View hunt activity in one place

In the Microsoft Defender portal, select **Defender Experts** &gt; **Hunts** to view hunts conducted in your environment.

The Hunts experience distinguishes investigations that are still in progress from completed investigations. You can monitor an active investigation and return after it concludes to review the final outcome.

[![Screenshot of the Hunts page showing in-progress and completed Defender Experts investigations.](media/defender-experts-hunting-hunts/hunts-list.png)](media/defender-experts-hunting-hunts/hunts-list.png#lightbox)

## Understand hunt types

Defender Experts conducts the following types of hunts:

- **Intelligence-based hunts:** Proactive investigations of emerging threats, attacker techniques, campaigns, and other intelligence-driven hypotheses.
- **Suspicious activity hunts:** Investigations that begin when Defender Experts identifies behavior in your environment that warrants deeper analysis.

## Follow a hunt from investigation to outcome

The hunt status helps you distinguish ongoing work from final conclusions.

| Status | What it means |
| --- | --- |
| **In progress** | Defender Experts is still investigating. The available information isn't a final conclusion. |
| **Completed** | The investigation has concluded. You can review the outcome and supporting details, including when the hunt didn't result in an incident. |

When a noteworthy threat is circulating, Hunts lets you see that Defender Experts is investigating it on your behalf. After the hunt is complete, review the findings to determine whether your organization needs to take action.

[![Screenshot of a completed Defender Experts hunt showing the investigation status, summary, and outcome.](media/defender-experts-hunting-hunts/completed-hunt-details.png)](media/defender-experts-hunting-hunts/completed-hunt-details.png#lightbox)

## How Hunts works

Defender Experts investigates intelligence-based hypotheses and suspicious activity in your environment. Hunts shows the investigation as it progresses:

1. Defender Experts starts a hunt based on threat intelligence or suspicious behavior.
2. The hunt appears as **In progress** while the investigation continues.
3. Defender Experts completes the investigation and records the outcome.
4. You review the completed hunt and its supporting details to determine whether follow-up action is needed.
