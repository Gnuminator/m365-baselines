---
source: https://learn.microsoft.com/windows-365/enterprise/delete-provisioning-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bDDq85TPa0H9BXjksXQ+puCtG1k="
last_modified: Sat, 05 Dec 2026 08:16:04 GMT
learn_updated_at: 2026-07-16T03:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/delete-provisioning-policy
sha256: d14ddc5db85f9ca1f4bcccb2083e4d6f880932aa14c3f56f27d02d8d501ddd21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete provisioning policies from Windows 365

1. **Only a provisioning policy that has no assignments can be deleted**. Therefore, you must first remove assignments. You can remove assignments by following the steps in [Edit provisioning policy](edit-provisioning-policy). After completing those steps, follow the steps below to delete a provisioning policy.
2. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies**.
3. Make sure that **Assigned** is **No**. If **Assigned** state is **Yes**, select the provisioning policy and remove assignments.

    For Windows 365 Enterprise and Windows 365 Flex in Dedicated mode, if you remove the assignments, the Cloud PCs move into the [grace period](device-management-overview) state.
4. Select the ellipses (**…**) next to the policy you want to delete &gt; **Delete**.
5. Select **Confirm** when asked to delete the policy.
