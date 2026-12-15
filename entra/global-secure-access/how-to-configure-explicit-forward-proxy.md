---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-explicit-forward-proxy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fb+/anks/Ey04USSRKj5Bot+07c="
last_modified: Sat, 05 Dec 2026 09:50:39 GMT
learn_updated_at: 2026-10-23T12:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-explicit-forward-proxy
sha256: 57015d3065262abc8766d792ec968af058834e5d33db0a51bbddf617f2d20ecd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Explicit Forward Proxy - Global Secure Access

With Explicit Forward Proxy, you can use the secure web and AI gateway capabilities of Microsoft Entra Internet Access without installing the Global Secure Access client. Explicit Forward Proxy works with any browser that supports proxy automatic configuration (PAC).

## Prerequisites

- Ensure that you have the following Microsoft Entra admin roles:
    - The Global Secure Access Administrator role to manage the Global Secure Access features
    - The Conditional Access Administrator role to create and manage Microsoft Entra Conditional Access policies
- Complete the [guide for getting started with Global Secure Access](/en-us/entra/global-secure-access/quickstart-access-admin-center).
- Review the [Explicit Forward Proxy concepts](/en-us/entra/global-secure-access/concept-explicit-forward-proxy) and [Explicit Forward Proxy session management concepts](/en-us/entra/global-secure-access/concept-explicit-forward-proxy-session-management).
- Enable the Internet Access traffic-forwarding profile.
- Configure Transport Layer Security (TLS) inspection.

## Enable Explicit Forward Proxy

You can enable and manage Explicit Forward Proxy by using the Microsoft Entra admin center:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Go to **Global Secure Access** &gt; **Connect** &gt; **Explicit Forward Proxy**.
3. Set the **Internet Access** toggle to **Enabled**. By default, smart session management is enabled when you enable Explicit Forward Proxy.
4. Optionally, enable HTTP header session management. For more information, see [Configure HTTP header session management](how-to-configure-explicit-forward-proxy-headers).

[![Screenshot of the tab in the Microsoft Entra admin center for configuring Explicit Forward Proxy.](media/how-to-configure-explicit-forward-proxy/enable-explicit-forward-proxy.png)](media/how-to-configure-explicit-forward-proxy/enable-explicit-forward-proxy.png#lightbox)

Important

Explicit Forward Proxy session management relies on IP affinity as one of the session management anchors. We recommend that you configure a Conditional Access policy that restricts the use of Explicit Forward Proxy to networks you trust. For more information, see [Explicit Forward Proxy session management](/en-us/entra/global-secure-access/concept-explicit-forward-proxy-session-management) and [Configure a Conditional Access policy for Explicit Forward Proxy](/en-us/entra/global-secure-access/how-to-configure-conditional-access-policy-for-explicit-forward-proxy).
