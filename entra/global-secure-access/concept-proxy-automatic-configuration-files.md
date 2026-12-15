---
source: https://learn.microsoft.com/entra/global-secure-access/concept-proxy-automatic-configuration-files
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xTfwI2UeQgzi3yTzJ5WjvwtVkiU="
last_modified: Sat, 05 Dec 2026 09:50:35 GMT
learn_updated_at: 2026-07-27T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/concept-proxy-automatic-configuration-files
sha256: 73cef441589ce98778fbac094ce070fecb37167776a927a57eccc731a3662968
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Proxy Automatic Configuration (PAC) - Global Secure Access

A proxy automatic configuration (PAC) file is a mechanism for automatically determining which proxy server a web browser or application should use for a request. PAC files are an integral part of Explicit Forward Proxy configuration, where they enable flexible and dynamic traffic-steering decisions. In the context of Global Secure Access, PAC files are similar to the traffic forwarding policies of the Global Secure Access client.

## How PAC files work

After you configure PAC files, they operate by providing browsers with a JavaScript function called `FindProxyForURL`. When a browser requests a resource, it calls this function. The function then evaluates conditions such as destination address, protocol, or host name. The function returns a directive that indicates which proxy (or proxies) to use, or whether to connect directly (bypass).

This approach allows for granular control over network traffic, so that you can define routing logic that's tailored to your specific needs.

## PAC file structure and syntax

The core of a PAC file is the JavaScript block that defines the `FindProxyForURL(url, host)` function. Within this function, you can use JavaScript constructs like `if` statements, regular expressions, and built-in helper functions (for example, `dnsDomainIs`, `isInNet`, `shExpMatch`) to determine proxy behavior. The function returns a string that specifies proxy settings, such as `"PROXY <tenantID>.internet.efp.globalsecureaccess.microsoft.com:443\"` for proxy use or `"DIRECT"` for direct connections.

The following example PAC file snippet shows a configuration where a Microsoft Entra ID sign-in is allowed to be accessed directly (required for Explicit Forward Proxy for Internet Access), while all other URLs are accessed via Explicit Forward Proxy:

```javascript
function FindProxyForURL(url, host) {

if (dnsDomainIs(host, \"login.microsoftonline.com\"))

return \"DIRECT\";

else

return \"PROXY *tenantId*.internet.efp.globalsecureaccess.microsoft.com:443\";

}
```

## Applying PAC file settings to browsers

The mechanism for applying PAC file settings varies depending on device management and browser type.

On managed devices, such as those governed by browser policy or enterprise mobility management, you can distribute PAC file URLs or content through centralized configuration tools.

For unmanaged devices, you can instruct users to manually enter the PAC file location in browser settings or rely on a network-provided configuration. A network-provided configuration might be Dynamic Host Configuration Protocol (DHCP) or Web Proxy Auto-Discovery (WPAD).
