---
source: https://learn.microsoft.com/copilot/security/plugin-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nhk5YI51YLM5z7NllIt686KJDHg="
last_modified: Fri, 04 Dec 2026 08:24:35 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-overview
sha256: dabce20c2221c84f9c448307033f40691bec9428c524514c486058a5c24f2f67
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Plugins overview for Microsoft Security Copilot

A plugin is a collection of related tools that users can enable in Security Copilot when relevant to creating new prompting, promptbook, or agentic capabilities. A tool (also referred to as a skill) is a resource accessed outside of the agent instructions and LLM that a Security Copilot agent can invoke to help complete its outcome.

For agents, plugins extend what an agent can do by giving it access to resources outside of an agent and LLM. An example is a plugin that uses an API to connect to an external service such as reputation lookup, where underlying tool definitions for the plugin could return a reputation score, related malware, threat intelligence, etc.

Security Copilot comes with many default plugins and supports several non-Microsoft plugins. You can also extend Security Copilot's capabilities by adding or creating your own plugin. The Security Copilot platform enables developers and users to write plugins that can be invoked to perform specialized tasks.

Note

Products that integrate with Security Copilot as plugins need to be purchased separately.

For more information on how to develop plugins that use the OpenAI schema, see [Plugins for Microsoft Copilot documentation](custom-plugins).

## Preinstalled plugins

Get familiar with the plugins Security Copilot can use to source information or take action when it's responding to your prompts. Depending on which services your organization uses, any of the plugins in the following lists might be available to you.

To find out which plugins Security Copilot can use when you interact with it, select the plugin button. Check for plugins that are toggled on in the list that opens. Security Copilot automatically uses the available plugins without any extra setup from you.

### Microsoft plugins

Security Copilot uses the on-behalf-of authentication flow to provide access to other Microsoft services that your organization already has access to. For more information, see [Understand authentication](authentication).

For the full list of built-in plugins, see Microsoft plugins.

### Non-Microsoft plugins

For more information on non-Microsoft plugins, see [Other plugins](plugin-other).

### Websites

- Public web

## Custom plugins

You can create new plugins to extend what Copilot can do by following the steps in [Create new plugins](custom-plugins).

To add and manage your custom plugins to Security Copilot, follow the steps in [Manage custom plugins](manage-plugins#manage-custom-plugins).
