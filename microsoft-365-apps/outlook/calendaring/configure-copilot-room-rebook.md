---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ri0AUgOiesoaBWfjSkzEBlwSuM8="
last_modified: Fri, 04 Dec 2026 07:42:45 GMT
learn_updated_at: 2026-11-03T21:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook
sha256: 9bc849379805b09ef88b92457c72fa9765ac0a5c307cfc973c3e5db386da0dfe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Automatic Room Rebooking with Copilot

**Applies to:** Exchange Online, Outlook on the web, new Outlook for Windows, and the Calendar in Microsoft Teams

Copilot room rebooking helps an organizer find a replacement room when the originally requested room declines.

This article explains how Copilot room rebooking works and how Exchange and Microsoft Places configuration can improve room discovery and booking processing.

## Availability and requirements

Copilot room rebooking is available when:

- The organizer has a Microsoft 365 Copilot license.
- The meeting is created or updated from a supported client.
- The organizer adds a room to the meeting.

Rebooking applies only to rooms added by the organizer. If another attendee adds a room, Copilot doesn't automatically rebook it.

Copilot room rebooking is currently supported in Outlook on the web, new Outlook for Windows, and the Calendar in Microsoft Teams. Classic Outlook for Windows isn't currently supported.

**Rebook declined rooms** is enabled by default. If the original room was added from a supported client or through Copilot scheduling, Copilot will automatically try to book another room if that room declines the invitation.

The control is available in the event form, Places finder, or Room Finder.

Administrators can't enable or disable Copilot room rebooking separately at the tenant or user level.

## How Copilot room rebooking works

When an organizer-added room declines, Copilot tries to find an available room and replace the declined room. Copilot can try multiple candidate rooms. After a substitute accepts, the meeting location is updated and attendees receive a meeting update.

For the detailed organizer experience, including notifications, manual changes, and how replacing the original room appears in the mailbox, see [Automatically rebook a room with Copilot](https://support.microsoft.com/outlook/calendar/automatically-rebook-room-with-copilot).

## Configure Places for better rebooking results

Copilot considers the original room's location context and booking policy when selecting a replacement. Review these factors:

1. **Location context:** The original room's building, floor and [room list](/en-us/microsoft-365-apps/outlook/calendaring/configure-room-finder-rooms-workspaces).
2. **Booking history:** Rooms associated with the organizer's previous bookings.
3. **Capacity:** The size of candidate rooms. Capacity is a consideration, not a mandatory filter.
4. **Booking policy:** Whether the room can accept the request, including availability, booking horizon, and organizer permissions.

### Configure room and Places context

We recommend onboarding rooms to [Microsoft Places](/en-us/microsoft-365/places/what-is-places/what-is-places) and [configuring complete floor and building information](/en-us/microsoft-365/places/configuring-places/buildings-floors-sections). When Places information is accurate and up to date, Copilot has reliable location and capacity data to find suitable rooms. Each participating room must be represented by an [Exchange Online room mailbox](/en-us/exchange/recipients-in-exchange-online/manage-resource-mailboxes). Review the room metadata supported by [Set-Place](/en-us/powershell/module/exchangepowershell/set-place) for every room that can participate in Copilot room rebooking.

| Value | Recommendation |
| --- | --- |
| Floor | Assign the room to its actual floor |
| Building | Use a consistent building value for rooms in the same physical building |
| Roomlist | Keep room membership aligned with the organization's room discovery configuration |
| Capacity | Keep the room's supported capacity current |

For configuration guidance, see [Configure buildings and floors](/en-us/microsoft-365/places/get-started/quick-setup-buildings-floors), [Configure rooms and workspaces for Room Finder](/en-us/microsoft-365-apps/outlook/calendaring/configure-room-finder-rooms-workspaces) and [Enable Places finder](/en-us/microsoft-365/places/enable-places-finder).

## Configure booking policies

Exchange room mailboxes process requests according to their [calendar processing settings](/en-us/powershell/module/exchangepowershell/set-calendarprocessing). Review these settings when room requests are declined or require approval.

### Booking permissions and approval

A candidate room becomes the confirmed substitute only after it accepts the request. Set `AutomateProcessing` to `AutoAccept` for rooms that should automatically process eligible booking requests.

The following examples show how a room's booking configuration affects whether it can be automatically confirmed as a substitute.

#### Example: Shared meeting rooms that anyone can book

Shared conference rooms and general-purpose meeting rooms often belong here. All users in the organization can book the room, and no one needs to approve the booking. The room accepts any in-policy request when it's free.

Set `AllBookInPolicy` to `$true`, which is the default value. The room can accept a rebooking request right away and become a confirmed substitute.

```powershell
Set-CalendarProcessing -Identity "Building 2 Conference Room 4" -AutomateProcessing AutoAccept -AllBookInPolicy $true
```

#### Example: Rooms reserved for specific teams

Some rooms are set aside for one group, such as a boardroom for the leadership team or a lab for an engineering team. Set `AllBookInPolicy` to `$false`, and add the permitted users or groups to `BookInPolicy`.

When the meeting organizer is in `BookInPolicy`, either directly or through a group, the room accepts the rebooking request right away and becomes a confirmed substitute. When the organizer isn't in `BookInPolicy`, the room will not be considered as a substitute.

```powershell
Set-CalendarProcessing -Identity "Executive Boardroom" -AutomateProcessing AutoAccept -AllBookInPolicy $false -BookInPolicy "Leadership Team"
```

#### Example: Rooms that require approval

Some rooms need a designated approver, such as an executive assistant or the facilities team, to approve each booking. These rooms are configured with `RequestInPolicy` (or `AllRequestInPolicy` set to `$true`) and `ResourceDelegates`. They may remain tentative until a delegate responds, and these rooms will not be considered as substitutes.

For more information about how to configure these parameters, see [RequestInPolicy](/en-us/powershell/module/exchangepowershell/set-calendarprocessing#-requestinpolicy), [AllRequestInPolicy](/en-us/powershell/module/exchangepowershell/set-calendarprocessing#-allrequestinpolicy), and [ResourceDelegates](/en-us/powershell/module/exchangepowershell/set-calendarprocessing#-resourcedelegates).

Note

Currently there's no setting to exclude a specific room from Copilot room rebooking. If a room is informally reserved for specific users or groups but has no booking policy that enforces it, Copilot might choose it as a substitute. To prevent this, configure booking policies that match how the room is actually used: either restrict booking to specific teams or require approval, as shown in the previous examples.

### Booking window and capacity

- **Booking window:** `BookingWindowInDays` sets how many days in advance the room can be booked.
- **Capacity:** Keep room capacity accurate by setting the `Capacity` parameter with [Set-Place](/en-us/powershell/module/exchangepowershell/set-place#-capacity) or [Set-PlaceV3](/en-us/microsoft-365/places/powershell/set-placev3#-capacity).

These settings determine how Exchange accepts, declines, or delegates a room request. They don't independently prove which candidates Copilot selects or how Copilot ranks them.

### Recurring meetings

Copilot room rebooking helps manage complex recurring meetings. It can rebook declined occurrences after partial conflicts and can respond when the original room declines the entire series. The room's recurrence, conflict, and booking horizon policies determine which occurrences Exchange accepts or declines.

Configure these settings for a better recurring-meeting experience:

- Set `AllowRecurringMeetings` to `$true`.
- Set `BookingWindowInDays` to a horizon that covers the intended recurring meeting dates.
- For partial acceptance of recurring meetings, set nonzero values for `ConflictPercentageAllowed` and `MaximumConflictInstances`.

Important

If `AllowConflicts` is `$true`, Exchange accepts conflicting occurrences and ignores `ConflictPercentageAllowed` and `MaximumConflictInstances`.

For example:

```powershell
Set-CalendarProcessing -Identity "room@contoso.com" `
    -AutomateProcessing AutoAccept `
    -AllowRecurringMeetings $true `
    -AllowConflicts $false `
    -ConflictPercentageAllowed 20 `
    -MaximumConflictInstances 5 `
    -BookingWindowInDays 180
```

Depending on its [Exchange conflict settings for recurring requests](/en-us/powershell/module/exchangepowershell/set-calendarprocessing#-allowconflicts), Resource Booking Assistant can accept nonconflicting instances and decline instances that conflict with existing reservations.

Copilot helps rebook declined or conflicting instances in the series. Instances accepted by the original room remain unchanged.

If the original room declines the entire recurring request, Copilot first tries to rebook the recurring meeting or series. If that doesn't succeed, Copilot prioritizes the nearest occurrence or occurrences.

## User controls

An organizer can turn **Rebook declined rooms** off for an individual meeting before the meeting starts. The control is available in the event form, Places finder, or Room Finder.

Turning the setting off prevents future automatic replacements. It doesn't remove a substitute room that has already accepted.

The organizer can open and manually correct the event at any time. Copilot doesn't block manual changes.

There is currently no separate organization-wide admin control for Copilot rebooking.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| A declined room doesn't start rebooking | Confirm the Microsoft 365 Copilot license, who added the room, the supported client, and **Rebook declined rooms** |
| A room is missing or an unexpected room is selected | Check the room mailbox, Places floor and building data, roomlist membership, availability, capacity, and discovery configuration |
| A room declines even though it appears available | Review calendar processing, booking horizon, conflicts, capacity enforcement, and booking permissions |
| A recurring request is partially or fully declined | Review recurrence and conflict settings; Copilot handles declined instances and prioritizes the nearest occurrences if series rebooking fails |
| The organizer receives **Copilot is searching for a room** | The first search didn't find a suitable room. The email is sent once, not daily; the organizer can edit the event at any time |
| The organizer receives **Copilot couldn't find an available room** | Rebooking ended without an available room. Review availability, Places information, roomlist membership, and room policy |
| The organizer sees the original room canceled | Confirm that only the room reservation was released; the meeting wasn't canceled |
| Attendees don't see the new location | Confirm that the substitute accepted and the meeting update was delivered; the meeting subject remains unchanged |
| Most users shouldn't directly book or automatically rebook into a room | Choose one of two policies: **restrict direct booking** by setting `AllBookInPolicy` to `$false` and adding allowed users or groups to `BookInPolicy`; or **require delegate approval** by configuring `AllRequestInPolicy` or `RequestInPolicy`, enabling `ForwardRequestsToDelegates`, and setting `ResourceDelegates` |
