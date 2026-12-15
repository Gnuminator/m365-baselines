---
source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TPnvhzK1cGLL2HPMi5OZJL1TNGo="
last_modified: Fri, 04 Dec 2026 02:40:49 GMT
learn_updated_at: 2026-11-18T00:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/interpreter-agent-teams
sha256: 9871b3f4cab7057bfd492f1f3c673a9396c077d6fa36e5456b40edf8b8f05a60
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Interpreter agent for your organization - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Calls ![Image of a x for no](/en-us/office/media/icons/cancel-teams.png) Events

Interpreter offers two modes: simultaneous interpretation and consecutive interpretation.

With simultaneous interpretation, Interpreter agent acts as a translator in Microsoft Teams meetings, allowing participants with a Microsoft Copilot license to listen to the meeting in their chosen language. Interpreter listens to the spoken language in the meeting and translates it into another language in real-time, allowing participants who speak different languages to understand each other and collaborate effectively. To represent their voices, participants can choose to have Interpreter **simulate their own voice** when translating to others or select one of the following **preset automated voices**: Ava (female), Andrew (male), Fable Turbo (neutral). If an automated voice is selected, **Ava is the default.**

As an admin, you can control whether your organization can use either interpretation mode. For simultaneous interpretation, you can also select the default voice option for how users' speech is heard by others.

To learn more about the Interpreter experience in meetings, see [Interpreter in Microsoft Teams meetings](https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d).

## Supported languages

Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish.

## Prerequisites and licensing

### Simultaneous interpretation

Simultaneous interpretation is supported in Teams calls (VoIP only), Teams meetings, and Teams Rooms. The existing licensing and billing model for simultaneous interpretation remains unchanged for both calls and meetings.

The following list contains the prerequisites for users to access Interpreter in Teams meetings and Teams calls (VoIP only). Users must meet all the following requirements:

Important

Interpreter agent is available as part of the Microsoft Copilot license. **A Microsoft M365 license is required** to listen to others’ speech through the Interpreter agent. 20 hours of interpretation is included per user per month with a Microsoft Copilot license. Access beyond the hours included is subject to available capacity.

- An eligible *Microsoft 365* base license.
    - For the list of eligible base licenses, see [Understand licensing requirements for Microsoft Copilot](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing).
- An eligible *Microsoft Teams* license.
    - Teams licenses might be included in your *Microsoft 365* subscription, or you might need to purchase a separate Teams license if you have *Microsoft 365 (no Teams)* licenses.
- A *Microsoft Copilot* license.
    - 20 hours of interpretation is included per user per month with a Microsoft Copilot license. Access beyond the hours included is subject to available capacity.
    - For information on how to acquire *Microsoft Copilot* licenses, see [Where can I get Microsoft Copilot?](https://support.microsoft.com/topic/where-can-i-get-microsoft-copilot-40a622db-6d25-4266-b008-4bbcb55cf52f)
- Or a *Teams Rooms Pro* license.
    - For Teams Rooms devices, a *Teams Rooms Pro* license is required in place of the *Microsoft Copilot* license.
    - 20 hours of interpretation is included per user per month with a *Microsoft Teams Rooms Pro* license.
    - For more information on *Microsoft Teams Rooms Pro* licensing, see [Teams Rooms licensing](/en-us/microsoftteams/rooms/rooms-licensing).

### Consecutive interpretation

Consecutive interpretation is a usage-based billing experience that consumes Copilot Credits.

The following list contains the prerequisites for meeting organizers to activate consecutive interpretation in Teams meetings:

Important

Consecutive interpretation is a distinct mode from simultaneous interpretation and is billed separately. The eligible meeting organizer's applicable billing policy is charged for consecutive interpretation.

- An eligible *Microsoft 365* base license.
    - For the list of eligible base licenses, see [Understand licensing requirements for Microsoft Copilot](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing).
- An eligible *Microsoft Teams* license.
    - Teams licenses might be included in your *Microsoft 365* subscription, or you might need to purchase a separate Teams license if you have *Microsoft 365 (no Teams)* licenses.
- A *Microsoft Copilot* license.
    - The experience is activated by a meeting organizer, who requires *Microsoft Copilot (Premium)* as a prerequisite, with Copilot Credits usage-based billing enabled through the applicable spending policy.

Once activated by an eligible meeting organizer, consecutive interpretation provides interpreted audio for all meeting participants regardless of whether they have a Microsoft Copilot license.

#### Estimate usage costs

Customers can learn more about rates and cost benchmarking guidance to create illustrative, non-binding “t-shirt sizing” estimates using information in the [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide). Actual consumption and charges may vary.

## Data, security, and privacy

The following information applies to both simultaneous and consecutive interpretation. Voice simulation is available only with simultaneous interpretation.

When your users allow Interpreter to simulate their voice, their voice sample isn’t stored.

### How Interpreter works

Interpreter performs real-time speech-to-speech (STS) translation using Azure Cognitive Services, supporting multi-speaker, mixed-language conversations in Teams meetings. Here's how it works:

1. Speech Recognition (ST)- Converts spoken language into English text.
2. Machine translation (MT)- Translates English text into the selected languages.
3. Text-to-speech (TTS)- Produces translated speech in the chosen language. TTS can simulate the speaker’s voice or use a predefined voice based on user preference and the admin policy.
4. A bot transmits meeting audio for cloud-based processing and returns translations instantly.

### How Interpreter uses your users' voices (simultaneous interpretation only)

Voice simulation generates translated speech in your user's voice, allowing other participants to hear translations as if they're speaking their language directly. When a user turns on this feature in Interpreter, the system briefly analyzes short segments of their speech on the fly (in real-time) to simulate their unique tone, style, and voice characteristics. **Voice samples or biometric data are never stored.** AI instantly creates a natural-sounding voice in the selected language, preserving their authentic tone, pitch, and speaking style without exaggerating emotions. This ensures a familiar and seamless multilingual conversation experience.

#### Real-time processing without storing voice data

Voice data is processed immediately, entirely on the fly, without ever storing your users' voice samples or biometric information. The following diagram illustrates this real-time and secure processing:

- Original audio streams are briefly analyzed by the system in real-time.
- ACS Speech services instantly provide translated speech simulation.
- No voice samples or biometric data are retained after processing.

[![Architecture diagram of language media processing to ACS speech.](media/interpreter-agent-diagram-small.png)](media/interpreter-agent-diagram-expand.png#lightbox)

## Manage Interpreter using PowerShell

The meeting policy setting to turn Interpreter on or off applies to both modes. The voice simulation setting and the calling policy settings below apply only to simultaneous interpretation.

You must use PowerShell to manage Interpreter for your entire organization.

To manage Interpreter for your entire organization, you can use the **`-AIInterpreter`** and **`-VoiceSimulationInInterpreter`** parameters in the following PowerShell cmdlets:

| Scenario | Cmdlet |
| --- | --- |
| Teams meetings | [CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) |
| 1:1 Teams VoIP calls | [CsTeamsCallingPolicy](/en-us/powershell/module/microsoftteams/set-csteamscallingpolicy) |

### Manage Interpreter in meetings

#### Turn Interpreter on or off

The org-wide **`-AIInterpreter`** parameter controls whether your users can use simultaneous or consecutive interpretation during meetings in your organization. **This parameter is enabled by default.**

Turning on Interpreter through this policy doesn't replace the licensing and Copilot Credits spending policy prerequisites for consecutive interpretation.

To turn off Interpreter for your entire organization, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled
```

To turn on Interpreter for your entire organization, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Enabled
```

#### Manage voice simulation (simultaneous interpretation only)

The org-wide **`-VoiceSimulationInInterpreter`** parameter controls whether users can select voice simulation and the default value for **Choose your voice when interpreted** in **Interpreter settings**. The **Choose your voice when interpreted** setting controls how a user's voice is represented to other participants. **By default, this parameter is set to enabled.**

Here's the user experience for Interpreter depending on the value you choose:

- **Enabled**: Sets the default value for **Choose your voice when interpreted** to **Simulate my voice**. When users with a Microsoft Copilot license turn on Interpreter, it automatically simulates their voices when translating to others in meetings. All participants in an Interpreter-enabled meeting can also select an automated voice. **This is the default value.**
- **Disabled**: Sets the default value for **Choose your voice when interpreted** to **Automated voice**. When users with a Microsoft Copilot license turn on Interpreter, by default, Ava (female) option is selected by default among the automated voices. All participants in an Interpreter-enabled meeting can select another automated voice or choose to have Interpreter simulate their own voice.
- **VoiceSimulationDisabled**: Hides the **Simulate my voice** option in **Interpreter settings** so users can't select voice simulation.

To set the org-wide default value for the **Choose your voice when interpreted** setting to **Simulate my voice**, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter Enabled
```

To set the org-wide default value for the **Choose your voice when interpreted** setting to **Automated voice**, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter Disabled
```

To hide the **Simulate my voice** option, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled
```

Important

It's highly recommended to confirm **VoiceSimulationInInterpreter** is set to **Enabled** to deliver the best listening experience for interpretation.

### Manage Interpreter in calls (simultaneous interpretation only)

Use [CsTeamsCallingPolicy](/en-us/powershell/module/microsoftteams/set-csteamscallingpolicy) to configure Interpreter for supported 1:1 Teams-to-Teams VoIP calls.

#### Turn Interpreter on or off

The **`-AIInterpreter`** parameter controls whether your users with a Microsoft Copilot license can use Interpreter during 1:1 VoIP calls in your organization. **This parameter is enabled by default.**

To turn off Interpreter for your entire organization, use the following script:

```PowerShell
Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled
```

To turn on Interpreter for your entire organization, use the following script:

```PowerShell
Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Enabled
```

## Supported platforms and clients (simultaneous interpretation)

### Supported

Interpreter is supported on the following platforms and clients:

- 1:1 Teams-to-Teams VoIP calls
- Teams desktop (Windows and Mac)
- Teams mobile (iOS and Android)
- Teams web (Chrome, Microsoft Edge, Safari, and Firefox)
- Teams Rooms on Windows
- Scheduled meetings
- Channel meetings
- Virtual Desktop Infrastructure (VDI)

### Not supported

Interpreter isn't supported on the following platforms and clients:

- 1:1 PSTN calls (Public Switched Telephone Network)
- Teams events
- Microsoft Teams Rooms on Android
- Using personal peripherals with Microsoft Teams Rooms
- Microsoft Teams free

## Consecutive interpretation: meeting and client requirements

Consecutive interpretation supports a shared bilingual conversation for the entire group.

- Consecutive interpretation is supported in Teams meetings only, not calls.
- Only the meeting organizer can turn on consecutive interpretation, using Teams desktop.
- Participants can listen on Teams desktop or mobile. Mobile participants can't turn it on.
- The organizer selects two languages for the shared conversation.
- Consecutive interpretation is designed for small-group discussions with a maximum of 50 meeting participants, ideally with 10–15 participants.
