---
source: https://learn.microsoft.com/microsoftteams/direct-routing-trunk-failover-on-outbound-call
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0Hj/sW7toZg8uSpsZ6msxVmtygY="
last_modified: Fri, 04 Dec 2026 08:58:47 GMT
learn_updated_at: 2025-08-11T21:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/direct-routing-trunk-failover-on-outbound-call
sha256: 2e3789984c7f2dcc12e14e8a33b35986038c3ddb537298e6564287742fc5b915
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Trunk failover on outbound calls - Microsoft Teams

This topic describes how to avoid trunk failovers on outbound calls--from Teams to the Session Border Controller (SBC).

## Failover on network errors

If a trunk can't be connected for any reason, the connection to the same trunk will be tried from a different Microsoft Datacenter. The datacenter might be located in a different geographical region, outside of your current one. A trunk might not be connected if a connection is refused, if there's a TLS timeout, or if there are any other network-level issues.

For example, a connection might fail if an administrator limits access to the SBC only from well-known IP addresses, but forgets to put the IP addresses of all Microsoft Direct Routing datacenters on the Access Control List (ACL) of the SBC.

## Failover of specific SIP codes received from the Session Border Controller (SBC)

When a call from a Teams client to the Public Switched Telephone Network (PSTN) is made with the following traffic flow: Teams Client -&gt; Direct Routing -&gt; SBC -&gt; Telephony network, any non-2xx final response code from the SBC can be configured to be retried on another SBC in the voice routing policy. Note that failover will only happen in the absence of non-100 provisional responses from the SBC, to prevent double ringing telephony network.

The list of SIP Codes can be found in [Session Initiation Protocol (SIP) RFC](https://tools.ietf.org/html/rfc3261).

Assume a situation where an SBC replied on an incoming invite with the code "408 Request Timeout: The server couldn't produce a response within a suitable amount of time, for example, if it couldn't determine the location of the user in time. The client MAY repeat the request without modifications at any later time."

This particular SBC might be having difficulties connecting to the callee--perhaps because of a network misconfiguration or other error. However, there's one more SBC in the route that might be able to reach the callee.

In the following diagram, when a user makes a call to a phone number, there are two SBCs in the route that can potentially deliver this call. Initially, SBC1.contoso.com is selected for the call, but SBC1.contoso.com isn't able to reach a PTSN network due to a network issue. By default, the call will be completed at this moment.

![Diagram showing SBC unable to reach PSTN due to network issue.](media/direct-routing-failover-response-codes1.png)

There's one more SBC in the route that can potentially deliver the call. If you configure the parameter `Set-CSOnlinePSTNGateway -Identity sbc1.contoso.com -FailoverResponseCodes "408"`, the second SBC will be tried (SBC2.contoso.com in the following diagram):

![Diagram showing routing to second SBC.](media/direct-routing-failover-response-codes2.png)

Setting the parameter -FailoverResponseCodes and specifying the codes helps you fine tune your routing and avoid potential issues when an SBC can't make a call due to network or other issues.

Default values: 408, 503, 504
