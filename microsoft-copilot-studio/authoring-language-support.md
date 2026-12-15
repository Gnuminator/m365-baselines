---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-language-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JqRGdADlBrKTHfJTwRRTzimiuiA="
last_modified: Fri, 04 Dec 2026 02:38:48 GMT
learn_updated_at: 2026-10-17T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-language-support
sha256: 7f614a3556ace2157df1d82aa3dc29ee155e5423fdf1993444fd16a071547354
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Language support - Microsoft Copilot Studio

You can create agents in Copilot Studio in many languages. Your agents can reach a broader audience and engage with more markets around the world.

## Change the region for an agent's primary language

When you [create an agent](authoring-first-bot#create-an-agent), you specify its primary language. You can't change the primary language after creation, but you can change the region for the agent's primary language if more than one region is available.

1. Go to the **Settings** page for your agent.
2. Select **Languages** and select **Edit** next to the primary language.

    [![Screenshot of the Languages settings, highlighting the Edit button of the primary language.](media/authoring-language-support/edit-primary-language.png)](media/authoring-language-support/edit-primary-language.png#lightbox)
3. Select the desired region from the list.

    [![Screenshot of the Languages settings, highlighting the regions available for English.](media/authoring-language-support/edit-primary-language-dropdown.png)](media/authoring-language-support/edit-primary-language-dropdown.png#lightbox)
4. Select **Save**.

Note

- The **Edit** button only appears if other regions are available.
- For [voice-enabled agents](voice-overview), you must publish your agent again to update the speech recognition model for the new region. You might also need to reconfigure the text-to-speech (TTS) voice for the new region. If integrating with Dynamics 365 Customer Service, configure this setting in the workstream's [voice channel](/en-us/dynamics365/customer-service/administer/voice-channel).

## Default content in the target language

After you create your new agent, it already has content in the target language, including system topics and predefined custom topics on the **Topics** page.

You can create new topics for your agent, author agent trigger phrases, and create agent messages in your target language.

Note

When you create an agent with any supported primary language, [suggested prompts](configure-starter-prompts) are authored and displayed in that language. However, if the agent's primary language isn't English, suggested prompts don't appear in the Microsoft Copilot channel after publishing, even though they work in Microsoft Teams and Web Chat.

You can test the agent in the **Test your agent** panel. In the test chat, you can see how well the agent understands user input, and how it responds in that language.

## Supported languages

Copilot Studio features support different languages in stages. The stages indicate how well the agent can understand user input in that language. General availability is the strongest, followed by preview, then no support.

Note

Support levels also include your level of Microsoft customer service support. For example, features in preview don't have Microsoft customer service support, while general availability includes full customer service support.

You can use features in a preview language in production. If you encounter any issues, create an incident report.

The following sections list the supported languages for various Copilot Studio features.

### Authoring canvas

The agent maker sees the Copilot Studio UI in their browser language.

- Arabic
- Basque (eu-ES)
- Bulgarian (bg-BG)
- Catalan (ca-ES)
- Chinese (Simplified) (zh-CN)
- Chinese (Traditional) (zh-TW)
- Croatian (hr-HR)
- Czech (cs-CZ)
- Danish (da-DK)
- Dutch (nl-NL)
- English (United States) (en-US)
- Finnish (fi-FI)
- French (France) (fr-FR)
- Galician (gl-ES)
- German (de-DE)
- Greek (el-GR)
- Hebrew (he-IL)
- Hindi (hi-IN)
- Hungarian (hu-HU)
- Indonesian (id-ID)
- Italian (it-IT)
- Japanese (ja-JP)
- Kazakh (kk-KZ)
- Korean (ko-KR)
- Latvian (lv-LV)
- Lithuanian (lt-LT)
- Malay (ms-MY)
- Norwegian (Bokmål) (nb-NO)
- Polish (pl-PL)
- Portuguese (Brazil) (pt-BR)
- Romanian (ro-RO)
- Russian (ru-RU)
- Serbian (Cyrillic) (sr-Cyrl-RS)
- Serbian (Latin) (sr-Latn-RS)
- Slovenian (sl-SI)
- Spanish (Spain) (es-ES)
- Swedish (sv-SE)
- Thai (th-TH)
- Turkish (tr-TR)
- Ukrainian (uk-UA)
- Vietnamese (vi-VN)

### Event triggers

Use [event triggers](authoring-triggers-about) to create autonomous agents that respond to events without direct user input.

- English (United States) (en-US)

### Generative answers and orchestration, and user language

Use [generative answers](nlu-boost-node) to autogenerate agent responses. [Generative orchestration](advanced-generative-actions) selects the most appropriate combination of topics, tools, and knowledge sources at each turn during a conversation. User language is the language a user can type in a chat with an agent to ask questions.

- Arabic
- Basque (eu-ES)
- Bulgarian (bg-BG)
- Catalan (ca-ES)
- Chinese (Simplified) (zh-CN)
- Chinese (Traditional) (zh-TW)
- Croatian (hr-HR)
- Czech (cs-CZ)
- Danish (da-DK)
- Dutch (nl-NL)
- English (Australia) (en-AU)
- English (United Kingdom) (en-GB)
- English (United States) (en-US)
- Estonian (et-EE) (preview)
- Finnish (fi-FI)
- French (Canada) (fr-CA)
- French (France) (fr-FR)
- Galician (gl-ES)
- German (de-DE)
- Greek (el-GR)
- Hebrew (he-IL)
- Hindi (hi-IN)
- Hungarian (hu-HU)
- Indonesian (id-ID)
- Italian (it-IT)
- Japanese (ja-JP)
- Kazakh (kk-KZ)
- Korean (ko-KR)
- Latvian (lv-LV)
- Lithuanian (lt-LT) (preview)
- Malay (ms-MY)
- Norwegian (Bokmål) (nb-NO)
- Polish (pl-PL)
- Portuguese (Brazil) (pt-BR)
- Portuguese (Portugal) (pt-PT)
- Romanian (ro-RO)
- Russian (ru-RU)
- Serbian (Cyrillic) (sr-Cyrl-RS) (preview)
- Serbian (Latin) (sr-Latn-RS) (preview)
- Slovak (sk-SK)
- Spanish (Spain) (es-ES)
- Spanish (United States) (es-US)
- Swedish (sv-SE)
- Thai (th-TH)
- Turkish (tr-TR)
- Ukrainian (uk-UA)
- Vietnamese (vi-VN)

### Voice support

Agents that support [interactive voice responses](voice-overview).

- Arabic
- Chinese (Simplified) (zh-CN)
- Chinese (Traditional) (zh-TW)
- Croatian (hr-HR)
- Czech (cs-CZ)
- Danish (da-DK)
- Dutch (nl-NL)
- English (Australia) (en-AU)
- English (New Zealand) (en-NZ) (preview)
- English (United Kingdom) (en-GB)
- English (United States) (en-US)
- Finnish (fi-FI)
- French (Canada) (fr-CA)
- French (France) (fr-FR)
- German (de-DE)
- Greek (el-GR)
- Hindi (hi-IN)
- Hungarian (hu-HU)
- Indonesian (id-ID)
- Italian (it-IT)
- Japanese (ja-JP)
- Korean (ko-KR)
- Norwegian (Bokmål) (nb-NO)
- Polish (pl-PL)
- Portuguese (Brazil) (pt-BR)
- Portuguese (Portugal) (pt-PT)
- Romanian (ro-RO)
- Russian (ru-RU)
- Spanish (Spain) (es-ES)
- Spanish (United States) (es-US)
- Swedish (sv-SE)
- Thai (th-TH)
- Turkish (tr-TR)
- Ukrainian (uk-UA)
- Vietnamese (vi-VN)

## Related information

- [Regional settings including supported locales and formats](data-localization)
- [Configure and create multilingual agents](multilingual)
