---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/quality-update-policies-at-risk-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iUEwAPBNkLlOnpCb6DzxiyHjJGA="
last_modified: Sat, 05 Dec 2026 09:00:39 GMT
learn_updated_at: 2026-11-11T00:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/quality-update-policies-at-risk-report
sha256: f4b492ac91c32b3dede36936b6fbc3c3f81efcee6056fdcdee711647547fe072
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quality update policies at risk report

The report for Quality update policies at risk shows which quality update policies are likely to leave devices in a vulnerable state because they don't have the vulnerability fixes provided in the latest monthly update. Policies are current if they provide the update within three days of the update release. Those that aren't delivering the update within three to seven days are Exposed and those that aren't on the latest security update within seven days of release are Critical.

These statuses are calculated based on the deferral, deadline, and grace period values. The following configurations are recommended for these update policies so that update rollouts don't create risks.

- Quality update deferral of less than 3 days
- Quality update deadline of 0 or 1 day
- Grace period of 1 or 2 days

The deferral defines the time between update release and the update being available to the devices. The deadline determines the time from the device scan identifying the available update to the required update installation. The grace period determines the time between update installation and required device restart to complete the update. The grace period is recommended to be longer than the deadline so that the user of the device has more time to schedule a restart that doesn't disrupt their productivity or the device can attempt to restart outside of their active hours. Enabling hotpatch updates also reduces the chances of a forced restart if available for that update.

The policy list provides a risk assessment label based on alignment with those recommendations, and the deferral, deadline, and grace period columns communicate the misalignment of those configurations with the recommendations. You can also see the device count, link to the filtered device list, and current quality update versions to understand the impact of this potential exposure on your devices. Access the provided policy link to edit the update ring settings that are misaligned with the recommended configurations.
