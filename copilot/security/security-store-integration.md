---
source: https://learn.microsoft.com/copilot/security/security-store-integration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5CGL77RNqhEFxUq8hFvX6GvppQ4="
last_modified: Fri, 04 Dec 2026 08:24:38 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/security-store-integration
sha256: 946723b34178c504ee5d657a9166c22642b8d4ea48ecdcc5f442d0a1f6a9193f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Security Store in Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

[Security Store](/en-us/security/store/what-is-security-store) is Microsoft Security’s new security-optimized storefront that enables organizations to find, try, buy, and deploy Microsoft and partner-built security solutions and agents. These solutions and agent integrate directly with Microsoft Security products such as Microsoft Defender, Microsoft Sentinel, Microsoft Entra, Purview, Intune and Security Copilot, offering a unified experience that simplifies procurement and accelerates time to value.

For more information, see [Security Store documentation](/en-us/security/store/what-is-security-store).

Security Store is integrated into the standalone experience of Microsoft Security Copilot, offering users a streamlined way to discover and acquire security agents directly within the portal.

Analysts and other security stakeholders can explore available agents both Microsoft and non-Microsoft, without leaving the Security Copilot portal. After you find an agent you'd like to use, you can proceed to the Security Store to purchase or subscribe to the agent or solution that you want to deploy. Security Store is where you manage billing as well.

After getting the agent or solution, you can then configure and operate the agents within Microsoft Security Copilot, maintaining a clear separation between purchasing and operational management.

## Discover and get agents

1. Sign in to Security Copilot (https://securitycopilot.microsoft.com) and go to the **Home menu** &gt; **Security Store**.

    ![Image of Security Store in the menu](media/menu-security-store.png)
2. Search for an agent and refine your results by using filters such as publisher, product, or pricing. Agents can also be viewed in a list format.

    ![Image of Security Store](media/view-security-store.png)
3. Select the agent you'd like to use and then select **Get agent**.

    For Microsoft agents, you'll be routed to the **Active agents** page.

    For Non-Microsoft agents, you'll be routed to Security Store where you can purchase or subscribe to agents. For more information, see Get Agents in Security Store.

    Important

    Purchases and subscriptions done in Security Store are handled separately from the Security Copilot platform. Removing an agent from Security Copilot doesn't end a subscription, you'll need to manage the billing in Security Store.  Using agents within Security Copilot incurs Security Compute Units (SCUs), which are billed independently from any subscription fees.

After getting an agent and setting it up, you'll see the agent in the **Active agents** section.

If the agent has a dependent plugin, the plugin is enable for the agent to use (but not configured). To configure the plugin, go to **Manage sources** &gt; find the plugin &gt; configure the plugin. After completing the configuration steps, you can then use the agent successfully.

If the agent doesn't rely on a dependent plugin, you can configure it using the standard setup process.

Tip

If you're a developer and want to create agents and publish to Security Store, see [Custom agent overview](/en-us/copilot/security/developer/custom-agent-overview).
