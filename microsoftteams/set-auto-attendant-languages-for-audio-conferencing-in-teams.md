---
source: https://learn.microsoft.com/microsoftteams/set-auto-attendant-languages-for-audio-conferencing-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "quvqRewhFNHAqrJQVY+Dk6NqJfY="
last_modified: Fri, 04 Dec 2026 08:59:40 GMT
learn_updated_at: 2026-10-23T11:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-auto-attendant-languages-for-audio-conferencing-in-teams
sha256: 7133a3e1a532a4eedaff810caebb35636e5f7b195f4256529604686d72f895ea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set Audio Conferencing auto attendant languages - Microsoft Teams

The Audio Conferencing auto attendant for Microsoft Teams can greet audio callers in different languages when they join a meeting.

As an admin, you can choose one default and up to four alternate languages. The auto attendant uses your chosen default language first, followed by the alternate languages in the order that you picked.

Note

You only have the option to change the languages of Dedicated audio conferencing numbers. You can't change the languages for Shared audio conferencing numbers.

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Set the conferencing auto attendant languages

Using the Microsoft Teams admin center:

1. Navigate to **Meetings** &gt; **Conference Bridges**.
2. Select a **Dedicated** audio conferencing phone number from the list, and at the top of the page, select **Edit**. The **Edit** option is only shown when a Dedicated audio conferencing number is selected.
3. In the pane on the right, choose the default language you want and any alternate languages.

    Note

    The supported default and alternate languages are listed. The order of alternate languages that you choose in the dropdowns is the order of the languages presented to callers.
4. Select **Save**.

## What else should I know?

- To see the list of supported languages for Audio Conferencing, see [Audio Conferencing supported languages](/en-us/SkypeForBusiness/audio-conferencing-in-office-365/audio-conferencing-supported-languages).
- Languages can be set for dedicated but not for shared phone numbers.
- To see a list of countries/regions in which Audio Conferencing in Microsoft 365 or Office 365 using Microsoft as the provider is available, see [Phone numbers for Audio Conferencing](phone-numbers-for-audio-conferencing-in-teams).

## Manage auto attendant languages using PowerShell

To manage auto attendant languages with PowerShell, use the PowerShell [CsOnlineDialInConferencingServiceNumber](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings) cmdlet.

For examples, see [CsOnlineDialInConferencingServiceNumber](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings).

## Related topic

- [Try or purchase Audio Conferencing in Microsoft 365 or Office 365](/en-us/SkypeForBusiness/audio-conferencing-in-office-365/try-or-purchase-audio-conferencing-in-office-365)
