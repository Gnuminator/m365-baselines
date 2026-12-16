---
source: https://learn.microsoft.com/copilot/security/plugin-urlscan
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "pDpJbhu/w50ise6ximvPcFZZzGg="
last_modified: Fri, 04 Dec 2026 08:24:37 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-urlscan
sha256: 5f8a8e4fa0285d208ae2ee5aa7513f83035342c999db2693dc5f7ca3256ab177
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UrlScan and Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

UrlScan.io is a free online service and tool that allows users to scan and analyze URLs (Uniform Resource Locators) or website links to determine potential security threats and risks associated with those URLs. It helps users assess the safety and trustworthiness of a website or a specific web page.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot works with an API key. You'll need to take the following steps before using the plugin.

1. Get your URL Scan API key. If you don't have one yet, follow these steps:

    1. Go to the [urlscan.io website](https://urlscan.io/) and create your account. Then sign in.
    2. Go to your profile page, and then select **+ Create API key**.
    3. Return to your profile page, and copy your API Key.
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
4. Next to **UrlScan**, select **Set up**.
5. In the **Value** field, paste your API Key, and then select **Save**.

## Sample UrlScan prompts

After the UrlScan plugin is configured, you can use it by taking one of the following steps:

- Access the capability directly by typing `UrlScan` in the prompt bar; or
- Prompt Security Copilot to use the UrlScan API on a website

The following table summarizes how this capability works.

| Capability | Example prompts | What it does |
| --- | --- | --- |
| `UrlScan` Required Input: URL | - `Can you scan https://www.microsoft.com/en-us/ for threats.` - `Use Url scan to check if https://www.microsoft.com/en-us/ is malicious` | Scans a URL for potential security threats and risks. |

## Troubleshoot the UrlScan plugin

### Errors occur

If you counter errors, such as *Couldn't complete your request*, or *An unknown error occurred*, make sure the plugin is turned on. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts are not invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use.

## Provide feedback

To provide feedback, contact [UrlScan](https://urlscan.io/).
