---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-end-user-exp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QRPzO7rUHNRsuikKqJ8/IfjKYuM="
last_modified: Sat, 05 Dec 2026 07:54:41 GMT
learn_updated_at: 2026-10-28T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-end-user-exp
sha256: 15c479a6efdbc706db310d94434ceb361e43bc439f92bc62430386284797fde4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows quality update end user experience

## User notifications

In this section, you learn what a user sees in the typical update experience.

Note

The **It's almost time to restart** and **Your organization requires your device to restart** notifications don't disappear until the user interacts with the notification. This behavior applies to any dialog notification that appears in the center of the screen.

### Typical update experience

In the following example, the Windows quality update is published and devices in the Broad ring have a deferral period of two days, deadline of one day, and grace period of two days. Devices wait two days before downloading the latest quality update. For more information on restart notifications for compliance deadlines, see [Enforce compliance deadlines with policies](/en-us/windows/deployment/update/wufb-compliancedeadlines?tabs=w11-22h2-policy%2Cw11-23h2-notifications).

| Day | Description |
| --- | --- |
| Day 0 | The Windows quality update is published. |
| Day 2 | The deferral period expires.<br>Once the deferral period passes, the device automatically attempts to download and install, but settings for what actions are permitted on the device or user's device usage might delay these actions. |
| Day 3 | Windows quality update deadline. The device must download and install the update if it hasn't already. The pending restart period begins when the update is installed. The user can schedule a restart at any time up until the end of the grace period. |
| Day 5 | The grace period expires. If the device hasn't already restarted (either through user scheduling or automatic restart outside of active hours), the device is forced to restart to complete the update. |

Tip

For optimal user experience, set a 0 or 1-day deadline and 1 or 2-day grace period for update deployments. This setting allows quick update deployment with more time for the restart to avoid disrupting the user's productivity.

## Minimize user disruption due to updates

Windows Autopatch understands the importance of not disrupting end users but also updating the devices quickly. To achieve this goal, the device automatically downloads and installs updates at an optimal time determined by the device. By default, [active hours](/en-us/windows/client-management/mdm/policy-csp-update#activehoursstart) are configured dynamically based on device usage patterns. Device restarts occur outside of active hours if permitted by IT admin and user settings until the deadline is reached, which reduces the chances of an unexpected, forced restart.

Windows Autopatch doesn't modify the existing Windows Update notifications. If you want to modify the end-user update notification experience, see [Use CSPs and MDMs to configure Windows Update client policies](/en-us/windows/deployment/update/waas-wufb-csp-mdm).
