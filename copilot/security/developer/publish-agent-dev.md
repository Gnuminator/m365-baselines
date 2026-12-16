---
source: https://learn.microsoft.com/copilot/security/developer/publish-agent-dev
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rbHhS/u638p00WxhR6SAs9gipDs="
last_modified: Sat, 05 Dec 2026 09:13:04 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/publish-agent-dev
sha256: cd2aea6b365f88c24fac382fcdece07a1bb16fccd7bcfca900d813539c0f431c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Publish an Agent

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This article explains how to publish a custom agent to Microsoft Security Copilot or to Security Store for partners.

After a successful build of the Security Copilot agent artifacts into a manifest file, you can choose to publish your agent to your own Security Copilot tenant.

You also have the option to publish to Security Store if you want to distribute and sell your agent to customers. For more information, see [Security Store](https://securitystore.microsoft.com/partners).

During publishing, validations are run automatically. If all validations pass, the agent instance is published to the Agents page.

A Copilot owner or a Contributor can install and manage agents from the Agents view. After the agent is configured with its security context and identity, an Analyst can access and run the agent.

## Steps to publish the agent

Developers can publish the agent in user or workspace scope to Security Copilot. This means a specific user or users within a workspace can access the agent.

1. Select **Publish** to publish the agent.
2. On Publish, the agent name, trigger schedule, and Required plugins is displayed.

    - Scope:
        - **Myself only**: After publish, the agent is visible only to the publisher.
        - **For everyone in workspace**: The agent is visible to all in the workspace.
3. Confirm on **Publish**.
4. If successful, you must get an **Agent published** message. The agent is published to the **Agents** library in Security Copilot.
5. Select **Go to test** to test your agent.

    [![Select the scope to publish the agent in Security Copilot](../media/publish-agent.png)](../media/publish-agent.png#lightbox)

## Publish to Security Store

Developers can also publish their agent to the Microsoft Security Store, a storefront designed for security professionals to discover, buy, and deploy security SaaS solutions and AI agents from our ecosystem partners.

Use the following guidance to learn about publishing agents to Security Store: [Publish a Microsoft Security Copilot agent or Microsoft Sentinel Data Lake Notebook Job in Security Store](/en-us/security/store/publish-a-security-copilot-agent-or-analytics-solution-in-security-store).

Security SaaS solutions and agents on Security Store integrate with Microsoft Security products, including Sentinel platform, to enhance end-to-end protection. For security partners, Security Store opens a powerful new channel to reach customers, monetize differentiated solutions, and grow with Microsoft.

We will showcase select solutions across relevant Microsoft Security experiences, starting with Security Copilot, so your offerings appear in the right context for the right audience.

You can monetize both SaaS solutions and AI agents through built-in commerce capabilities, while tapping into Microsoft’s go-to-market incentives.

For more information, see [Security Store](https://securitystore.microsoft.com/).
