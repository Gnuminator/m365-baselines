---
source: https://learn.microsoft.com/windows/deployment/do/delivery-optimization-proxy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "r96phAgI5X5sEO40DkHY+bgjn/U="
last_modified: Fri, 04 Dec 2026 05:55:43 GMT
learn_updated_at: 2026-05-21T03:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-proxy
sha256: 83a6fa84bfb86cf56dd0ce0f9d0c86cddeed0389eb7d390a2201d0fe37a1b7be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using a proxy with Delivery Optimization

## Proxy requirements

Devices require direct access to the Delivery Optimization cloud service endpoint: `*.do.dsp.mp.microsoft.com`. Configure your proxy to allow traffic to this endpoint. While Delivery Optimization can use the automatic proxy discovery capability of WinHttp to handle proxy communication, direct access to this endpoint ensures optimal P2P connectivity and performance.

Proxy bypass is recommended when the proxy performs any of the following:

- TLS inspection.
- Scans or modifies response content.
- Hides the client's true public IP address in a way that can negatively impact P2P connectivity.
- Cannot be otherwise configured to avoid the behaviors listed above.

Bypassing this endpoint helps ensure that Delivery Optimization can accurately identify peer devices and establish efficient P2P connections.

Note

If allowing direct internet access isn't an option, try using Group DownloadMode '2' to define the peering group. [Learn more](waas-delivery-optimization-reference#select-the-source-of-group-ids) about using Group DownloadMode.

## TLS inspection and certificate pinning

Delivery Optimization uses [certificate pinning](/en-us/azure/security/fundamentals/certificate-pinning) when connecting to its cloud service endpoints. The client verifies that the server presents a specific Microsoft certificate. A proxy that performs TLS inspection (also called SSL inspection or HTTPS interception) replaces the server certificate with one signed by the proxy's own certificate authority. This breaks Delivery Optimization's certificate validation, causing service connections to fail.

Important

TLS inspection **must be disabled** for Delivery Optimization and Microsoft Connected Cache endpoints. There's no workaround. Delivery Optimization won't accept a substitute certificate for these connections.

### Endpoints to exempt from TLS inspection

You **must bypass TLS inspection** for the following endpoints:

| Endpoint | Used by | Why exemption is required |
| --- | --- | --- |
| `geo.prod.do.dsp.mp.microsoft.com` | DO geo service and MCC initialization | Certificate pinning: MCC reports "Geo certificate verification failed" if intercepted |
| `array*.prod.do.dsp.mp.microsoft.com` | DO cloud service (peer discovery, configuration) | Certificate pinning: connection fails if the certificate is replaced |

Note

Other payload endpoints don't use certificate pinning. You can keep TLS inspection enabled for these endpoints.

For a complete list of endpoints used by Delivery Optimization and Microsoft Connected Cache, see [Microsoft Connected Cache content and services endpoints](delivery-optimization-endpoints).

### Impact when TLS inspection is active

When TLS inspection is active on Delivery Optimization endpoints, you may experience:

- **Peer-to-peer (P2P) downloads fail.** Delivery Optimization can't connect to the cloud service to discover peers, so all downloads fall back to CDN-only.
- **Microsoft Connected Cache (MCC) discovery fails.** MCC uses the same cloud service for initialization. If the geo service connection fails, MCC reports "Geo certificate verification failed" and can't complete its setup.
- **Downloads fall back to HTTP-only.** While content still downloads, you lose the bandwidth savings from P2P and MCC.

### Verifying and troubleshooting

To confirm your proxy isn't intercepting Delivery Optimization connections, run the Delivery Optimization Troubleshooter with the `-HealthCheck` switch. This checks connectivity to DO service endpoints and reports certificate validation failures. For details, see [Delivery Optimization Troubleshooter](delivery-optimization-troubleshoot).

### Cloud proxy configuration (Zscaler, similar)

If you use Zscaler or a similar cloud proxy:

1. Bypass the DO service hostnames (`*.do.dsp.mp.microsoft.com`) from TLS inspection and allow that traffic directly to the internet.
2. Content and metadata URLs can optionally go through the proxy, but must not have their content modified.
3. Verify that the proxy doesn't alter the client's source IP address for DO service calls. Delivery Optimization uses the client's IP for geo-location and peer matching.

Note

Delivery Optimization service calls (to `*.do.dsp.mp.microsoft.com`) cannot go through a proxy that alters the client's IP address, because the service uses the IP for geo-location and peer matching. Content payload downloads (actual update files) can go through a proxy.

## Configuring your proxy

When Delivery Optimization downloads content from HTTP sources, it uses WinHttp's automatic proxy discovery capability by setting the **WINHTTP\_ACCESS\_TYPE\_AUTOMATIC\_PROXY** flag in all HTTP calls. It provides WinHttp with a token for the currently signed-in user, which WinHttp uses to automatically authenticate against the proxy.

To enable Delivery Optimization to use your proxy, configure it through Windows Proxy settings (WinINET, historically Internet Explorer proxy settings).

Set the Windows Proxy as device-wide to ensure the device can access the proxy server even when no user is signed in. In this case, the proxy is accessed with the "NetworkService" context if proxy authentication is required.

Note

We don't recommend using `netsh winhttp set proxy ProxyServerName:PortNumber`. This command offers no auto-detection of the proxy, no support for explicit PAC URLs, and no authentication to the proxy. It's also ignored by WinHTTP for requests that use auto-discovery with an interactive user token.

**Proxy behavior by user context:**

- When a user is signed in, the system uses the Windows Proxy.
- When no user is signed in and both Windows Proxy and netsh configurations are set, the netsh configuration takes precedence. This can result in download failures such as HTTP\_E\_STATUS\_PROXY\_AUTH\_REQ or HTTP\_E\_STATUS\_DENIED errors.

If your proxy configuration uses a static *proxyServerName:Port*, you can import the proxy setting from Internet Explorer using:

```
netsh winhttp import proxy source=ie
```

However, the same limitations mentioned previously apply to this imported configuration.

### Setting a device-wide proxy using MDM

To set proxy settings for all users through MDM (such as Intune), use the [Network Proxy CSP](/en-us/windows/client-management/mdm/networkproxy-csp). This method applies device-wide proxy settings that work for all user contexts, including interactive users and background services like NetworkService.

### Setting a device-wide proxy using Group Policy

If you manage devices through Active Directory, you can apply proxy settings to all users on the device by enabling the **Computer Configuration &gt; Administrative Templates &gt; Windows Components &gt; Internet Explorer &gt; Make proxy settings per-machine (rather than per-user)** policy.

When you enable this policy, proxy settings apply uniformly to all users on the device. This means all users must use the same proxy configuration set at the device level, and users cannot override it with their own proxy settings. If you disable this policy or leave it 'Not Configured', users can establish their own individual proxy settings.

## Byte range request support

Delivery Optimization downloads content in pieces, typically 1 MB each, using HTTP Range headers. Your proxy must support byte range requests (HTTP 206 Partial Content responses) for downloads to work correctly.

If your proxy blocks or strips byte range requests:

- **Downloads get full files instead.** Without byte range support, the client downloads the full file, which is significantly larger.
- **P2P sharing stops working.** Peers share individual pieces with each other. Without byte range support, the client downloads the full file and can't use partial data from peers.
- **Connected Cache downloads fail or get larger.** Connected Cache serves content using standard HTTP byte ranges. If the proxy strips range headers, the client receives the full file or encounters errors.

Important

Ensure your proxy allows byte range requests for Delivery Optimization traffic. Verify that the `Range`, `Content-Range`, and `Accept-Ranges` HTTP headers pass through without modification.

## Microsoft Connected Cache behind a proxy

If you use Microsoft Connected Cache, you can configure the Connected Cache server to use a proxy for outbound internet connections.

The Connected Cache server's proxy settings are separate from Delivery Optimization's proxy configuration. While Delivery Optimization clients need proxy settings to reach the cloud service (as described above), the Connected Cache server itself may also need proxy settings to reach Microsoft's content servers.

Connected Cache supports using an unauthenticated proxy for outbound connections. For detailed configuration steps, see [Microsoft Connected Cache Proxy settings](mcc-ent-create-resource-and-cache#proxy-settings).

## Proxy connection timing behavior

When Delivery Optimization operates behind a proxy, initial downloads may take longer to begin. This happens because Delivery Optimization must perform proxy discovery and user authentication through Windows networking components before content transfer starts.

Understand the following about Delivery Optimization's connection behavior with proxies:

- **Multiple connections**: Delivery Optimization establishes several connections between the client and different Delivery Optimization cloud services.
- **Connection reuse**: Delivery Optimization uses WinHTTP's connection pooling to reuse connections. When a connection is idle for approximately 60 seconds, it closes. Subsequent requests must establish new connections, which can add time to downloads.

This additional setup time is normal and expected behavior, and doesn't indicate a problem with your proxy configuration.

## Summary of settings behavior

The following tables show how Delivery Optimization handles different proxy configurations depending on the user context. The tables distinguish between two scenarios: when a user is actively signed in, and when downloads occur without an interactive user (using NetworkService context, typically for background or scheduled downloads).

**When an interactive user is signed in:**

| Configuration method | Delivery Optimization uses proxy |
| --- | --- |
| Internet Explorer proxy (current user) | Yes |
| Internet Explorer proxy (device-wide) | Yes |
| netsh proxy | No |
| Both Internet Explorer proxy (current user) and netsh proxy | Yes, Internet Explorer proxy is used |
| Both Internet Explorer proxy (device-wide) and netsh proxy | Yes, Internet Explorer proxy is used |

**When no user is signed in (NetworkService context):**

| Configuration method | Delivery Optimization uses proxy |
| --- | --- |
| Internet Explorer proxy (current user) | No |
| Internet Explorer proxy (device-wide) | Yes |
| netsh proxy | Yes |
| Both Internet Explorer proxy (current user) and netsh proxy | Yes, netsh proxy is used |
| Both Internet Explorer proxy (device-wide) and netsh proxy | Yes, netsh proxy is used |

Tip

For the most reliable proxy configuration, use **device-wide Internet Explorer proxy settings**. This method works in both user contexts and ensures Delivery Optimization can access the proxy whether a user is signed in or not.
