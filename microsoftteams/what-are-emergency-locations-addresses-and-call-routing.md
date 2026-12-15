---
source: https://learn.microsoft.com/microsoftteams/what-are-emergency-locations-addresses-and-call-routing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bzfb1NSECUR0jhZ+O3afEmEh7nU="
last_modified: Fri, 04 Dec 2026 09:00:18 GMT
learn_updated_at: 2026-03-24T20:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/what-are-emergency-locations-addresses-and-call-routing
sha256: d8c40af1c96422b04e91d5e9d5abdbf001e5a8038cc531f62e898918c9284a36
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Plan and manage emergency calling - Microsoft Teams

This article is for administrators and IT professionals who are managing emergency calling for their organization.

This article describes concepts about emergency addresses, dynamic emergency calling, and emergency call routing.

How you configure emergency calling differs depending on your Public Switched Telephone Network (PSTN) connectivity option. If you need help deciding which Microsoft voice solution is right for you, see [Teams Calling Overview](cloud-voice-landing-page) and [PSTN connectivity options](pstn-connectivity).

## Emergency address

Assigning an emergency address to each of your users ensures that precise dispatchable location information is provided for Teams users making emergency calls.

The following table describes concepts and definitions for emergency calling:

| - | Definition | Example |
| --- | --- | --- |
| **Emergency address** | A civic address—the physical or street address of a place of business for your organization. | 12345 North Main Street, Redmond, WA 98052 |
| **Place** | Typically a floor, building, wing, or office number. Place is associated with an emergency address to give a more exact location within a building. You can have an unlimited number of places associated with an emergency address. For example, if your organization has multiple buildings, you might want to include place information for each building and every floor within each building. | 4th floor |
| **Emergency location** | A location is a civic address—with an optional place. If your business has more than one physical location, it's likely that you'll need more than one emergency location. When you create an emergency address, a unique location ID is automatically created for this address. If you add a place to an emergency address—for example, if you add a floor to a building address—a location ID is created for the combination of the emergency address and place. In this example, there will be two location IDs: one for the civic address; one for the joined civic address and associated place. When you assign an emergency location to a user or site, it's this unique location ID that's associated with the user or site. | 12345 North Main Street, Redmond, WA 98052, 4th floor |
| **Registered address** | An emergency address that is assigned to each user. A registered address is sometimes referred to as a "static emergency address" or "address of record". | **User A**: 12345 North Main Street, Redmond, WA 98052 **User B**:6789 17th St NW, Atlanta, GA 30363 |

### Emergency address validation

To assign an emergency address to a user or to a network identifier, you must ensure that the emergency address is marked as "validated." Validation ensures that the address is legitimate.

If you define an emergency address by using the address map search feature in the Teams admin center, the address is automatically marked as validated.

### Emergency address geo codes

Each emergency address can have a geo code (latitude and longitude) associated with it. These geo codes are used in some countries/regions to assist in routing emergency calls with dynamic locations.

If you define an emergency address by using the address map search feature in the Teams admin center, the geo code is automatically associated with an emergency address. You can also associate geo codes with an address by using PowerShell.

Microsoft recommends that you create emergency addresses by using the map search feature in Teams admin center, which ensures that the addresses are formatted, validated, and have the appropriate geo codes.

Important

To assign an emergency location to a network identifier for dynamic emergency calling, the emergency address must contain an appropriate geo code.

## Dynamic emergency calling

Dynamic emergency calling for Microsoft Calling Plans, Operator Connect, Teams Phone Mobile, and Direct Routing provides the capability to configure and route emergency calls and notify security personnel based on the current location of the Teams client. For more information, see [Plan and configure dynamic emergency calling](configure-dynamic-emergency-calling).

## Emergency call routing

Emergency call routing determines how an emergency call is routed to the Public Safety Answering Point (PSAP). Call routing depends on several factors including the emergency calling network of the country/region in which the call originates, the type of client that is making the call, and which [PSTN connectivity option](pstn-connectivity) you’ve chosen. For example, Direct Routing requires configuring [specific call routing policies](manage-emergency-call-routing-policies). With other PSTN connectivity options, the carrier handles a lot of the configuration for call routing.

## Emergency addresses for remote locations

End users working at home can enable location sharing. Various device management applications can also enable location sharing. Enabling location sharing to Teams varies by operating systems. For more information, see [Emergency addresses for remote locations](emergency-calling-dispatchable-location) and [Manage location sharing in Microsoft Teams](https://support.microsoft.com/office/work-from-home-emergency-911-enable-location-services-583dd649-87fc-4b23-aed6-f4e2279297f9?storagetype=live).

## Security desk notifications

Security desk notifications are available with Microsoft Calling Plans, Operator Connect, and Direct Routing.

You can configure who's notified during an emergency call, and how they are notified. During an emergency call, a security desk is conferenced into the call, and the security desk user experience is determined by the Teams emergency calling policy.

You can also configure extended notification settings per emergency number. For example, you can specify how a call to the emergency test number 933 is handled without notifying the security desk.

For more information about configuring security desk notifications, see [Configure security desk notifications](emergency-calling-security-desk-notifications).

## Create a custom emergency service disclaimer

You can add a custom banner in the tenant for your users to enable E911. Users can dismiss the banner when they confirm their address, and the banner will reappear when Teams is restarted. To enable this feature, you set the Emergency service disclaimer under the Teams emergency calling policy, and enter a string message to display to users. This field is optional when setting up a custom policy, and the string field is limited to 250 characters. For more information, see [Manage emergency calling policies](manage-emergency-calling-policies).

### Changing an emergency address

If the format or representation of an address changes, you can only modify a validated emergency address in specific regions, otherwise you must create a new address with the updated format.

Where allowed, to modify a validated address with PowerShell, see [Set-CsOnlineLisCivicAddress](/en-us/powershell/module/teams/set-csonlineliscivicaddress).

For example, one way to change an emergency address follows.

- The location ID is represented by an alphanumeric value. Retrieve the location ID by navigating to Teams admin center (TAC), in **Locations**, **Emergency addresses**, and selecting profile of the address you'd like to change, and copying the Location ID.

![Screenshot showing where to find the location ID for an emergency calling location in Teams admin center.](media/teams-emergency-address-location-id.png)

In PowerShell, use the **Get-CsOnlineLisLocation** Cmdlet with the *-LocationId* parameter to validate that you have the correct address.

```PowerShell
Get-CsOnlineLisLocation -LocationId abec3dca-fe2f-4426-9068-bd741123456
```

From the output, copy the alphanumeric value defined in the *-CivicAddressId* attribute, and use that with the **Set-CsOnlineLisCivicAddress** cmdlet, along with the new coordinates.

```PowerShell
Set-CsOnlineLisCivicAddress -CivicAddressId ced7e600-8375-11eb-90a6-85f615654321 -Latitude 39.43210 -Longitude -122.56789
```

## Considerations for PSTN connectivity options

There are some differences in how you manage emergency calling depending on whether you're using Microsoft Calling Plans, Operator Connect, Teams Phone Mobile, or Direct Routing for your [PSTN connectivity](pstn-connectivity).

For your specific PSTN connectivity setup, read the following considerations for managing emergency calling:

- [Calling Plan considerations](considerations-calling-plan)
- [Operator Connect considerations](considerations-operator-connect)
- [Teams Phone Mobile considerations](considerations-teams-phone-mobile)
- [Direct Routing considerations](considerations-direct-routing)
