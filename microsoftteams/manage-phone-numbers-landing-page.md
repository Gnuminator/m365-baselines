---
source: https://learn.microsoft.com/microsoftteams/manage-phone-numbers-landing-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "515uxcd6puNzP3xD7yLvZIwspo0="
last_modified: Fri, 04 Dec 2026 08:59:07 GMT
learn_updated_at: 2026-05-30T03:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-phone-numbers-landing-page
sha256: 2c6e4dde9727d98ab97968cc944814e8fe890e44a3f3144c14a4f0e973550928
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Acquire phone numbers for your organization - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Microsoft Calling Plans, Operator Connect, Teams Phone Mobile, and Direct Routing

This article provides an overview and considerations for getting phone numbers in Microsoft Teams.

Telephone numbers aren't included with [Teams Phone licensing](teams-phone-licensing). Telephone numbers for your tenant are acquired through the service provider that provides your tenant with connectivity and access to the Public Switched Telephone Network (PSTN).

Once you get a PSTN connection to your tenant, you can then acquire telephone numbers from the service provider and assign the numbers to accounts that are licensed to use Teams Phone.

To learn more about the PSTN integrations available to you, see [PSTN Connectivity options](pstn-connectivity).

Once numbers are acquired and available in your tenant, they can be managed in the following administrative tools:

- Teams admin center (TAC)
- Teams PowerShell
- On-premises Active Directory (for Direct Routing on-premises numbers)

To learn more, see [Manage phone numbers for users](assign-change-or-remove-a-phone-number-for-a-user).

## Prerequisites

Before you can get telephone numbers in Teams, you must have a phone number services agreement and a tenant integration with one or more PSTN service providers. To learn more, see [PSTN Connectivity options](pstn-connectivity).

## Number usage types

Number usages define the services that support a given phone number. The following table lists the number usage types supported with Microsoft Teams Phone.

| Number usage | Usage type and purpose | Number type supported |
| --- | --- | --- |
| **User** | User (subscriber) These numbers are for users or devices in your organization. | Geographic (Toll) |
| **Voice app** | Call queue and Auto attendant Voice app service numbers are for assigning to resource accounts that support voice applications. | Geographic (Toll) Toll-free |
| **Conference** | Dedicated conference bridge Conference service numbers are for assigning to conference bridges so that users can dial-by-phone into a Teams meeting. | Geographic (Toll) Toll-free |

### Acquiring and managing telephone numbers

How you acquire and manage telephone numbers depends on your PSTN connectivity solution. Use the following table to learn more about how to acquire numbers for your tenant:

| PSTN connectivity solution | Guidance for acquiring and managing numbers |
| --- | --- |
| Microsoft Calling Plan | [Get phone numbers with Microsoft Calling Plans](getting-phone-numbers-for-your-users) |
| Operator Connect | [Get phone numbers with Operator Connect](get-phone-numbers-with-operator-connect) |
| Teams Phone Mobile | [Get phone numbers with Teams Phone Mobile](operator-connect-mobile-configure#step-2-manage-phone-numbers-and-assign-licenses) |
| Direct Routing | [Get phone numbers with Direct Routing](get-phone-numbers-with-direct-routing) |
