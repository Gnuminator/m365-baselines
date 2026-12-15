---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/update-policies-requiring-attention-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ARgRCr5l7vkoQcwcv/IQGgZOOoA="
last_modified: Sat, 05 Dec 2026 07:50:59 GMT
learn_updated_at: 2026-11-11T00:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/update-policies-requiring-attention-report
sha256: 47a56a28afcc297ecbbef87bf60ef2ab68d2cd01f94cc54c1acb37b19433a3fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update policies requiring attention report

The Update policies requiring attention report provides more information on configurations that might disrupt the user experience or cause a security risk. These configurations don't directly affect update rollout speed or update version.

If you set the grace period or disable hotpatching, you increase the chances of disruptive, forced restarts during a user's active hours. Make sure these settings align with the recommended configurations. The grace period sets the amount of time between update installation and required device restart to complete the update. Set the grace period to one or two days to give users more time to restart their device. This setting gives users adequate time to restart their device outside of active hours if permitted by settings, and time to schedule a restart at a time that doesn't disrupt their device usage. This report identifies when the grace period is set to zero. Enabling hotpatching also reduces the risk of a disruptive, forced restart because the device doesn't require a restart to complete an update as often. This report identifies when hotpatching is disabled.

If you don't configure deadline settings, the update rollout cadence isn't enforced. There's no guarantee that devices are up to date with the latest vulnerability fixes provided in monthly updates. Enable a deadline and grace period to ensure that devices are up to date and secure. These settings also reduce the likelihood that the update disrupts the user.

The policy list explains the configuration that doesn't align with these recommendations. It provides the recommended change, device count, and filtered list to assess the impact of these configurations. Use the policy links to edit the settings that don't align with the recommendations.
