---
source: https://learn.microsoft.com/windows-365/enterprise/add-device-images
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "uD62YDWHn3OI0mQcF74PFPOB7Po="
last_modified: Fri, 04 Dec 2026 08:55:00 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/add-device-images
sha256: b87ba2f1ae0c64ee65fc735b41899827821d8c83ce17543202d3b9c3ab99011e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add or delete custom device images for Windows 365

If you want to use a custom device image, you can add it into your Azure subscription and then use it for provisioning Cloud PCs. You can use standard Marketplace gallery images or [create your own custom managed image](/en-us/azure/virtual-machines/windows/capture-image-resource). To convert, use the steps to [export an image version to a managed disk](/en-us/azure/virtual-machines/managed-disk-from-image-version) and then [create an image from a managed disk](/en-us/azure/virtual-machines/windows/capture-image-resource#create-an-image-from-a-snapshot-using-powershell).

- Images should not contain Azure Virtual Desktop components, including Remote Desktop Agent Boot Loader, Remote Desktop Services Infrastructure Agent, Remote Desktop Services Infrastructure Geneva Agent, and Remote Desktop Services SxS Network Stack. Additionally, you can't import Windows 10 and Windows 11 Multisession images into Windows 365.
- If deploying a virtual machine in Azure to create your customized managed image, you must select the 'Standard' security type when creating the virtual machine. Managed Images do not support [Trusted Launch virtual machines](/en-us/azure/virtual-machines/trusted-launch#unsupported-features). If you decide to import a custom image from an Azure Compute Gallery, you should choose an image that has Trusted Launch enabled on the image definition.
- Data disks attached to your custom image aren't supported in Windows 365.
- For information about support for Windows 11 custom device images, see [What's New for Windows 365 Enterprise](whats-new#support-for-windows-11).
- You can also use existing built-in [gallery images](device-images#gallery-images) without customization for a stream-lined experience.

## Add a custom device image from an Azure managed image

You can upload the custom image to the Windows 365 service by following these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Provision Cloud PCs** &gt; **Custom images** &gt; **Add &gt; Managed image.**
3. In the **Add image** pane, provide the following information:

    - **Image name**: The name of the image you want to add. This name will show up in the list of Custom images in Intune.
    - **Image version**: A version number of the image with this format: Major(int).Minor(int).Patch(int) format. For example: 0.0.1, 1.5.13. This version will show up in the list of Custom images in Intune.
    - **Subscription**: Choose the Azure subscription where the image came from.
    - **Source Image**: Choose an image to add. The list will populate with all custom images from your chosen subscription that meet the prerequisites.
4. Select **Add** to add the image to your device image list.

After successfully uploading the image, you'll see the uploaded image when selecting an image to create a provisioning policy.

## Add a custom device image from an Azure Compute Gallery

Admins can also import custom images directly from an Azure Compute Gallery.

**Role/permissions required:**

Before you import an image, grant the **Windows 365** service principal [Compute Gallery Image Reader](/en-us/azure/role-based-access-control/built-in-roles/compute#compute-gallery-image-reader) access to the gallery.

**Who assigns it:** you must be signed in with an account that can create role assignments on the gallery — for example **Owner**, **User Access Administrator**, or **Role Based Access Control Administrator**.

**Who receives it:** the **Windows 365** service principal (application ID `0af06dc6-e4b5-4f28-818e-e78e62d137a5`). In some tenants this application is named **Cloud PC**.

To assign the role:

1. In the [Azure portal](https://portal.azure.com), open the Azure Compute Gallery that contains your image.
2. Select **Access control (IAM)** &gt; **Add** &gt; **Add role assignment**.
3. Assign the role. For detailed steps, see [Assign Azure Role Based Access](/en-us/azure/role-based-access-control/role-assignments-portal).
4. Select **Review + assign**.

You can upload the custom image to the Windows 365 service by following these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Provision Cloud PCs** &gt; **Custom images** &gt; **Add &gt; Azure Compute Gallery image**.

The admin will need to specify:

- **Image name:** The name of the image you want to add. This name will show up in the list of Custom images in Intune.
- **Image version:** A version number of the image with this format: Major(int).Minor(int).Patch(int) format. For example: 0.0.1, 1.5.13. This version will show up in the list of Custom images in Intune.
- **Subscription:** Choose the Azure subscription of the Azure Compute Gallery that contains the image.
- **Azure Compute Gallery:** Choose the name of the Azure Compute Gallery that contains the image.
- **Image definition:** Choose the image definition that contains the image. Note: this is populated automatically.
- **Image version:** Choose the image version that you want to upload.
- **Scope tag(s):** Adding a scope tag is optional.

Note that in order to import an Azure Compute Gallery image, the image definition should have the following options selected:

1. x64
2. Windows
3. Security type: Trusted Launch

## Delete a custom device image

You can delete a custom image from Windows 365 by following these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Provision Cloud PCs** &gt; **Custom images**.
2. On the **Device images** page, select the check box next to the image &gt; **Delete**.
3. Select **Yes** on the confirmation pop up to permanently delete the image.

Device images being used in a provisioning policy can't be deleted. Delete the provisioning policy first and then the associated device image.
