---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-explicit-forward-proxy-headers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zpjjBILb8/6M55JgqmmZXwe2InU="
last_modified: Sat, 05 Dec 2026 09:50:39 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-explicit-forward-proxy-headers
sha256: 55ed23c8a57c8205b90c6a8cc3b0334b810ee7d87cb849a542b73c9494a8fbb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Explicit Forward Proxy HTTP Header Session Management - Global Secure Access

You can configure Explicit Forward Proxy (preview) to rely on the private IP addresses of devices on your network to associate authenticated users with their devices. To use HTTP header session management with Explicit Forward Proxy, you need to securely communicate the private IP address of the device to the Explicit Forward Proxy feature.

Important

The HTTP header session management feature is currently in preview. This information relates to a prerelease product that might be substantially modified before release. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

## Prerequisites

- The account that you use to configure HTTP header session management has an active Global Secure Access Administrator role assignment.
- Your organization has an existing proxy service that can perform Transport Layer Security (TLS) inspection and header injection before sending traffic to Explicit Forward Proxy.
- Client devices that use Explicit Forward Proxy with HTTP header session management trust the TLS certificate's root certificate authority.

## Configuration steps

1. Go to the Microsoft Entra Admin Center. Under **Global Secure Access** &gt; **Connect** &gt; **Explicit Forward Proxy**, select the **HTTP Header Session Management** checkbox.
2. Configure your outbound proxy service to intercept traffic to `*.internet.efp.globalsecureaccess.microsoft.com`.
3. Configure your outbound proxy service to inject the `x-ms-gsa-efp-forwarded-for` header with the value of the private IP address detected on the incoming connection.
4. Configure the Microsoft Entra Conditional Access policy to allow authentication to Explicit Forward Proxy only from the known networks that your organization trusts.

Important

Don't skip the step for configuring the Conditional Access policy. HTTP headers can be easily manipulated, so it's essential that `x-ms-gsa-efp-forwarded-for` is sent only from networks that you trust.
