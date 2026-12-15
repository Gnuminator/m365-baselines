---
source: https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-calendar
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hlmSU87wH176EmRPj/Kma/x/Mqs="
last_modified: Fri, 04 Dec 2026 08:58:55 GMT
learn_updated_at: 2025-02-21T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/hybrid-meetings-device-config-calendar
sha256: d1a807beb742a2c7d77e26ca9bf8d2bfa8294d3dbf2de89f9809ae802d444d38
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 7 - Configure calendar options - Microsoft Teams

![IT Pro audience](media/hybrid-audience-itpro-small.png)

To help your users more easily schedule meetings in a Teams Rooms, you can create room lists in Exchange Online.

Exchange room lists are used to control which resource accounts (and therefore the Teams Rooms they're associated with) appear in the Room Finder. Room Finder is an Outlook feature that helps users find rooms that are near them, available for reservation, and meet other criteria such as the availability of a display.

Room lists are a special type of Exchange distribution group that lets you group resource accounts (and therefore the Teams Rooms they're associated with) together in a meaningful way. For example, you might want to create room lists for all the rooms in each building on your campus.

Microsoft Places lets you set specific attributes about a resource account and its Teams Rooms. Some of the attributes you can set are:

- Building
- City
- Capacity
- Wheelchair-accessible
- Room features

Room Finder in Outlook shows a list of rooms available to them for reservation based on a combination of room lists and place attributes selected by a user. To make the best use of room lists and places, create room lists based on a place attribute, such as building. For example, set the city and building place attributes for each resource account, and then add each resource account to a building room list. When a user tries to choose a room to reserve, Outlook shows a list of cities and the room lists available in each of those cities.

Important

Each resource account needs to have its place attributes set. If these attributes, especially city, building, and capacity, aren't set, those rooms won't show up as available options for reservation even if a room list contains them.

To create a room list, follow the instructions in [Create a rooms list](/en-us/exchange/recipients/room-mailboxes?view=exchserver-2019&amp;preserve-view=true#create-a-room-list).

To configure the place attributes for a resource account, see [Set-Place](/en-us/powershell/module/exchange/set-place).
