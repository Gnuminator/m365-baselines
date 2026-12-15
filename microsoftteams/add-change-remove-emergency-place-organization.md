---
source: https://learn.microsoft.com/microsoftteams/add-change-remove-emergency-place-organization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vr1EhOMIBCIBrQS0qkCrWwytKnQ="
last_modified: Fri, 04 Dec 2026 08:58:08 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/add-change-remove-emergency-place-organization
sha256: fadc456a07f43837924cfbb9487c5bcb8d000acd82680b442fda5d617796b2bd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add places to emergency locations - Microsoft Teams

This article explains how to add places to an emergency location. It also describes how to assign a place for an emergency location to a user or phone number. Before reading this article, ensure you read [Manage emergency locations](add-change-remove-emergency-location-organization).

Depending on the number of physical locations in your organization, you can add places for buildings, floors, and offices to create a more specific emergency location.

This article applies to Microsoft Calling Plans, Operator Connect, Teams Phone Mobile, and Direct Routing.

You can manage emergency locations for your organization in the Microsoft Teams admin center or by using PowerShell.

## Add a place to an emergency location

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Locations** &gt; **Emergency addresses**.
2. In the list, select the name of the location for which you want to add a place.
3. On the **Places** tab, select **Add**.
4. Enter a place name.
5. Optionally, enter an Emergency Location Identification Number (ELIN). To learn more, see [Emergency location identification number applications](considerations-direct-routing#emergency-location-identification-number-applications).
6. Select **Apply**.

### Using PowerShell

See [New-CsOnlineLisLocation](/en-us/powershell/module/teams/new-csonlinelislocation).

## Change a place for an emergency location

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Locations** &gt; **Emergency addresses**.
2. In the list, select the name of the location for which you want to change a place.
3. On the **Places** tab, select the place you want to change, and then select **Edit**.
4. Update the place information, and then select **Apply**.

### Using PowerShell

See [Set-CsOnlineLisLocation](/en-us/powershell/module/teams/set-csonlinelislocation). If you need to update the Emergency Location Identification Number (ELIN), don't set the ELIN attribute to an empty or null string. Otherwise, you receive an error.

## Remove a place from an emergency location

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Locations** &gt; **Emergency addresses**.
2. In the list, select the name of the location for which you want to remove a place.
3. On the **Places** tab, select the place you want to remove, and then select **Delete**.

Note

Places assigned to a user or a phone number can't be deleted. To delete a place, first assign associated users and phone numbers to a different location, then delete the place.

### Using PowerShell

See [Remove-CsOnlineLisLocation](/en-us/powershell/module/teams/remove-csonlinelislocation).

## Assign a place to your users

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Phone numbers**.
2. On the **Phone numbers** page, go to the **Numbers** tab, select a user number in the list, and then select **Edit**.
3. On the **Edit** pane, under **Emergency location**, do one of the following:

    - To assign a place, search for the location or place, and then select the place in the search results.
    - To change the place that's already assigned to the user, select **X** to remove the existing location and place, search for and then select the place you want to assign.
4. Depending on whether you want to send an email to the user with their phone number information, turn off or turn on **Email user with telephone number information**. By default, this setting is **On**.
5. Select **Apply**.

### Using PowerShell

See [Set-CsPhoneNumberAssignment](/en-us/powershell/module/teams/set-csphonenumberassignment).
