---
source: https://learn.microsoft.com/windows-365/agents/create-provisioning-policy-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fnyz0HU6mDC7Sjqq0lIfrdmbQiA="
last_modified: Sat, 12 Dec 2026 14:33:07 GMT
learn_updated_at: 2026-12-12T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/create-provisioning-policy-agents
sha256: 8f9ef3b5929630f90eeebe80945bf5bd35e5f210105286e24cae4fa3a591f519
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a provisioning policy for Windows 365 for Agents

A Windows 365 provisioning policy (Agents) determines the configuration used to create Cloud PCs for Agents. Use a non-persistent provisioning policy to create a shared [Cloud PC agent pool](cloud-pc-agent-pools) for agent workloads. Configure Cloud PC pool size, a billing plan, geography, and agent user assignments.

The creation experience includes six sections on a single page: **General**, **Image**, **Configuration**, **Scope tags**, **Assignments**, and **Review + create**.

For other supported agent solution partners, such as Microsoft Copilot Studio computer use, Project Opal, and Researcher, you can create Cloud PC agent pools in their portals, and no setup is required in Intune.

## Prerequisites

To create a non-persistent provisioning policy, you need:

- A Microsoft Intune license.
- An [Agent 365 license](/en-us/microsoft-agent-365/onboard) in your tenant.
- An active [Windows 365 for Agents billing plan](billing-w365a).

## Step 1: Provide general information

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/), then select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies (Agents)** &gt; **Create policy**.
2. In **General**, enter a **Name** and an optional **Description** for the policy.
3. For **Cloud PC type**, select **Non-persistent**.
4. For **Cloud PC pool size**, enter the number of Cloud PCs to keep always available in the pool.
5. Select a **Billing plan**. If you need a billing plan, select **Create billing plan on Microsoft Admin Center**.
6. Select a **Geography** where you want to provision Cloud PCs.

## Step 2: Select an image

1. In **Image**, review **Image type** and the selected image.
2. To choose a different image, select **Change**.

Gallery images are provided by Windows 365. For information about uploading custom images, see [Add device images](../enterprise/add-device-images).

## Step 3: Select configurations

### Windows settings

Under **Windows settings**, choose **Language & region**. The selected language pack is installed on Cloud PCs provisioned with this policy.

### Device grouping and preparation

Under **Device grouping and preparation (preview)**, select one of the following options:

- **Select a device group**: Windows 365 automatically adds Cloud PCs in the pool to the selected Microsoft Entra device group.
- **Create a device group**: Create a Microsoft Entra device group for the Cloud PCs in the pool. Creating a group requires the necessary permissions.
- **Link an Autopilot Device preparation policy**: Choose a policy to install Intune applications and scripts during initial enrollment and setup.
- **None**: Don't configure device grouping or preparation.

To learn more, see [Cloud PC agent pool device grouping and preparation](device-grouping-preparation).

## Step 4: Select scope tags

In **Scope tags**, review the policy's scope tags. To add tags, select **Select scope tags**.

For more information, see [Use scope tags to filter policies](/en-us/intune/fundamentals/role-based-access-control/scope-tags).

## Step 5: Configure assignments

In **Assignments**, select **Add Agent user** and choose the agent users that will use Cloud PCs provisioned by this policy.

For information about creating agents, see Agent 365 [blueprint agent setup](/en-us/microsoft-agent-365/developer/registration).

## Step 6: Review and create

1. In **Review + create**, review the configuration.
2. If a section needs changes, select **Edit** next to that section. Complete any missing required fields.
3. Select **Create**.

### After creation

Windows 365 automatically begins provisioning Cloud PCs after the policy is created. Provisioning takes around 20-30 minutes.

After Cloud PCs are provisioned and enrolled in Intune, you can view them in the **Microsoft Intune admin center** under **Devices** &gt; **All devices**. The device enrollment profile name matches the provisioning policy name.

For a selected provisioning policy (Agents), you can also check **Available sessions** in **Session Usage**.
