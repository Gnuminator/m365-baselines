---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-teams-phone-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7n4WL4ZTJquUTARNQiV/X4+xD14="
last_modified: Tue, 08 Dec 2026 18:54:49 GMT
learn_updated_at: 2026-11-25T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-teams-phone-agent
sha256: 1958214645d4d2a8277ca766f1dc79e60b95da5c1085617b5b4c9908c79cf3c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Teams Phone Agent - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to create Teams Phone Agents.

## Planning and licensing review

### Planning

- [Overview of Teams Phone Agent, Auto Attendant, and Call Queue](aa-cq-plan-overview)
- [Questions and Answers](aa-cq-plan-teams-phone-agent-tools-questions-answers)
- [Appointment](aa-cq-plan-teams-phone-agent-tools-appointments)
- [Agents and queues](aa-cq-plan-teams-phone-agent-agents-queues)
- [Spam detection (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-spam-detection)
- [Recording calls](aa-cq-plan-recording)
- [Templates and resources](aa-cq-plan-templates-resources)
- [Nested call flows](aa-cq-plan-nesting)
- [Reporting considerations](aa-cq-plan-reporting)
- [Design call flows](aa-cq-design-call-flows)
- [Getting started](aa-cq-reference-getting-started)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Teams Phone Agent](aa-cq-reference-prerequisites-licensing#teams-phone-agent)

## Known issues

- Use **Resource account** based transfers when configuring transfers from:

    - Teams Phone Agent to Teams Phone Agent.
    - Auto Attendant to Teams Phone Agent.
    - Call Queue to Teams Phone Agent.

    **Voice app** based transfers are not supported in these transfer scenarios.
- Teams Phone Agent to Teams Phone Agent transfers where Automatic Recording for Teams Phone Agent is enabled may result in the greeting, AI disclaimer or recording prompts playing over each other.
- Assigning an Automatic Recording template to a Teams Phone Agent during creation fails.

    - Workaround: Save the Teams Phone Agent first, then edit it to add the Automatic Recording template.
- Teams Phone Agent is not supported for use in India.

**Expand to see a list of issues with individual features**

### Agents and queues

None.

### Appointment

None.

### Authorized Users

Not supported.

### Automatic recording

- Changes to the SharePoint site structure, file names, or permissions can cause access issues, permission errors, or automatic recording failures.
- To assign an automatic recording template to a Teams Phone Agent or manage its authorized users list, the Teams administrator must also be a SharePoint site administrator for the site used by the template. See [Teams Phone Agent management and SharePoint interaction](aa-cq-setup-teams-phone-agent-template-recording-automatic#teams-phone-agent-management-and-sharepoint-interaction) on how to avoid this issue.

### Questions and Answers

None.

### Shared call history

None.

### Spam

None.

## What's new in Teams Phone Agent (last six months)

- November 16, 2026
    - Dial by name enhanced search context for [multiple users with the same name](aa-cq-setup-teams-phone-agent#multiple-users-with-the-same-name)
- October 21, 2026
    - [Spam detection](aa-cq-setup-teams-phone-agent-template-spam-detection) can be configured in Teams admin center.
- October 19, 2026
    - [Copilot Credit Estimator](https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator) now supports Teams Phone Agent.
- October 14, 2026
    - Teams Phone Agent now supports 42 voices, including 33 new ones.
- September 30, 2026
    - Teams Phone Agent is now generally available to all customers.
    - [Appointment integration with Microsoft Bookings](aa-cq-setup-teams-phone-agent-tools-appointments) can be configured in Teams admin center.
    - [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) can be configured in Teams admin center.
    - [Maximum call length with configurable disconnect message](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
    - Question and Answers URLs are refreshed daily.
- September 29, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent updated.
- September 1, 2026
    - Appointment integration with Microsoft Bookings can be configured via PowerShell.
- August 31, 2026
    - [AI disclaimer](aa-cq-setup-teams-phone-agent#ai-disclaimer-customization) can be configured in Teams admin center.
    - [Maximum call length](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
- August 17, 2026
    - Automatic Recording for Teams Phone Agent can be configured via PowerShell.
- August 12, 2026
    - Spam detection can be configured via PowerShell.
    - AI disclaimer customization can be configured via PowerShell.
    - Maximum call length can be configured in PowerShell.
- July 20, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent is now available.
- June 15, 2026
    - Entered Frontier Public Preview

## Steps to create a Teams Phone Agent

To create a **Teams Phone Agent** in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Expand **Voice**.
2. Select **Auto attendants**.
3. Select **Add**.
4. Select **Teams Phone Agent**.

### Teams Phone Agent setup

Note

The setup steps assume that all required **Questions and Answers** and **Appointment** tools, and any required Microsoft Copilot Studio associated **Agents and Queues**, have been created.

**Step 1 - General info (expand to see instructions)**

#### Step 1: General info

##### Name

Type a name for the Teams Phone Agent in the box at the top.

##### Teams Phone Agent

The **Teams Phone Agent** feature is enabled by default. Disabling Teams Phone Agent here returns to the standard [Auto Attendant](aa-cq-setup-auto-attendant) setup options.

##### How do callers reach this Teams Phone Agent

For details on how to create resource accounts and ready them for use with Teams Phone Agents, see [Manage Teams resource accounts](aa-cq-manage-resource-accounts).

###### Through a resource account

Select this option if this Teams Phone Agent needs to be called directly.

###### Through a voice app (no resource account needed)

This option is not currently available for Teams Phone Agent.

##### Language

Specify a supported language for this Teams Phone Agent. This is the default language that Teams Phone Agent uses for the disclaimer message, if the language spoken by the caller isn't recognized, or if Teams Phone Agent isn't able to speak in the same language as the caller.

**Expand to see list of supported languages**

| # | Locale | Language | Optimized Voice |
| --- | --- | --- | --- |
| 01 | ar-EG | Arabic (Egypt) |  |
| 02 | ar-SA | Arabic (Saudi Arabia) |  |
| 03 | hy-AM | Armenian (Armenia) |  |
| 04 | bg-BG | Bulgarian (Bulgaria) |  |
| 05 | ca-ES | Catalan (Spain) |  |
| 06 | zh-CN | Chinese (Simplified, PRC) | 🎵 [Xiaoqi](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/2557618e5d7ef0fb.wav), 🎵 [Xiaoxiao](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5386fbd85fec2a30.wav), 🎵 [Yunfan](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/ae8a9d8e9887231e.wav), 🎵 [Yunxiao](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/0d7132d65af0021a.wav) |
| 07 | zh-HK | Chinese (Traditional, Hong Kong SAR) |  |
| 08 | zh-TW | Chinese (Traditional, Taiwan) |  |
| 09 | hr-HR | Croatian (Croatia) |  |
| 10 | cs-CZ | Czech (Czechia) |  |
| 11 | da-BE | Danish (Belgium) |  |
| 12 | da-DK | Danish (Denmark) |  |
| 13 | nl-NL | Dutch (Netherlands) |  |
| 14 | en-AU | English (Australia) | 🎵 [Siennatopaz](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/7ca1b390392076cb.wav) |
| 15 | en-CA | English (Canada) |  |
| 16 | en-GB | English (United Kingdom) | 🎵 [Ollie](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/9381153e68254f72.wav) |
| 17 | en-IE | English (Ireland) |  |
| 18 | en-IN | English (India) | 🎵 [Aarti](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/b5b6793994cc8297.wav) |
| 19 | en-PH | English (Philippines) |  |
| 20 | en-US | English (United States) | 🎵 [Andrew](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/0d788fa6d3b13b1d.wav), 🎵 [Ava](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/76dc76cf370e8d30.wav), Tessa |
| 21 | en-ZA | English (South Africa) |  |
| 22 | et-EE | Estonian (Estonia) |  |
| 23 | fi-FI | Finnish (Finland) |  |
| 24 | fr-BE | French (Belgium) |  |
| 25 | fr-CA | French (Canada) |  |
| 26 | fr-CH | French (Switzerland) |  |
| 27 | fr-FR | French (France) | 🎵 [Remy](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/845af550721d91bd.wav) |
| 28 | gl-ES | Galician (Spain) |  |
| 29 | de-AT | German (Austria) |  |
| 30 | de-CH | German (Switzerland) |  |
| 31 | de-DE | German (Germany) | 🎵 [Florian](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/a9dcb83eef8018e5.wav), 🎵 [Seraphina](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/2be05baa1a93d733.wav) |
| 32 | el-GR | Greek (Greece) |  |
| 33 | he-IL | Hebrew (Israel) |  |
| 34 | hi-IN | Hindi (India) | 🎵 [Diya](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5908b5cfd1247ee1.wav), 🎵 [Meera](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/6fd584f9d50c9a45.wav) |
| 35 | hu-HU | Hungarian (Hungary) |  |
| 36 | is-IS | Icelandic (Iceland) |  |
| 37 | id-ID | Indonesian (Indonesia) |  |
| 38 | it-IT | Italian (Italy) | 🎵 [Isabella](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/ba55a9d5c9d78e3d.wav) |
| 39 | ja-JP | Japanese (Japan) |  |
| 40 | kn-IN | Kannada (India) |  |
| 41 | ko-KR | Korean (Korea) |  |
| 42 | lv-LV | Latvian (Latvia) |  |
| 43 | lt-LT | Lithuanian (Lithuania) |  |
| 44 | mr-IN | Marathi (India) |  |
| 45 | nb-NO | Norwegian Bokmål (Norway) |  |
| 46 | fa-IR | Persian (Iran) |  |
| 47 | pl-PL | Polish (Poland) |  |
| 48 | pt-BR | Portuguese (Brazil) | 🎵 [Thalita](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/c401a47404d465bb.wav) |
| 49 | pt-PT | Portuguese (Portugal) |  |
| 50 | ro-RO | Romanian (Romania) |  |
| 51 | ru-RU | Russian (Russia) |  |
| 52 | sr-RS | Serbian (Serbia) |  |
| 53 | sk-SK | Slovak (Slovakia) |  |
| 54 | sl-SI | Slovenian (Slovenia) |  |
| 55 | es-MX | Spanish (Mexico) |  |
| 56 | es-ES | Spanish (Spain, International) | 🎵 [Ximena](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5c0ab10bfbdf65f6.wav) |
| 57 | sv-SE | Swedish (Sweden) |  |
| 58 | ta-IN | Tamil (India) |  |
| 59 | th-TH | Thai (Thailand) |  |
| 60 | tr-TR | Turkish (Turkey) |  |
| 61 | uk-UA | Ukrainian (Ukraine) |  |
| 62 | ur-PK | Urdu (Pakistan) |  |
| 63 | vi-VN | Vietnamese (Vietnam) |  |

##### Voice

Specify the voice Teams Phone Agent should use. The voice sets the gender and tone that Teams Phone Agent speaks in.

Sample what the voice sounds like by selecting **Play**.

Use the [Voice Gallery](https://go.microsoft.com/fwlink/?LinkId=2387203) to sample those voices that don't have a **Play** option.

Note: Not all of the voices in the Voice Gallery are available in Teams Phone Agent.

**Expand to see list of supported voices**

| # | Name | Available for all languages | Optimized for |
| --- | --- | --- | --- |
| 01 | 🎵 [Aarti](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/b5b6793994cc8297.wav) | Y | en-IN - English (India) |
| 02 | 🎵 [Andrew](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/0d788fa6d3b13b1d.wav) | Y | en-US - English (US) |
| 03 | 🎵 [Angelo](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/f0c42d76d5138945.wav) | Y |  |
| 04 | 🎵 [Ardi](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/e4324afae88363bc.wav) | Y |  |
| 05 | 🎵 [Arjun](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/cd8534eb02d4e295.wav) | Y |  |
| 06 | 🎵 [Athina](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/59f1771897da72d1.wav) | Y |  |
| 07 | 🎵 [Ava](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/76dc76cf370e8d30.wav)^1 ^ | Y | en-US - English (US) |
| 08 | 🎵 [Blessica](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/ce2bdba0b5b80105.wav) | Y |  |
| 09 | 🎵 [Dalia](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/2e85733b5c851222.wav) | Y |  |
| 10 | 🎵 [Diya](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5908b5cfd1247ee1.wav) | Y | hi-IN - Hindi (India) |
| 11 | 🎵 [Florian](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/a9dcb83eef8018e5.wav) | Y | de-DE - German (Germany) |
| 12 | 🎵 [Gadis](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/edb0f7db412e1bb6.wav) | Y |  |
| 13 | 🎵 [Giuseppe](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/8ea04653132d2b6a.wav) | Y |  |
| 14 | 🎵 [Hyunsu](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/24a766ff9e761466.wav) | Y |  |
| 15 | 🎵 [Isabella](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/ba55a9d5c9d78e3d.wav) | Y | it-IT - Italian (Italy) |
| 16 | 🎵 [Jorge](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/403575a451ca3bf2.wav) | Y |  |
| 17 | Mariela | Y |  |
| 18 | 🎵 [Masaru](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/91d84257457e6efc.wav) | Y |  |
| 19 | 🎵 [Meera](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/6fd584f9d50c9a45.wav) | Y | hi-IN - Hindi |
| 20 | Nadira | Y |  |
| 21 | 🎵 [Nanami](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/1900643fce2d9968.wav) | Y |  |
| 22 | 🎵 [Ollie](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/9381153e68254f72.wav) | Y | en-GB - English (United Kingdom) |
| 23 | 🎵 [Osman](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/4a1f3c0b0d6744a5.wav) | Y |  |
| 24 | 🎵 [Remy](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/845af550721d91bd.wav) | Y | fr-FR - French (France) |
| 25 | 🎵 [Seraphina](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/2be05baa1a93d733.wav) | Y | de-DE - German (Germany) |
| 26 | 🎵 [Siennatopaz](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/7ca1b390392076cb.wav) | N | en-AU - English (Australia) |
| 27 | 🎵 [Sonia](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/313967fd6dce703a.wav) | Y |  |
| 28 | 🎵 [SunHi](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/bf0f9feea4890a67.wav) | Y |  |
| 29 | 🎵 [Sylvie](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/224d84b1abc2ca72.wav) | Y |  |
| 30 | Tessa | N | en-US - English (United States) |
| 31 | 🎵 [Thalita](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/c401a47404d465bb.wav) | Y | pt-BR - Portuguese (Brazil) |
| 32 | 🎵 [Thierry](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/7fd3fe8bb32c6c4d.wav) | Y |  |
| 33 | 🎵 [Tristan](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/24c5decabb66554c.wav) | Y |  |
| 34 | 🎵 [Tyler](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/c5e80be5762456ea.wav) | Y |  |
| 35 | 🎵 [Vivienne](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/fc1381f6f4ad5878.wav) | Y |  |
| 36 | 🎵 [William](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/1a6341780b08d409.wav) | Y |  |
| 37 | 🎵 [Xiaoqi](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/2557618e5d7ef0fb.wav) | Y | zh-CN - Chinese (Simplified, PRC) |
| 38 | 🎵 [Xiaoxiao](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5386fbd85fec2a30.wav) | Y | zh-CN - Chinese (Simplified, PRC) |
| 39 | 🎵 [Ximena](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/5c0ab10bfbdf65f6.wav) | Y | es-ES - Spanish (Spain) |
| 40 | 🎵 [Yasmin](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/3cd089d65d1d3cab.wav) | Y |  |
| 41 | 🎵 [Yunfan](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261105.7/ae8a9d8e9887231e.wav) | Y | zh-CN - Chinese (Simplified, PRC) |
| 42 | 🎵 [Yunxiao](https://res.cdn.office.net/s01-itpro-tac-ui/1.0.261025.2/0d7132d65af0021a.wav) | Y | zh-CN - Chinese (Simplified, PRC) |

1. Ava is the default voice and is recommended for all langauges that don't have an optimized voice.

##### Voice inputs

Voice inputs are automatically enabled when Teams Phone Agent is enabled, and they can't be turned off.

##### Operator (optional)

Tip

Configuring an **Operator** is recommended.

Specify the destination for calls to the operator.

The auto attendant directs callers to the **Operator** when callers don't make any selection from the menu or when a call processing error occurs (for example, a call transfer to an invalid phone number). Setting the **Operator** also gives callers the option to break out of the menus and speak to a designated person.

Note

Make sure to also set up an **Operator** key on the menu options; otherwise, the **Operator** feature isn't enabled.

After setting the **Operator**, select **Next**.

**Step 2 - Call handling hours (expand to see instructions)**

#### Step 2: Call handling hours

##### Time zone

Specify the time zone for this Teams Phone Agent.

The time zone is used for calculating business hours if you create a separate call flow for after hours.

##### Business and after hours

- If business hours aren't changed, the **Business-hours call flow** is followed from 9:00 AM to 5:00 PM (09:00-17:00), and the **After-hours call flow** is followed outside of these hours, every day of the week.
- Business hours can be set with multiple breaks in time during the day.
- Any time of day that isn't set as business hours is considered after-hours.
- You can set different incoming call-handling options and greetings for after-hours.

1. Next to the weekday in the table, adjust the **Start at** and **End at** times.
2. If needed, select **+** (add new time) to specify multiple sets of hours for a given day, for example, to specify a lunch break.

The routing options for **Business-hours call flow** and **After-hours call flow** are configured in the next two steps.

After setting the **Business and after hours** times, select **Next**.

##### Previous steps

- Step 1 - General info

**Step 3 - Business-hours call flow (expand to see instructions)**

#### Step 3: Business-hours call flow

##### Greeting options

Select the greeting option that callers will receive during business hours.

- **Default Teams Phone Agent Greeting**
    - `Hello, you've reached Teams Phone Agent. How can we help you today?`
- **Play an audio file** - this option is not supported with Teams Phone Agent.
- **Add a greeting message** - enter the text for the greeting.

The Teams Phone Agent greeting message can be entered in multiple languages. Teams Phone Agent will speak the greeting in each language to callers.

###### AI disclaimer customization

Caution

Microsoft Teams Phone Agent provides participant standard notifications as required by the law, including, but not limited to, recording, transcription, and interaction with AI. If you choose to disable these notifications, you are responsible to inform your participants in real time in accordance with applicable laws.

The default Teams Phone Agent disclaimer notification is:

`This call will be recorded. I'm a virtual assistant. How can I help you today?`

Note

All Teams Phone Agent calls are recorded and transcribed for service quality purposes, are not accessible by humans, and are deleted after processing is completed.

Accept the default message, customize it or disable it.

If [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) is configured, the greeting from that configuration is used to inform callers that the call is being recorded.

##### Call routing options

Select what happens to the call after the greeting is played.

- **Disconnect** - the call is disconnected. Teams Phone Agent is not engaged.
- **Redirect call**- the call is redirected to one of the call routing destinations. Teams Phone Agent is not engaged.
    - **Person in the organization** - a person in your organization who can receive voice calls.
        - The person must be voice enabled. For details, see [Assign Teams add-on licenses to users](teams-add-on-licensing/assign-teams-add-on-licenses).
    - **Voice app** - Choose the Auto Attendant or Call Queue when choosing this destination. The call priority can be set when the destination is a Call Queue.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
- **Play menu options** - the call is presented with a list of options to choose from. Teams Phone Agent is engaged.

###### Play menu options

###### Force listen

Teams Phone Agent doesn't support this option.

###### Set up the greeting and menu options

- **Play an audio file** - Teams Phone Agent doesn't support this option.
- **Add a greeting message** - Enter the greeting text.

Important

Teams Phone Agent uses this greeting only when it acts as an auto attendant. Enter text for the auto attendant routing options only. Don't mention **Tools** or **Agents & queues**, because those options aren't available in auto attendant mode.

See [Teams Phone Agent usage-based billing](aa-cq-setup-teams-phone-agent-ubb#teams-phone-agent-usage-based-billing)

###### Set menu options

Assign keys 0-9, \* (asterisk), and # (pound) on the phone keypad to call routing destinations.

Key assignments don't need to be sequential. For example, you can map keys 0, 1, and 3, and leave key 2 unused.

If you set an operator in Step 1, map a key to it. If no key is mapped to the operator, the "Operator" voice command is also disabled.

Tip

Assign the lower keys to the auto attendant routing options and the higher keys to **Tools** and **Agents & queues**. That way, callers hear a familiar auto attendant menu when Teams Phone Agent acts as an auto attendant.

For each menu option, specify the following settings:

- **Dial key** - the key on the telephone keypad to access this option. The caller can press or say this key number and Teams Phone Agent will route the call.
- **Voice command** - defines the voice command that a caller can give to access this option. It can contain multiple words like "Customer Service" or "Operations and Grounds."
- **Description** - use this field to give Teams Phone Agent detailed information on when to use this option. This should include keywords a caller may use when identifying actions they are looking to perform.
- **Destination** - the specific routing or resource for Teams Phone Agent to invoke.
    - **Operator** - the operator defined for the Teams Phone Agent.
    - **Person in the organization** - a person in your organization who can receive voice calls.
    - **Tools** - access Questions and Answers and Appointment.
    - **Agents & queues** - access Microsoft Copilot Studio (MCS) agents and third party IVRs.^See Note 1^
    - **Voice app** - Choose the Teams Phone Agent, Auto Attendant, or Call Queue when choosing this destination.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Announcement (Audio file)** - Teams Phone Agent doesn't support this option.
    - **Announcement (Typed)** - Teams Phone Agent doesn't support this option.

Notes:

1. To add a [Microsoft Foundry](https://go.microsoft.com/fwlink/?LinkId=2387204) agent: ↩

- Complete the [Voice enable Microsoft Foundry agents](aa-cq-direct-foundry) setup.
- Select **Resource account** as the destination and then select the resource account assigned to the Foundry agent.

###### Maximum call length

The default Teams Phone Agent call length is 4 minutes. When the configured time limit is reached, callers hear the disconnect message and then the call ends automatically.

###### Disconnect message

The default message is:

`I'm sorry the time limit of the call has been reached, and we will be disconnected in a moment, goodbye.`

Provide a **Custom message** if required.

###### Directory search

Choose an option for **Directory search**.

- **Dial by name** - If you enable this option, callers can say the user's name they want to speak with. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with Dial by name.
- **Dial by extension** - If you enable this option, callers can connect with users in your organization by dialing their phone extension. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with **Dial by extension**.

Note

If you want to offer callers both the **Dial by name** and **Dial by extension** features, you can enable the **Dial by name** feature on the main Teams Phone Agent and then config an option to transfer to a second Teams Phone Agent or Auto Attendant where **Dial by extension** is enabled.

###### Multiple users with the same name

If there are multiple users with the same name, the default behavior is to say each name followed by the option to select.

For example, if the caller searches for John Smith and there are three people with that name in the organization, the caller hears:

For John Smith, press 1. For John Smith, press 2. For John Smith, press 3.

In these situations, you can extend the information the caller hears by configuring the **Enhanced search context** option.

This option adds the user's department or office location information, making it easier for the caller to determine which John Smith they want.

Possible values are:

- None: The username is pronounced as is. This is the default value.
- Office: Adds office information from the user profile.
- Department: Adds department information from the user profile.

If the **Enhanced search context** is configured with Department, the caller hears:

For John Smith in accounting, press 1. For John Smith in sales, press 2. For John Smith in support, press 3.

For more information, see the [Dial by name or number reference](aa-cq-reference-dial-by-name-number).

After setting the business-hours call flow options, select **Next**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours

**Step 4 - After-hours call flow (expand to see instructions)**

#### Step 4: After-hours call flow

##### Greeting options

Select the greeting option that callers will receive during business hours.

- **Default Teams Phone Agent Greeting**
    - `Hello, you've reached Teams Phone Agent. How can we help you today?`
- **Play an audio file** - this option is not supported with Teams Phone Agent.
- **Add a greeting message** - enter the text for the greeting.

The Teams Phone Agent greeting message can be entered in multiple languages. Teams Phone Agent will speak the greeting in each language to callers.

###### AI disclaimer customization

Caution

Microsoft Teams Phone Agent provides participant standard notifications as required by the law, including, but not limited to, recording, transcription, and interaction with AI. If you choose to disable these notifications, you are responsible to inform your participants in real time in accordance with applicable laws.

The default Teams Phone Agent disclaimer notification is:

`This call will be recorded. I'm a virtual assistant. How can I help you today?`

Note

All Teams Phone Agent calls are recorded and transcribed for service quality purposes, are not accessible by humans, and are deleted after processing is completed.

Accept the default message, customize it or disable it.

If [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) is configured, the greeting from that configuration is used to inform callers that the call is being recorded.

##### Call routing options

Select what happens to the call after the greeting is played.

- **Disconnect** - the call is disconnected. Teams Phone Agent is not engaged.
- **Redirect call**- the call is redirected to one of the call routing destinations. Teams Phone Agent is not engaged.
    - **Person in the organization** - a person in your organization who can receive voice calls.
        - The person must be voice enabled. For details, see [Assign Teams add-on licenses to users](teams-add-on-licensing/assign-teams-add-on-licenses).
    - **Voice app** - Choose the Auto Attendant or Call Queue when choosing this destination. The call priority can be set when the destination is a Call Queue.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
- **Play menu options** - the call is presented with a list of options to choose from. Teams Phone Agent is engaged.

###### Play menu options

###### Force listen

Teams Phone Agent doesn't support this option.

###### Set up the greeting and menu options

- **Play an audio file** - Teams Phone Agent doesn't support this option.
- **Add a greeting message** - Enter the greeting text.

Important

Teams Phone Agent uses this greeting only when it acts as an auto attendant. Enter text for the auto attendant routing options only. Don't mention **Tools** or **Agents & queues**, because those options aren't available in auto attendant mode.

See [Teams Phone Agent usage-based billing](aa-cq-setup-teams-phone-agent-ubb#teams-phone-agent-usage-based-billing)

###### Set menu options

Assign keys 0-9, \* (asterisk), and # (pound) on the phone keypad to call routing destinations.

Key assignments don't need to be sequential. For example, you can map keys 0, 1, and 3, and leave key 2 unused.

If you set an operator in Step 1, map a key to it. If no key is mapped to the operator, the "Operator" voice command is also disabled.

Tip

Assign the lower keys to the auto attendant routing options and the higher keys to **Tools** and **Agents & queues**. That way, callers hear a familiar auto attendant menu when Teams Phone Agent acts as an auto attendant.

For each menu option, specify the following settings:

- **Dial key** - the key on the telephone keypad to access this option. The caller can press or say this key number and Teams Phone Agent will route the call.
- **Voice command** - defines the voice command that a caller can give to access this option. It can contain multiple words like "Customer Service" or "Operations and Grounds."
- **Description** - use this field to give Teams Phone Agent detailed information on when to use this option. This should include keywords a caller may use when identifying actions they are looking to perform.
- **Destination** - the specific routing or resource for Teams Phone Agent to invoke.
    - **Operator** - the operator defined for the Teams Phone Agent.
    - **Person in the organization** - a person in your organization who can receive voice calls.
    - **Tools** - access Questions and Answers and Appointment.
    - **Agents & queues** - access Microsoft Copilot Studio (MCS) agents and third party IVRs.^See Note 1^
    - **Voice app** - Choose the Teams Phone Agent, Auto Attendant, or Call Queue when choosing this destination.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Announcement (Audio file)** - Teams Phone Agent doesn't support this option.
    - **Announcement (Typed)** - Teams Phone Agent doesn't support this option.

Notes:

1. To add a [Microsoft Foundry](https://go.microsoft.com/fwlink/?LinkId=2387204) agent: ↩

- Complete the [Voice enable Microsoft Foundry agents](aa-cq-direct-foundry) setup.
- Select **Resource account** as the destination and then select the resource account assigned to the Foundry agent.

###### Maximum call length

The default Teams Phone Agent call length is 4 minutes. When the configured time limit is reached, callers hear the disconnect message and then the call ends automatically.

###### Disconnect message

The default message is:

`I'm sorry the time limit of the call has been reached, and we will be disconnected in a moment, goodbye.`

Provide a **Custom message** if required.

###### Directory search

Choose an option for **Directory search**.

- **Dial by name** - If you enable this option, callers can say the user's name they want to speak with. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with Dial by name.
- **Dial by extension** - If you enable this option, callers can connect with users in your organization by dialing their phone extension. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with **Dial by extension**.

Note

If you want to offer callers both the **Dial by name** and **Dial by extension** features, you can enable the **Dial by name** feature on the main Teams Phone Agent and then config an option to transfer to a second Teams Phone Agent or Auto Attendant where **Dial by extension** is enabled.

###### Multiple users with the same name

If there are multiple users with the same name, the default behavior is to say each name followed by the option to select.

For example, if the caller searches for John Smith and there are three people with that name in the organization, the caller hears:

For John Smith, press 1. For John Smith, press 2. For John Smith, press 3.

In these situations, you can extend the information the caller hears by configuring the **Enhanced search context** option.

This option adds the user's department or office location information, making it easier for the caller to determine which John Smith they want.

Possible values are:

- None: The username is pronounced as is. This is the default value.
- Office: Adds office information from the user profile.
- Department: Adds department information from the user profile.

If the **Enhanced search context** is configured with Department, the caller hears:

For John Smith in accounting, press 1. For John Smith in sales, press 2. For John Smith in support, press 3.

For more information, see the [Dial by name or number reference](aa-cq-reference-dial-by-name-number).

After setting the after-hours call flow options, select **Next**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow

**Step 5 - Holidays call flow (expand to see instructions)**

#### Step 5: Holidays call flow (optional)

The auto attendant can have a different call flow for each [holiday you configure](aa-cq-setup-holidays).

On the Holiday call settings page, select **Add**.

##### Name

Type a name for the holiday in the box at the top.

##### Holiday

From the **Holiday** dropdown, choose the holiday you want to use.

##### Greeting options

Select the greeting option that callers will receive during business hours.

- **Default Teams Phone Agent Greeting**
    - `Hello, you've reached Teams Phone Agent. How can we help you today?`
- **Play an audio file** - this option is not supported with Teams Phone Agent.
- **Add a greeting message** - enter the text for the greeting.

The Teams Phone Agent greeting message can be entered in multiple languages. Teams Phone Agent will speak the greeting in each language to callers.

###### AI disclaimer customization

Caution

Microsoft Teams Phone Agent provides participant standard notifications as required by the law, including, but not limited to, recording, transcription, and interaction with AI. If you choose to disable these notifications, you are responsible to inform your participants in real time in accordance with applicable laws.

The default Teams Phone Agent disclaimer notification is:

`This call will be recorded. I'm a virtual assistant. How can I help you today?`

Note

All Teams Phone Agent calls are recorded and transcribed for service quality purposes, are not accessible by humans, and are deleted after processing is completed.

Accept the default message, customize it or disable it.

If [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) is configured, the greeting from that configuration is used to inform callers that the call is being recorded.

##### Call routing options

Select what happens to the call after the greeting is played.

- **Disconnect** - the call is disconnected. Teams Phone Agent is not engaged.
- **Redirect call**- the call is redirected to one of the call routing destinations. Teams Phone Agent is not engaged.
    - **Person in the organization** - a person in your organization who can receive voice calls.
        - The person must be voice enabled. For details, see [Assign Teams add-on licenses to users](teams-add-on-licensing/assign-teams-add-on-licenses).
    - **Voice app** - Choose the Auto Attendant or Call Queue when choosing this destination. The call priority can be set when the destination is a Call Queue.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
- **Play menu options** - the call is presented with a list of options to choose from. Teams Phone Agent is engaged.

###### Play menu options

###### Force listen

Teams Phone Agent doesn't support this option.

###### Set up the greeting and menu options

- **Play an audio file** - Teams Phone Agent doesn't support this option.
- **Add a greeting message** - Enter the greeting text.

Important

Teams Phone Agent uses this greeting only when it acts as an auto attendant. Enter text for the auto attendant routing options only. Don't mention **Tools** or **Agents & queues**, because those options aren't available in auto attendant mode.

See [Teams Phone Agent usage-based billing](aa-cq-setup-teams-phone-agent-ubb#teams-phone-agent-usage-based-billing)

###### Set menu options

Assign keys 0-9, \* (asterisk), and # (pound) on the phone keypad to call routing destinations.

Key assignments don't need to be sequential. For example, you can map keys 0, 1, and 3, and leave key 2 unused.

If you set an operator in Step 1, map a key to it. If no key is mapped to the operator, the "Operator" voice command is also disabled.

Tip

Assign the lower keys to the auto attendant routing options and the higher keys to **Tools** and **Agents & queues**. That way, callers hear a familiar auto attendant menu when Teams Phone Agent acts as an auto attendant.

For each menu option, specify the following settings:

- **Dial key** - the key on the telephone keypad to access this option. The caller can press or say this key number and Teams Phone Agent will route the call.
- **Voice command** - defines the voice command that a caller can give to access this option. It can contain multiple words like "Customer Service" or "Operations and Grounds."
- **Description** - use this field to give Teams Phone Agent detailed information on when to use this option. This should include keywords a caller may use when identifying actions they are looking to perform.
- **Destination** - the specific routing or resource for Teams Phone Agent to invoke.
    - **Operator** - the operator defined for the Teams Phone Agent.
    - **Person in the organization** - a person in your organization who can receive voice calls.
    - **Tools** - access Questions and Answers and Appointment.
    - **Agents & queues** - access Microsoft Copilot Studio (MCS) agents and third party IVRs.^See Note 1^
    - **Voice app** - Choose the Teams Phone Agent, Auto Attendant, or Call Queue when choosing this destination.
    - **Resource account** - Choose the resource account associated with the Teams Phone Agent, Auto Attendant or Call Queue when choosing this destination.
    - **Voicemail** - the voice mailbox associated with a Microsoft 365 group that you specify.
        - In Microsoft 365 admin center, enable **Let people outside the organization email this team** for the Microsoft 365 group that you specify.
    - **External phone number** - any phone number. See [Outbound calling line identification (number)](aa-cq-reference-limits-supported-configurations#outbound-calling-line-identification-number).
    - **Announcement (Audio file)** - Teams Phone Agent doesn't support this option.
    - **Announcement (Typed)** - Teams Phone Agent doesn't support this option.

Notes:

1. To add a [Microsoft Foundry](https://go.microsoft.com/fwlink/?LinkId=2387204) agent: ↩

- Complete the [Voice enable Microsoft Foundry agents](aa-cq-direct-foundry) setup.
- Select **Resource account** as the destination and then select the resource account assigned to the Foundry agent.

###### Maximum call length

The default Teams Phone Agent call length is 4 minutes. When the configured time limit is reached, callers hear the disconnect message and then the call ends automatically.

###### Disconnect message

The default message is:

`I'm sorry the time limit of the call has been reached, and we will be disconnected in a moment, goodbye.`

Provide a **Custom message** if required.

Repeat the procedure as needed for more holidays.

###### Directory search

Choose an option for **Directory search**.

- **Dial by name** - If you enable this option, callers can say the user's name they want to speak with. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with Dial by name.
- **Dial by extension** - If you enable this option, callers can connect with users in your organization by dialing their phone extension. Any online user or any user hosted on-premises using Skype for Business Server, is an eligible user and can be found with **Dial by extension**.

Note

If you want to offer callers both the **Dial by name** and **Dial by extension** features, you can enable the **Dial by name** feature on the main Teams Phone Agent and then config an option to transfer to a second Teams Phone Agent or Auto Attendant where **Dial by extension** is enabled.

###### Multiple users with the same name

If there are multiple users with the same name, the default behavior is to say each name followed by the option to select.

For example, if the caller searches for John Smith and there are three people with that name in the organization, the caller hears:

For John Smith, press 1. For John Smith, press 2. For John Smith, press 3.

In these situations, you can extend the information the caller hears by configuring the **Enhanced search context** option.

This option adds the user's department or office location information, making it easier for the caller to determine which John Smith they want.

Possible values are:

- None: The username is pronounced as is. This is the default value.
- Office: Adds office information from the user profile.
- Department: Adds department information from the user profile.

If the **Enhanced search context** is configured with Department, the caller hears:

For John Smith in accounting, press 1. For John Smith in sales, press 2. For John Smith in support, press 3.

For more information, see the [Dial by name or number reference](aa-cq-reference-dial-by-name-number).

After setting the holidays call flow options, select **Next**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow
- Step 4 - After-hours call flow

**Step 6 - Templates (expand to see instructions)**

#### Step 6: Templates (optional)

##### Set the Automatic Recording template for Teams Phone Agent (optional)

Select an existing template from the dropdown or Create a new template.

To create an Automatic Recording template for Teams Phone Agent, see [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic).

##### Set the Spam Detection template for Teams Phone Agent (optional)

Select an existing template from the dropdown or Create a new template.

To create a Spam Detection template for Teams Phone Agent, see [Spam Detection for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-spam-detection).

Once you select the optional templates, select Next button at the bottom of the Add a Call queue page.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow
- Step 4 - After-hours call flow
- Step 5 - Holidays call flow

**Step 7 - Dial scope (expand to see instructions)**

#### Step 7: Dial scope (optional)

The **dial scope** defines which users are available in the directory when a caller uses dial-by-name or dial-by-extension. The default of **All online users** includes all users in your organization that are online users or hosted on-premises using Skype for Business Server.

You can include or exclude specific users by selecting **Custom user group** under **Include** or **Exclude** and choosing one or more Microsoft 365 groups, distribution lists, or security groups. For example, you might want to exclude executives in your organization from the dialing directory.

If a user is in both lists, or if they're hidden from the Exchange GAL, they're excluded from the directory.

Note

It might take up to 36 hours for a new user to have their name listed in the directory.

After setting the **Dial scope** options, select **Next**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow
- Step 4 - After-hours call flow
- Step 5 - Holidays call flow
- Step 6 - Templates

**Step 8 - Authorized users (expand to see instructions)**

#### Step 8: Authorized users (optional)

**Authorized users** specifies the users who can make changes to this Teams Phone Agent. The capabilities that the users have are determined by the [Teams voice applications policy](aa-cq-manage-voice-applications-policies) that is assigned to the user.

Select **Add**, search for the user, select the user, and then select **Add**.

Important

A user needs a voice applications policy that allows at least one type of configuration change, and must be an authorized user for at least one voice application.

A user can't make any configuration changes if:

- The user has a policy assigned but isn't assigned as an authorized user to at least one voice application.
- The user is assigned as an authorized user to at least one voice application but doesn't have a policy assigned.

For more information, see [Set up authorized users](aa-cq-setup-authorized-users).

After setting the **Authorized users** option, select **Next**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow
- Step 4 - After-hours call flow
- Step 5 - Holidays call flow
- Step 6 - Templates
- Step 7 - Dial scope

**Step 9 - Review & submit (expand to see instructions)**

#### Step 9: Review & submit

Review the configured flow in the **Call Flow** visualizer, and export a copy to PDF.

Select **Submit**.

##### Previous steps

- Step 1 - General info
- Step 2 - Call handling hours
- Step 3 - Business-hours call flow
- Step 4 - After-hours call flow
- Step 5 - Holidays call flow
- Step 6 - Templates
- Step 7 - Dial scope
- Step 8 - Authorized users

Important

Teams Phone Agent is delivered through usage-based billing with Copilot Credits.

You must [Setup - Usage Based Billing](aa-cq-setup-teams-phone-agent-ubb) in order for Teams Phone Agent to work. If the required spending policies are not configured, or if there are insufficient Copilot Credits, then Teams Phone Agent works as an Auto Attendant until there are available credits.

## Extra functionality available through PowerShell cmdlets

Important

These configuration options are currently only available through PowerShell cmdlets and don't appear in the Teams admin center.

### Dial by name improvements

When a dial-by-name search returns multiple people with the same name, the results can now be enhanced by appending additional information after the name. This makes it easier for callers to reach the correct person.

The default is to say only the name. However, the office or department information can now be added as part of the results.

For more information, see [New-CsAutoAttendant -UserNameExtension](/en-us/powershell/module/teams/new-csautoattendant#-usernameextension).

## Related Teams Phone Agent setup and configuration articles

- [Questions and Answers](aa-cq-setup-teams-phone-agent-tools-questions-answers)
- [Appointment](aa-cq-setup-teams-phone-agent-tools-appointments)
- [Agents and Queues](aa-cq-setup-teams-phone-agent-agents-queues)
- [Holidays](aa-cq-setup-holidays)

## PowerShell

For instructions on creating Teams Phone Agents using PowerShell, see [Set up Teams Phone Agent with PowerShell](aa-cq-setup-teams-phone-agent-cmdlets).

## Teams Phone Agent / Auto Attendant diagnostic tool

As an administrator, you can use the following diagnostic tool to validate that an auto attendant is able to receive calls:

1. Select **Run Tests**, which populates the diagnostic in the Microsoft 365 admin center.
2. In the Run diagnostic pane, enter the resource account in the **Username or Email** field, and then select **Run Tests**.

The tests identify tenant, policy, or resource account configurations that are preventing the auto attendant from receiving calls, and provide steps to fix any problems identified.
