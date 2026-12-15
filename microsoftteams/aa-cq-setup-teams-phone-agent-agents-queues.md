---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-teams-phone-agent-agents-queues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hZRPU26IMxtYjtEjDYYvb0xJ4JA="
last_modified: Tue, 08 Dec 2026 20:10:38 GMT
learn_updated_at: 2026-11-24T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-teams-phone-agent-agents-queues
sha256: 4a7c2203740d1fb55877ac17e859f7c029355c1b9085dc3e3c6834f79f3ab27e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Teams Phone Agent - Agents and Queues - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to create **Agents and Queues** for use with Teams Phone Agent.

## Planning and licensing review

### Planning

- [Agents and Queues for Teams Phone Agent](aa-cq-plan-teams-phone-agent-agents-queues)
- [Spam detection (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-spam-detection)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Teams Phone Agent](aa-cq-reference-prerequisites-licensing#teams-phone-agent)

## Known issues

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

Note

Teams Phone supports Contact Center Intelligence voice agents (also referred to as the Customer conversation agents in Microsoft Copilot Studio) and Microsoft Copilot Studio agents built using the standard harness.

## Microsoft Copilot Studio voice agent setup and configuration

For detailed steps on how to make a Microsoft Copilot Studio voice agent:

- See [Integrate voice agents with Teams Phone (Standard)](/en-us/microsoft-copilot-studio/voice-teams-phone-agent)
- See [Integrate voice agents with Teams Phone (Customer Conversation)](/en-us/microsoft-copilot-studio/agents-experience/voice-teams-phone-agent-customer-conversation)

## Teams admin center setup and configuration

To view **Agents and Queues** in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Expand **Voice**.
2. Select **Templates and resources**.
3. Select **Agents and Queues**.

The Microsoft Copilot Studio voice agent you created appears here.

## Related Teams Phone Agent setup and configuration articles

- [Questions and Answers](aa-cq-setup-teams-phone-agent-tools-questions-answers)
- [Appointment](aa-cq-setup-teams-phone-agent-tools-appointments)
- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Holidays](aa-cq-setup-holidays)
- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)
