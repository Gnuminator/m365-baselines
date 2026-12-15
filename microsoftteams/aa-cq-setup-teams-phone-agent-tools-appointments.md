---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-teams-phone-agent-tools-appointments
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jvcBcejcM/dEXsqXotG6S492F+U="
last_modified: Tue, 08 Dec 2026 18:54:48 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-teams-phone-agent-tools-appointments
sha256: 9a584e49e3ca9966abad235c88963aba11d3239d8fd06d7ace700fa0c8b1d92c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Teams Phone Agent Appointment tools - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to create **Appointment** tools for use with Teams Phone Agent.

## Planning and licensing review

### Planning

- [Appointment tools for Teams Phone Agent](aa-cq-plan-teams-phone-agent-tools-appointments)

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

## Steps to create an Appointment tool with Microsoft Bookings for Teams Phone Agent

### Create a shared booking page

To create a shared booking page in [Microsoft Bookings](https://book.ms):

1. Select **+ Create a booking page**.
2. Select **+ Create from scratch**
3. Step 1:
    - Enter a **Name** for the booking page.
    - Optionally **Add a logo**.
    - Select a **Business type**.
    - Change the **Business hours** if needed.
    - Select **Next**.
4. Step 2:
    - **Invite staff** to the booking page.
    - Select **Next**.
5. Step 3:
    - Select **Next** to accept the default service.
6. Step 4:
    - Select **Anyone** to allow callers to book an appointment.
    - Select **Create**.

Wait for the booking page to be created.

### Create an Appointment tool for Teams Phone Agent

To create an **Appointment** tool in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Expand **Voice**.
2. Select **Templates and resources**.
3. Select **Tools**.
4. Select **Add**.

    [![Screenshot showing Tools being selected on the Templates and resources page.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png#lightbox)
5. Enter a **Name** and **Description** for the tool.
6. Select **Appointment** as the tool type.

    [![Screenshot showing the tool type available when creating a new tool.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png#lightbox)
7. Select **Microsoft shared booking**
8. Select the **Booking link** for the booking page from the dropdown list.
9. Select **Save**

The Appointment tool is now ready to be added to Teams Phone Agent.

Important

Make sure the time zone setting on the shared booking page is the same as the time zone setting in Teams Phone Agent.

## Steps to create a custom Appointment tool for Teams Phone Agent

To create an Appointment tool in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Expand **Voice**.
2. Select **Templates and resources**.
3. Select **Add**.

    [![Screenshot showing Tools being selected on the Templates and resources page.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png#lightbox)
4. Enter a **Name** and **Description** for the tool.
5. Select **Appointment** as the tool type.

    [![Screenshot showing the tool type available when creating a new tool.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png#lightbox)
6. Select the **Caller authentication method**. This controls how the caller is verified.

    - **SMS** - a code is sent via SMS.
    - **Email** - a code is sent via email.
    - **User Details** - the caller is requested to provide their details on the call.
7. Select the **API authentication type**. This controls how Teams Phone Agent authenticates with the booking system endpoints.

    - **Basic (Static)** - no authentication is used.
    - **API Key (Static)**
    - **Bearer Token (Static)**
    - **Bearer Token (Dynamic)**
8. Configure the required call flows.

    Call flows are the independent steps required to authenticate callers for access to the booking system, retrieve available time slots, and book, retrieve, update, and delete appointments.

    Based on the **Caller authentication method**, the following call flows are required.

    **System authentication**

    | SMS / Email | User details |
    | --- | --- |
    | Generate auth token | Generate auth token |

    *This call flow is only required if the **API authentication type** is set to **Bearer Token (Dynamic)**.*

    **Caller authentication**

    | SMS / Email | User details |
    | --- | --- |
    | Initiate caller authentication |  |
    | Authenticate caller | Authenticate caller |

    The **Initiate caller authentication** step requests that the booking system send an email or SMS to the caller. The message should contain a one-time numeric code that the caller provides to Teams Phone Agent.

    **Book appointment**

    | SMS / Email | User details |
    | --- | --- |
    | Get available appointment time slots | Get available appointment time slots |
    | Book appointment | Book appointment |

    **Manage appointments**

    | SMS / Email | User details |
    | --- | --- |
    | Get upcoming appointments | Get upcoming appointments |
    | Update appointment | Update appointment |
    | Delete appointment | Delete appointment |
9. Select **Save** to save your changes.

The Appointment tool is now ready to be added to Teams Phone Agent.

## Related Teams Phone Agent setup and configuration articles

- [Questions and Answers](aa-cq-setup-teams-phone-agent-tools-questions-answers)
- [Agents and Queues](aa-cq-setup-teams-phone-agent-agents-queues)
- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Holidays](aa-cq-setup-holidays)
- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)

## PowerShell

For instructions on creating an Appointment tool using PowerShell, see [Set up Teams Phone Agent with PowerShell](aa-cq-setup-teams-phone-agent-cmdlets).
