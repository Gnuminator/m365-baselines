---
source: https://learn.microsoft.com/windows-365/enterprise/create-device-configuration-profile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8nhUP+HaXR9J28osNs4yUNlYYGE="
last_modified: Sat, 05 Dec 2026 08:16:02 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-device-configuration-profile
sha256: 1a781d1ea4af65f17f7a5d22f08397d3414bb191cf49de6b0c6916f73f29c3c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create device configuration profile for Windows 365

In this example, we’ll apply a **Device restrictions** [device configuration profile](/en-us/mem/intune/configuration/device-profile-create) and apply it to **All Cloud PCs**. You'll need either a dynamic device group or a filter to accomplish this task.

Note

If you haven’t already, follow the steps to either [create a dynamic device group containing all Cloud PCs](create-dynamic-device-group-all-cloudpcs#create-a-dynamic-device-group-for-all-cloud-pcs) or [create a filter for all Cloud PCs](create-filter#create-a-filter-for-all-cloud-pcs), then return here to create the device configuration profile.

Now that you’ve created a dynamic device group or a filter for all Cloud PCs, you can target policies to apply to all Cloud PCs in the tenant. To do so, follow these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Configuration** (under **Manage devices**) &gt; **Create** &gt; **New Policy**. ![Screenshot of delete policy](media/create-device-configuration-profile/create-profile.png)
2. Under **Create a profile**, select **Windows 10 and later** for the **Platform**, **Templates** for the **Profile Type**, then **Device restrictions**.
3. Select **Create**.
4. Enter a **Name** for the policy, like "All Cloud PCs – Device restrictions" and a useful **Description**.
5. Select **Next**.
6. On the **Configuration settings** page, select that settings and restrictions that you want applied with this profile.
7. Select **Next**.
8. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
9. On the **Assignments** page, choose the following selections, based on if you're using a dynamic device group or a filter:

    a. **Dynamic device group**: Select **Add groups** &gt; search for and select the dynamic device group for all Cloud PCs &gt; **Select**.

    b. **Filter**: Select an existing user group, **Edit filter** &gt; **Include filtered devices in assignment** &gt; search for and select the filter for all Cloud PCs.

    c. **Filter**: Select **Add all devices** or **Add all users**, **Edit filter** &gt; **Include filtered devices in assignment** &gt; search for and select the filter for all Cloud PCs.
10. Choose **Select** &gt; **Next**.
11. On the **Applicability Rules** page, select **Next**.
12. On the **Review + create** page, review the settings. You’ll see all the settings you selected along with the assignment to “All Cloud PCs”.
13. Select **Create** to deploy the profile.
