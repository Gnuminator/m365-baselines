---
source: https://learn.microsoft.com/windows-365/agents/edit-provisioning-policy-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d9wnuw1stwZQ/nwcWRPuRvnmIiQ="
last_modified: Sat, 12 Dec 2026 16:33:18 GMT
learn_updated_at: 2026-12-12T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/edit-provisioning-policy-agents
sha256: e1e9cff35865b553fbec48442089f21b3266d4cde19d5e0f03851a2c9139b956
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edit a provisioning policy for Windows 365 for Agents

You can edit a provisioning policy (agents) to update configurations and agent assignments.

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/), then select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies (Agents)**.
2. Select the provisioning policy you want to edit.
3. On the policy page, select **Edit** next to the section you want to update:
    - **General** information
    - **Image**
    - **Agents**
    - **Configuration**
    - **Scope tags**

You can't change the **Geography** of an existing provisioning policy (agents). To use a different geography, create a new provisioning policy and delete the existing one.

Note

If the pool status is **Failed** due to an invalid billing policy, then you must update the billing policy and reprovision. All other updates will fail until there is a valid billing policy.

## Changes applied immediately

Changes to the following policy-level or pool-level properties apply immediately:

- **Description**
- **Billing policy**
- **Always available Cloud PCs count**
- **Agents**
- **Scope tags**

## Changes that require reprovisioning

Changes to the following Cloud PC-level properties require reprovisioning before they take effect:

- **Name**
- **Image**
- **Windows settings**
- **Device grouping and preparation**

For example, if you change the provisioning policy name, the `enrollmentProfileName` in Microsoft Intune isn't updated.

## Reprovisioning

The **Reprovision** action lets you reprovision all Cloud PCs in a provisioning policy (agents). This action is required to update certain Cloud PC properties and can also help resolve pool warning or failure statuses.

When you reprovision a provisioning policy (agents), the status becomes **Updating**, and all associated Cloud PCs are deleted and recreated. Each Cloud PC is reprovisioned by using the current configuration defined in the provisioning policy. If the image or any other configuration changed, the reprovisioned Cloud PCs use the updated settings.

You can also specify the percentage of Cloud PCs to keep available for agents while reprovisioning is in progress.
