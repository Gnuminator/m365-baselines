---
source: https://learn.microsoft.com/defender-endpoint/attack-surface-reduction-rules-deployment-implement
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "e+GO/H2CykT4yKvEAJ2WY7yfNcQ="
last_modified: Mon, 14 Dec 2026 09:21:47 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-deployment-implement
sha256: 87951ee95662cb9bfe9949bb99b5c5d1ffdd71ace8f0e9e8ac48efd8a5ba3b35
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable your ASR rules deployment - Microsoft Defender for Endpoint

This article is part of the [Attack surface reduction (ASR) rules deployment guide](attack-surface-reduction-rules-deployment).

After testing ASR rules in Audit mode, transition them to **Block** or **Warn** mode, starting with your first deployment ring. This article covers how to move ASR rules from Audit to Block or Warn mode in your first deployment ring, and then safely broaden your deployment across additional rings.

>
> [![Diagram of the steps to implement ASR rules: transition from Audit to Block mode, then expand to additional rings.](media/asr-rules-implementation-steps.png)](media/asr-rules-implementation-steps.png#lightbox)

## Step 1: Transition ASR from Audit to Block

Perform the following steps to transition ASR rules from Audit mode to Block or Warn mode for your first deployment ring.

1. After you determine all required exclusions for rules in **Audit** mode, start setting some rules to **Block** or **Warn** mode. Start with the rule with the fewest triggered events. For instructions, see [Configure attack surface reduction (ASR) rules and exclusions](attack-surface-reduction-rules-configure).
2. Review [ASR rule activity](attack-surface-reduction-rules-monitor). Also review feedback from your champions.
3. Refine exclusions or create new exclusions as necessary.

Tip

Rule exclusions are better than turning off rules or switching them back to **Audit** mode.

Take advantage of the **Warn** mode in available rules to limit disruptions. **Warn** mode enables you to capture triggered events and view potential disruptions without actually blocking user access (they can click through the warning notification). For more information, see [ASR rule modes](attack-surface-reduction-rules-overview#modes-for-asr-rules).

## Step 2: Expand deployment to ring n + 1

When you're confident you correctly configured ASR rules for ring 1, you can widen the scope of your deployment to the next ring (ring n + 1).

The deployment process for each subsequent ring is:

1. Enable ASR rules in **Audit** mode.
2. Review [ASR rule activity](attack-surface-reduction-rules-monitor).
3. [Create exclusions as necessary](attack-surface-reduction-rules-overview#file-and-folder-exclusions-for-asr-rules).
4. Review ASR rule activity and refine exclusions.
5. Set rules to **Block** mode.
6. Review [ASR rule activity](attack-surface-reduction-rules-monitor).
7. [Create exclusions as necessary](attack-surface-reduction-rules-overview#file-and-folder-exclusions-for-asr-rules).
8. Disable problematic rules or switch them back to **Audit** mode.
