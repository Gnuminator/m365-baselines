---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-admin-guide
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ajmusu28E3eYEjy+4ap3FK2CjxY="
last_modified: Fri, 04 Dec 2026 04:21:39 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-admin-guide
sha256: 197e98d9446ec39bf75a5f515f3f8e2d52dfa6bb3115e92188da8dd1062b70e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Frontier Tuning in your organization

Use this article to enable Frontier Tuning, control access to tuning environments (also known as reinforcement learning environments, or RLEs), and govern published agents and skills.

## Tuning environment contributors and users

| Role | Access and responsibility |
| --- | --- |
| Tuning environment owner | Accountable for the tuning environment's purpose, audiences, data sources, published assets, lifecycle, and business value. |
| Contributor | Write access. Can edit the tuning environment, configure skills, evaluation criteria, samples, knowledge, tools, and evaluations, run tuning, and publish assets. |
| User | Read-only access to the tuning environment. Can consume the tuning environment and its approved published artifacts, subject to applicable permissions, host access, and billing policy. |

Use Microsoft Entra security groups to simplify access management. Limit contributor access to the authoring team, grant user access based on business need, and keep an accountable owner for each tuning environment.

## Govern agents and skills built on tuning environments in Agent 365

Use Microsoft Agent 365 to review published agents and organizational skills built on tuning environments. They inherit the standard governance controls for comparable assets created elsewhere.

### Review agents built on tuning environments

To review a published agent built on tuning environments:

1. In the Microsoft 365 admin center, go to **Agents** &gt; **All agents** &gt; **Registry**.
2. Select **Frontier Tuning** in the **Platform** filter.
3. Review its details and access using the following areas.

| Area | What to review |
| --- | --- |
| **Details** | Purpose, publisher, status, availability, type, sensitivity, and version. SharePoint Embedded container of the tuning environment. |
| **Users** | Who can discover or install the agent and who has it preinstalled. Compare availability with the intended user audience for the tuning environment. |
| **Data & Tools** | Knowledge sources, connectors, MCP servers, Work IQ tools, and actions. |
| **Permissions** | Whether application and delegated permissions are necessary and correctly consented. |
| **Certification** | Publisher attestation and Microsoft 365 Certification signals, where available. |
| **Security** | Risk and compliance signals and investigation links, where licensed. |
| **Activity** | Usage, active users, performance, and operational metrics. |

Use lifecycle actions supported for the selected agent, such as install, uninstall, pin, block, unblock, assign owner, publish, reject, or delete.

For detailed procedures, see [Agent Registry](/en-us/microsoft-agent-365/admin/agent-registry-overview) and [Agent details](/en-us/microsoft-agent-365/admin/agent-details).

### Review skills built on tuning environments

Search and filter organizational skills by name, publisher, owner, status, function, tag, or version. For each skill:

- Check its owner and reassign ownership where supported if the skill is ownerless.
- Review user access inherited from the tuning environment and any additional sharing, package, or host-level scope.
- Inspect knowledge, files, connectors, tools, permissions, and external data handling.
- Review applicable policies, sensitivity labels, audit, retention, and risk signals.
- Check the version, source tuning environment, change history, and dependent agents.

Use the supported flow to block or unblock a skill, remove availability, retire it, or delete it. Identify dependent agents before changing availability or retiring the skill.

## Configure tenant-wide agent settings

In the Microsoft 365 admin center, go to **Agents** &gt; **Settings**. Review these settings alongside individual asset permissions and tuning environment access.

| Setting | Frontier Tuning guidance |
| --- | --- |
| **Agent management rules** | Review supported bulk actions for ownership, usage, publish requests, and deployment. Check each rule's eligible agent types before applying it. |
| **Agent and plugin access** | Allow the Microsoft, organization, or external publisher categories needed for your deployment. |
| **Templates** | Apply the appropriate security policies, rules, and allow lists to supported agents. |
| **Sharing** | Review broad sharing permissions for supported agents. This setting currently applies to agents built with Microsoft Copilot Agent Builder. |
| **Tags** | Organize assets by function, classification, environment, lifecycle, or associated tuning environment. |
| **User access** | Align the permitted audience with tuning environment access and Work IQ spending-policy eligibility. |
| **Agent feedback sharing** | Review which developers receive ratings and comments, based on your privacy and ownership requirements. |

Settings and rules have different scopes. For example, the ownerless-agent reassignment rule currently supports agents created with Microsoft Copilot Agent Builder. Don't assume every tenant-wide control applies to every Frontier Tuning asset.

For supported scopes and configuration procedures, see [Agent settings](/en-us/microsoft-agent-365/admin/agent-settings).

## Govern tuning environment containers in the SharePoint admin center

Each tuning environment has a SharePoint Embedded container that stores its persisted content within the tenant. Use the container URL or ID provided in the tuning environment's artifacts to identify the container and review its access, protection, and lifecycle.

### Find and review a container

To find the container associated with a tuning environment:

1. Sign in to the SharePoint admin center as a SharePoint Embedded Administrator or Global Administrator.
2. Expand **SharePoint Embedded**, and select **Active containers**.
3. Identify the container associated with the tuning environment by using its container URL or ID. Use the available search and filters to narrow the inventory.
4. Open the container details. On **General**, check the application, publisher, principal owner, ownership type, storage, sensitivity label, and creation date.
5. On **Membership**, compare the members with the approved maker, contributor, user, and administrative groups for the tuning environment.

SharePoint Embedded supports Owner, Manager, Writer, and Reader roles. Applications don't necessarily use all four roles or display them with the same names. Coordinate membership changes with the tuning environment owner and the application's access workflow.

Membership in a tuning environment's security group grants access through supported tuning environment experiences. It doesn't grant direct container browsing or file modification rights unless the application explicitly supports and approves that access.

### Understand persisted tuning environment content

The container stores the content persisted as part of the tuning environment:

- Curated sample prompts.
- Skill definitions and supporting files.
- Evaluation criteria.
- Files, synthesized data, and training or evaluation data.

User prompts provided during inference and files uploaded only for an inference session aren't stored in the tuning environment container unless they are persisted back into the tuning environment. Investigate unexpected persistence through the owning application and applicable audit evidence.

### Apply container protection

Before changing protection settings, review the impact with the tuning environment owner. You can use supported container controls to:

- Set or remove an approved, published container sensitivity label.
- Restrict downloads. Block download requires SharePoint Advanced Management.
- Apply supported Conditional Access policies, including full access, limited access, or blocked access.
- Manage membership and ownership within the owning application's supported behavior.

Test the tuning environment and consuming applications after changes to membership, labels, or access restrictions.

### Archive or delete a container

Archive an inactive container when its content must be preserved. Archived content is unavailable to users and applications until reactivated. Fully archived containers require a 24-hour reactivation window.

Container archival relies on Microsoft 365 Archive, which is in preview for SharePoint Embedded. Confirm tenant availability, billing, and application support before archiving a production tuning environment container.

Deleting a container can break the tuning environment and consuming applications. Deleted containers are normally recoverable for 93 days, subject to applicable retention behavior. Restore only through an approved recovery workflow.

Caution

Permanent deletion is irreversible. Confirm dependencies, retention obligations, legal holds, and the required approvals before permanently deleting a tuning environment container.

See [Manage containers in the SharePoint admin center](/en-us/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center), [Manage containers with PowerShell](/en-us/sharepoint/dev/embedded/admin/manage-containers-powershell), and [Apply security and compliance controls](/en-us/sharepoint/dev/embedded/admin/apply-security-compliance-controls).

## Apply Microsoft Purview controls

Use Microsoft Purview to protect supported tuning environment content and investigate AI interactions. Keep the tuning environment identifier, container URL or ID, and active version with the relevant audit evidence so you can trace an investigation to the correct content.

Confirm each solution's licensing, roles, policy scope, and application support. General Purview capabilities don't establish coverage for every tuning environment artifact or interaction.

### Review posture and investigate activity

Use **Data Security Posture Management** &gt; **AI observability** to review supported agent instances, risks, activities, and recommendations.

Use **Audit** and **Activity explorer** to investigate supported administrative, user, and agent interactions, including referenced files, labels, access, and administrative actions. Use Insider Risk Management for supported risky AI usage and exfiltration signals, and Communication Compliance for supported Teams and email interactions.

### Protect sensitive information

Use data classification, sensitivity labels, and data loss prevention (DLP) policies for supported content and interactions.

- Use sensitive information types and trainable classifiers to inform labeling and DLP.
- Check the rights required for agent access to encrypted content, including `VIEW` and `EXTRACT` where required. Don't assume newly created content inherits source labels.
- Scope DLP policies to the supported audience and scenario. Assess workflow impact when a policy blocks an interaction.

### Retain content and respond to investigations

Use eDiscovery to search, hold, review, and export supported interactions and container content. Target the relevant SharePoint Embedded container URLs when the scenario supports it.

Use Data Lifecycle Management to apply supported retention and deletion policies. Review policy conflicts and application requirements before deletion. Use Compliance Manager to record assessment gaps, control owners, evidence, and remediation.

See [Microsoft Purview for Agent 365](/en-us/purview/ai-agent-365) and [Microsoft Purview protections for AI](/en-us/purview/ai-microsoft-purview).

## Assess tuning environment security and privacy

Assess the data, execution, and access boundaries before rollout. Confirm the controls supported by your release and deployment.

| Stage | Administrative validation |
| --- | --- |
| Before evaluation or tuning | Confirm approved data sources, contributor and user groups, sensitivity handling, excluded-content evidence, and default-deny behavior for data and access control list (ACL) filtering. |
| During evaluation and tuning | Confirm tenant isolation, encrypted storage, approved components, controlled tools, least-privileged identities, and time-bound operational support access. |
| Publication and runtime | Confirm publication scope, tenant and group enforcement, live permission checks for retrieved data, agent and tool status, and safe fallback behavior. |

### Check data and tool permissions

Confirm that the container belongs to the tuning environment you're reviewing. Check the data allowed to influence tuning separately from the audience allowed to consume the published result, and require explicit publication approval.

Tools have their own authorization boundaries. Publishing a tuning environment doesn't bypass tenant tool approval, authentication, Microsoft Entra consent, runtime authorization, or block and unblock controls. Review tool ownership, tenant status, consent, and user-level access.

Test permission removal for live grounding sources. Confirm that the tuning environment or agent doesn't rely on stale access permissions.

### Preserve version and decision evidence

Check that configuration versions record the publisher, access scope, data, skills, tools, evaluation criteria, and model lineage needed for investigation, comparison, or supported rollback.

Retain evidence of excluded content, allow-list decisions, publication approvals, and administrative actions according to applicable policy.

### Review telemetry and improvement signals

Review which telemetry fields are retained, for how long, who can access them, and how they're used for support. Minimize customer content in routine quality telemetry while retaining necessary operational information.

Where interactions or feedback are reused for improvement, prepare the appropriate end-user notice and privacy policy, including works-council review where applicable.

### Plan for data removal and residency requirements

Don't assume deleting source data removes its influence from a tuned model. Validate the supported removal, retraining, or fallback process, its timing, and the required audit evidence.

Confirm release-specific regional availability, data residency, Advanced Data Residency, sovereignty, and certification commitments before deployment. Don't infer commitments from the container location alone.

## Monitor usage, quality, and costs

Review the tuning environment together with its published assets. Use Agent 365, SharePoint, Purview, feedback, and support information to monitor:

- Ownership, versions, status, and dependencies.
- Contributor and user access, sharing, and permission changes.
- Data sources, storage, labels, DLP, retention, holds, and deletion requests.
- Tool approval, consent, authentication failures, and security risks.
- Performance against evaluation criteria, task success, latency, failures, retries, and drift.
- Active users, repeated use, feedback, and business outcomes.

In the Microsoft 365 admin center, go to **Copilot** &gt; **Cost management** to review available consumption reports, policy limits, optional per-user limits, and alerts. Track spending against the budget and confirm billing ownership, overage behavior, and policy precedence.

## Contain and retire tuning environments and published assets

Select an action based on the risk and preservation requirements.

| Action | Use when | Checks before proceeding |
| --- | --- | --- |
| Restrict access or spending | Access or consumption must be limited to a narrower audience, service, tool, or budget. | Review membership, policy precedence, limits, and dependencies. Removing the maker's Work IQ spending-policy assignment stops their published agents and tools for all users. |
| Block | There is suspected risk, inappropriate access, a compromised dependency, or unacceptable behavior. | Preserve evidence, open an incident, identify dependencies, and define unblock criteria. |
| Archive, where supported | An inactive tuning environment must be preserved for possible reactivation. | Confirm archive availability, billing, retention, legal holds, and reactivation time. |
| Delete | The object is no longer needed and retention and investigation requirements permit deletion. | Obtain the required approvals and confirm deletion, recovery, and purge behavior and downstream impact. |

Deleting a skill, deleting a tuning environment, deleting a container, and permanently purging content have different effects and recovery behavior. Check the associated container state when a tuning environment is deleted, and use approved restore or purge workflows.
