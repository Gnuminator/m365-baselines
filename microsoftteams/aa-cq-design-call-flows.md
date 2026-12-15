---
source: https://learn.microsoft.com/microsoftteams/aa-cq-design-call-flows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mZHgwL6yx3esfZzYr1FTaJc81mw="
last_modified: Fri, 04 Dec 2026 08:58:00 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-design-call-flows
sha256: 70d6e90949a6233ecd109c761b996466ee6c05491232c1203e42c0d2e31d1b44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Design - Call flows for voice applications - Microsoft Teams

As part of the planning process, we recommend that you work out the call routing for your organization in a diagram. The diagram helps determine the most efficient routing for people calling in to your organization. You can also use the diagram to determine the voice applications that you need to create, along with related requirements such as service numbers, licenses, and resource accounts.

Let's look at how voice applications route calls.

## Auto Attendants

Auto attendants route all calls in one of the following ways:

- **Redirect immediately** - calls can be redirected to one of the call routing destinations immediately upon answering or after an initial greeting.
- **Redirect based on dial options** - callers can be directed to choose between options that are assigned to the numbers on their telephone keypad: 0-9, `*`, and `#`. Each dial key can be assigned a call routing destination.
- **Dial people by name or extension** - callers can be directed to dial the extension number of the person they're trying to reach in your organization's directory, or by spelling the person's name.
- **Disconnect** - an auto attendant can hang up the call.

An auto attendant can redirect calls to the following destinations:

- **Operator** - the operator defined for the auto attendant.
    - Defining an operator is optional but recommended.
    - An operator can be any of the other destinations in this list.
- **Person in the organization** - a person in your organization who is able to receive voice calls. This person can be an online user or a user hosted on-premises using Skype for Business Server.
- **Voice app** - another auto attendant or a call queue. The call priority can be set when the destination is a call queue.
- **Resource account** - the resource account associated with another voice application. The call priority can be set when the resource account is associated with a call queue.
- **Voicemail** - the voice mailbox associated with a Microsoft 365 Group, distribution list, or mail-enabled security group that you specify.
    - Using a Microsoft 365 Group is recommended.
    - You can choose if you want voicemail transcriptions and the "Please leave a message after the tone" system prompt.
- **External phone number** - any phone number. See [Outbound Calls from Teams Phone Agent, Auto Attendant, or Call Queue](aa-cq-reference-prerequisites-licensing#outbound-calls-from-teams-phone-agent-auto-attendant-or-call-queue).
- **Announcement** - play a recorded audio file or text-to-speech.
    - The caller returns to the auto attendant menu when the announcement finishes playing.

Auto attendants offer separate call routing options for calls received outside of business hours and on holidays.

For more information on when to use **Voice app** or **Resource account** as the routing destination, see [Nested auto attendants and call queues](aa-cq-plan-nesting).

Note

A single auto attendant can only support a single "dial by" method. To allow callers to dial by name and by number, you need to create an auto attendant that has an option for dial by name and another auto attendant for dial by extension. Each of these options route to separate auto attendants configured for these "dial by" scenarios.

## Call Queues

Call queues place the caller on hold until a representative (agent) assigned to the queue is available to take their call. There are three situations where a caller might be directed out of the queue:

- **Call overflow** - if the number of calls waiting in the queue exceeds the limit that you set, then new callers are redirected out of the queue.
- **Call timeout** - if a caller stays in the queue longer than the configured timeout setting, they're redirected out of the queue.
- **No agents** - if there are no agents opted in or logged into the queue, callers might be redirected out of the queue.

Calls redirected out of a queue can be sent to the following destinations:

- **Person in the organization** - a person in your organization who is able to receive voice calls. This person can be an online user or a user hosted on-premises using Skype for Business Server.
- **Voice app** - another auto attendant or a call queue.
- **Resource account** - the resource account associated with another voice application.
- **External phone number** - any phone number. See [Outbound Calls from Teams Phone Agent, Auto Attendant, or Call Queue](aa-cq-reference-prerequisites-licensing#outbound-calls-from-teams-phone-agent-auto-attendant-or-call-queue).
- **Voicemail (personal)** - the voice mailbox associated with a specific user.
- **Voicemail (shared)** - the voice mailbox associated with a Microsoft 365 Group, distribution list, or mail-enabled security group.
    - You can choose if you want voicemail transcriptions and the "Please leave a message after the tone" system prompt.

For more information on when to use **Voice app** or **Resource account** as the routing destination, see [Nested auto attendants and call queues](aa-cq-plan-nesting).

## Call flow diagrams

The following call flow diagrams show three different examples of call routing using voice applications.

[![Diagram showing call priority based on the dialed resource account phone number.](media/aa-cq/aa-cq-call-priorities-scenario-1.svg)](media/aa-cq/aa-cq-call-priorities-scenario-1.svg#lightbox)

In this example:

- The call queues are open 24/7.
- Call priorities are assigned based on the resource account phone number dialed by the caller.

[![Diagram showing call priority based on auto attendant menu choices.](media/aa-cq/aa-cq-call-priorities-scenario-2.svg)](media/aa-cq/aa-cq-call-priorities-scenario-2.svg#lightbox)

In this example:

- The auto attendant assigns the call priority based on the menu option selected by the caller.

[![Diagram showing call priority for call queue transfers.](media/aa-cq/aa-cq-call-priorities-scenario-3.svg)](media/aa-cq/aa-cq-call-priorities-scenario-3.svg#lightbox)

In this example:

- The auto attendant assigns a call priority of 3 to all callers.
- Call transfers to the Tier 2 Support call queue can be prioritized over regular callers.

We recommend that you create one or more diagrams similar to the example given to map out your call routing. Be sure your diagram or accompanying documentation includes the following:

- The voice applications that have direct access via phone numbers, as these require resource accounts.
- The off-hours and holiday routing requirements for each auto attendant.
- The membership for each call queue. (You can add users individually or map the queue to different kinds of groups. Mapping a queue to a team provides the most versatile experience.)

## Call routing best practices

Here are some call routing best practices:

- Look at your existing calling system and analyze the types and frequency of incoming calls. Use this information to help inform your auto attendant and call queue structure.
- Put the most common options at the start of the menu to route calls as quickly as possible.
- Avoid connecting service numbers directly to call queues unless the queues are available 24/7. Call queues don't allow for separate call handling for off hours or holidays. If you want to have a queue with a direct number, assign the number to an auto attendant that automatically redirects to the queue during business hours.
- If you receive numerous calls requesting basic information about your company, such as business hours, location, or website address, consider creating an auto attendant to answer these questions with recorded messages.
- Keep the list of menu items to five or fewer. Callers can have trouble remembering more than five options. Use [nested auto attendants](aa-cq-plan-nesting) if more options are needed to properly route a call.
- Describe the service first, followed by the option (for example: For Sales press 1) rather than the other way around (for example: Press 1 for Sales).
- Use terminology your callers understand rather than what you might use internally.
- To prevent misdirecting calls, avoid frequent updates to call routing. If you change your menu options for an auto attendant, let callers know in the voice prompts for the first 30 days.

Important

The maximum number of transitions a single call is permitted to make through voice applications is 25. After the 25th transition, the call is disconnected. This prevents a call from infinitely looping through a series of voice applications.

For example, if a call arrives on auto attendant #1 and the caller selects an option that sends them to auto attendant #2, then a transition has occurred. If the caller selects an option on auto attendant #2 that returns them to auto attendant #1 or sends them to call queue #1, a second transition has occurred.

Calls that stay in the same auto attendant but return to the main menu after an announcement or when a user selects a repeat option count as transitions and apply to the maximum transition limit.
