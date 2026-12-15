---
source: https://learn.microsoft.com/entra/identity/monitoring-health/concept-noninteractive-sign-ins
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "PlVF23TjyCJ48+NzDY+06Ko0lu0="
last_modified: Sat, 05 Dec 2026 08:45:51 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-noninteractive-sign-ins
sha256: 4ab2fc8a4034a80f3e9e86191695e11b41649c563b5d05d9cb7e34a104ac3e71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Non-interactive sign-in logs - Microsoft Entra ID

Microsoft Entra monitoring and health provides several types of sign-in logs to help you monitor the health of your tenant. Non-interactive sign-ins are a subset of the user sign-in logs in the Microsoft Entra admin center.

## What is a non-interactive user sign-in?

Non-interactive sign-ins are done *on behalf of a* user. These delegated sign-ins were performed by a client app or OS components on behalf of a user and don't require the user to provide an authentication factor. Instead, Microsoft Entra ID recognizes when the user's token needs to be refreshed and does so behind the scenes, without interrupting the user's session. In general, the user perceives these sign-ins as happening in the background.

[![Screenshot of the non-interactive user sign-in log.](media/concept-noninteractive-sign-ins/sign-in-logs-user-noninteractive.png)](media/concept-noninteractive-sign-ins/sign-in-logs-user-noninteractive-expanded.png#lightbox)

## Log details

The following examples show the type of information captured in the non-interactive user sign-in logs:

- A client app uses an OAuth 2.0 refresh token to get an access token.
- A client uses an OAuth 2.0 authorization code to get an access token and refresh token.
- A user performs single sign-on (SSO) to a web or Windows app on a Microsoft Entra joined PC (without providing an authentication factor or interacting with a Microsoft Entra prompt).
- A user signs in to a second Microsoft Office app while they have a session on a mobile device using FOCI (Family of Client IDs).

In addition to the default fields, the non-interactive sign-in log also shows:

- Resource ID
- Number of grouped sign-ins

You can't customize the fields shown in this report.

Note

Entries in the sign-in logs are system generated and can't be changed or deleted.

## How does it work?

To make it easier to digest the data, non-interactive sign-in events are grouped. Clients often create many non-interactive sign-ins on behalf of the same user in a short time period. The non-interactive sign-ins share the same characteristics except for the time the sign-in was attempted. For example, a client might get an access token once per hour on behalf of a user. If the state of the user or client doesn't change, the IP address, resource, and all other information is the same for each access token request. The only state that does change is the date and time of the sign-in.

[![Screenshot of an aggregate sign-in expanded to show all rows.](media/concept-noninteractive-sign-ins/aggregate-sign-in.png)](media/concept-noninteractive-sign-ins/aggregate-sign-in-expanded.png#lightbox)

When Microsoft Entra logs multiple sign-ins that are identical other than time and date, those sign-ins are from the same entity and are aggregated into a single row. A row with multiple identical sign-ins (except for date and time issued) has a value greater than one in the *# sign-ins* column. These aggregated sign-ins might also appear to have the same time stamps. The **Time aggregate** filter can set to 1 hour, 6 hours, or 24 hours. You can expand the row to see all the different sign-ins and their different time stamps.

Sign-ins are aggregated in the non-interactive users when the following data matches:

- Application
- User
- IP address
- Status
- Resource ID

## Special considerations

- The IP address of non-interactive sign-ins performed by [confidential clients](../../identity-platform/msal-client-applications) doesn't match the actual source IP of where the refresh token request is coming from. Instead, it shows the original IP used for the original token issuance.
- As of April 11, 2025, all new sign-ins that obtain a refresh token with FIDO2 keys are now logged in the non-interactive sign-in logs.
