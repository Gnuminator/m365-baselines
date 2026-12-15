---
source: https://learn.microsoft.com/microsoftteams/direct-routing-monitor-sip-ladder
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2fHXJq5Ic1b9CSKsVcm9emrabac="
last_modified: Fri, 04 Dec 2026 08:58:46 GMT
learn_updated_at: 2026-03-26T20:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/direct-routing-monitor-sip-ladder
sha256: 3b0f425da0edd793cc423b4fa20ef89ac5575193748e095cd0468aa4874c25c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SIP call flow for Direct Routing in Microsoft Teams - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Direct Routing

This article describes the **SIP call flow** feature and is intended for Teams telephony admins and IT Pros who are diagnosing call flow issues between your organization's Session Border Controller (SBC) and Microsoft's Session Initiation Protocol (SIP) Proxy in Direct Routing deployments.

By using the SIP call flow in the Teams admin center, you can see a visual, chronological sequence of the SIP signaling messages exchanged between SBC and SIP Proxy.

## Prerequisites

Access to the Teams admin center is required using one of the following [Teams administrator roles](using-admin-roles):

- Teams Administrator
- Teams Telephony Administrator

Your [Direct Routing](direct-routing-plan) environment must be correctly configured, with a properly connected and functioning SBC. For more information, see [Configure Direct Routing](direct-routing-configure).

## Access SIP call flow

To access the SIP call flow, do the following steps:

1. In the Teams admin center, go to the left side rail and select **Analytics & reports**.
2. Select **Usage reports**.
3. Generate a **PSTN usage** report.
4. From the report drop-down, select **PSTN Usage** report, select a desired date range, and select **Run Report**.
5. In the generated report, select the **Direct Routing** tab.
6. In the displayed records of Direct Routing calls, identify and select the desired call to audit.
    1. From the list heading, select **SIP call flow**, or
    2. From the available columns, find the **Final SIP code** column header and select the Final SIP Code of the selected call.
7. From the SIP call flow in the displayed SIP events, identify and select the SIP event to review.
8. View the protocol details that pop out in the right-hand view.

Note

Allow up to 30 minutes for the SIP call data to be processed and uploaded to the Teams admin center for reporting. Call records older than 30 days aren't available for SIP call flow.

## Understanding the SIP call flow view

The SIP call flow visually represents the call as a series of interactions between your organization’s SBC and Microsoft SIP Proxy. The visual representation is known as a *ladder diagram*.

Each "rung" of the ladder represents a SIP message.

The direction of the arrow indicates the sender and receiver of the message. Messages are displayed in chronological order from top to bottom, allowing you to follow the sequence of protocol events during the call.

Each SIP message in the call flow has corresponding details, indicating what was contained in the SIP message.

Selecting the SIP event for any SIP message will bring more details for that event into view in the right-hand side bar.

For more information on SIP messages, see [Direct Routing protocols](direct-routing-protocols-sip).

## Troubleshooting with the SIP call flow

For guidance in diagnosing issues, see [Diagnose issues with Direct Routing](/en-us/microsoftteams/troubleshoot/phone-system/direct-routing/diagnose-direct-routing-issues).

For referencing SIP response codes, see [Microsoft and SIP response codes](/en-us/microsoftteams/troubleshoot/phone-system/direct-routing/microsoft-sip-response-codes).
