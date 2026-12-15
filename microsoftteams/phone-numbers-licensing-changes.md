---
source: https://learn.microsoft.com/microsoftteams/phone-numbers-licensing-changes
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7P/0FtDE65ogF6ycLtsXGK2LiSg="
last_modified: Fri, 04 Dec 2026 08:59:19 GMT
learn_updated_at: 2025-08-11T21:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/phone-numbers-licensing-changes
sha256: ce32ee16d91f80e1584ff37937b29b9fb300409bf99003ff7cb0c4087194f7d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Phone numbers and licensing changes - Microsoft Teams

How you remove and assign licenses to users can impact a user's ability to make and receive Public Switched Telephone Network (PSTN) calls in Microsoft Teams. This article describes how you can manage licensing changes to ensure your users' ability to make and receive PSTN calls isn't impacted.

For general information on managing phone numbers, see [Manage phone numbers for your organization](manage-phone-numbers-landing-page). For general information on Teams add-on licensing, see [Microsoft Teams add-on licenses](teams-add-on-licensing/microsoft-teams-add-on-licensing).

## Remove a license

If you have a user with an assigned phone number and you remove one or more of the prerequisites licenses, it unassigns the phone number from the user. Without an assigned phone number, the user's ability to make and receive PSTN calls in Microsoft Teams is impacted.

Depending on the user's [PSTN connectivity option](pstn-connectivity), removing a license has the following impact on telephony parameters:

- **Removing a Microsoft 365 Calling Plan license from a user with a Calling Plan phone number** will:

    - Copy any value in OnPremLineUri to LineUri
    - Set EnterpriseVoiceEnabled to False
    - Set phone number assignment status to Unassigned in the phone number database
- **Removing a Microsoft 365 Phone System license from a user with an Operator Connect phone number** will:

    - Clear LineUri
    - Set EnterpriseVoiceEnabled to False
    - Set the phone number’s assignment status to Unassigned in the phone number database
- **Removing a Microsoft 365 Phone System license from a user with a Direct Routing phone number** will:

    - Clear LineUri
    - Set EnterpriseVoiceEnabled to False
    - Remove the phone number from the phone number database

## Change a license

You may need to change a license for a user that involves one of the prerequisite licenses. When you make a prerequisite license change, ensure that the changes are made in one operation and saved at the same time. This method ensures that the user keeps their assigned phone number and can continue making and receiving PSTN calls in Microsoft Teams.

For example, assume you want to assign a Microsoft 365 E5 license to a user who currently has a Microsoft 365 E3 license.

- If you're using Teams admin center, in the **Licenses and apps** tab on the user details, ensure that the old license is removed and the new license is added before you click **Save changes**.
- If you're using the PowerShell cmdlet [Set-MgUserLicense](/en-us/powershell/module/microsoft.graph.users.actions/set-mguserlicense), execute the cmdlet once and use both the -AddLicenses and the -RemoveLicenses parameters.

(If you remove the old license and save the change, and then add the new license and save the change, the phone number is unassigned and the user might lose the ability to make and receive PSTN calls in Microsoft Teams. After assigning the new license, you’ll need to re-assign the phone number to the user.)

For information about how to change the license simultaneously with group-based licensing, see [Change license assignments for a user or group in Microsoft Entra ID](/en-us/azure/active-directory/enterprise-users/licensing-groups-change-licenses).
