---
source: https://learn.microsoft.com/windows-365/enterprise/edit-azure-network-connection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7sKItH0rF1KCBjIVZXboGMD/0sk="
last_modified: Fri, 04 Dec 2026 17:52:45 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/edit-azure-network-connection
sha256: 06295048683c8310690225809e0c06ca1e717801841a20b3d1733c6d02ff68f7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edit Azure network connections for Windows 365

All [Azure network connections](azure-network-connections) (ANC) get periodically checked to make sure that the environment is ready for provisioning Cloud PCs. If these [checks](health-checks) fail, you may need to fix your networking setup on Azure or edit one of the properties provided.

## Requirements

To edit an ANC, you must have the [Intune Administrator](/en-us/azure/active-directory/roles/permissions-reference#intune-administrator) or [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference) role. You must also have the Subscription Reader role in the Azure Subscription where the VNET associated with the ANC was located.

## Edit an Azure network connection

To edit an Azure network connection:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Provision Cloud PCs** &gt; **Azure network connection** &gt; select the connection you want to edit &gt; **Properties**.
2. For all ANCs, you can edit the **General** settings by selecting **Edit** next to each header. You can edit all settings except **Join type**. For Microsoft Entra hybrid join connections, you can also edit the **AD domain** settings.

After the edits are saved, the ANC checks are run to verify the configuration.

You can't edit an ANC if it's running checks. You must wait for the checks to pass/fail before edit functionality becomes available.

Configuration settings (except Name) can't be edited for ANCs that are:

- Referenced by a provisioning policy, including as an alternate ANC.
- Used by a Cloud PC.
- Configured as backup ANCs for [cross region disaster recovery](cross-region-disaster-recovery).

If an edit is required to change the ANC a Cloud PC is connected to then please refer to the documentation to [Move a Cloud PC](/en-us/windows-365/enterprise/move-cloud-pc)
