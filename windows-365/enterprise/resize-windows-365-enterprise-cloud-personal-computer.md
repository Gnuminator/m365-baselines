---
source: https://learn.microsoft.com/windows-365/enterprise/resize-windows-365-enterprise-cloud-personal-computer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t03IzD0h7AA/oRket4GyoCtQ47k="
last_modified: Sat, 05 Dec 2026 08:16:19 GMT
learn_updated_at: 2026-01-28T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/resize-windows-365-enterprise-cloud-personal-computer
sha256: 50c1a06c62226f0b460948c0fcb5a7c2b675da0b266d0001ce38b17b5fd24483
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resizing Windows 365 Enterprise Cloud PCs

### License Requirements and Group Considerations

When performing a Cloud PC resize for users that inherit a license from a group membership (group-based licensing), it's important to understand the requirements and the process that must be followed. Failure to complete these steps in the correct order may result in Cloud PCs entering a grace state or additional Cloud PCs being provisioned. It's therefore important that there are no changes to the user’s group membership until the resize operation is underway and the Resize pending license state is in place.

Assign a Discreet Group, which could be department-or persona-based Entra Security Group, with only users, and ensure that no direct license is assigned to any user, to the provisioning policy.

Example – **“sg-Engineering”** Entra Group, which is assigned to the Provisioning Policy.

![Diagram of the Windows 365 provisioning policy showing configuration details for the SgEngineering group, including image type, language settings, and assigned Entra Group.](media/resize-windows365-enterprise-cloud-pc/diagram-of-discreet-group-assignment.png)

For License assignment, we have Microsoft Entra Security Groups with users as members that require resizing. These groups have group-based license assignment in place:

![Diagram of the list of assigned Cloud PC license groups showing 2vCPU and 4vCPU group entries with IDs and security group status.](media/resize-windows365-enterprise-cloud-pc/diagram-of-license-assignment-with-group-licensing-for-users-requiring-resizing.png)

The initial state - with "Adele" user added to the 2 vCPU group-based license group. The user now has a provisioned 2 vCPU Cloud PC (CPC).

#### Resize Operation

1. Initiate the resize process under Device actions for all or a subset of Cloud PCs.

    ![Diagram of the Resize Cloud PC wizard showing OS selection, device type, device action, source size, target size, and maintenance windows option.](media/resize-windows365-enterprise-cloud-pc/diagram-of-resize-cloud-personal-computers-for-all-or-subset-device-actions.png)
2. The user’s Cloud PC will now be placed in the Resize pending license state, as can be seen in the Windows 365 provisioning Blade.

    ![Diagram of Cloud PC &quot;CPC-Adele-OA185&quot; is shown with the Contoso Marketing provisioning policy, Windows 11 Enterprise image, and a status of &quot;Resize pending license.&quot;](media/resize-windows365-enterprise-cloud-pc/diagram-of-cloud-personal-computers-in-resize-pending-license-state.png)
3. Remove the user from the original source Microsoft Entra group. If you don’t perform this step, a new Cloud PC will be provisioned with the original source license after you assign the target license.

>
> When using Microsoft Entra ID hybrid in your environment, after removing the user from the original group, you must wait until Microsoft Entra Connect synchronizes your on‑premises Active Directory with Microsoft Entra ID. This can take up to 30 minutes.
4. To commence the resizing process, add the user to the target Microsoft Entra group.

>
> No group was added to the initial provisioning policy, as the license assignment inheritance manages the new license update.
5. Status changes to **Resizing**.

    ![Diagram of Cloud PC &quot;CPC-Adele-OA185&quot; is shown with the Contoso Marketing provisioning policy, Windows 11 Enterprise image, and a status of &quot;Resizing.&quot;](media/resize-windows365-enterprise-cloud-pc/diagram-of-status-changes-to-resizing.png)
6. Final status - **Provisioned**.

    ![Diagram of Cloud PC &quot;CPC-Adele-OA185&quot; is shown with the Contoso Marketing provisioning policy, Windows 11 Enterprise image, and a status of &quot;Provisioned.&quot;](media/resize-windows365-enterprise-cloud-pc/diagram-of-final-status-provisioned.png)
