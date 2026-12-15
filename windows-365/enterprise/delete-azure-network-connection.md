---
source: https://learn.microsoft.com/windows-365/enterprise/delete-azure-network-connection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jTwvzE6/o1Y4SS5I01x+X1/oQOc="
last_modified: Sat, 05 Dec 2026 08:16:04 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/delete-azure-network-connection
sha256: 889de226530e4f3fe8762a1e306e0ba501e812a28bfc654367a4cb926813b29d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete Azure network connections for Windows 365

Only an unused Azure network connection (ANC) can be deleted.

To delete an unused ANC:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Provision Cloud PCs** &gt; **Azure network connection**. You must have [Intune Administrator](/en-us/azure/active-directory/roles/permissions-reference#intune-administrator) or [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference) permissions.
2. Select the ellipses (**…**) next to the connection you want to delete &gt; **Delete**.
3. Select **Confirm** when asked to delete the connection.

## In use ANCs

ANCs that are in use can't be deleted. In use ANCs include ANCs that are:

- Referenced by a provisioning policy, including as an alternate ANC.
- Used by a Cloud PC.
- Configured as backup ANCs for [cross region disaster recovery](cross-region-disaster-recovery).

If an ANC is in use, then you must take one of the following steps before you can delete it:

- Remove the ANC from all provisioning policies.
- Move Cloud PCs to another ANC or deprovision the Cloud PCs.
- Remove the ANC from all cross region disaster recovery user settings.
