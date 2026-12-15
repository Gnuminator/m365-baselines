---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-edge
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pZKAbHDZm4Uqu358rypmFzHQsmA="
last_modified: Sat, 05 Dec 2026 03:27:26 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-edge
sha256: 6a435084c56f5f9181de9f2f731b0c2e355d610df0b14bc553ca1433808e6ef6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge

Windows Autopatch uses the [Stable Channel](/en-us/deployedge/microsoft-edge-channels#stable-channel) of Microsoft Edge.

## Device eligibility

For a device to be eligible for Microsoft Edge updates as a part of Windows Autopatch, they must meet the following criteria:

- The device must be powered on and have an internet connection.
- There are no policy conflicts between Windows Autopatch policies and customer policies.
- The device must be able to access the required network endpoints to reach the Microsoft Edge update service.
- If Microsoft Edge is open, it must restart for the update process to complete.

## Microsoft Edge update controls

With the expanded Autopatch group capabilities, you can choose to enable Microsoft Edge updates on a per Autopatch group level. Depending on your tenant settings, one of the following scenarios occurs:

- Tenants that previously turned on Autopatch Microsoft Edge updates, has the Microsoft Edge updates Update Type checkbox selected, and the updated policies applied to each Autopatch group.
- Tenants that previously turned off Autopatch Microsoft Edge updates, or are new to Windows Autopatch, Autopatch Microsoft Edge updates remain turned off.

If you [created an Autopatch group](windows-autopatch-manage-autopatch-groups#create-an-autopatch-group) and selected Microsoft Edge updates as a content type, the **Update Type** checkbox is **selected**, with new policies created and any available old policies are removed. If you didn’t select Microsoft Edge updates as a content type upon creating an Autopatch group, the **Update Type** checkbox is **unselected**. Any available customized policies are retained and appear in the **Policies** tab.

### Turn on Microsoft Edge updates

**To turn on Microsoft Edge updates:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Tenant Administration** &gt; **Windows Autopatch** &gt; **Autopatch groups**.
3. Select an Autopatch group to modify (repeat these steps for each group).
4. Next to **Update types**, select **Edit**.
5. Select **Microsoft Edge updates**.
6. Select **Next: Deployment settings** &gt; **Next: Release schedules** &gt; **Next: Review + save** &gt; **Save** to save these changes.
7. We recommend deleting old Autopatch default policies to avoid policy conflict. Navigate to **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Policies** tab.
8. Manually remove the following profiles related to Microsoft Edge
    1. Windows Autopatch - Microsoft Edge Update Channel Beta
    2. Windows Autopatch - Microsoft Edge Update Channel Stable

Note

If you previously selected **Microsoft Edge updates** when [creating an Autopatch group](windows-autopatch-manage-autopatch-groups#create-an-autopatch-group), but your tenant isn't showing the new updates, there’s a possibility that you previously modified the policy. To ensure there are no disruptions, the Autopatch Service retains that policy.

### Turn off Microsoft Edge updates

**To turn off Microsoft Edge updates:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Tenant Administration** &gt; **Windows Autopatch** &gt; **Autopatch groups**.
3. Select an Autopatch group to modify (repeat these steps for each group).
4. Next to **Update types**, select **Edit**.
5. Unselect **Microsoft Edge updates**.
6. Select **Next: Deployment settings** &gt; **Next: Release schedules** &gt; **Next: Review + save** &gt; **Save** to save these changes.

### Verify Microsoft Edge updates policies

**To verify Microsoft Edge updates policies:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Tenant Administration** &gt; **Windows Autopatch** &gt; **Autopatch groups**.
3. Verify each Autopatch group has the **Microsoft Edge Update Type** checkbox **selected**.
4. Navigate to **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Policies** tab.
5. The following new policies should be discoverable from the list of profiles:
    1. `"Windows Autopatch Microsoft Edge Update Policy - <group name> - <ring name>"`
6. The following profiles should be removed from your list of profiles and no longer visible/active. Use the Search with the keywords "Microsoft Edge Update Channel". The result should return *0 profiles filtered*.
    1. Windows Autopatch - Edge Update Channel Beta
    2. Windows Autopatch - Edge Update Channel Stable

### Verify Microsoft Edge updates policies are created

**To verify Microsoft Edge updates policies are created:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Policies**.
3. Confirm the new policies are named:`"Windows Autopatch Microsoft Edge Update Policy - <group name> - <ring name>"`

## Update release schedule

Microsoft Edge checks for updates every 10 hours. Quality updates occur weekly by default. The Microsoft Edge product group [progressively](/en-us/deployedge/microsoft-edge-update-progressive-rollout) rolls out feature updates automatically every four weeks to ensure the best experience for customers. The update is available within a few days of the initial release.

Browser updates with critical security fixes have a faster rollout cadence than updates that don't have critical security fixes to ensure fast protection from vulnerabilities.

Devices in the Test device group receive feature updates from the [Beta Channel](/en-us/deployedge/microsoft-edge-channels#beta-channel). This channel is fully supported and automatically updated with new features approximately every four weeks.

## Pause and resume updates

Currently, Windows Autopatch can't pause or resume Microsoft Edge updates.

## Incidents and outages

If you're experiencing issues related to Microsoft Edge updates, [submit a support request](../operate/windows-autopatch-support-request). You can only submit a support request if you have E3+ or F licenses. For more information, see [Features and capabilities](../overview/windows-autopatch-overview#features-and-capabilities).
