---
source: https://learn.microsoft.com/microsoftteams/aa-cq-direct-mcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "77QVXNg3IMBV1ro/G/jFZJcRD2A="
last_modified: Fri, 04 Dec 2026 08:58:00 GMT
learn_updated_at: 2026-11-24T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-direct-mcs
sha256: 1a786c694ec3bc442483d2b8344bc11e9ec836e6ebd07a0868fda44e9fe5e315
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Voice enable Microsoft Copilot Studio agents - Microsoft Teams

## Planning and licensing review

### Planning

- [Manage Teams resource accounts](aa-cq-manage-resource-accounts)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Known issues

None.

## What's new in voice enabling Microsoft Copilot Studio agents (last six months)

- November 17, 2026
    - Entered General availability
- October, 22, 2026
    - Entered Public preview
- June 15, 2026
    - Entered Frontier Public preview

## Overview

Note

Teams Phone supports Contact Center Intelligence voice agents (also referred to as the Customer conversation agents in Microsoft Copilot Studio) and Microsoft Copilot Studio agents built using the standard harness.

Voice enabling Microsoft Copilot Studio voice agents through Microsoft Teams Phone allow you to create conversational AI bots and attach them directly to a phone number via Teams Phone's resource accounts. By using these first-party conversational voice agents, you can significantly enhance your current Interactive Voice Response experiences or upgrade your current call flows.

Copilot Studio provides a powerful platform to build custom workflows tailored to your business. Key capabilities include:

- Custom Workflows: Build specialized voice workflows and conversational topics.
- Extensible Integrations: Connect your voice agents with CRM systems, internal knowledge bases, and more.
- Routing: Route calls efficiently to Teams Phone destinations using [Tags](aa-cq-plan-templates-resources#tags), including Call Queue, Auto Attendants, specific users, and more.

By front-ending your call flow with a Copilot Studio voice agent, you unlock deep automation and tailored experiences. You can design custom workflows to handle common inquiries, such as billing, order status, and inventory checks. The agent acts as an intelligent first point of contact, resolving issues independently before seamlessly routing the call to a human representative using traditional Teams Phone routing systems if needed.

## Teams admin center setup and configuration

### Make a Copilot Studio voice agent:

For detailed steps on how to make a Microsoft Copilot Studio voice agent:

- See [Integrate voice agents with Teams Phone (Standard)](/en-us/microsoft-copilot-studio/voice-teams-phone-agent)
- See [Integrate voice agents with Teams Phone (Customer Conversation)](/en-us/microsoft-copilot-studio/agents-experience/voice-teams-phone-agent-customer-conversation)

### Create an AI Agent Resource account:

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), expand **Voice**, select **Resource accounts**, and then select **Add**.
2. Enter a **Display name**, **Unique Username** and select a **Domain name**.
3. Select your **Resource account type** as **AI Agent**.
4. Save your changes.

### License your AI Resource account:

1. Go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), navigate to **Users** &gt; **Active users**, and select your Resource account.
2. Add the Teams Phone Resource Account license under Licenses and Apps.
3. Save your changes.
4. Wait for the changes to propagate.

### Link your AI Agent Resource account and Copilot Studio voice agent:

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), expand **Voice**, and select **Resource accounts**.
2. Select your **AI Agent Resource account** and select **Edit**.
3. (optional) Select a **Voice routing policy**.
4. (optional) Assign a **phone number**. If you don't assign a phone number, only users in your tenant can call this resource account over VOIP via Teams Client.
    1. Select your **Phone number type**: **Calling Plans**, **Operator Connect**, or **Direct Routing**.
    2. Select a phone number.
    3. Save your changes.
5. Under **Agents**, select your **Agent Source** and select your **Copilot Studio voice agent**.
6. (optional) Select a **Tag template** to be able to route to different Teams Phone destinations via your Copilot Studio voice agent. For information, see [Tags](aa-cq-plan-templates-resources#tags).
7. Save your changes.

## PowerShell setup and configuration

To set up a Copilot Studio voice agent through Teams Phone through PowerShell, see [these cmdlets](/en-us/powershell/module/microsoftteams/new-csagent).

## Related Teams Phone Agent setup and configuration articles

- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)
