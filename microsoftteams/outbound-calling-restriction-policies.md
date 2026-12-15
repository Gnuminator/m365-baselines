---
source: https://learn.microsoft.com/microsoftteams/outbound-calling-restriction-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "R+vGwZiRcRyvRH5qL4/M8xNNr/c="
last_modified: Fri, 04 Dec 2026 08:59:17 GMT
learn_updated_at: 2026-11-03T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/outbound-calling-restriction-policies
sha256: 058e6b20e353b7761ad322b68ff4a875a1bddff8c9688211fca5ca3198767c96
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Outbound call restrictions - Audio Conferencing & PSTN calls - Microsoft Teams

As an admin, you can use outbound call controls to restrict the types of audio conferencing and end-user Public Switched Telephone Network (PSTN) calls that users in your organization can make.

You can apply outbound call controls on a per-user or per-tenant basis. The policies provide two controls that let you independently restrict each type of outbound call. By default, both controls allow international and domestic outbound calls.

| Control | Description | Control options |
| --- | --- | --- |
| Audio Conferencing PSTN calls | Restricts the type of outbound calls that are allowed from within meetings organized by a user. | - Any destination (default) - In the same country or region as the organizer - [Zone A countries or regions](audio-conferencing-zones) only- Don't allow |
| End-user PSTN calls | Restricts the type of calls that users can make. | - International and Domestic (default) - Domestic - None |

To find out which countries and regions are considered Zone A, see [Country and region zones for Audio Conferencing](audio-conferencing-zones).

Note

A call is considered domestic if the number dialed is in the same country/region where Microsoft 365 or Office 365 has been set up for the organizer of the meeting (in the case of audio conferencing), or the end-user (in the case of end-user PSTN calls).

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Restrict audio conferencing outbound calls

### Using the Microsoft Teams admin center

1. In the left navigation, select **Users** &gt; **Manage users**, and then select the display name of the user from the list of available users.
2. Next go to **Audio Conferencing**, select **Edit**.
3. Under **Dial-out from meetings**, select the dial-out restriction option you want.
4. Select **Save**.

### Using PowerShell

A single policy, OnlineDialOutPolicy, controls outbound call restrictions, with a separate restriction attribute for each type of outbound call. The policy can't be customized, but predefined policy instances are available for each combination of settings.

Use the Get-CSOnlineDialOutPolicy cmdlet to view the available outbound calling policies.

**Set the policy on a per-user level with the following cmdlet**.

```powershell
Grant-CsDialoutPolicy -Identity <username> -PolicyName <policy name>
```

**Set the policy on the tenant level with the following cmdlet**.

```powershell
Grant-CsDialoutPolicy -PolicyName <policy name>  -Global
```

All users in the tenant who don't have a dial-out policy assigned receive this policy. Users who already have a dial-out policy assigned remain with their current policy.

**Check the current policy at the tenant level with the following cmdlet**.

```powershell
Get-CSOnlineDialOutPolicy -Identity Global
```

Note

The Grant-CsDialoutPolicy cmdlet doesn't include Online in its name, unlike the Get-CsOnlineDialOutPolicy cmdlet.

The following table provides an overview of each policy.

| PowerShell cmdlet | Description |
| --- | --- |
| Identity='tag:DialoutCPCandPSTNInternational' | The user can dial out from a conference to domestic and international numbers and make outbound PSTN calls to domestic and international numbers. |
| Identity='tag:DialoutCPCDomesticPSTNInternational' | The user can dial out from a conference only to domestic numbers and make outbound PSTN calls to domestic and international numbers. |
| Identity='tag:DialoutCPCDisabledPSTNInternational' | The user can't dial out from a conference but can make outbound PSTN calls to domestic and international numbers. |
| Identity='tag:DialoutCPCInternationalPSTNDomestic' | The user can dial out from a conference to domestic and international numbers but can make outbound PSTN calls only to domestic numbers. |
| Identity='tag:DialoutCPCInternationalPSTNDisabled' | The user can dial out from a conference to domestic and international numbers but can't make outbound PSTN calls, except to emergency numbers. |
| Identity='tag:DialoutCPCandPSTNDomestic' | The user can dial out from a conference only to domestic numbers and make outbound PSTN calls only to domestic numbers. |
| Identity='tag:DialoutCPCDomesticPSTNDisabled' | The user can dial out from a conference only to domestic numbers but can't make outbound PSTN calls, except to emergency numbers. |
| Identity='tag:DialoutCPCDisabledPSTNDomestic' | The user can't dial out from a conference but can make outbound PSTN calls only to domestic numbers. |
| Identity='tag:DialoutCPCandPSTNDisabled' | The user can't dial out from a conference or make outbound PSTN calls, except to emergency numbers. |
| Identity='tag:DialoutCPCZoneAPSTNInternational' | The user can dial out from a conference only to [Zone A countries and regions](audio-conferencing-zones) and make outbound PSTN calls to domestic and international numbers. |
| Identity='tag:DialoutCPCZoneAPSTNDomestic' | The user can dial out from a conference only to [Zone A countries and regions](audio-conferencing-zones) and make outbound PSTN calls only to domestic numbers. |
| Identity='tag:DialoutCPCZoneAPSTNDisabled' | The user can only dial out from a conference to [Zone A countries and regions](audio-conferencing-zones) but can't make outbound PSTN calls, except to emergency numbers. |
