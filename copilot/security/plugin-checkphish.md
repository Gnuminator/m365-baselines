---
source: https://learn.microsoft.com/copilot/security/plugin-checkphish
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0+Z/RoWD3nF2JH0ogpUhZxDA0V0="
last_modified: Fri, 04 Dec 2026 08:24:32 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-checkphish
sha256: 4a162796a2d8d37b068c7f29f67e5fd91d1709624d9bbc2093fe759899770893
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# CheckPhish and Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This plugin allows users to utilize the CheckPhish AI to analyze URLs for potential phishing threats, tech support scams, cryptojacking, and other security risks. Utilizing CheckPhish's advanced machine learning models, this plugin provides detailed insights including:

1. The likelihood of a URL being malicious
2. Classification of the threat type
3. Timestamps for when the URL was last scanned
4. Detailed threat analysis
5. Historical data on URLs to track behavior over time

For more information, see [CheckPhish](https://checkphish.bolster.ai/).

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot works with an API key. You need to take the following steps before using the plugin.

1. Get your CheckPhish API key. If you don't have one yet, follow these steps:

    1. Registering on the CheckPhish platform.
    2. Find your API key in your user profile.
    3. Copy the API key.
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
4. Next to **CheckPhish**, select **Set up**.
5. In the **Value** field, paste your API Key, and then select **Save**.

## Sample CheckPhish prompts

After the CheckPhish plugin is configured, you can use the following capabilities with Security Copilot. The following table lists example prompts to try.

| Capability | Example prompts |
| --- | --- |
| URL Scan - Analyze a URL for potential threats  Required input: - URL | - `Ask CheckPhish to check [URL]` - `What does CheckPhish say about [URL]?` |

## Troubleshoot the CheckPhish plugin

### Errors occur

If you encounter errors, such as *Couldn't complete your request*, or *An unknown error occurred*. Make sure the plugin is turned on. This error may occur if the lookback period is too long, causing the query to attempt to retrieve an excessive amount of data. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts aren't invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use.

## Provide feedback

To provide feedback, contact [CheckPhish](https://checkphish.bolster.ai/).
