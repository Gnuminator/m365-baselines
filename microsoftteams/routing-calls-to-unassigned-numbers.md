---
source: https://learn.microsoft.com/microsoftteams/routing-calls-to-unassigned-numbers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WqaE6enAYdIqs5cOSgj2aopi98c="
last_modified: Fri, 04 Dec 2026 08:59:38 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/routing-calls-to-unassigned-numbers
sha256: b4c956e2e3bf90c771ed2689ebac81291052197592016eb092d13c9b873e97b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure routing options for unassigned phone numbers - Microsoft Teams

As an administrator, you can route calls to unassigned numbers in your organization. For example, you might want to route calls to unassigned numbers as follows:

- Route all calls to a given unassigned number to a custom announcement.
- Route all calls to a given unassigned number to the main switchboard.

You can route calls to unassigned numbers to a user, to a resource account associated with an Auto attendant or a Call queue, or to an announcement service that will play a custom audio file to the caller.

You can define the routing rules for unassigned numbers individually or as a group by using a regular expression. If a large quantity of phone numbers needs to be routed, it's best to configure as a single rule with a range of numbers instead of one rule per number.

You can configure routing of unassigned numbers by using the Microsoft Teams admin center or by using PowerShell.

## Use Teams admin center

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Phone Numbers**.
2. On the **Routing rules** tab, select **Add**.
3. Enter a name and description for the rule, and specify the evaluation order for the rule.
4. Decide which kind of rule you want to add. You can select rules where the type of phone number pattern is preconfigured, and you complete the pattern and the routing option. You can also select advanced setup, where you directly enter the regular expression for the phone number pattern and the routing option.
5. Select **Save**.

You can also create a routing rule directly for an unassigned phone number.

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Phone Numbers**.
2. On the **Numbers** tab, select an unassigned phone number and select **Route** at the top of the view.
3. Enter a name and description for the rule, and specify the evaluation order for the rule.
4. Select the routing option.
5. Select **Save**.

You can test your routing rules by using the Test number feature.

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Phone Numbers**.
2. On the **Routing rules** tab, select **Test number**.
3. Enter a phone number directly or select **Select a number**, and select one of your unassigned phone numbers from the drop-down.
4. Select **Test**.

## Use PowerShell

To route calls to an unassigned number, use the New/Get/Set/Remove-CsTeamsUnassignedNumberTreatment cmdlet available in Teams PowerShell module 2.5.1 or later.

You need to specify the called number or range of numbers and the associated routing for calls to these numbers. For example, the following command specifies that all calls to the number +1 (555) 222-3333 are routed to the resource account aa@contoso.com:

```PowerShell
$RAObjectId = (Get-CsOnlineApplicationInstance -Identity aa@contoso.com).ObjectId

New-CsTeamsUnassignedNumberTreatment -Identity MainAA -Pattern "^\+15552223333$" -TargetType ResourceAccount -Target $RAObjectId -TreatmentPriority 1
```

The next example specifies that all calls to the number range +1 (555) 333-0000 to +1 (555) 333-9999 are routed to the announcement service, which then plays the audio file MainAnnouncement.wav to the caller.

```PowerShell
$Content = [System.IO.File]::ReadAllBytes('C:\Media\MainAnnouncement.wav')

$AudioFile = Import-CsOnlineAudioFile -FileName "MainAnnouncement.wav" -Content $Content

$fid = [System.Guid]::Parse($AudioFile.Id)

New-CsTeamsUnassignedNumberTreatment -Identity TR1 -Pattern "^\+1555333\d{4}$" -TargetType Announcement -Target $fid.Guid -TreatmentPriority 2
```

## Notes

- Tenants might experience delays in call routing when configuring thousands of rules that match only single numbers. Instead, configure a smaller quantity of rules that match against number ranges.
- To route calls to unassigned Microsoft Calling Plan subscriber numbers, your tenant needs to have available [Communications Credits](what-are-communications-credits).
- To route calls to unassigned Microsoft Calling Plan service numbers, your tenant needs to have at least one **Microsoft Teams Phone Resource Account** license.
- If routing to an announcement, the audio file is played once to the caller. The custom audio file-supported formats are WAV (uncompressed, linear PCM with 8/16/32-bit depth in mono or stereo), WMA (mono only), and MP3. The audio file content can't be more than 5 MB.

    Note

    You're responsible for independently clearing and securing all necessary rights and permissions to use any music or audio file with your Microsoft Teams service. This might include intellectual property and other rights in any music, sound effects, audio, brands, names, and other content in the audio file from all relevant rights holders. Holders can include artists, actors, performers, musicians, songwriters, composers, record labels, music publishers, unions, guilds, rights societies, collective management organizations, and any other parties who own, control or license the music copyrights, sound effects, audio and other intellectual property rights.
- Both inbound calls to Teams and outbound calls from Teams have the called number checked against the unassigned number range.
- If a specified pattern/range contains phone numbers that are assigned to a user or resource account in the tenant, calls to these phone numbers are routed to the appropriate target and not routed to the specified unassigned number treatment. There are no other checks of the numbers in the range. If the range contains a valid external phone number, outbound calls from Teams to that phone number are routed according to the treatment.
