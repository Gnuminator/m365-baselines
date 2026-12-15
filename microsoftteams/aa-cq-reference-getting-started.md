---
source: https://learn.microsoft.com/microsoftteams/aa-cq-reference-getting-started
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RAuAexpG3UDx21lX1gZx2efuO8Q="
last_modified: Fri, 04 Dec 2026 08:58:03 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-reference-getting-started
sha256: 206b26177308d86a010ed49ee167bc72ad0f78bab071dbc3892afb686348f98c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reference - Getting Started - Microsoft Teams

This article is for IT pros and Teams administrators who are ready to start setting up their voice applications.

## Getting started

Once you complete the planning tasks in this series, follow these steps to get your voice applications set up:

1. [Design call flows](aa-cq-design-call-flows) to identify the number of resource accounts, voice applications, and associated configuration items you need.
2. [Plan for Auto Attendant and Call Queue authorized users](aa-cq-plan-authorized-users) who can be responsible for administrative changes to voice applications.
3. Get a [Teams Phone Resource Account license](teams-add-on-licensing/virtual-user) for each resource account that you plan to create. These licenses are free, so we suggest getting a few extra in case you decide to make changes to your resource accounts in the future.
4. [Create a resource account](aa-cq-manage-resource-accounts) for each Teams Phone Agent, auto attendant, and call queue that directly answers calls.
5. Assign a Teams Phone Resource Account license to each resource account.
    - If the resource account is used to transfer calls externally, assign a pay-as-you-go license or communications credits to the resource account.
6. Get service numbers for the voice applications that you want phone callers from outside your organization to call.
    - For more information about service numbers, see [transferring numbers from another provider](phone-number-calling-plans/transfer-phone-numbers-to-teams) or [requesting new service numbers](getting-service-phone-numbers).
7. Create click-to-call configurations for the [Teams Phone Agent/Auto Attendant](/en-us/azure/communication-services/quickstarts/voice-video-calling/get-started-teams-auto-attendant) and [Call Queues](/en-us/azure/communication-services/quickstarts/voice-video-calling/get-started-teams-call-queue) that you want users on your website or in your mobile applications to call.
8. [Create the holidays](aa-cq-setup-holidays) for which you want to have separate call routing in your auto attendants.
9. Create the groups, Teams channels, or Shifts scheduling groups that you want to use to contain the representatives (agents) for the call queues.
10. If you plan to enable dial by extension, ensure that you add your users' extension numbers to their Microsoft Entra ID profiles.

Once you complete these steps, you're ready to create your voice applications. Refer to the workflow diagram that you created to determine what should be created first.

In the example diagram, we recommend creating the sales and support call queues before the Contoso main auto attendant, because the auto attendant needs to direct callers to the queues.

See the following articles for information on how to create voice applications:

- [Teams Phone Agent](aa-cq-setup-teams-phone-agent)
- [Auto Attendant](aa-cq-setup-auto-attendant)
- [Call Queue](aa-cq-setup-call-queue)

Important

A user's Microsoft Entra ID GUID token is stored as part of the voice application configuration when the user is configured as:

- a voice application **Authorized user**.
- an auto attendant **Operator**.
- a **Person in Organization** transfer point.
- an individual member of a call queue.

The Teams Phone Agent, auto attendant, and call queue configurations aren't synchronized with Microsoft Entra ID lifecycle events. Teams administrators need to manually update configurations to remove this personal data when a user included in the configuration leaves the organization.

This doesn't apply to call queue representative memberships that are configured via distribution lists or channels. It also doesn't apply to users who are reached through the **Dial by Name** or **Dial by Number** feature of auto attendants.

## Alternate provisioning tools

[Auto Attendant and Call Queue Backup and Bulk Provisioning Tools](https://github.com/MicrosoftDocs/Teams-Auto-Attendant-and-Call-Queue-Backup-and-Bulk-Provisioning-Tools/) are a set of tools that provide a way to configure auto attendants, call queues, and authorized users through Excel spreadsheets and PowerShell scripts.

## Previous planning articles

- [Overview](aa-cq-plan-overview)
- [Questions and Answers tools (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-tools-questions-answers)
- [Appointment tools (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-tools-appointments)
- [Agents and Queues (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-agents-queues)
- [Spam detection (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-spam-detection)
- [Usage-based billing (Teams Phone Agent)](aa-cq-plan-teams-phone-agent-ubb)
- [Third-party voice agents](aa-cq-plan-third-party-voice-agents)
- [Holidays](aa-cq-plan-holidays)
- [Authorized users](aa-cq-plan-authorized-users)
- [Shared Call History](aa-cq-plan-shared-call-history)
- [Call priorities for call queues](aa-cq-plan-call-queue-priorities)
- [Recording calls](aa-cq-plan-recording)
- [Templates and resources](aa-cq-plan-templates-resources)
- [Business decisions for Teams Phone Agents, Auto Attendants, and Call Queues](aa-cq-plan-business-decisions)
- [Nested call flows](aa-cq-plan-nesting)
- [Reporting considerations](aa-cq-plan-reporting)
- [Technical prerequisites and licensing requirements](aa-cq-reference-prerequisites-licensing)
- [Design call flows](aa-cq-design-call-flows)
- [Supported configurations](aa-cq-reference-limits-supported-configurations)
