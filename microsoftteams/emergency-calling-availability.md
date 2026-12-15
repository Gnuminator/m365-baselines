---
source: https://learn.microsoft.com/microsoftteams/emergency-calling-availability
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KSbT1WWLI+an+PcH9kAYTBYqEvk="
last_modified: Fri, 04 Dec 2026 08:58:49 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/emergency-calling-availability
sha256: e936863b3024799b4750e5352ac8b59349c5501669f9a2114bdf13fb6bd6c748
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Emergency call routing for Calling Plans - Microsoft Teams

This article describes how emergency call routing is supported for Microsoft Calling Plans in different countries/regions.

CLI - Calling Line Identifier DID - Direct Inward Dialing EDB - Emergency DataBase LAC - Location Area Code PSAP - Public Safety Answering Point

| Country | How emergency calling works |
| --- | --- |
| Australia | Emergency addresses are configured and routed by the carrier partner. |
| Austria | All outbound calls to Emergency Services are routed to the correct PSAP based on the LAC/first digits of the caller’s number. In Austria, there's no national EDB. The PSAPs will contact the operator in case they're unable to get the address from the caller. |
| Belgium | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Canada | All outbound calls to Emergency Services are first screened to determine the current location of the user before being routed to the local PSAP. |
| Croatia | All outbound calls to Emergency Services are sent to the local PSAP based on the phone number prefix. For non-geo numbers, calls are routed to the national PSAP. |
| Czech Republic | All outbound calls to Emergency Services are routed to the incumbent Operator, then routed to the East or West Call Centers, and then distributed to the appropriate Emergency Services Provider. |
| Denmark | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB – when a call is made to the PSAP with the CLI, the Local PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Estonia | All outbound calls to Emergency Services are sent to the local PSAP based on the phone number prefix. For non-geo numbers, calls are routed to the national PSAP. |
| Finland | All outbound calls to Emergency Services are routed to the Local PSAP, and then distributed to the appropriate Emergency Services Provider. |
| France | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Germany | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Hungary | All outbound calls to Emergency Services are routed to the Local PSAP, and then distributed to the appropriate Emergency Services Provider. |
| Ireland | All outbound calls to Emergency Services are first screened to determine the current location of the user before being routed to the local PSAP. |
| Italy | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Japan | Emergency calling isn't supported. |
| Latvia | All outbound calls to Emergency Services are sent to the local PSAP based on the phone number prefix. For non-geo numbers, calls are routed to the national PSAP. |
| Lithuania | All outbound calls to Emergency Services are sent to the local PSAP based on the phone number prefix. |
| Luxembourg | All outbound calls to Emergency Services are first screened to determine the current location of the user before being routed to the local PSAP. |
| Netherlands | All outbound calls to Emergency Services are routed to the correct PSAP based on the LAC/first digits of the caller’s number. |
| New Zealand | All outbound calls to Emergency Services are first screened to determine the current location of the user before being routed to the local PSAP. |
| Norway | Emergency calls are routed directly to the PSAP serving the emergency address associated with the number. If no address was provided, the call will be routed based on the old geographic number plan to the nearest emergency center. |
| Poland | All outbound calls to Emergency Services are routed to the Local PSAP, and then distributed to the appropriate Emergency Services Provider. |
| Portugal | All outbound calls to Emergency Services are routed to the correct PSAP based on the LAC/first digits of the caller’s number. |
| Romania | All outbound calls to Emergency Services are routed to the Local PSAP, and then distributed to the appropriate Emergency Services Provider. All Emergency Calls from a VoIP number are routed to a National Call Center in Bucharest. The National Call Center operator consults with the caller to identify the location and re-route to the Local PSAP. |
| Singapore | All outbound calls to Emergency Services are routed to the Emergency Call Center based on the number dialed. The Operator requires the caller to provide the Address Information. |
| Slovakia | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Slovenia | All outbound calls to Emergency Services are sent to local PSAP based on phone number prefix. For non-geo numbers, calls are routed to the national PSAP. |
| South Africa | All outbound calls to Emergency services are dependent on the address of the caller. All outgoing calls to Emergency Services are routed to the nearest center covering the calling DID area code. |
| Spain | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Sweden | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the Local PSAP system looks up the address against the number and displays it to the PSAP operator. |
| Switzerland | All outbound calls to Emergency Services are dependent on the address of the caller. The address registered to the number is stored in a national EDB. When a call is made to the PSAP with the CLI, the Local PSAP system looks up the address against the number and displays it to the PSAP operator. |
| United Kingdom | All outbound calls to Emergency Services are first screened to determine the current location of the user before being routed to the local PSAP. |
| United States | - If a Teams client is located at a tenant-defined dynamic emergency location, emergency calls from that client are automatically routed to the PSAP serving that geographic location.  - If a Teams client isn't located at a tenant-defined dynamic emergency location, emergency calls from that client are screened by a national call center to determine the location of the caller before transferring the call to the PSAP serving that geographic location.  - If an emergency caller is unable to update their emergency location to the screening center, the call will be transferred to the PSAP serving the caller's registered address.  - To learn more, see [Emergency addresses for remote locations](emergency-calling-dispatchable-location). |
