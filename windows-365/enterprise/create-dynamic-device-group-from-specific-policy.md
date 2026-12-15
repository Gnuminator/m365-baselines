---
source: https://learn.microsoft.com/windows-365/enterprise/create-dynamic-device-group-from-specific-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9wv9My1cmFAMyxGNPS2gJ0ZA6yg="
last_modified: Sat, 05 Dec 2026 08:16:03 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-dynamic-device-group-from-specific-policy
sha256: 858622465841ca9a44ac267da0f6c6a8d8ae87de0acf88501f0f4c2270087e5c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a dynamic device group for containing all Cloud PCs from a specific provisioning policy

You can also apply the same set of policies to all Cloud PCs based on the same image and located in the same region. You can apply policies like this by creating a dynamic device group that contains all Cloud PCs provisioned from a specific provisioning policy.

For the example below, we use "UX Engineering" as the name of the provisioning policy. Anywhere you see "UX Engineering" replace it with the name of your provisioning policy.

In these steps, you’ll use the Enrollment Profile Name and Device Model device property to create the dynamic device group.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Groups** &gt; **New Group**. ![Screenshot of delete policy](media/create-dynamic-device-group-all-cloudpcs/create-group.png)
2. On the **New Group** page, choose **Security** for **Group type**.
3. Enter the following information:
    1. **Group name** = "All UX Engineering Cloud PC devices"
    2. **Group description** = "A dynamic device group containing all UX Engineering Cloud PC devices."
4. For **Membership type**, choose **Dynamic Device**.
5. Select **Add dynamic query**.
6. On the **Dynamic membership rules** page, enter the following:
    1. **Property** = "enrollmentProfileName"
    2. **Operator** = "Equals"
    3. **Value** = "UX Engineering"
7. If you used the same enrollment profile name for Windows Autopilot, Apple Device Enrollment, or Android Enterprise enrollment, then you may want to filter on Cloud PCs as well. To do so, select **+ Add expression** to create a second query. Enter the following information:
    - **And/Or** = "And"
    - **Property** = "deviceModel"
    - **Operator** = "Contains"
    - **Value** = "Cloud PC"
8. To validate that it works, select **Validate Rules (Preview)** &gt; **Add devices** &gt; select some Cloud PCs that were provisioned from the "UX Engineering" provisioning policy, some Cloud PCs that were provisioned from a different provisioning policy, and some non-Cloud PCs.
9. After the validation completes, select **Save** &gt; **Create**.
