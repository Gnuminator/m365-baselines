---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-recording-compliance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ymLx8aYqCdpDPXDNhbZSeqQpt08="
last_modified: Fri, 04 Dec 2026 03:51:42 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-call-queue-template-recording-compliance
sha256: 5ed3b6603b58f7e896f017f44265d73b4ed58c25767c0451f904ef0ce019500a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Compliance Recording for Call Queues template - Microsoft Teams

## Planning and licensing review

### Planning

- [Overview of Teams Phone Agent, Auto Attendant, and Call Queue](aa-cq-plan-overview)
- [Recording calls](aa-cq-plan-recording#compliance-recording-for-call-queue)
- [Getting started](aa-cq-reference-getting-started)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Known issues

None.

## Prerequisites

- [Conference mode](aa-cq-setup-call-queue#conference-mode) is enabled on the call queue.
- A [compliance recording application instance](teams-compliance-recording-setup#create-a-compliance-recording-application-instance) is required to create a compliance recording for call queue template.

## Unsupported calling scenarios

- If a call queue representative (agent) adds a second call queue to the call that has compliance recording for call queues enabled, the system ignores the compliance recording settings on the second queue.

## What's new in Call Queues (last six months)

- November 10, 2026
    - Monitor, Whisper, Barge, Takeover for authorized users now supports joining active calls.
- October 19, 2026
    - Monitor, Whisper, Barge, Takeover for authorized users now supports outbound calls.
- September 30, 2026
    - [Automatic Recording for Call Queue](aa-cq-setup-call-queue-recording-automatic) can be configured in Teams admin center.
- September 29, 2026
    - [Historical reporting](aa-cq-report-historical) updated.
- August 17, 2026
    - Assigning templates to a call queue has moved to the new **Templates** step.
    - [Compliance Recording for Call Queues](aa-cq-setup-call-queue-template-recording-compliance) configuration is now available in Teams admin center.
- August 13, 2026
    - Automatic Recording for Call Queue can be configured via PowerShell.

## Compliance recording for call queue templates

A call queue compliance recording template defines which recording bot to use and whether the bot must be present for the call to continue (strict recording).

The same compliance recording for call queue template can be used across multiple call queues.

Up to two compliance recording for call queue templates can be assigned to a single call queue.

When a compliance recording for call queue template is changed, all the call queues that reference the template are also changed.

Each call queue configures the compliance recording **Default greeting** and **Default failure greeting** individually. Changing the compliance recording call queue template doesn't affect these greetings.

### Create the compliance Recoding for call queue template

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), go to **Voice** &gt; **Templates and resources**.
2. Select **Templates**.
3. Select **Compliance Recording for Call Queue** as the template type.
4. Select **Add** to create a new Compliancde Recording for Call Queue template.
5. Enter a **Name** for the template.
6. Enter a **Description** for the template.
7. Select the **Compliance Recording Bot** resource account from the dropdown list.
8. Select the **Paired Compliance Recording Bot** resource account from the drop down list (optional).
9. (Strict Recording) - If the recording bot must join the call before the agent answers, turn on **Required before call**.
10. (Strict Recording) - If the recording bot must be present for the duration of the call, turn on **Required during call**.
11. For compliance-critical call queues, set the **Concurrent invitation count** to 2.
    - Sending multiple invites in parallel reduces join delays.
12. Select **Save**.

### Assign the template to the call queue

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), go to **Voice** &gt; **Call queues**.
2. Select the call queue you want to have compliance recording for.
3. On the **Templates** tab, scroll to find the **Compliance recording for Call queue template** section.
4. Select up to two Compliance Recording for Call Queue templates from the dropdown.
5. Select **Submit**.

#### Recording announcement

The recording announcement is played to all callers arriving at the call queue when compliance recording for call queues is enabled.

A custom greeting audio file or text-to-speech prompt can be configured.

The default greeting is:

`This call will be recorded for compliance purposes.`

#### Recording failure announcement

The recording failure announcement is played to all callers when compliance recording for call queues is enabled and either of the following occurs:

- **Required before call** is **on** and the compliance recording bot isn't able to join the call.
- **Required during call** is **on** and the compliance recording bot leaves before the call is finished.

A custom failure greeting audio file or text-to-speech prompt can be configured.

The default failure greeting is:

`We're sorry, but your call is being disconnected because of an issue with the compliance recording solution. Thank you for your understanding.`

#### Play an audio file

For more information on audio file requirements, see [Audio file formats and maximum size](aa-cq-reference-limits-supported-configurations#audio-file-formats-and-maximum-size).
