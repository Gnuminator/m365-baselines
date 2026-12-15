---
source: https://learn.microsoft.com/microsoft-agent-365/admin/policy-template
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RxclFgr+jlnxWSfZ5LDH+ESzM4I="
last_modified: Fri, 04 Dec 2026 03:05:03 GMT
learn_updated_at: 2026-10-23T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/admin/policy-template
sha256: 3f303db00229370a84877d2f22609d5f9ec9ef7791486cb3118bd0aa5f194b52
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policy templates

Agent 365 policy templates provide a streamlined approach to governance and security management for agents in your organization. Templates bundle predefined policies and protections from Microsoft Entra, Purview, SharePoint Online, and Defender to ensure consistent security and compliance controls across all your agents.

This article covers how to create, update, and delete policy templates, and explains supported default and custom policies.

## What is a template?

An Agent 365 policy template is a collection of predefined governance and security policies that you apply to agents to enforce organizational standards. Use templates to:

- Standardize governance across all agents in your organization.
- Reduce manual configuration by applying multiple policies at one time.
- Ensure compliance with security and regulatory requirements.

## Template types

To enhance governance and security for agents, apply a template that includes predefined policies and protections.

### Default templates

Microsoft provides default templates that include essential security and compliance controls from:

- Microsoft Entra
- Microsoft Purview
- SharePoint Online
- Microsoft Defender

Your tenant has default policies for all agents. The platform automatically enables some policies, while others require more configuration based on your organization's setup and requirements.

| Policy name | Description |
| --- | --- |
| Purview audit enabled | Audit trails log all activities and provide clear observability. For more information, see [Use Microsoft Purview to manage data security & compliance for Microsoft Agent 365](https://go.microsoft.com/fwlink/?linkid=2356641). |
| Detect sensitive information (DSPM) in AI interaction | Data security controls safeguard against sensitive data leaks and oversharing. For more information, about Data Security Posture Management (DSPM), see [Learn about Data Security Posture Management for AI](https://go.microsoft.com/fwlink/?linkid=2356478). |
| Purview AI compliance assessment | Continuous monitoring evaluates agents for compliance gaps and identifies areas needing attention. For more information, see [Microsoft Purview Compliance Manager](https://go.microsoft.com/fwlink/?linkid=2356662). |
| Identity protection | Detect agent identity threats by flagging anomalous activities involving agents. For more information, see [ID Protection for agents](https://go.microsoft.com/fwlink/?linkid=2356479). |
| Network visibility | Enable network visibility to agents and external resources. For more information, see [Configure Secure Web and AI Gateway for Microsoft Copilot Studio agents](https://go.microsoft.com/fwlink/?linkid=2356663). |
| Lifecycle management for agents | Govern Microsoft Entra Agent IDs at scale with lifecycle policies. For more information, see [Governing Agent Identities](https://go.microsoft.com/fwlink/?linkid=2356642). |
| Agent access insights | Provides insights on agents accessing SharePoint and OneDrive sites. For more information, see [Microsoft Agent 365 integration with SharePoint Online and OneDrive](https://go.microsoft.com/fwlink/?linkid=2356480). |
| Restrict external sharing of sites and its content | Provides capability to restrict agents and Copilot from discovering specific sites and content. For more information, see [Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups](https://go.microsoft.com/fwlink/?linkid=2356643). |
| Access control for sites and OneDrive | For more information, see [Microsoft Agent 365 integration with SharePoint Online and OneDrive](https://go.microsoft.com/fwlink/?linkid=2356645). |
| Content permissions insights | For more information, see [Restrict discovery of SharePoint sites and content](https://go.microsoft.com/fwlink/?linkid=2356563). |
| AI real time protection and investigation | Detect and block suspicious agent activity during runtime. For more information, see [Detect, block, and investigate threats to AI agents using Microsoft Defender](https://go.microsoft.com/fwlink/?linkid=2357013). |
| Advanced hunting | Get alerts on agent activity and investigate suspicious events with advanced hunting capabilities. For more information, see [Advanced Hunting tables for AI agent investigation](https://go.microsoft.com/fwlink/?linkid=2356564). |

#### SharePoint Online prerequisites

To use the SharePoint Online capabilities, the following prerequisites must be met.

- After the policy is selected in the template, the admin must go to the SharePoint admin center to create the insights report or to apply the **Restrict Content** discovery setting.
- The global admin and SharePoint admin can log in to SharePoint admin center.
- The tenant must have a Microsoft 365 Copilot license.

### Custom templates

Use custom templates to extend governance beyond the default policies and meet your organization's specific requirements. Custom templates include policies from Microsoft Entra that you can apply on a case-by-case basis to address specific governance needs.

#### Custom template prerequisites

To create a template, ensure the following prerequisites are met:

- Create all policies in Entra. Otherwise, you can't select a policy when creating a template.
- Both the global admin and AI admin need the **Attribute Assignment Administrator** role for custom security attribute policies. If you're a global admin, you can consent to assign the role.
- The AI admin can create and apply access packages, but doesn't have enough privileges for conditional access and custom security attributes.

| Policy name | Description |
| --- | --- |
| Conditional access | Configure conditional access policies for agents to align with your organization's security requirements. For more information, see [Conditional Access for Agent ID](/en-us/entra/identity/conditional-access/agent-id?tabs=custom-security-attributes). |
| Access packages | Govern agents access rights through access packages. For more information, see [Allow users, service principals, and agent identities in your directory to request the access package](/en-us/entra/id-governance/entitlement-management-access-package-create#allow-users-service-principals-and-agent-identities-in-your-directory-to-request-the-access-package). |
| Custom security attribute | Assign custom security attributes to enforce fine-grained access control. For more information, see [What are custom security attributes in Microsoft Entra ID?](/en-us/entra/fundamentals/custom-security-attributes-overview). |

#### Conditional access

Create a conditional access policy for agents in Entra. This process involves the following key components:

- **Assignments**: Scope policies to specific agents.
- **Target resources**: Define which resources the policy applies to.
- **Conditions**: Set conditions such as sign-in risk.
- **Access controls**: Configure grant or block access controls.
- **Policy state**: Toggle policies **On**, **Off**, or **Report only**.

#### Create a policy

1. Go to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. In the navigation pane, select **Conditional Access**.
3. Select **+ Create new policy**, then enter a policy name.
4. Under **Assignments**, select the link to open other options.
5. Specify that this policy applies to **Agents**.
6. Select the **Select agents** option, and then select at least one individual agent identity.

    Important

    Selecting at least one agent identity is required to create the policy. Only policies with at least one agent ID are visible in Microsoft 365 admin center when creating a template.
7. Complete the remaining policy configuration as needed, then create and save the policy.

    To learn more, see [Conditional Access for Agent ID](/en-us/entra/identity/conditional-access/agent-id?tabs=custom-security-attributes).

    Note

    If the policy is scoped to all agent identities, it's automatically selected in the Microsoft 365 admin center experience and can't be overridden.

#### Access packages

Access packages allow you to govern agent access rights by bundling resources, roles, and policies into a single package. Use access packages to manage and automate access for agents. Learn more about how to create access package in [Allow users, service principals, and agent identities in your directory to request the access package](/en-us/entra/id-governance/entitlement-management-access-package-create#allow-users-service-principals-and-agent-identities-in-your-directory-to-request-the-access-package).

#### Custom security attributes

Custom security attributes allow you to assign organization-specific metadata to agent identities, enabling fine-grained access control and policy enforcement based on custom attribute values. Learn more about custom security attributes in [What are custom security attributes in Microsoft Entra ID?](/en-us/entra/fundamentals/custom-security-attributes-overview).

Important

Entra policy requires an agent to authenticate by using its Entra identity when accessing resources. If the agent doesn't use Entra-based authentication, you can assign this policy, but it might not be enforced during runtime. Work with your agent developer to verify that Entra-based authentication is enabled before relying on these policies for compliance.

## Add a new template

To add a new template, follow these steps:

1. Open the [Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home#/homepage) in your browser.
2. In the navigation pane, expand **Agents**.
3. Select **Settings** &gt; **Templates** &gt; **Add a New Template**.
4. Enter details about the template:

    1. Enter the template name.
    2. Enter a description for the template.
    3. Indicate if this template applies to agents with their own access.
5. Select **Next** and then choose any custom policies you want to add to the template.
6. Review and finish adding the template.

    Note

    - Microsoft's built-in, default policies appear locked and can't be edited. Add custom policies, as needed, to meet your organization's requirements.
    - When you add a new template, it appears as locked and you can't create a new template. The tenant must have an Agent 365 license for applying Entra custom policies.
    - Scenarios for AI templates are in preview and available only for Frontier tenants. Custom policies aren't yet supported.
7. Select **Save template**.

When you activate an agent, a dropdown menu displays both your custom templates and Microsoft's default templates. To apply its policies to the agent, select the desired template from the list.

## Edit a template

To edit a template, follow these steps:

1. Open the [Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home#/homepage) in your browser.
2. In the navigation pane, expand **Agents**.
3. Go to **Settings** &gt; **Templates** and select a template.
4. Select the policy to update.
5. Save your changes.

Note

The updated template applies to all new activations. The changes don't affect agents that are already approved.

## Delete a template

To delete a template, follow these steps:

1. Open the [Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home#/homepage) in your browser.
2. In the navigation pane, expand **Agents**.
3. Go to **Settings** &gt; **Templates** and select a template.
4. Select a policy to delete.
5. Select **Delete**.

## Select a template

As an administrator, choose a default template or custom template to apply based on the agent type. Two default templates are available:

- Default policy template for all agents except AI teammates.
- Default policy template for AI teammates in Frontier.

    Note

    AI teammates are in preview and available only for [Frontier tenants](/en-us/microsoft-agent-365/frontier).

When you activate an agent, a dropdown menu displays both Microsoft default templates and custom templates. Select the desired template to apply its policies to the agent. For more information, see [Policy templates](agent-settings#policy-templates).

## Frequently asked questions (FAQ)

### Can I apply the policy to already approved agents?

Agent 365 policy templates support only new agent activation. You can't apply the policy to approved agents.
