---
source: https://learn.microsoft.com/copilot/security/plugin-valence
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "q1807tZ70mVuz1WPT8AtAG1mOvQ="
last_modified: Fri, 04 Dec 2026 08:24:37 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-valence
sha256: e06b308ace2fd5dd2cd0e58f7ff600f969f979deab9b0f806c6dbaab59db0f5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Valence Security and Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Valence combines SaaS security posture management (SSPM) and advanced remediation with business user collaboration to find and fix Software as a Service (SaaS) security risks. The Valence SaaS Security Platform provides visibility and remediation capabilities for business-critical SaaS applications. You can use the Valence Security plugin with Microsoft Security Copilot to:

- Investigate user activity across multiple SaaS platforms; and
- Create reports to understand a specific user's SaaS security posture

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot requires a Valence Security subscription and an API Key. You'll need to take the following steps before using the plugin.

1. Get your API key. If you don't have one, follow these steps:

    1. Go to the [Valence Security web site](https://www.valencesecurity.com) and sign in.
    2. Go to [API Keys Settings](https://app.valencesecurity.com/settings/apikeys) and generate your API key.
    3. Copy your API key.
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
4. Next to **Valence Security**, select **Set up**.
5. In the **Value** field, paste your API Key, and then select **Save**.

## Sample Valence Security prompts

After the Valence Security plugin is configured, you can use it to investigate or report on user activities across SaaS platforms. The following table provides some example prompts you can try in your Security Copilot prompt bar:

| Capability | Example prompts |
| --- | --- |
| Investigate user activities across SaaS platforms | `"Which high privileged actions did <USER> take over the past day?"` `"Show me recent alerts for <USER>"` |
| Create a report about user activities in SaaS platforms | `"Summarize <USER> security SaaS posture"` |

## Troubleshoot the Valence Security plugin

### Errors occur

If you encounter errors, such as *Couldn't complete your request*, or *An unknown error occurred*, make sure the plugin is turned on. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts are not invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use.

## Provide feedback

To provide feedback, contact [Valence Security](https://www.valencesecurity.com).
