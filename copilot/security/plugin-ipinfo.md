---
source: https://learn.microsoft.com/copilot/security/plugin-ipinfo
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GJ3ppc7tIji1incDwzx7QS7bwu8="
last_modified: Fri, 04 Dec 2026 08:24:34 GMT
learn_updated_at: 2026-05-22T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-ipinfo
sha256: 4242a8a00c3cdeb4c73f4e3c8b10d521435cde28711f2086d8e3a02b05d01ef8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# IPinfo and Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

[IPinfo](https://ipinfo.io/) is an internet data company specializing in [IP geolocation](https://ipinfo.io/products/ip-geolocation-api), [IP to Privacy Detection (VPN, Tor, Proxy, etc.)](https://ipinfo.io/products/proxy-vpn-detection-api), [ASN data](https://ipinfo.io/products/asn-api), [company data](https://ipinfo.io/products/ip-company-api), [carrier metadatadata](https://ipinfo.io/products/ip-carrier-api), [WHOIS data](https://ipinfo.io/products/whois-api), and other internet data services. IPinfo’s internet data can help organizations conduct [cybersecurity research](https://ipinfo.io/use-cases/cybersecurity), [threat intelligence and network administration](https://ipinfo.io/use-cases/ip-data-for-fraud-prevention), among many other things.

With IPinfo’s broad internet data resources, the IPinfo plugin for Microsoft Security Copilot allows users to get diverse metadata information on internet-connected devices, create robust threat intel models, and run effective security control measurements.

IPinfo offers access to various internet data based on different service tiers. The IPinfo plugin will provide internet metadata based on the service tier of your IPinfo access token. However, our free IP geolocation data is accessible to users through a free account that you can start today. The free tier lets users have 50,000 IP to Geolocation/ASN lookups monthly. Through Copilot, you can use the “IPinfo” plugin to get more advanced data services.

Explore the plugin features from this video, [Microsoft Security Copilot Demo](https://www.youtube.com/watch?v=zVU0LxYgluk).

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot works with an API key. You need to take the following steps before using the plugin.

1. Sign up for IPinfo and get your access token. If you do not have an IPinfo account yet, follow these steps:

    1. Go to the [IPinfo website](https://ipinfo.io/signup) and create your free account. To access IPinfo's premium data, see the API offerings on the [pricing page](https://ipinfo.io/pricing).
    2. After signing up, go to the account dashboard and scroll down to the token section.
    3. From there, copy your IPinfo access token.

    ![Image of IPinfo dashboard](media/ipinfo-plugin-access-token.png)
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
4. Next to **IPinfo**, select **Set up**.
5. In the **Value** field, paste your API Key, and then select **Save**.

## Sample IPinfo prompts

After the IPinfo plugin is configured, you can type "IPinfo" in your Security Copilot prompt bar, followed by an action. The following table lists example prompts to try.

| Capability | Description | Example prompts |
| --- | --- | --- |
| getInformationByIp | Returns information about the provided IP. Supports both IPv4 and IPv6 addresses. Returns all the IP metadata available on the IP address from IPinfo. The free tier provides IP location information. For ASN, company, privacy detection, and other IP metadata, you have to subscribe to a paid tier. | `Look up the IP address `8.8.8.8`using IPinfo.  Give me the IP insights on the IP address`8.8.8.8`using IPinfo.  Give me information on the IP`8.8.8.8`using IPinfo.` |
| getLocationByIp | Returns a location for the selected IP. | `Give me all available location insights for the IP address '8.8.8.8' utilizing IPinfo.` |
| getPrivacyInformationByIp | Returns privacy information about the selected IP, such as VPN, proxy, Tor, relay and hosting service/data center/bot. | `Is the IP address `171.239.211.111` a VPN or an anonymous IP address according to IPinfo?` |
| getCompany | Returns information of the organization that is operating an IP address such as name, organization type and their official domain. | `Using IPinfo, tell me about the company that operates the IP address 60.29.162.215.` |
| getAsn | Returns information about an ASN, such as the assigned prefixes, related domain, and more. | `Using IPinfo, provide me with insights into ASN 52210. List out the ranges they operate.` |
| getRanges | Our IP address ranges API returns a list of all of the IP addresses ranges assigned to or operated by a company, identified by the provided domain name. | `What are the IP ranges operated by vercel.com according to IPinfo?` |
| getDomains | Our Hosted Domains, or Reverse IP API returns a list of all of the domains hosted on the provided IP address. | `What domains are hosted on the IP address `208.80.154.224` according to IPinfo?` |
| getAbuse | IP to abuse contact information such as email address, postal/ZIP code, city, state, country/region, name, network, and phone number. | `Please provide me with the abuse contact for the IP address `2a15:1e89:8000::` using IPinfo.` |

## Troubleshoot the IPinfo plugin

### Errors occur

If you encounter errors, such as *Couldn't complete your request*, or *An unknown error occurred*. Make sure the plugin is turned on. This error may occur if the lookback period is too long, causing the query to attempt to retrieve an excessive amount of data. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts aren't invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use.

## Provide feedback

To provide feedback, contact [IPinfo](https://community.ipinfo.io/).
