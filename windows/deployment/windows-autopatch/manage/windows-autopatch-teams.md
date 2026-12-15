---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fPOhxMOM9BuAjoCEU2cDInlIqSE="
last_modified: Fri, 04 Dec 2026 09:40:37 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-teams
sha256: 5a1375f6279c4e0558758f9336200bc6ee07f1364ae7ad4319223f0cbeb7e5f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams

Windows Autopatch uses the [standard automatic update channel](/en-us/microsoftteams/teams-client-update#can-admins-deploy-updates-instead-of-teams-auto-updating) for Microsoft Teams.

## Device eligibility

For a device to be eligible for automated Teams updates as a part of Windows Autopatch, they must meet the following criteria:

- Microsoft Teams must be installed on the device.
- The user must be signed in to both the device and Teams.
- The device must be able to access the Teams update service [network endpoints](../prepare/windows-autopatch-configure-network).
- Once the update is downloaded, the user must be signed in, with the device in an idle state for at least 40 minutes to ensure that Teams can automatically update.

## Update release schedule

The Teams desktop client updates are released once a month for all users and twice a month for members of the [Technology Adoption Program (TAP)](https://developer.microsoft.com/microsoft-365/tap).

Updates undergo vigorous internal testing and are first released to members of [Technology Adoption Program (TAP)](https://developer.microsoft.com/microsoft-365/tap) for validation. The update usually takes place on a Monday. If a critical update is needed, Teams bypasses this schedule and releases the update as soon as it's available.

## End user experience

Teams checks for updates every few hours behind the scenes, download the updates, and then waits for the computer to be idle for at least 40 minutes before automatically installing the update.

When an update is available, the following are required to be able to download the update:

- The user must be signed in to both the device and Teams.
- The device must have an internet connection.
- The device must be able to access the required network endpoints to reach the Teams update service.

Note

If a user is on a version of Teams that's out of date, Teams will force the user to update prior to allowing them to use the application.

## Pause and resume updates

Windows Autopatch can't pause or resume Teams updates.

## Incidents and outages

If you're experiencing issues related to Teams updates, [submit a support request](../operate/windows-autopatch-support-request). You can only submit a support request if you have E3+ or F licenses. For more information, see [Features and capabilities](../overview/windows-autopatch-overview#features-and-capabilities).
