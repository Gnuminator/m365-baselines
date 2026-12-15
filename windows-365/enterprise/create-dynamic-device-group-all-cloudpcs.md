---
source: https://learn.microsoft.com/windows-365/enterprise/create-dynamic-device-group-all-cloudpcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ix6oWp/IelSu4emuYQujmGe+a7k="
last_modified: Sat, 05 Dec 2026 08:16:02 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-dynamic-device-group-all-cloudpcs
sha256: ce0476d43da5ed2871f546c12b7a1f1037a66ed94ef1302e1d07fe63f8d210a8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a dynamic device group containing your Cloud PCs

You can create a dynamic device group that contains your Cloud PCs. Policies targeting this device group will target all or some Cloud PCs, depending on the rules you configure. There are three different categories of groups you can create for Cloud PCs:

- All Cloud PCs: This type of group is useful for applying policies and configurations to all Cloud PCs in your organization.
- All Cloud PCs from a specific provisioning policy: This type of group is useful for applying policies and configurations to Cloud PCs based on the same image and location.
- All Cloud PCs with a specific configuration: This type of group is useful for applying policies and configurations to Cloud PCs based on computing power (vCPU and RAM) or internal storage.

## Create a dynamic device group for all Cloud PCs

In these steps, you’ll use the Device Model device property to create the dynamic device group.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Groups** &gt; **New Group**. ![Screenshot of delete policy](media/create-dynamic-device-group-all-cloudpcs/create-group.png)
2. Select **Security** for **Group type**.
3. Enter the following information:
    1. **Group name** = "All Cloud PCs" (or some other name indicating it will contain all Cloud PCs).
    2. **Group description** = "A dynamic device group containing all Cloud PC devices"
4. For **Membership type**, choose **Dynamic Device**.
5. Select **Add dynamic query**.
6. On the **Dynamic membership rules** page, enter the following:
    1. **Property** = "deviceModel"
    2. **Operator** = "Starts With"
    3. **Value** = "Cloud PC"
7. Select **Add expression** and enter the following:
    1. **And/Or** = "Or"
    2. **Property** = "deviceModel"
    3. **Operator** = "Starts With"
    4. **Value** = "Windows 365"
8. To validate that it works, select **Validate Rules (Preview)** &gt; **+Add devices** &gt; select some Cloud PCs and non-Cloud PC devices.
9. After the validation completes, select **Save** &gt; **Create**.

## Create a dynamic device group for all Cloud PCs from a specific provisioning policy

For the example below, we use "UX Engineering" as the name of the provisioning policy. Anywhere you see "UX Engineering" replace it with the name of your provisioning policy.

In these steps, you’ll use the Enrollment Profile Name device property to create the dynamic device group.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Groups** &gt; **New Group**. ![Screenshot of delete policy](media/create-dynamic-device-group-all-cloudpcs/create-group.png)
2. Select **Security** for **Group type**.
3. Enter the following information:
    1. **Group name** = "All UX Engineering Cloud PC devices"
    2. **Group description** = "A dynamic device group containing all UX Engineering Cloud PC devices."
4. For **Membership type**, choose **Dynamic Device**.
5. Select **Add dynamic query**.
6. On the **Dynamic membership rules** page, enter the following:
    1. **Property** = "enrollmentProfileName"
    2. **Operator** = "Equals"
    3. **Value** = "UX Engineering"
7. To validate that it works, select **Validate Rules (Preview)** &gt; **Add devices** &gt; select some Cloud PCs that were provisioned from the "UX Engineering" provisioning policy, some Cloud PCs that were provisioned from a different provisioning policy, and some non-Cloud PCs.
8. After the validation completes, select **Save** &gt; **Create**.

## Create a dynamic device group for all Cloud PCs with a specific configuration

For the example below, we use 2 vCPU and 4-GB RAM as the configuration. Anywhere you see "2vCPU/4GB" replace it with the desired configuration. You can also target a specific Cloud PC size by adding the OS storage as part of the configuration. You can follow the below steps and create a filter for any of the configurations that make up Cloud PC sizes.

In these steps, you'll use the Device Model device property to create the dynamic device group.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Groups** &gt; **New Group**. ![Screenshot of delete policy](media/create-dynamic-device-group-all-cloudpcs/create-group.png)
2. Select **Security** for **Group type**.
3. Enter the following information:
    1. **Group name** = "All 2vCPU/4GB RAM Cloud PCs".
    2. **Group description** = “A dynamic device group containing all Cloud PCs with the 2vCPU/4GB RAM configuration.
4. For **Membership type**, choose **Dynamic Device**.
5. Select **Add dynamic query**.
6. On the **Dynamic membership rules** page, enter the following:
    1. **Property** = “deviceModel”
    2. **Operator** = “Starts With”
    3. **Value** = “Cloud PC”
7. Select **Add expression** and enter the following:
    1. **And/Or** = "Or"
    2. **Property** = "deviceModel"
    3. **Operator** = "Starts With"
    4. **Value** = "Windows 365"
8. Select **Add expression** and enter the following:
    1. **Property** = “deviceModel”
    2. **Operator** = “Contains”
    3. **Value** = “2vCPU/4GB”
9. To validate that it works, select **Validate Rules (Preview)** &gt; **Add devices** &gt; select some Cloud PCs that have the 2vCPU/4GB RAM configuration, some Cloud PCs that have a different configuration, and some non-Cloud PC devices.
10. After the validation completes, select **Save** &gt; **Create**.
