---
source: https://learn.microsoft.com/windows-365/enterprise/create-dynamic-device-group-for-specific-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ih8YePzDY/4XMb1iIRGj5prDkyM="
last_modified: Sat, 05 Dec 2026 08:16:02 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-dynamic-device-group-for-specific-configuration
sha256: 0099049bd1d969ebda4646ed1cd5949d8c1b27a2f82412e3cc18fccc86662c33
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a dynamic device group containing all Cloud PCs with a specific size - Azure

You might want to apply the same set of policies to all your Cloud PCs with the same computing power (vCPU and RAM). You can apply policies like this by creating a dynamic device group containing all Cloud PCs with the same Cloud PC configuration.

For the example below, we use 2 vCPU and 4-GB RAM as the configuration. Anywhere you see "2vCPU/4GB" replace it with the desired configuration. You can also target a specific Cloud PC size by adding the OS storage as part of the configuration.

You can follow the below steps and create a dynamic group for any of the configurations that make up Cloud PC sizes. In these steps, you'll use the Device Model device property to create the dynamic device group.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Groups** &gt; **New Group**. ![Screenshot of delete policy](media/create-dynamic-device-group-all-cloudpcs/create-group.png)
2. On the **New Group** page, choose **Security** for **Group type**.
3. Enter the following information:
    1. **Group name** = “All 2vCPU/4GB RAM Cloud PCs".
    2. **Group description** = “A dynamic device group containing all Cloud PCs with the 2vCPU/4GB RAM configuration.
4. For **Membership type**, choose **Dynamic Device**.
5. Select **Add dynamic query**.
6. On the **Dynamic membership rules** page, enter the following:
    1. **Property** = “deviceModel”.
    2. **Operator** = “Contains”.
    3. **Value** = “Cloud PC”.
7. Select **Add expression** and enter the following:
    1. **Property** = “deviceModel”
    2. **Operator** = “Contains”
    3. **Value** = “2vCPU/4GB”
8. To validate that it works, select **Validate Rules (Preview)** &gt; **Add devices** &gt; select some Cloud PCs that have the 2vCPU/4GB RAM configuration, some Cloud PCs that have a different configuration, and some non-Cloud PC devices.
9. After the validation completes, select **Save** &gt; **Create**.
