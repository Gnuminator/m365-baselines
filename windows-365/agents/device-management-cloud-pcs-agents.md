---
source: https://learn.microsoft.com/windows-365/agents/device-management-cloud-pcs-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QlH9iWVCkryNNSXdM+x7CJ4k4JM="
last_modified: Sat, 12 Dec 2026 16:33:18 GMT
learn_updated_at: 2026-12-12T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/device-management-cloud-pcs-agents
sha256: 60953362566a09825a34ddff73d44e384318d0b6b26583a22332787d46b76218
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage and monitor Cloud PCs for Agents in Microsoft Intune

You can manage and monitor your Cloud PCs by using the [Microsoft Intune admin center](https://intune.microsoft.com/).

## View Cloud PCs for Agents

### Cloud PCs created from provisioning policies (agents) for Agent 365

In the Microsoft Intune admin center, go to **Devices** &gt; **All devices**.

Cloud PCs for Agents appear in the device list with the following characteristics:

- A device name prefix of `CPCA-`
- A device model of **Cloud PC for Agents**

The device enrollment profile name matches the provisioning policy name.

**Known issue**: In **Devices** &gt; **All devices**, the default device view doesn't display detailed information for Cloud PCs for Agents. To view device details, turn on **Preview new device view**.

### Cloud PCs with other Microsoft AI initiatives

For supported agent solution partners, such as Microsoft Copilot with computer use, Project Opal, and Researcher with computer use, Cloud PC setup is handled within their portals, and you can see the corresponding provisioning policies in **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies**. Note that these provisioning policies are read-only.

You can see the Cloud PCs in **Devices** &gt; **All Cloud PCs**. The Cloud PC size includes the name of the agent solution partner.

## Assign apps and policies

You can target Intune apps and policies to Cloud PCs for Agents by using the device name prefix, device model, or enrollment profile in device groups or filters.

- [Create a dynamic device group containing your Cloud PCs](../enterprise/create-dynamic-device-group-all-cloudpcs)
- [Create a filter for your Cloud PCs](../enterprise/create-filter)

During Cloud PC agent pool creation, you can also link a Microsoft Entra group or Intune Autopilot device preparation profile. To learn more, see [Cloud PC agent pool device grouping and preparation](device-grouping-preparation)

## Monitor available sessions

To view session usage for a provisioning policy (agents), go to **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies (Agents)**, and then select a policy.

- **Active sessions** shows the number of Cloud PCs currently checked out by agents.
- **Available sessions** shows the number of Cloud PCs that agents can still check out.

The total of active and available sessions equals the provisioning policy's **Always available Cloud PCs count**.
