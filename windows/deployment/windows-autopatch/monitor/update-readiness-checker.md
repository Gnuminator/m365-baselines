---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/update-readiness-checker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5AfXcgcQg18/8vU1+dwf1KwJZ3U="
last_modified: Sat, 05 Dec 2026 09:00:40 GMT
learn_updated_at: 2026-10-08T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/update-readiness-checker
sha256: db107b0cf6f072829018a2f8becc763f909a379f13beee351a168dadfa539382
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update readiness checker

The update readiness checker is a proactive assessment tool designed to evaluate whether devices across your Microsoft Intune-managed Windows fleet are ready to successfully install upcoming updates. It runs pre-deployment checks for feature updates, quality updates, and hotpatch updates, ensuring that issues are detected early, before updates are offered or deployed. This helps IT admins prevent failures, reduce user disruption, and maintain a secure, up-to-date environment.

This feature is a key part of Windows Autopatch update readiness, which aims to highlight blockers ahead of time and shift update management from reactive troubleshooting to proactive planning.

## To view this tool

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Windows updates** from the left navigation menu.
3. Select the tab with the desired content type (**Feature updates** or **Quality updates**).
4. In the Windows Autopatch update readiness section, select the **update readiness checkup** card for the selected update type.
5. Select the specific update for feature updates. Note: For quality updates, the checker automatically evaluates devices for the latest released security update.

The checker then evaluates all Intune devices against all associated readiness criteria.

[![Screenshot that shows Windows Autopatch update readiness checker interface displaying the overview panel in the center with device status summary, and a detailed device-by-device breakdown list in the left sidebar. The interface shows devices grouped by check results including passed check, passed check with hotpatching, failed check, and total number of devices assessed.](../media/windows-autopatch-update-readiness-checkup.png)](../media/windows-autopatch-update-readiness-checkup.png#lightbox)

As a result of this check, devices are grouped into the following buckets:

- **Passed check**
- **Failed check** (with failure reasons)
- **Already on the update**

## Readiness criteria

### For feature updates:

- Hardware compatibility
- Safeguard holds
- Device activity
- Scan source availability

### For quality updates:

- Device activity
- Scan source availability
- Eligibility for extended security updates (ESU) or the long-term servicing channel (LTSC)
- Hotpatch eligibility conditions

Per-update disk space is currently a known gap.

## Summary

The update readiness checker is your proactive safeguard against update failures. By validating device readiness ahead of time, it helps you confidently plan deployments, reduce support impact, and maintain a secure and reliable Windows environment.
