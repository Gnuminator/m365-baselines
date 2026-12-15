---
source: https://learn.microsoft.com/windows-365/enterprise/restrict-office-365-cloud-pcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CwoWVU0rwBCsHaUoOv4fW5sCLX0="
last_modified: Sat, 05 Dec 2026 00:02:30 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/restrict-office-365-cloud-pcs
sha256: 4e7e262b73b1ef9b08166a3d4c25232db492b9555d848a44c7e209254eae7430
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restrict Office 365 services to Cloud PCs

Administrators can deny access to Office 365 services on any device other than a Cloud PC. To do so, you can configure Microsoft Entra Conditional Access policies and [device filters](/en-us/azure/active-directory/conditional-access/concept-condition-filters-for-devices) as described in this article. By following these steps, you can make sure that users use their Cloud PCs as their primary device. In this way, you can improve security for your corporate resources and services.

This article describes how to limit access to Office 365 services. You can use the same strategy with any cloud service that uses Microsoft Entra ID as the authentication source.

1. Create a Microsoft Entra security group to manage which users are controlled by the new policy. Add to this group all the Cloud PC users who will be subjected to the new policy. Only users in this group will be restricted to using Cloud PCs when accessing Office 365 services. If you want to change a user’s access, you can just remove them from this group.
2. Sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Endpoint security** &gt; **Conditional Access** &gt; **Create new policy**.

    ![Create Conditional Access policy screen shot](media/restrict-office-365-cloud-pcs/create-conditional-policy.png)
3. Type a **Name** for your new Conditional Access policy. For example, “Restrict Office 365 access to CPCs”.
4. Select **0 users and groups selected** &gt; **Include** &gt; **Select users and groups** &gt; **Users and groups** &gt; select the Microsoft Entra security group that you created &gt; **Select**.

    ![Select group screen shot](media/restrict-office-365-cloud-pcs/select-group.png)
5. Select **No target resources selected** &gt; **Include** &gt; **Select apps** &gt; **None** (under **Select**) &gt; search for and select **Office 365** &gt; **Select**.

    ![Select apps to include](media/restrict-office-365-cloud-pcs/include-apps.png)
6. Select **Exclude** &gt; **None** (under **Select excluded cloud apps**) &gt; search for and select **Azure Virtual Desktop** and **Windows 365** apps &gt; **Select**.
7. Select **0 conditions selected** (under **Conditions**) &gt; **Not configured** (under **Filter for devices**).
8. In the **Filter for devices** pane:

    1. Set **Configure** to **Yes**.
    2. Select **Exclude filtered devices from policy**.
    3. Select the dropdown option under **Property** &gt; **Model**.
    4. Select the dropdown option under **Operator** &gt; **Starts with**.
    5. In the text box under **Value**, type the value as **Cloud PC**. If the Cloud PC naming conventions change, change the filter value to match the device names.
    6. Select **Done** to set the filter.

    ![Configure filtering devices](media/restrict-office-365-cloud-pcs/filter-devices-configure.png)

    You can set more options in this policy as needed, but such additions are outside the scope of this article.
9. Select **0 controls selected** (under **Grant**) &gt; **Block Access** &gt;**Select**.
10. Select **On** (under **Enable policy**). This policy will restrict users from accessing Office 365 services on non-Cloud PC devices. You may want to select **Report-only** to monitor the policy and build confidence prior to enforcing it.
11. Select **Create** to complete the creation of policy.

Note

If you have configured a provisioning policy to **Use Microsoft Entra single sign-on**, you may need to also add the **Microsoft Remote Desktop** to the exclude list in Step 6 for single sign-on connections to work as expected.

## Other devices

This sample policy can be extended to meet other use cases, like also permitting access to Office 365 services from users' mobile and tablet devices. To do so, make the following changes to the policy:

1. On the policy page, select the text under **Conditions** &gt; **Not configured** (under **Device Platforms**).
2. Select **Yes** to turn on the configuration option.
3. Select **Include** &gt; **Any device**.
4. Select **Exclude** &gt; **Android** and **iOS**.
5. Select **Done** to set the filter.
6. Select **Save**.
