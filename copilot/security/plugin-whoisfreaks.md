---
source: https://learn.microsoft.com/copilot/security/plugin-whoisfreaks
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nRHVjjJ/ckxxKmjYL+K532nZqO0="
last_modified: Fri, 04 Dec 2026 08:24:37 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-whoisfreaks
sha256: 7ea32b0bb26cdea33d4ce015c8b633ad69c8a998312cf2ded82a14fe6f07096f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Whoisfreaks and Microsoft Security Copilot

Whoisfreaks helps elevate your cyber-security strategy with domain and IP intelligence services. Designed for analysts, researchers, and brand owners. Our platform provides unparalleled insights and monitoring capabilities to protect your digital assets. Stay ahead of threats, ensure brand integrity, and make informed decisions with real-time data you can trust. Our platform seamlessly integrates with existing systems, enhancing workflow efficiency and effectiveness.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Prerequisites

- The plugin requires the use of an API key that can be obtained from the Whoisfreaks [portal](https://whoisfreaks.com/signup.html)
- Once logged into the Whoisfreaks portal, obtain and safely copy your API key.

## Know before you begin

You'll need to take the following steps before using the plugin.

1. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
2. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
3. Select **Settings** to configure your **Whoisfreaks** plugin.
4. Select **Save** and begin prompting in Security Copilot.

## Sample Whoisfreaks prompts

After the Whoisfreaks plugin is configured, you can try one or more of the capabilities listed in the following table:

| Capability | Example prompts |
| --- | --- |
| Get Whoisfreaks Live, historical, and reverse WHOIS data | `Give me ownership details of ipgeolocation.io using whoisfreaks.` `Which domains are acquired by <Name>?` |
| Get Whoisfreaks Live, historical and reverse DNS information | `give me historical DNS data for  <domain name>` |
| Get Whoisfreaks Live SSL Certificates Info for a specific domain | `When does whoisfreaks.com' SSL certificate expire?` |
| Get Whoisfreaks IP WHOIS info | `Give me WHOIS details of 8.8.8.8` |
| Get Whoisfreaks ASN WHOIS info | `'AS13335' AS number belongs to which organization?` |
| Get Whoisfreaks Domain Availability | `Is 'whoisfreaks.pk' a registered domain or not?` |

## Troubleshoot the Whoisfreaks plugin

### Errors occur

If you get errors, such as *Couldn't complete your request*, or *An unknown error occurred*, make sure the plugin is turned on. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts aren't invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use. For example, if you're using multiple sources that provide information like Whoisfreaks, there might be conflicts.

## Provide feedback

To provide feedback, contact [Whoisfreaks](https://whoisfreaks.com).
