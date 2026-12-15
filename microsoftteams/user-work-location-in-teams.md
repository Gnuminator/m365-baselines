---
source: https://learn.microsoft.com/microsoftteams/user-work-location-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d9unKoyEf4+tyljTluxgEtXQeVw="
last_modified: Fri, 04 Dec 2026 09:00:17 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/user-work-location-in-teams
sha256: 4cca40b491e28971add5db848942a4a05aaf498b7ab4ba11b8c69c62b6f2fbd4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User work location in Teams - Microsoft Teams

Work location is part of a user's profile in Microsoft Teams and throughout Microsoft 365. Users can set work locations in Microsoft Teams and share visibility for each day they're in the office or working from home, making it easier to coordinate in-person meetings. By default, anyone in the organization using Teams can see, in nearly real time, locations shared by others.

## Work location options in Teams

These work location options are available in Teams:

| Options | Representation |
| --- | --- |
| Working remotely | ![house icon](media/work-location-remote.png) |
| Working from office | ![building icon](media/work-location-office.png) |
| Working from office, with building details such as floor number, room, or workspace | ![add building icon](media/work-location-add-building-update.png) |

Users can also set up a recurring work plan for each day of the week by [setting work location and work hours in Outlook](https://support.microsoft.com/office/set-your-work-hours-and-location-in-outlook-af2fddf9-249e-4710-9c95-5911edfd76f6). When a user sets or changes a recurring work plan, their work location and work hours are also set automatically in Teams; changes are reflected in both apps.

Note

- The tenant admin must add buildings to Microsoft Places so that users can set their locations with building details. For more information, go to [Configure buildings and floors](/en-us/microsoft-365/places/get-started/quick-setup-buildings-floors) in the Microsoft Places documentation.
- In Exchange hybrid environments, Places features are only available for users with a mailbox managed in Exchange Online. Users with an on-premises mailbox can't use work plans or many other Places features.

## Location details in Teams

Users can learn where coworkers are working at any time from their coworkers' profile card details. [Profile cards](https://support.microsoft.com/office/profile-cards-in-microsoft-365-e80f931f-5fc4-4a59-ba6e-c1e35a85b501) make it easy for users to quickly get an overview of coworkers' online status, next available time to meet, work hours, local time, and work location.

Also, users in a group chat can find the location details of other group chat members by opening the chat member list view.

When a user is chatting from the same location as the chat recipient, location details display on the top header area of the chat message window.

Tip

By default, all of a user's location details are visible to other users, but admins can use the ‑`LocationDetailsInFreeBusy` parameter to the [`set-mailboxconfiguration` Exchange PowerShell cmdlet](/en-us/powershell/module/exchange/set-mailboxcalendarconfiguration#-locationdetailsinfreebusy) to control the level of location detail that is visible.

## User settings to edit location sharing

Users must opt in to location sharing by manually setting up their work locations. By opting in, users enable anyone in their organization to view this information.

For more information on disabling location sharing, go to [Access your Account Privacy Settings](https://support.microsoft.com/office/access-your-account-privacy-settings-3e7bc183-bf52-4fd0-8e6b-78978f7f121b) and [Set your work hours and location in Outlook](https://support.microsoft.com/office/set-your-work-hours-and-location-in-outlook-af2fddf9-249e-4710-9c95-5911edfd76f6#:%7E:text=Set%20work%20hours%20and%20location%20from%20Settings).
