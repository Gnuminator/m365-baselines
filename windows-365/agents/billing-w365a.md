---
source: https://learn.microsoft.com/windows-365/agents/billing-w365a
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lRakhjyWbnT1YreiJsyMKt8bAhk="
last_modified: Fri, 04 Dec 2026 03:40:16 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/billing-w365a
sha256: 7d8b9feb03c799f6676e35b6d241e879eb22ffc6b9277e3a1f1de21ef1fa4d90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up billing for Windows 365 for Agents

**Applies to:** Windows 365 for Agents through Agent 365

Note

**Copilot Credits billing**

Going forward, Copilot Credits is the only billing option for new customers of Windows 365 for Agents through Agent 365. Existing customers can switch their Cloud PC pool billing to Copilot Credits or continue using their current billing plans.

This article explains how to set up Copilot Credits billing for Windows 365 for Agents through Agent 365, for new and existing customers. To set up billing for Windows 365 for Agents through Microsoft Copilot Studio, go to the Power Platform admin center and follow the steps in [Use a Cloud PC pool with Copilot Studio](/en-us/microsoft-copilot-studio/use-cloud-pc-pool) and [Set up a pay-as-you-go plan](/en-us/power-platform/admin/pay-as-you-go-set-up).

## Step 1: Set up a spending policy for your agent users

With Copilot Credits, Windows 365 for Agents is billed through a spending policy in the Microsoft 365 admin center, like your other Copilot Credit services.

Note

If your organization created a spending policy for **All users** with **Auto-apply new services** turned on (the default), Windows 365 for Agents is already included, and you can skip to Step 2.

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) as a Global administrator or Billing administrator, and go to **Copilot** &gt; **Cost Management**. If usage-based billing isn't set up yet, select **Get started** first.
2. On the **Configuration** tab, select **+ Add spending policy**, or select an existing policy to update it.
3. Choose **Identity** as the scope, select **Specific groups**, and then select the security group that contains your agent users. To create a security group, see the steps in [Create, edit, or delete a security group in the Microsoft 365 admin center](/en-us/microsoft-365/admin/email/create-edit-or-delete-a-security-group) and [Manage Microsoft Entra groups and group membership](/en-us/entra/fundamentals/how-to-manage-groups).
4. In **Select agents and services**, select **Windows 365 for Agents**.
5. Set limits and alerts, review the billing method, and then select **Create spending policy** (or **Save changes**).

See [Set up usage-based billing for Copilot Credits](/en-us/microsoft-365/copilot/usage-based-billing-copilot-credits-setup) for more information on setting up a spending policy.

Note

**Target agent users with a security group**

Spending policies can target security groups of agent users. Add your agent users to a Microsoft Entra security group and select that group in the spending policy. For more information, see [Managing AI experiences enabled by usage-based billing](/en-us/copilot/implement/usage-based-billing-manage-copilot-credits#policy-scope).

## Step 2: Create a Cloud PC pool

Create a Cloud PC pool in Microsoft Intune, and assign it to the agent users that your spending policy covers. With Copilot Credits, you don't select or link a billing plan to the Cloud PC pool. Windows 365 starts provisioning Cloud PCs as soon as at least one assigned agent user is covered by a spending policy. Learn more about [Create a provisioning policy (agents)](create-provisioning-policy-agents).

## How usage is charged

Each time an agent user attempts to check out a Cloud PC, it is checked against the existing spending policies. If it is covered, the agent's usage is charged in Copilot Credits to that agent user's spending policy. If no spending policy targets that agent, the checkout fails.

Customers are also charged for always available Cloud PCs. The charge is applied to the spending policy that covers the security group or agent users assigned to the pool. If none of them is covered when the monthly charge runs, the pool fails, and agents can't check out its Cloud PCs. Check out [Windows 365 for Agents Plans and Pricing](https://www.microsoft.com/windows-365/agents/compare-plans-pricing).

For more information about Copilot Credits reporting, see [Microsoft Copilot Credits report](/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-credits).

## Existing customers

If you already use the legacy billing plan, your pools keep working as they do today. Microsoft recommends switching to Copilot Credits. To switch a Cloud PC pool from legacy billing to Copilot Credits, edit its provisioning policy (agents):

1. Make sure a spending policy covers the pool's agent users. Intune doesn't check this for you.
2. Sign in to the Microsoft Intune admin center, and select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies (Agents)**.
3. Select the provisioning policy, and then select **Edit** next to **General information**.

    Important

    Changing **Billing type** from **Billing plan** to **Copilot Credits** can't be undone.
4. Change **Billing type** from **Billing plan** to **Copilot Credits**, and then save.
5. Have an agent check out a Cloud PC, and confirm the usage in **Cost Management**.

The change applies right away, without reprovisioning. To learn more, see [Edit a provisioning policy (agents)](edit-provisioning-policy-agents).

## Best practices

- Keep each agent user in only one spending policy that includes Windows 365 for Agents. If an agent user is in more than one, the policy with the highest per-user limit applies.
