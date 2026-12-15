---
source: https://learn.microsoft.com/windows-365/enterprise/edit-provisioning-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4WzOD/xq6h9m2dk6yC4eHlXQ+3o="
last_modified: Fri, 04 Dec 2026 15:59:37 GMT
learn_updated_at: 2026-11-11T00:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/edit-provisioning-policy
sha256: e1bd18824d9f5586e6e28f938485c7ab730e624b89500e1287615dee9879fdb6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edit provisioning policies for Windows 365

You can update provisioning policies to change assignments or key attributes, like image and network connection.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies** &gt; select a policy.
2. On the provisioning policy page, under **Properties**, you can edit the **General** information, **Image**, and **Assignments** by selecting **Edit** next to each header.

If you change the network, image, region or single sign-on configuration in a provisioning policy, no change occurs for previously provisioned Cloud PCs. Newly provisioned or reprovisioned Cloud PCs will honor the changes in your provisioning policy. To change the image of previously provisioned Cloud PCs to align with the changes, you must reprovision those Cloud PCs. To change the network, region or single sign-on of previously provisioned Cloud PCs to align with the changes, you must apply the current configuration.

If you edit the name of the provisioning policy in the **General** information, the following applies:

- Any Cloud PC in the All Cloud PCs node applies the new policy name updated in the Provisioning policy column.
- New Cloud PCs created from the provisioning policy apply the new name registered as the device’s enrollmentProfileName in Microsoft Entra ID and Microsoft Intune. The enrollmentProfileName property for Cloud PCs applies only during initial enrollment. If you change the name of a provisioning policy, update any dynamic device group rules that use the enrollmentProfileName property. This ensures the rules continue to include the correct Cloud PCs.

    - **Property** = enrollmentProfileName
    - **Operator** = Equals
    - **Value** = &lt;New name for provisioning policy&gt;

If you assign new users to the provisioning policy, and these users have a valid Cloud PC license, provisioning automatically occurs.

If you remove users from the provisioning policy assignment:

- The [grace period](device-management-overview#column-details) is triggered for Enterprise Cloud PCs.
- Windows 365 Flex Cloud PCs in Dedicated mode are immediately deprovisioned.
- Windows 365 Flex Cloud PCs in Shared mode remain unchanged.

Note

For Windows 365 Enterprise Cloud PCs, you can move selected existing Cloud PCs to another supported region or network without changing the provisioning policy. Use the **Move** device action when you want to change the location or network configuration of selected Enterprise Cloud PCs.

Use **Apply this configuration** when you want to apply a provisioning policy region or network configuration change to existing Cloud PCs.

For more information and to determine which option to use, see [Cloud PC Move](move-cloud-pc).

## Apply the current configuration for Enterprise and Windows 365 Flex in Dedicated mode

Important

A Cloud PC moved by using the [Move device action](move-cloud-pc#move-enterprise-cloud-pcs-by-using-the-move-device-action-preview) can have a region or network configuration that's different from the configuration in its associated provisioning policy. If that Cloud PC is later [reprovisioned](reprovision-cloud-pc), the provisioning policy configuration is applied.

To apply a configuration change to existing Cloud PCs:

1. Modify and save the changes to an existing provisioning policy.
2. From the policy page, select **Apply this configuration**.
3. Select the configuration change to apply to existing Cloud PCs from the available list including:
    1. Region.
    2. Single sign-on.
4. Select Apply.

Important

- When you apply a new region, Cloud PCs are shutdown during the application process for the targeted Cloud PCs. Users are disconnected and any unsaved work is lost.
- When you apply single sign-on, Cloud PCs deployed before April 2023 are shutdown during the application process. As this operation takes time, applying SSO to a large number of Cloud PCs can restart the VMs over a long period of time and won't complete immediately.

## Apply the current configuration for Windows 365 Flex in Shared mode

To apply a configuration to existing Cloud PCs:

1. Modify and save the changes to an existing provisioning policy.
2. From the policy page, select **Reprovision**.
3. Select the percentage of Cloud PCs that you want to make sure is available for user connections.
4. Select **Continue**.

Important

- When you apply a new configuration via the **Reprovision** operation, Cloud PCs are shut down and replaced with new Cloud PCs. Users won't be disconnected if the Cloud PC is in use. Cloud PCs wait for the user to disconnect before reprovisioning.
- If you don't bulk **Reprovision** after making provisioning policy changes, any policy changes (for example a new image) will not apply on new Cloud PCs added to the pool, or to devices that are individually reprovisioned with a device action.
- It is not possible to Enable or Disable User Experience Sync on active assignments. To enable this feature, you must first remove the assignment, including all the provisioned shared Cloud PCs within the policy, enable User Experience Sync and then recreate the assignment.
