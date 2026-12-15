---
source: https://learn.microsoft.com/microsoftteams/rooms/inventory
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zSDNn0K4g0RkfdfFcaNNxOfb8ys="
last_modified: Fri, 04 Dec 2026 06:30:57 GMT
learn_updated_at: 2026-04-29T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/inventory
sha256: 2c43aa7810cbf64b346f7b5de3f44c8984333c4aa16003123307a4cb7b9f1ba7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Inventory management for resource accounts and devices in Teams Rooms Pro Management portal - Microsoft Teams

Manage your organization's meeting rooms and device inventory using the inventory management features in Microsoft Teams Rooms. This guide covers how to onboard your organization, manage your location directory, search for meeting rooms, and update meeting room information.

## Onboard your organization

To set up your inventory and load data for the first time, you need to take an action:

1. Sign in to the [Teams Rooms Pro Management portal](/en-us/microsoftteams/rooms/enrolling-mtrp-managed-service).
2. Select **Planning** then **Inventory** in the left navigation pane.
3. Select **Get data** to retrieve the location details and inventory of Microsoft Teams Rooms devices deployed in your organization.

Note

This process may take some time, depending on the number of meeting rooms. For example, a large organization with over 20,000 meeting rooms might experience a wait of up to 20 minutes.

## Refresh your inventory on demand

It can take up to 48 hours for recently added resource accounts to appear. You can perform an on-demand sync and the account should be visible within 15 minutes.

1. Sign in to the [Teams Rooms Pro Management portal](/en-us/microsoftteams/rooms/enrolling-mtrp-managed-service).
2. Select **Planning** then **Inventory** in the left navigation pane.
3. Select **Sync** to retrieve the latest inventory of resource accounts.

## Manage Your location directory and view meeting rooms

Once the setup is complete, your organization's location directory appears in the left pane. Meeting rooms are organized hierarchically by location details, such as country/region, state, city, campus, building, floor, and room. You can also view a comprehensive list of all meeting rooms within your organization.

At the top, you find a summary that includes a breakdown of meeting rooms, including the number of unlicensed rooms. Additionally, there's a quick overview of meeting rooms categorized by type, such as Small, Medium, and Large.

Note

Resource accounts with their Exchange property set to "Hide from Global Address List (GAL)" won't be shown in the inventory. Disable "Hide from GAL" to ensure the rooms are visible in your inventory.

## Search for specific meeting rooms

To filter your meeting rooms, use the search feature. You can search for rooms in your organization by address details such as country/region, state, and city, or by meeting room name and other attributes, such as the device manufacturer, capacity, place type, and device type.

## Manage Your inventory of devices

You can view and manage your inventory of Teams Room systems and other assets from the inventory pane:

- If a Microsoft Teams Room console is deployed in a meeting room, it's automatically detected and added to the room's inventory.
- To remove a device, select it and select the **Remove** button.
- To add a new device, select **Add** and choose from the available Teams Room system devices in your organization.

Microsoft Teams Room systems, Surface Hubs, Collab Bars, Teams Displays, and Teams IP Phones are automatically detected. For all other hardware types, you can manually add them to the room inventory under the **Meeting Room assets** section. You can also manage additional meeting room assets, such as projectors, docking stations, routers, motion sensors, or tables, using the **Add, Edit, or Remove** functions in the **Manage Room assets** section.

## Update your meeting room information

Select a room from your inventory and go to the **General** tab to update details such as address, building, and floor. The changes are immediately reflected in your location directory. Updated location information will also be saved in Microsoft Entra.

## Access control

To create, edit, or remove resource accounts in a Microsoft 365 tenant, high-level privileges are required. Specifically, the IT administrator must be assigned to either the Exchange Admin or Global Admin role to perform these actions.

Important

Microsoft recommends using roles with the fewest permissions. Using lower-permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.
