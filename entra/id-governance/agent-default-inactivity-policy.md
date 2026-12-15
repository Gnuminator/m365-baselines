---
source: https://learn.microsoft.com/entra/id-governance/agent-default-inactivity-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ok35Ej23mYiCWmx7g2U0Ois/ras="
last_modified: Tue, 08 Dec 2026 08:39:47 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/agent-default-inactivity-policy
sha256: 66a3ec40ebed4703ce7b3ed52f3146a39c1fb119c86236be0dec7a644fd9b6b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Agent ID default inactivity policy - Microsoft Entra ID Governance

To ensure the security and manageability of agent identities for Microsoft customers, Microsoft Entra Agent ID provides a default inactivity policy to all tenants. This policy identifies inactive agent identities, notifies relevant users, and then proceeds to disable the identity if no new activity is detected. Organizations can use this default policy to clean up inactive agent identities regardless of their licensing status.

The Agent ID default inactivity policy allows only limited customization. Customers who want to create custom lifecycle policies using additional policy rules and customization should ensure they have the appropriate license. More details here: [Agent lifecycle policies](/en-us/entra/id-governance/agent-lifecycle-policies)

Important

Agent ID lifecycle policies are in preview. Preview features are provided without a service-level agreement and aren't recommended for production workloads. Certain features might not be supported or might have limited capabilities.

## Prerequisites

### License requirements

No license is required to use the Agent ID default inactivity policy.

### Roles

One of the following roles:

- [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator)
- [AI Administrator](../identity/role-based-access-control/permissions-reference#ai-administrator)
- [Agent ID Administrator](../identity/role-based-access-control/permissions-reference#agent-id-administrator)

## Enable the Agent ID default inactivity policy

Enable the default inactivity policy to notify owners and sponsors of inactive agent identities, then disable and delete the identities if the agents remain inactive.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) using one of the supported roles listed above.
2. Browse to **ID Governance** &gt; **Lifecycle Workflows** &gt; **Lifecycle Policies** &gt; **Agent ID (Preview)**.
3. Select **Default Agent Identity Inactivity Lifecycle Policy**.
4. Select the **Policy Configuration** tab.
5. Toggle **Enable policy**.
6. Review the configuration, and then select **Save**.

Once the policy is enabled, Microsoft Entra Agent ID periodically evaluates the agent identities within its scope. When an agent identity has been inactive for 60 days, the identity enters the notification and enforcement process.

## Microsoft Entra Agent ID default policy behavior

Agent identities that are inactive and subject to the default inactivity policy will move through the following stages. The actions and timeframes are not customizable for default policy users.

| Days inactive | Action |
| --- | --- |
| 60 days | Notify the agent identity's sponsors and owners |
| 90 days | Disable the agent identity |
| 455 days | Delete the agent identity |

To return an agent to an active state, a user should interact with the agent or otherwise cause it to take action. Users cannot freely retain inactive agents that are subject to the inactivity policy without making them active.

Once an agent has been disabled or deleted, it can only be recovered by an owner or administrator. Sponsors are not authorized to reenable or restore agent identities.

## Configure the Agent ID default inactivity policy

Administrators can configure the default inactivity policy's scope and set fallback notification recipients.

### Policy scope

The default inactivity policy supports two scopes: **All Agent IDs** and **All Agent IDs except selected**.

- **All Agent IDs**: All agent identities are subject to the policy.
- **All Agent IDs except selected**: The admin can choose specific identities to exclude from the policy. These identities can remain inactive indefinitely.

Use the **All Agent IDs except selected** option if your organization needs to ensure that seasonal agents, limited-use agents, or other agents that aren't usually active won't be disabled.

To exclude specific agent identities from the policy, choose **All Agent IDs except selected**. Then, choose **+ Select Agent IDs**, select the needed agent identities in the list that appears, and then choose **Select**. Select **Save** to save the changes to the policy.

### Fallback notification recipients

Notifications inform accountable representatives when an agent identity has been inactive for at least 60 days. When sponsors or owners are available for the agent identity, they will be notified. If no sponsor or owner is present, the system will notify any fallback recipients provided by the administrator.

To provide a fallback recipient, enter one or more email addresses separated by spaces, commas, or semicolons and then select **Save**. Note that group mailboxes are supported.

## Policy priority

Customers with appropriate licenses can create multiple agent identity lifecycle policies with different scopes, rules, and actions. Policy priority determines which policy applies when an agent identity is included in more than one policy.

The default inactivity policy is always the last policy applied. Any active custom policies take precedence.

To learn more, see [Microsoft Entra Agent ID lifecycle policies](agent-lifecycle-policies).
