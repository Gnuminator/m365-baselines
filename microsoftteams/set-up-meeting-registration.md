---
source: https://learn.microsoft.com/microsoftteams/set-up-meeting-registration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3zekKszWEF/w6XWb1ZJoh2LfEik="
last_modified: Fri, 04 Dec 2026 08:59:42 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-up-meeting-registration
sha256: c4eb90162314b83d8b5cabdfe39fd20e924ceed46e3aa1a6252a755fd73e3877
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Meeting Registration in Microsoft Teams - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a x for no](/en-us/office/media/icons/cancel-teams.png)Events

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

Note

While meetings with registration are no longer supported, you and your users can use events. To learn more about setting up events for your org, see [Plan for Teams events](plan-events). Meetings with registration that were previously scheduled, or created with Graph API are still supported until December 31st, 2024.

This article describes how you, as an admin, can set up and manage meeting registration for your end users in Microsoft Teams meetings.

A meeting is a collaborative virtual meeting where organizers can require participants to register. During meetings, participants can discuss and share information with each other. These meetings can accommodate up to 20k participants. Meetings can include an attendance report and require registration from attendees. However, meeting registration has limited branding and event page configuration. Events, on the other hand, allow organizers to include custom branding, and use extra registration settings, management features, and more. For information, see [Plan for Teams events](plan-events).

Read more about the meeting registration experience for your end users in [Schedule a Teams meeting with registration](https://support.microsoft.com/office/schedule-a-teams-meeting-with-registration-435b2b67-c1bd-411e-9be6-9ed1b4a9f04a)

Note

Meeting registration isn't available for Microsoft 365 GCC High or Microsoft 365 DoD.

## Prerequisites

Before setting up meeting registration in Teams meetings, check to make sure you have the following items:

- The **Private meeting scheduling** setting must be on for meeting registration to work. To read more on private meeting scheduling, see [Configure private meeting scheduling](manage-who-can-schedule-meetings#private-meetings). For students in education tenants, the private meeting scheduling policy is turned off by default. For more information on how to enable private meeting scheduling for students, see [Teams for Education policies and policy packages](policy-packages-edu).

## Set up and manage meeting registration

You can use the Teams admin center or PowerShell to create and manage meeting registration.

### Using the Teams admin center

To set up meeting registration for users in your organization, you can use the Teams admin center.

#### Turn meeting registration on or off

Follow these steps in the Teams admin center to turn meeting registration on or off:

1. Open the Teams admin center.
2. Select **Meetings** from the navigation pane.
3. Under **Meetings**, select **Meeting Policies**.
4. Either select an existing policy or create a new one.
5. Within your chosen policy, navigate to the **Meeting scheduling** section.
6. Turn **Meeting Registration** setting **On** or **Off**.
7. Select **Save**

### Using PowerShell

You can also use PowerShell to set up meeting registration for users in your organization.

To set up meeting registration, use the "**`-AllowMeetingRegistration`**" parameter within the PowerShell **CsTeamsMeetingPolicy** cmdlet.

The following table shows the behaviors of the settings for **`-AllowMeetingRegistration`**:

| Setting value | Behavior |
| --- | --- |
| True | Users with this policy can require registration for their meetings. |
| False | Users with this policy can't require registration for their meetings. |

Before you can run the following cmdlets, you must be connected to Microsoft Teams PowerShell. For more information, see [Manage Teams with Microsoft Teams PowerShell](/en-us/microsoftteams/teams-powershell-managing-teams).

#### Turn on meeting registration in PowerShell

Turn on meeting registration for an existing policy, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingRegistration $True
```

#### Turn off meeting registration in PowerShell

Turn off meeting registration, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingRegistration $False
```

## Who can register for meetings

**Who can register** is set to **Everyone** by default, but in education tenants, the default setting is **People in my organization**. Once you turn on meeting registration, you can use the Teams admin center or PowerShell to manage the types of users organizers can require to register for meetings.

You could use the following steps to manage who can register in the Teams admin center:

1. Navigate to the Teams admin center and go to **Meetings** &gt; **Meeting Policies**
2. Either select an existing policy or create a new one
3. Within your chosen policy, navigate to the **Meeting scheduling** section
4. Select your desired behavior under the **"Who can register"** dropdown from the options of **Everyone** or **People in my organization**
5. Select **Save**.

Or, you could use the following PowerShell scripts to manage who can register for meetings:

- To allow only users in your organization to register for meetings:

    ```powershell
    Set-CsTeamsMeetingPolicy -Identity <policy name> -WhoCanRegister EveryoneInCompany
    ```
- Allow everyone, including anonymous users, to register for meetings:

    ```powershell
    Set-CsTeamsMeetingPolicy -Identity <policy name> -WhoCanRegister Everyone
    ```

Important

If **Anonymous users can join a meeting** is turned off, anonymous users can't join meetings. To learn more and enable this setting, see [Manage anonymous participant access to Teams meetings](anonymous-users-in-meetings).

For more information, on **Who can register** for education tenants, see [Teams for Education Policy Wizard](easy-policy-setup-edu).
