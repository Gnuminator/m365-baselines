---
source: https://learn.microsoft.com/copilot/security/plugin-netskope
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bAAC4rcSpr9GSfC45ckEkulCBaM="
last_modified: Fri, 04 Dec 2026 08:24:34 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-netskope
sha256: dd17aae08e50890add5fb3c4bf2f497f274086e3e07b05e176706831981f8833
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Netskope and Microsoft Security Copilot

Netskope One is a cloud-native platform that offers converged security and networking services to enable your Secure Access Services Edge (SASE) and Zero Trust transformation. In addition to using the built-in Netskope plugin with Microsoft Security Copilot, you can incorporate other Netskope custom plugins. This article describes how to set up and use the built-in plugin for Security Copilot.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot requires an API token. You'll need to take the following steps before using the plugin.

1. Get your Netskope API token. If you don't have one, follow the steps in [Netskope's REST API v2 Overview](https://docs.netskope.com/en/netskope-help/admin-console/rest-api/rest-api-v2-overview-312207/).
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
4. Next to **Netskope Reporting for Threat and Data Protection**, select **Set up**.
5. In the **Value** field, paste Netskope API token.
6. Select **Save**.

## Sample Netskope Reporting prompts

After the Netskope Reporting plugin is set up, you can use the following six capabilities with Security Copilot:

- `Get_audit_events`
- `Get_data_alert`
- `Get_data_application`
- `Get_data_infrastructure`
- `Get_data_network`
- `Get_data_page`

The following table provides examples of prompts to try:

| Capability | Example prompt |
| --- | --- |
| Retrieve a list of application events for a specific time frame and domain | `show me Netskope DLP Alerts from 1724996122 and 1724997122` |
| Retrieve a list of security assessment alerts for a specific app | `show me Netskope application events from 1724996122 and 1724997122 for user example@hotmail.com` |
| Retrieve a list of page events for a specific user | `show me Netskope page events for the last 15 minutes from user <IP>` |
| Retrieve a list of page events for a specific user, domain, and traffic type | `show me Netskope page events that occurred in the last 15 minutes from user <IP address> to domain <domain> that is user generated with the traffic type being web` |
| Retrieve a list of alerts for the last 90 minutes that aren't yet acknowledged | `show me Netskope alerts for the last 90 minutes and only show alerts that are not hacked` |

## Troubleshoot the Netskope plugin

### Errors occur

If you encounter errors, such as *Couldn't complete your request*, or *An unknown error occurred* | Make sure the plugin is turned on. If the issue persists, sign out of Security Copilot, and then sign back in.

### Prompts aren't invoking the correct capabilities

If prompts aren't invoking the correct capabilities, or prompts are invoking some other capability set, you might have custom plugins or other plugins that have similar functionality as the capability set you want to use.

### Timestamp Support

To filter data to a specific time frame, this plugin requires timestamps in Epoch/UNIX format. To retrieve the relevant time frame in the correct format, use a service such as https://epochconverter.com or https://unixtime.org.

## Provide feedback

To provide feedback, contact [Netskope](https://www.netskope.com/).
