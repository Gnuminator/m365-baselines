---
source: https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-mailbox
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "djE6Hbqmv59u1ZkSWOUKLLq/Dlw="
last_modified: Fri, 11 Dec 2026 20:41:39 GMT
learn_updated_at: 2025-02-21T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/hybrid-meetings-device-config-mailbox
sha256: 74e4d7c431058b4773fda2456df6ff843673fe17f59e8a3992627a04203befc0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4 - Configure mailbox properties - Microsoft Teams

![IT Pro audience](media/hybrid-audience-itpro-small.png)

Based on organizational requirements, you may wish to customize how the resource account responds to and processes meeting invitations. Using Exchange PowerShell, you can set many properties, review the [Set-CalendarProcessing](/en-us/powershell/module/exchange/mailboxes/set-calendarprocessing) cmdlet for all available configurations. The following are recommended for Teams Rooms:

- **AutomateProcessing: `AutoAccept`** Meeting organizers receive the room reservation decision directly without human intervention.
- **AddOrganizerToSubject: `$false`** The meeting organizer isn't added to the subject of the meeting request on the resource account calendar.
- **AllowRecurringMeetings: `$true`** Recurring meetings are accepted.
- **DeleteAttachments: `$true`** Teams Rooms devices can't access meeting attachments, deleting attachments ensures they're not stored on the resource account calendar.
- **DeleteComments: `$false`** Keep any text in the message body of incoming meeting requests which is required to create join buttons for meeting links included in the message body. This can include Teams meetings scheduled incorrectly (where hidden calendar attributes don't contain the meeting link) or [third-party meetings](/en-us/microsoftteams/rooms/third-party-join) on a Teams Rooms device.
- **DeleteSubject: `$false`** Keep the subject of incoming meeting requests on the resource accounts calendar.
- **ProcessExternalMeetingMessages: `$true`** Specifies whether to process meeting requests organized outside your Exchange environment. This option is required for meeting invites sent directly by an external organizer as well external organized meetings forwarded by an internal user.
- **RemovePrivateProperty: `$false`** Ensures the private flag that sent by the meeting organizer in the original meeting request remains as specified.
- **AddAdditionalResponse: `$true`** The text specified by the AdditionalResponse parameter is added to meeting requests.
- **AdditionalResponse: "This is a Microsoft Teams Meeting room!"** The text to add to the meeting acceptance body. You can also format HTML content in the automatic reply if you wish.

To configure these properties, you need to connect to Exchange Online PowerShell. For more information, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell?view=exchange-ps&amp;preserve-view=true).

The following example sets the properties for the `ConferenceRoom01` resource account:

```PowerShell
Set-CalendarProcessing -Identity "ConferenceRoom01" -AutomateProcessing AutoAccept -AddOrganizerToSubject $false -AllowRecurringMeetings $true -DeleteAttachments $true -DeleteComments $false -DeleteSubject $false -ProcessExternalMeetingMessages $true -RemovePrivateProperty $false -AddAdditionalResponse $true -AdditionalResponse "This is a Microsoft Teams Meeting room!"
```
