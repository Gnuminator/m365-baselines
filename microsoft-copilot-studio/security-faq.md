---
source: https://learn.microsoft.com/microsoft-copilot-studio/security-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pTYbYtEe9EEZQAtZItxZx2FweaE="
last_modified: Fri, 04 Dec 2026 04:10:59 GMT
learn_updated_at: 2026-12-02T19:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-faq
sha256: e3278e208386a161f690002d9ba5ce9a1c3dcf24cc1f96d49c276be3e6d25686
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security FAQs for Copilot Studio - Microsoft Copilot Studio

These frequently asked questions (FAQs) are focused on security to help you get answers to accelerate your adoption and use of Copilot Studio in your organization.

## Copilot Studio creates a single-tenant Microsoft Entra ID app registration on new agent creation. Existing agents continue to have multitenant Microsoft Entra ID app registration. Does a multitenant Microsoft Entra ID app registration for existing agents pose any security risk?

No, multitenant Microsoft Entra ID app registration doesn't pose any security risk.

Copilot Studio creates one app registration per custom agent to identify it and enable secure communication with the channels and skills it might use. This app registration doesn't access or expose any customer data, resources, or any agent information. Copilot Studio stores and manages the app registration securely and compliantly.

The app registration is for validating and securing calls from Copilot Studio to our Azure Bot Service resource. Copilot Studio creates and manages the registration for the customer application. This functionality exists in [Bot Framework and Azure Bot Service](/en-us/azure/bot-service/abs-quickstart?tabs=multitenant) since 2016.

Any new agents created have single-tenant Microsoft Entra ID app registration. We're investigating moving existing agents to a single-tenant Microsoft Entra ID app registration in the future.

## Microsoft Power Platform has a rich ecosystem of connectors based on Microsoft Entra ID that allow authorized Microsoft Entra ID users to build compelling apps and flows establishing connections to the business data available through these data stores. Tenant isolation makes it easy for administrators to ensure that these connectors can be harnessed in a safe and secure way within the tenant, while minimizing the risk of data exfiltration outside the tenant. Does Copilot studio support tenant isolation?

Yes, Copilot Studio supports tenant isolation.

The default configuration in Power Platform with tenant isolation *Off* is to allow cross-tenant connections to be established seamlessly, if the user from tenant A establishing the connection to tenant B presents appropriate Microsoft Entra ID credentials.

If admins want to allow only a select set of tenants to establish connections to or from their tenant, they can turn tenant isolation *On*.

Learn more in [Cross-tenant inbound and outbound restrictions](/en-us/power-platform/admin/cross-tenant-restrictions).

## Copilot Studio creates service principal and certificates in the customer's Microsoft Entra ID tenant every time a custom agent is created. What is the purpose of the service principal and certificates, and how are they governed?

To let custom agents communicate with your data sources and services, Copilot Studio creates an application in your Microsoft Entra ID tenant, along with an associated service principal.

A service principal is an identity that represents an application and allows it to access resources in your tenant. For security and compliance reasons, Copilot Studio uses federated identity.

## Can I disable Microsoft Copilot Studio agent creation in my organization?

You can't disable agent creation. Our guidance is to use data policies to disable anyone from chatting with that agent. Learn more in [Configure data policies for agents](admin-data-loss-prevention).

## I'm a Responsible AI Champion or Compliance Lead in my organization. Where can I find information on agent security and privacy related to data used by agents, data used by underlying models in agents, data protection practices, and moderation of content before a response is generated from Copilot?

Microsoft runs on trust. We're committed to security, privacy, and compliance in everything we do, and our approach to AI is no different.

Learn more about how we're protecting your data using industry-leading compliance, security, and privacy practices in [FAQ for Copilot data security and privacy for Dynamics 365 and Power Platform](/en-us/power-platform/faqs-copilot-data-security-privacy#copilot-in-dynamics-365-apps-and-power-platform).

## What auditing capabilities does Copilot Studio offer out of the box? How do I request other capabilities if needed?

As an administrator, you can use the built-in auditing capabilities of Copilot Studio to secure and govern your environments. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com/) and use filters to identify specific [audited events and activities](/en-us/purview/audit-copilot).

You will be able to find answers to questions such as:

- Who built a custom agent?
- Are there any co-owners?
- Are public endpoints for generative answers available?
- Who configured or changed an agent?

## How can I control generative AI capabilities in Copilot Studio?

Copilot Studio provides granular and tenant-level governance controls for custom agents in your organization. With it you can selectively allow access to generative AI capabilities in Copilot Studio to makers across environments. Use the Power Platform admin center to:

- [Make publishing of custom agents available or unavailable](security-and-governance) at the tenant level.
- [Control whether custom agents can use public URLs as knowledge sources](/en-us/power-platform/admin/geographical-availability-copilot#turn-on-copilots-and-generative-ai-features-1) at the environment level.
- [Allow data movement across geographic locations for generative AI features](manage-data-movement-outside-us) at the environment level.

## How do I enforce access to knowledge sources across my environments?

As an environment administrator for Power Platform in your organization, you need to control which knowledge sources are available to makers when they build custom agents. For example, you want makers in your default environment to only upload files or use specific sites as knowledge sources when building custom agents.

Copilot Studio offers granular control to enable or disable specific knowledge sources using data policies in Power Platform admin center. You can configure data policies to control usage of SharePoint, public websites, or documents as knowledge sources. You can then apply these policies at the environment level or tenant level.

## Does Copilot Studio offer data at rest encryption?

Yes. Copilot Studio encrypts customer data at rest and in transit.

Copilot Studio lets you turn on [customer-managed keys (CMK)](admin-customer-managed-keys) to use your own encryption key instead of a Microsoft-managed key for supported data. CMK only supports encryption for data at rest. Learn more about setting up and managing customer-managed keys in [Configure customer-managed encryption keys](admin-customer-managed-keys) and [Manage your customer-managed encryption key](/en-us/power-platform/admin/customer-managed-key).

## How does Copilot Studio ensure responses from confidential sites aren't visible to people who aren't allowed to see such information?

You can configure custom agents to access multiple internal sites, some of which contain confidential information that only certain authenticated users can access.

Copilot Studio is secure by default. The system tailors its responses based on who is speaking to it, and the permissions they have. Copilot Studio supports sensitivity labels to prevent oversharing. It also supports data loss prevention endpoint filtering for SharePoint knowledge sources.
