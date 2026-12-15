---
source: https://learn.microsoft.com/microsoftteams/complimentary-dial-out-period
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+tWqhOIgiwJTRTcnlsW7B00r9hs="
last_modified: Fri, 04 Dec 2026 08:58:17 GMT
learn_updated_at: 2026-10-23T11:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/complimentary-dial-out-period
sha256: 8c0226ebfcd456e715d41b21cb97e675a8eb456bc16263f42ec38d3aa86549f7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Complimentary dial-out - Microsoft Teams

## Teams PSTN Services

Customers may use a Microsoft 365 or Calling Plan and Teams Audio Conferencing as permitted in the Teams PSTN Services Use Terms and Customer's volume licensing agreement. The PSTN Services Use Terms may be found at [Licensing Resources and Documents](https://www.microsoft.com/licensing/docs).

### Complimentary dial out availability

The complimentary dial-out is only available in Russia, South Korea, and Taiwan, where Audio Conferencing is available, but Communications Credits setup isn't currently supported.

### Complimentary dial out details

For Audio Conferencing customers in Russia, South Korea, and Taiwan, we provide an additional complimentary benefit related to dial out from meetings that licensed Audio Conferencing users create. With complimentary dial-out, Microsoft allows meeting organizers or authorized attendees, as defined in meeting policy settings, to make dial-out calls from within the meeting to non-premium phone numbers in the 44 [Zone A countries and regions](audio-conferencing-zones). This benefit is applicable to Audio Conferencing monthly subscription licenses and doesn't extend to Audio Conferencing pay-per-minute licenses.

In addition, there's a 900-minute limit during the complimentary dial out as such:

Users with a license usage location (the location is the user country or region location that is defined in the licensing area of the Microsoft 365 admin center) in *any*\_ country or region can dial out from a conference to any of the 44 [Zone A countries and regions](audio-conferencing-zones). Each user receives 900 minutes per user per month to *any* of the [Zone A countries and regions](audio-conferencing-zones), which are pooled at the tenant level. For example, a customer has purchased 115 Audio Conferencing subscription licenses and has 10 users in the US, 100 users in the UK, and 5 users in India, all with Audio Conferencing subscription licenses assigned to their users.

- All 115 users share a pool of (115 users X 900 min) = 103,500 conferencing dial-out out minutes per calendar month, which can be used to place outbound calls to any of the [Zone A countries and regions](audio-conferencing-zones).
- All calls exceeding the 103,500 minutes per calendar month are billed per minute using Communications Credits at our published rates to that destination. (Note: Tenant must set up Communications Credits and assign the Communications Credits license to the meeting organizer).
- All outbound calls to destinations not in the [Zone A countries and regions](audio-conferencing-zones) list are billed per minute using Communications Credits at our published rates to that destination (provided tenant has set up Communications Credits and assigned the Communications Credits license to the meeting organizer).

Note

You can monitor the usage against dial-out minute pool in the Teams admin center. In the Microsoft Teams admin center, go to **Legacy portal** &gt; **Reports** &gt; **PSTN Minute Pools**. This complimentary minute pool will be labeled in the report as "Outbound Calls to Zone A countries and regions."

Email notifications are sent to all tenant administrators of a given customer when the utilization of the tenant's dial-out minutes pool has reached 80% and 100%.

For dial-out calls that are billed per minute (calls exceeding the tenant dial-out minute pool or calls to destinations not in the [Zone A countries and regions](audio-conferencing-zones) list), the calls and their associated rates are based primarily on the destination of the call and not the country or region of the organizer or the participant initiating the dial-out call. For example, a call to a phone number in France will be billed with the same rate if it's initiated by a meeting participant in the United States or one in France.

For more information about Communication Credits, see [Communications Credits](what-are-communications-credits).
