---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VenN2ET10ITtad6Ae/jN/Djm/74="
last_modified: Fri, 04 Dec 2026 04:27:30 GMT
learn_updated_at: 2026-10-16T14:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-federated-connectors
sha256: 1e0d3f919614c0bcc9f6de6a4f2ad5fd9045125cee4c427100e7338bf0e0cb9f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage federated connector availability - Microsoft 365 Copilot connectors

Federated connectors for Microsoft 365 Copilot enable users to access information from external data sources directly within their Copilot experience. Microsoft provides default federated connectors that use the Model Context Protocol (MCP) to integrate with popular services and tools. While these connectors enhance Copilot's capabilities by extending its knowledge base, organizations might need to control their availability for security, compliance, or governance reasons.

As an administrator, you manage federated connector availability in the Microsoft 365 admin center. Use Agent and plugin access to allow or block connectors in bulk by publisher type, User access to set which users can use connectors, and connector-level settings to enable, disable, or stage individual connectors.

## Manage federated connector availability for your organization

Agent and plugin access lets you:

- Turn off all connectors of a publisher type (Microsoft, your organization, or external publishers) in a single step.
- Apply that choice automatically to future connectors of that type.
- Selectively turn on specific connectors while the bulk setting stays off.
- Re-select the option to restore default behavior.

## Prerequisites

To manage federated connectors, you need one of the following administrator roles:

- **Global Administrator**
- **Search Administrator**

## Control connector availability with Agent and plugin access

Agent and plugin access controls which types of agents and plugins, including connectors and MCP servers, are available in your organization.

1. In the Microsoft 365 admin center, go to **Agents** &gt; **Settings** &gt; **Agent and plugin access**.
2. Clear the publisher types you want to block:
    - **Allow agents and plugins built by Microsoft**
    - **Allow agents and plugins built by your organization** (custom connectors)
    - **Allow agents and plugins built by external publishers** (partner connectors)
3. Select **Save**.

When you clear an option, existing connectors of that type remain visible to admins in **Copilot connectors** &gt; **Your connections**, but their staged rollout is set to **No users**. Connectors of that type released later aren't available to users. To make a specific connector available, open it in **Your connections** and set its staged rollout to the users or groups you want.

## Limit who can use connectors with User access

**User access** in **Agents** &gt; **Settings** applies to all agents and plugins, including federated connectors delivered as Microsoft 365 app packages.

| Option | Effect on connectors |
| --- | --- |
| **All users** (default) | Connector-level staging decides who gets each connector. New connectors are available to all users. |
| **Specific users or groups** | Only these users can use any connector. Connector staging can narrow but not widen this population. |
| **No users** | No user can use connectors, regardless of connector-level settings. |

**User access** doesn't turn connectors on or off; it sets the maximum population. A connector whose details pane shows **Everyone** is still unavailable to users excluded by **User access**.

## How settings combine

| Control | Location | What it does for connectors |
| --- | --- | --- |
| **Agent and plugin access** | **Agents** &gt; **Settings** &gt; **Agent and plugin access** | Allows or blocks connectors in bulk by publisher type, including future connectors. Clearing a type sets that type's connectors' staged rollout to **No users**. |
| **User access** | **Agents** &gt; **Settings** &gt; **User access** | Tenant-wide ceiling on who can use any agent or plugin, including MOS connector packages. Options: **All users** (default), **Specific users or groups**, **No users**. |
| **Enable / Disable** | **Copilot** &gt; **Connectors** &gt; **Your connections** | Turns an individual connector on or pauses it without removing configuration. |
| **Staged rollout** | **Copilot** &gt; **Connectors** &gt; **Your connections** &gt; **Staged rollout** | Which users or groups get an individual connector, within the **User access** population. |
| **Tools block / unblock** | **Agents** &gt; **Tools** | Tool-level and connector-level blocking. |
| **Delete** | **Copilot** &gt; **Connectors** &gt; **Your connections** | Permanently removes a custom connector and its configuration. |

A setting you make on an individual connector takes precedence over the bulk **Agent and plugin access** setting. **User access** always applies.

## Verify the changes

Changes can take up to 10 minutes to take effect across Microsoft 365 experiences. Refresh the Microsoft 365 admin center to see updated connector states, including staged rollout. To confirm what users get, check **Agents** &gt; **Settings** &gt; **Agent and plugin access**, **Agents** &gt; **Settings** &gt; **User access**, and the connector's **Staged rollout** in **Your connections**, then sign in as a test user and check **Settings** &gt; **Sources** in Copilot Chat.
