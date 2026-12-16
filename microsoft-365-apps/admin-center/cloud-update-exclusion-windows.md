---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusion-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NGPN4RYGU6Y1Y49nexj25utKiHU="
last_modified: Sat, 05 Dec 2026 21:18:12 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-exclusion-windows
sha256: 0f7c549d93aedab2474d74898207339580aa0d84544c31eaf1b5470313ffba8e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure exclusion windows - Microsoft 365 Apps

Use exclusion windows to prevent updates for Microsoft 365 Apps from downloading and applying during a defined date range. Exclusion windows are useful for planned business events when devices must remain managed by cloud update, but update activity needs to pause temporarily.

This article explains how exclusion windows work and how to create and manage them.

Important

Exclusion windows are available only for devices managed by the Monthly Enterprise profile.

## Understand exclusion windows

An exclusion window prevents cloud update from downloading updates for affected devices during a specific date range. Devices remain managed by cloud update and stay assigned to the Monthly Enterprise profile.

When the exclusion window ends, cloud update resumes normal update activity for the affected devices.

Use exclusion windows for planned update pauses, such as fiscal year-end, tax season, retail blackout periods, or other business-critical events. Use pause when you need to stop update activity immediately.

- By default, an exclusion window applies to all devices managed by the Monthly Enterprise profile.
- You can scope an exclusion window to specific devices or users by using a Microsoft Entra group. Devices or users outside the group continue to follow the regular update schedule.
- Exclusion windows use Coordinated Universal Time (UTC). Plan the date range for the time zones where affected devices are located.
- An exclusion window can be up to 28 days. You can configure multiple exclusion windows, including windows that overlap.
- Exclusion windows support Microsoft Entra groups. Before you scope an exclusion window to a group, review the Microsoft Entra group requirements for cloud update.
- For rollout waves, the scheduled rollout continues while an exclusion window is active and doesn't restart when updates resume.

## Configure an exclusion window

To create an exclusion window, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the left navigation, expand **Cloud Update**, and then select **Settings**.
3. On the **Settings** page, select **Exclusion windows**.
4. Select **Add exclusion window**.
5. In the flyout, enter a name, description, date range, and scope.
6. Select **Create**.

To review, edit, or delete an exclusion window, return to the **Exclusion windows** page.
