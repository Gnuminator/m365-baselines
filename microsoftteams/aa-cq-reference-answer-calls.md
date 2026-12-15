---
source: https://learn.microsoft.com/microsoftteams/aa-cq-reference-answer-calls
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LfAwXDhH8SzWc/tAhRQfCwc9os0="
last_modified: Fri, 04 Dec 2026 03:52:26 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-reference-answer-calls
sha256: a997d25990d6c8f6b781b85eb5396cf4ecaec0bb03b3046fec769f976abe7209
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reference - Answer voice applications calls - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

Teams users can receive and answer calls from Teams Phone Agent, Auto Attendant, and Call Queue directly in their Teams client.

Users can differentiate incoming calls from a Teams Phone Agent, Auto Attendant, or Call Queue before they answer the call.

## Handling a Teams Phone Agent call

When users receive a call from a Teams Phone Agent, the information in the toast contains the name or number of the caller, the display name of the resource account assigned to the Teams Phone Agent that answered the call, and the caller's intent.

[![Screenshot showing an incoming call toast from a Teams Phone Agent.](media/aa-cq/aa-cq-reference-answer-calls-teams-phone-agent.png)](media/aa-cq/aa-cq-reference-answer-calls-teams-phone-agent.png#lightbox)

Note

Calls from Teams Phone Agents are forwarded based on the user's call answering rules configuration.

## Handling an Auto Attendant call

When users receive a call from an auto attendant, the information in the toast contains the name or number of the caller and the display name of the resource account assigned to the auto attendant that answered the call.

[![Screenshot showing an incoming call toast from an Auto Attendant.](media/aa-cq/aa-cq-reference-answer-calls-auto-attendant.png)](media/aa-cq/aa-cq-reference-answer-calls-auto-attendant.png#lightbox)

Note

Calls from Auto Attendants are forwarded based on the user's call answering rules configuration.

## Handling a Call Queue call

When representatives (agents) receive a call from a call queue, the toast displays information based on how the representatives received the call.

- If the call was transferred to the call queue without a resource account, the representative receives the name of the call queue in the toast.
- If the call was transferred to the call queue through a resource account, the representative receives the display name of the resource account.

[![Screenshot showing an incoming call toast from a Call Queue.](media/aa-cq/aa-cq-reference-answer-calls-call-queue.png)](media/aa-cq/aa-cq-reference-answer-calls-call-queue.png#lightbox)

Note

Call queue calls aren't forwarded based on the user's call answering rules configuration. This ensures that callers remain in the queue until a representative can answer the call and that the caller isn't forwarded unexpectedly.

Representatives receiving calls from call queues are only presented with the name of the caller if it's provided from the Public Switched Telephone Network (PSTN) or if the caller's number matches the target representative's local Teams client contacts.

By default, representatives aren't notified of any missed calls or voicemails for call queue calls. For more information, see [Shared Call History](aa-cq-plan-shared-call-history).

## Transferring and conferencing

Once a Teams Phone Agent, Auto Attendant, or Call Queue call is answered, the user can handle the call like any other call. They can conference in another user or transfer the call to another party.

## Supported clients

Support for Teams Phone Agent, Auto Attendant, and Call Queue calls is available in the following clients:

- Microsoft Teams Windows client (32-bit and 64-bit versions)
- Microsoft Teams Mac client
- Microsoft Teams iPhone app
- Microsoft Teams Android app

The Teams client is only supported with a [coexistence mode of Teams Only](/en-us/microsoftteams/setting-your-coexistence-and-upgrade-settings).

## Known issues

When a call queue representative receives a call on their mobile device, the call might go on hold if the device is locked. The representative must unlock the device first, and then answer the call.
