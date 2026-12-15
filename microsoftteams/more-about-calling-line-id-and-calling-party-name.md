---
source: https://learn.microsoft.com/microsoftteams/more-about-calling-line-id-and-calling-party-name
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "s2XAcpMnI2bhOQe+uZi4J5Bkrhw="
last_modified: Fri, 04 Dec 2026 08:59:15 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/more-about-calling-line-id-and-calling-party-name
sha256: c1dbbe8d45698611b96789edba245ac257abac10ddfe97d6b2606ef65a5e0769
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# More about Calling Line ID and Calling Party Name - Microsoft Teams

Caller ID consists of two user-facing pieces of information:

- A phone number - typically referred to as CLID or calling line ID.
- Calling party name - typically referred to as CNAM.

When a call is made, the CLID (phone number) is routed to the destination's carrier (also known as the terminating carrier). The CNAM information for the call might or might not be routed with the call because this information depends on how the country/region has implemented CNAM (if at all). The reliability of CNAM delivery with the call varies depending on the country/region and carriers that handle the call - either as an intermediary or a terminating carrier.

CLID and CNAM transmission is the responsibility of the terminating carrier. The terminating carrier must support CLID and CNAM functionality and provide up-to-date records for both values. Microsoft reliably provides CLID values when originating calls, but those values may not be kept intact once they pass through an intermediary carrier or the terminating carrier. If the CLID value is changed, omitted, or truncated by the intermediary or terminating carrier, Microsoft has little to no recourse in correcting such problems in the public telephone network.

Inconsistencies in CNAM can be caused when the intermediate or terminating carriers delay refreshing the CNAM information in authoritative databases - as in the United States. In countries/regions where there are no authoritative databases for CNAM, individual carrier practices can also cause problems with CNAM information arriving intact with the call. Microsoft currently doesn't support originating CNAM information in countries/regions other than the United States.
