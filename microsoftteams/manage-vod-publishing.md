---
source: https://learn.microsoft.com/microsoftteams/manage-vod-publishing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "H9myIQCXeo4Fi6UdekD+mqv0apM="
last_modified: Fri, 04 Dec 2026 06:00:00 GMT
learn_updated_at: 2026-11-07T00:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-vod-publishing
sha256: 7845af08099b41e33938c12f9ea4223e9ce0dca5fba53b8bbce7524473929fd6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage VOD publishing for Teams events - Microsoft Teams

**APPLIES TO:**![Image of a x for no](/en-us/office/media/icons/cancel-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Video on Demand (VOD) for Microsoft Teams events enables event organizers to quickly publish and share event recordings. When organizers record these events, the recordings are uploaded to [OneDrive](tmr-meeting-recording-change#meetings-and-events). When published, recordings are stored in SharePoint Embedded Containers and all attendees automatically receive an email with a link to view the recording.

As an admin, you can manage whether organizers can publish recordings for:

- Events up to 1,000 attendees
- Events optimized for large audiences

## Delete VOD recordings

To learn how to delete VOD recordings, see [Teams meeting recording and transcript storage and permissions in OneDrive and SharePoint](tmr-meeting-recording-change#video-on-demand-vod).

## Manage VOD publishing for events up to 1,000 attendees

You can use the Teams admin center or PowerShell to manage VOD publishing permissions for events with up to 1,000 attendees, such as webinars.

The following table lists the values that you can set for publishing permissions for events with up to 1,000 attendees, along with the corresponding behaviors.

| Teams admin center value | PowerShell value | Behavior |
| --- | --- | --- |
| Not allowed | None | Organizers with this policy can't publish any event recordings. |
| Invite only | InviteOnly | Organizers with this policy can only publish recordings for invite-only events. These organizers can't publish any recordings of public events. |
| Your organization | EveryoneInCompanyIncludingGuests | Organizers with this policy can only publish recordings for private and invite-only events. These organizers can't publish any recordings for public events. |
| Public | Everyone | **This is the default.** Organizers with this policy can publish any event recordings. |

Note

Guests can't view recordings of private events.

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Events policies**.
2. Select an existing policy or create a new one.
3. In the **Event types up to 1k that may publish recordings** dropdown list, choose one of the following values:
    - **Not allowed**
    - **Invite only**
    - **Your organization**
    - **Public**
4. Select **Save**.

### Using PowerShell

Use the **`-AllowedWebinarTypesForRecordingPublish`** parameter within the [CsTeamsEventsPolicy](/en-us/powershell/module/teams/set-csteamseventspolicy) PowerShell cmdlet.

To prevent organizers from publishing any event recordings, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -AllowedWebinarTypesForRecordingPublish None
```

To only allow organizers to publish private event recordings, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -AllowedWebinarTypesForRecordingPublish EveryoneInCompanyIncludingGuests
```

## Manage VOD publishing for events optimized for large audiences

You can use the Teams admin center or PowerShell to manage VOD publishing permissions for events [optimized for large audiences](plan-events), such as town halls.

The following table lists the values that you can set for publishing permissions for events optimized for large audiences, along with the corresponding behaviors.

| Teams admin center value | PowerShell value | Behavior |
| --- | --- | --- |
| Not allowed | None | Organizers with this policy can't publish any event recordings. |
| Invite only | InviteOnly | Organizers with this policy can only publish recordings for invite-only events. These organizers can't publish any recordings of public events. |
| Your organization | EveryoneInCompanyIncludingGuests | Organizers with this policy can only publish recordings for private and invite-only events. These organizers can't publish any recordings for public events. |
| Public | Everyone | **This is the default.** Organizers with this policy can publish any event recordings. |

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Events policies**.
2. Select an existing policy or create a new one.
3. In the **Event types optimized for a large audience that may publish recordings** dropdown list, choose one of the following values:
    - **Not allowed**
    - **Invite only**
    - **Your organization**
    - **Public**
4. Select **Save**.

### Using PowerShell

Use the **`-AllowedTownhallTypesForRecordingPublish`** parameter within the [CsTeamsEventsPolicy](/en-us/powershell/module/teams/set-csteamseventspolicy) PowerShell cmdlet.

To only allow organizers to publish recordings of invite-only events, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -AllowedTownhallTypesForRecordingPublish InviteOnly
```

To prevent organizers from publishing any event recordings, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -AllowedTownhallTypesForRecordingPublish None
```

To only allow organizers to publish recordings of private and invite-only events, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -AllowedTownhallTypesForRecordingPublish EveryoneInCompanyIncludingGuests
```
