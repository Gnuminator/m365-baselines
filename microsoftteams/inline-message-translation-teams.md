---
source: https://learn.microsoft.com/microsoftteams/inline-message-translation-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "11CYrkqxAkFKxePw3QzP19bIVCQ="
last_modified: Fri, 04 Dec 2026 02:55:46 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/inline-message-translation-teams
sha256: 3a2baf41c816bcd51982a18d8d40c08c706f864d7b8dfd3691f97d3310f60a71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn on inline message translation - Microsoft Teams

Inline message translation is a Microsoft Teams feature that lets users translate Teams messages into the [language](https://support.office.com/article/translate-a-message-in-teams-d8926ce9-d6a6-47df-a416-f1adb62d3194) specified by their personal language settings.

Inline message translation is rolled out by default for your organization. You don't need to make changes if you want to allow users to use this feature within the Teams client.

Note

This rollout is excluded from Office 365 subscriptions in our Office 365 Government Community Cloud and Office 365 Germany environments.

## Use PowerShell to turn off inline message translation

You can use the messaging policy to turn off the inline message translation.

Turn off the policy by using the [Set-CsTeamsMessagingPolicy](/en-us/powershell/module/teams/set-csteamsmessagingpolicy) cmdlet. The policy takes a few minutes to apply. Users might need to sign out and sign back in to Teams.

## Use the Microsoft Teams admin center to turn off inline message translation

In the **Microsoft Teams admin center**, select **Messaging Policies** from the left navigation, then either create a new policy or edit an existing policy, and set the **Translate messages** option to **Off**.

Note

The service does the translation and delivers it to the client with no effect on the content captured in the compliance records. To learn more about translation, see [What is Microsoft Translator?](/en-us/azure/cognitive-services/translator/translator-info-overview)
