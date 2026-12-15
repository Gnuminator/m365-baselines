---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-teams-phone-agent-tools-appointments
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2vaB8R8mJKuV/sPToJfsyZbI87g="
last_modified: Fri, 04 Dec 2026 08:58:02 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-teams-phone-agent-tools-appointments
sha256: 74b99e6fb605502aba305680f45d79fd0f0eeeb42c5a1c5641c109c1759eaf12
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Appointment tools for Teams Phone Agent - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to learn about the **Appointment** tools option for Teams Phone Agent.

## Appointment

Organizations can use [Microsoft Bookings](/en-us/microsoft-365/bookings/bookings-overview), or a third-party appointment scheduling systems and have Teams Phone Agent automate appointment bookings for callers.

## Microsoft Bookings

Teams Phone Agent can use any existing shared booking page in Microsoft Bookings.

## Custom appointment booking system requirements

Setting up an appointment booking system is done through Application Programming Interface (API) endpoints. There are four main API endpoints that need to be configured for appointments to work:

1. Authentication
2. Availability
3. Booking the appointment
4. Retrieving upcoming appointments

There are five optional API endpoints you can also configure depending on your scenario:

1. Generating an Auth Token
2. Getting caller details
3. Initiating caller authentication
4. Updating appointments
5. Deleting appointments

### Custom booking system best practices

We highly recommend using [Power Automate](/en-us/training/powerplatform/power-automate), which sits between your booking system and Teams Phone Agent. For example, we used Power Automate as our booking system tool because Microsoft Bookings doesn't have the required built-in capabilities to handle the Teams Phone Agent appointment booking system requirements (authentication validation, and so on).

## Licensing requirements

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Teams Phone Agent](aa-cq-reference-prerequisites-licensing#teams-phone-agent)
- [Teams Phone Agent with Power Automate](aa-cq-reference-prerequisites-licensing#teams-phone-agent-with-power-automate)

## Prerequisites

A booking system that supports public-facing API endpoints for the appointment booking system requirements listed earlier.

## Known issues

None.
