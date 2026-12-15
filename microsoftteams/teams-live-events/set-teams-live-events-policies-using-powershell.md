---
source: https://learn.microsoft.com/microsoftteams/teams-live-events/set-teams-live-events-policies-using-powershell
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ew/2hMkdEECGQh2k4mqQJyLbXjY="
last_modified: Fri, 04 Dec 2026 08:59:57 GMT
learn_updated_at: 2026-07-16T17:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-live-events/set-teams-live-events-policies-using-powershell
sha256: 31fd1d2ee89d97168e4401770472d8280299d809a849b6cb62826eec6808f1cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use PowerShell to set live events policies - Microsoft Teams

Important

Teams live events retired on June 30, 2026. Events scheduled before June 30, 2026 are supported through February 28, 2027. [Learn more about Teams live events retirement](https://go.microsoft.com/fwlink/?linkid=2347480).

We recommend transitioning to the unified Teams events experience, which provides a centralized way to set up and manage digital and hybrid events at scale. Organizers can use templates to schedule town halls and create events from scratch to tailor the experience. To learn more, see [Plan for Teams events](/en-us/microsoftteams/plan-events).

You can use the following Windows PowerShell cmdlets to set and assign policy settings for live events in Teams:

- [Get-CsTeamsMeetingBroadcastPolicy](/en-us/powershell/module/teams/get-csteamsmeetingbroadcastpolicy)
- [Set-CsTeamsMeetingBroadcastPolicy](/en-us/powershell/module/teams/set-csteamsmeetingbroadcastpolicy)
- [New-CsTeamsMeetingBroadcastPolicy](/en-us/powershell/module/teams/new-csteamsmeetingbroadcastpolicy)
- [Grant-CsTeamsMeetingBroadcastPolicy](/en-us/powershell/module/teams/grant-csteamsmeetingbroadcastpolicy)
- [New-CsGroupPolicyAssignment](/en-us/powershell/module/teams/new-csgrouppolicyassignment)

Note

Before you can run these cmdlets, you must install the Microsoft Teams PowerShell module and run `Connect-MicrosoftTeams` to connect to Teams. To learn more, see [Install Microsoft Teams PowerShell Module](../teams-powershell-install).

The following sections provide user scenarios for various PowerShell commands used to manage events produced in Teams:

Note

These examples are for events produced in Teams.

## Allow a user to schedule live events

1. If the user is assigned the global policy, run the following script and verify that the **`-AllowBroadcastScheduling`** parameter is set to *True*:

    ```PowerShell
    Get-CsTeamsMeetingBroadcastPolicy -identity Global
    ```
2. Next, to assign the user to the global policy, run the following script:

    ```PowerShell
    Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName $null -Verbose
    ```

## You want all users in your organization to be able to schedule live events

If users are assigned the global policy, run and verify that **`-AllowBroadcastScheduling`** is set to *True*:

```PowerShell
Get-CsTeamsMeetingBroadcastPolicy -identity Global
```

If users are assigned a policy other than the global policy, run and verify that **`-AllowBroadcastScheduling`** is set to *True*:

```PowerShell
Get-CsTeamsMeetingBroadcastPolicy -identity {policy name}
```

## You want to turn off live events scheduling for your organization

To turn off live events scheduling, run the following script:

```PowerShell
Set-CsTeamsMeetingBroadcastPolicy -identity Global -AllowBroadcastScheduling $false
```

To assign all users in your organization to the global policy, run the following script:

```PowerShell
Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName $null -Verbose
```

## You want a large number of users to be able to schedule live events and prevent a set of users from scheduling them

### 1. Allow a large number of users to schedule live events

1. Run the following script to verify that \*\*`-AllowBroadcastScheduling`\*\*is set to *True*:

    ```PowerShell
    Get-CsTeamsMeetingBroadcastPolicy -Identity Global
    ```
2. Next, to assign a user or users to the global policy, run the following script:

    ```PowerShell
    Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName $null -Verbose
    ```

### 2. Create a new policy that doesn't allow specific users to schedule live events

1. To create a new policy that doesn't allow specific users to schedule live events, run the following script:

    ```PowerShell
    New-CSTeamsMeetingBroadcastPolicy -Identity DisabledBroadcastSchedulingPolicy
    ```
2. To turn off live events scheduling, run the following script:

    ```PowerShell
    Set-CsTeamsMeetingBroadcastPolicy -Identity DisabledBroadcastSchedulingPolicy -AllowBroadcastScheduling $false
    ```
3. To assign users to this policy, run the following script

    ```PowerShell
    Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName DisabledBroadcastSchedulingPolicy -Verbose
    ```

## You want to turn off live event scheduling for a large number of the users and allow a set of users to schedule them

### 1. Turn off live events scheduling for a large number of users

1. To disable live events scheduling, run the following script:

    ```PowerShell
    Set-CsTeamsMeetingBroadcastPolicy -identity Global -AllowBroadcastScheduling $false
    ```
2. To assign those users to the global policy, run the following script:

    ```PowerShell
    Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName $null -Verbose
    ```

### 2. Create a new policy that allows specific users to schedule live events

1. To create a policy to allow live events scheduling, run the following script:

    ```PowerShell
    New-CSTeamsMeetingBroadcastPolicy -identity EnableBroadcastSchedulingPolicy
    ```
2. To turn on live events scheduling, run the following script:

    ```PowerShell
    Set-CsTeamsMeetingBroadcastPolicy -identity EnableBroadcastSchedulingPolicy -AllowBroadcastScheduling $true
    ```
3. To assign users to this policy, run the following script:

    ```PowerShell
    Grant-CsTeamsMeetingBroadcastPolicy -Identity {user} -PolicyName EnableBroadcastSchedulingPolicy -Verbose
    ```

## Set who can join live events

To set the global policy to allow users to create events that everyone, including anonymous users, can attend, run the following script:

```PowerShell
Set-CsTeamsMeetingBroadcastPolicy -Identity Global -BroadcastAttendeeVisibility Everyone
```

## Set the recording option for live events

Note

This setting applies only to events produced in Teams.

To set the global policy to disable recording for live events, run the following script:

```PowerShell
Set-CsTeamsMeetingBroadcastPolicy -Identity Global -BroadcastRecordingMode AlwaysDisabled
```

## Set live captions and subtitles in live events

Note

This setting applies only to events produced in Teams.

To set the global policy to turn on live captions and subtitles (transcription) for event attendees, run the following script:

```PowerShell
Set-CsTeamsMeetingBroadcastPolicy -Identity Global -AllowBroadcastTranscription $true
```

### Related articles

- [Set up for Teams live events](set-up-for-teams-live-events)
- [Teams PowerShell overview](../teams-powershell-overview)
