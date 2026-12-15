---
source: https://learn.microsoft.com/windows-365/agents/cloud-pc-agent-pools
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "J8qj13/kmsXQe4+Kw5t+9R96Ygg="
last_modified: Sat, 12 Dec 2026 16:33:18 GMT
learn_updated_at: 2026-12-12T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/cloud-pc-agent-pools
sha256: 4262e090e595772f1607efcb995bb8c880b69e4a324c51e1845eafbdae897e4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud PC agent pools

A Windows 365 Cloud PC agent pool is a shared collection of Cloud PCs designed for agent workloads. Instead of assigning one dedicated Cloud PC to each agent, you create a pool of Cloud PCs that agents only access when they need one.

This article explains what Cloud PC agent pools are, how they work, and how they differ from Windows 365 [Enterprise Cloud PCs](../enterprise/overview).

## What is a Cloud PC agent pool?

A Cloud PC agent pool is a group of provisioned Cloud PCs that are shared across agent users. Agents check out a Cloud PC from the pool when they need one and return it when they're finished.

Each pool is defined by required properties, including:

- Billing plan
- Region
- Count of Cloud PCs
- Image

Windows 365 provisions Cloud PCs by using the same [provisioning process](../enterprise/provisioning) used for Enterprise Cloud PCs.

From an admin perspective, you manage the pool as a single resource rather than managing individual Cloud PCs.

## How Cloud PCs for Agents differ from Enterprise Cloud PCs

There are a few key differences when comparing [Enterprise Cloud PCs](../enterprise/overview) to Cloud PCs for Agents.

| Aspect | Enterprise Cloud PCs | Cloud PCs for Agents |
| --- | --- | --- |
| Management model | Device-focused | Pool-focused |
| Assignment | Assigned to a primary human user | Shared across multiple agents |
| Persistence | Persistent per user | Reset after use |
| Access | User access through Windows App | Agentic access through APIs |
| Billing | License-based | Consumption-based |

## Create a Cloud PC agent pool

You can create a Cloud PC agent pool in either of the following ways:

- In the Microsoft Intune admin center, [create a provisioning policy (agents)](create-provisioning-policy-agents).
- Use the [Cloud PC Graph APIs](/en-us/graph/api/resources/cloudpc-api-overview?view=graph-rest-beta&amp;preserve-view=true).

## Cloud PC agent pool status

You can use the Cloud PC agent pool status to understand the overall state of a Cloud PC agent pool. Status is evaluated at the pool level, not for individual Cloud PCs. Here are the status values and what they mean:

- **Creating**: Pool is created, and Cloud PCs are provisioning.
- **Available**: Pool is created and healthy. There might be provisioned Cloud PCs.
- **Updating**: There is an ongoing reprovision or pool update.
- **Available with warning**: Pool is created, and there are failed updates. There might be available devices.
- **Failed**: There are no available devices. Cloud PCs cannot be provisioned, and you must take action to fix the pool.
- **Deleting**: Pool is deleting.

To see if there are provisioned Cloud PCs for Agents, you can look at the 'Available sessions' count in the provisioning policy.

## Update a Cloud PC agent pool

When you edit a provisioning policy (agents), some properties require you to reprovision the pool to update existing Cloud PCs. Windows 365 doesn't automatically reprovision Cloud PCs when you update the provisioning policy. To learn more about which updates require pool reprovisioning, see [Edit a provisioning policy (agents)](edit-provisioning-policy-agents).

## Delete a Cloud PC agent pool

When you delete a Cloud PC agent pool or provisioning policy (agents), Windows 365 cleans up all Cloud PCs created during provisioning.
