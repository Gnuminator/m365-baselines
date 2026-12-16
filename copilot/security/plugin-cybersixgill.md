---
source: https://learn.microsoft.com/copilot/security/plugin-cybersixgill
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4d6a42vFinbPNP0Vu9Oz5j+9Q1U="
last_modified: Fri, 04 Dec 2026 08:24:33 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-cybersixgill
sha256: 2a4e577c68cf455b2db34cf1f4789856bd4272ccaf674b39f4b199ee0d6784c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cybersixgill and Microsoft Security Copilot

Cybersixgill offers real-time threat intelligence solutions to help security teams detect and respond to imminent threats from the clear, deep, and dark web.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft doesn't provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Prerequisites

- The plugin requires the use of an API key that can be obtained from Cybersixgill [developer portal](https://developer.cybersixgill.com/).
- Once logged into the developer portal, obtain and safely copy your API client ID and secret.

Note

If you aren't a Cybersixgill customer, send email to cfs@cybersixgill.com to get your three-month free trial.

## Know before you begin

You need to take the following steps to use the plugin.

1. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
2. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
3. Select **Settings** to configure your **Cybersixgill** plugin.
4. Select **Save** and begin prompting in Security Copilot.

## Sample Cybersixgill prompts

After the Cybersixgill plugin is configured, you can try one or more of the capabilities listed in the following table:

| Capability | Example prompts |
| --- | --- |
| Check if my organizational credentials were compromised in the dark web | - `According to Cybersixgill, tell me if credentials   of my organization were compromised in the dark web in the last month` - `According to Cybersixgill, tell me if the   following xxx@xxx.com   credentials were exposed in the dark web in the last month` |
| Search about recent breach/ransomware events | - `According to Cybersixgill, Tell me about the last   10 breach events from forum_breach related to the UK. Summarize it in a table   and provide victim name with sector` `Tell me about ransomware attacks in the last 90   days targeting the healthcare sector using Cybersixgill database` |
| Get details about specific CVE | - `According to Cybersixgill, tell me if for   CVE-2023-34362 there is POC, metasploit and known to be exploited in the wild   with any associated APTs. include references` |
| Get comprehensive profiles of APTs, Actors, and related Malware and IOCs | - `According to Cybersixgill, tell me about related   malware and IOCs for APT39` - `According to Cybersixgill, tell me about associated APTs with Raccoon Stealer?` - `According to Cybersixgill, I'm a CTI analyst at a   european MSSP. A customer of mine is worried about the APT MuddyWater. Tell   me about it` - `According to Cybersixgill, tell me to which apt  cve-2023-36884 is connected to` |
| Lookup on specific IOCs or IPs | - `According to Cybersixgill, tell me about the following IP [IP]` - `According to Cybersixgill, give me IOCs for racoon stealer` |

## Troubleshoot the Cybersixgill plugin

### Errors occur

If you get errors, such as *Couldn't complete your request*, or *An unknown error occurred*, make sure the plugin is turned on. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts aren't invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use. For example, if you're using multiple sources that provide information like Cybersixgill, there might be conflicts. Try using the product name `Cybersixgill` in your prompts.

## Provide feedback

To provide feedback, contact [Cybersixgill](https://cybersixgill.com/).
