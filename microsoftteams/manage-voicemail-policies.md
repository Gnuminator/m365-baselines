---
source: https://learn.microsoft.com/microsoftteams/manage-voicemail-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XfhnGpXjNE3pyg1OnA4H5niuJ54="
last_modified: Fri, 04 Dec 2026 08:59:10 GMT
learn_updated_at: 2026-11-13T18:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-voicemail-policies
sha256: b84b254b71b766fe02f6bb7237ed6a969467ceecef7e8c732b3365c71870142f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Voicemail Policies - Microsoft Teams

Warning

For Skype for Business customers, disabling voicemail through a Microsoft Teams calling policy might also disable the voicemail service for your Skype for Business users.

Voicemail policies allow you to configure and assign existing or new voicemail policies to groups of users for features such as call answering rules, voicemail transcription, transcription profanity masking, transcription translation, voicemail pre-triage with AI and system prompt language.

Before specifying policies, you should read [Set up Cloud Voicemail](set-up-phone-system-voicemail). For information on managing settings for individual users, see [Manage Voicemail settings](manage-voicemail-settings).

To manage voicemail policies, you can use the Teams admin center or the New-CsOnlineVoicemailPolicy PowerShell cmdlet.

The default policies for users are:

- Voicemail transcription is enabled.
- Voicemail transcription translation is enabled.
- Voicemail transcription profanity masking isn't enabled.
- The maximum recording duration is set to five minutes.
- Editing call answering rules is enabled.
- Primary and secondary system prompt languages are set to null and the user's voicemail language setting is used.
- No pre- or postamble configured.
- Voicemails pre-triage with AI isn't enabled.

You can use the global (Org-wide default) policy that's created automatically or create and assign custom policies.

Important

The voicemail service in Microsoft 365 caches voicemail policies and updates the cache every 5 minutes. So, policy changes that you make can take up to 5 minutes to be applied.

## Use Teams admin center

Note

Managing Voicemail Policies through the Teams admin center isn't currently available in GCC High and DoD environments.

### Create a custom voicemail policy

Follow these steps to create a custom voicemail policy.

1. In the left navigation of the Microsoft Teams admin center, go to **Voice** &gt; **Voicemail policies**.
2. Select **Add**.
3. Turn on or turn off the features that you want to use in your voicemail policy.
4. Select **Save**.

### Edit a voicemail policy

Follow these steps to edit an existing voicemail policy.

1. In the left navigation of the Microsoft Teams admin center, select **Voice** &gt; **Voicemail policies**.
2. Select next to the policy that you want to modify, and then select **Edit**.
3. Make the changes that you want, and then select **Save**.

Important

You can't edit or remove the pre-configured policy instances called TranscriptionDisabled and TranscriptionProfanityMaskingEnabled.

### Assign a custom voicemail policy to users

You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type).

To learn about the different ways that you can assign policies to users, see [Assign policies to your users in Teams](policy-assignment-overview).

## Use PowerShell

You can also use PowerShell to configure and assign existing or new voicemail policies. To manage policies by using PowerShell, use the following cmdlets:

- [New-CsOnlineVoicemailPolicy](/en-us/powershell/module/teams/new-csonlinevoicemailpolicy)
- [Set-CsOnlineVoicemailPolicy](/en-us/powershell/module/teams/set-csonlinevoicemailpolicy)
- [Get-CsOnlineVoicemailPolicy](/en-us/powershell/module/teams/get-csonlinevoicemailpolicy)
- [Grant-CsOnlineVoicemailPolicy](/en-us/powershell/module/teams/grant-csonlinevoicemailpolicy)
- [Remove-CsOnlineVoicemailPolicy](/en-us/powershell/module/teams/remove-csonlinevoicemailpolicy)

## Voicemail policy settings

- **Users can edit call answering rules** - This setting controls whether the user is allowed to configure voicemail call answering rules in Microsoft Teams.
- **Maximum recording duration** - The maximum recording length controls the maximum time a voicemail can be recorded. The default is 5 minutes.
- **Primary prompt language** and **Secondary prompt language** - By default, the voicemail system prompts are presented to callers in the language selected by the user when setting up their voicemail. If there is a business requirement to have the voicemail system prompts presented in two languages, a primary and secondary language can be set.
- **Voicemail transcription** - This setting controls whether the Cloud Voicemail service generates a text transcription of the recorded voicemail and include it in the voicemail message. The transcription is done based on the language detected in the recorded voicemail.
- **Translation for transcriptions** - This setting controls whether the Cloud Voicemail service translates the transcription of the recorded voicemail. The translation is attempted in the preferred language of the voicemail receiver.
- **Mask profanity in voicemail transcription** - This setting controls whether the Cloud Voicemail service masks profanity found in the transcription of the voicemail.
- **Users can share data for service improvement** - This setting is deprecated and no longer has any effect. Its value is ignored by the service and is retained only for backward compatibility. Historically it specified whether voicemail and transcription data was shared with the service for training and improving accuracy.
- **Play preamble audio file before voicemail greeting** - The audio file to play to the caller before the user's voicemail greeting is played.
- **Play postamble audio file after voicemail greeting** - The audio file to play to the caller after the user's voicemail greeting has played and before the caller is allowed to leave a voicemail message.
- **Disconnect the call if preamble or postamble audio can't be played** - Is playing the Pre- or Postamble mandatory before the caller can leave a message.

Important

The following configuration parameter is available through the Microsoft Frontier Program. General Availability for this functionality has not been determined at this time.

- **Personal voicemail AI triage** - Specifies whether AI-powered triage is enabled for personal voicemail. When enabled, personal voicemail messages for eligible users are enriched with AI-generated metadata from voicemail transcription, including a summary, suggested actions, a category, and an importance classification. This feature requires a Microsoft 365 Copilot license and a configured spending policy for usage-based billing.

Note

When transcription is turned off, the email users receive contains a message indicating that the audio quality wasn't good enough for transcription to take place.
