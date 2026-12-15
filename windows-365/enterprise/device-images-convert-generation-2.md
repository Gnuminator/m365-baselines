---
source: https://learn.microsoft.com/windows-365/enterprise/device-images-convert-generation-2
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ldZh6MqrjIMWZcDdt7BNcKzdkww="
last_modified: Sat, 05 Dec 2026 08:16:06 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/device-images-convert-generation-2
sha256: a7af1d8199e3ac93cdbc3c8c88bc178f9a529b631de2cba957e7cac99f45244d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Convert custom device images to Generation 2 virtual machines in Windows 365

To support Windows 11, your custom device images must be based on Generation 2 (Gen2) virtual machines (VMs). If you already have custom device images based on Generation 1 (Gen1) virtual machines, you can convert those custom device images by following the steps below. After you've completed these steps, all future Cloud PCs provisioned from the converted device image will be based on Generation 2 virtual machines.

Windows 365 won't prevent you from provisioning new Cloud PCs from existing custom images based on Generation 1 VMs. However, when you want to add new custom images, Windows 365 will only accept Generation 2-based images. Generation 2 VMs are required to support Windows 11.

There are four main steps to this process:

1. Create a new virtual machine
2. Convert the Master Boot Record to the GUID partition
3. Convert the disk to a fixed size and VHD format
4. Upload the converted virtual machine to Azure

## Create a new virtual machine

1. Make sure that Hyper-V is installed on your management PC. For information on how to install Hyper-V, see [Install Hyper-V on Windows](/en-us/virtualization/hyper-v-on-windows/quick-start/enable-hyper-v).
2. Download your existing custom image virtual hard drive (VHD) file from the Azure storage blob URL to your PC where you have Hyper-V available. The VHD file is the exact size of the OS disk, which can be a large file size. Make sure to use a fast, stable internet connection to download the VHD file, and prepare for long download times. For information on how to download a managed disk, see [Download a VHD from Azure](/en-us/azure/virtual-machines/windows/download-vhd#generate-download-url). You can also download the VHD by using [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/) directly, both as managed disk or storage blob VHDs.
3. Switch to your local PC and open Hyper-V Manager.
4. Under **Actions**, select **New** &gt; **Virtual Machine**. ![Screenshot of Hyper-V create vm](media/device-images-convert-generation-2/create-vm.png)
5. On the **Before You Begin** page, select **Next**.
6. On the **Specify Name and Location** page, type a friendly name, like CustomFinanceImageg2, and then select **Next**. ![Screenshot of Hyper-V specify name](media/device-images-convert-generation-2/specify-name.png)
7. On the **Specify Generation** page, select **Generation 1** (not **Generation 2**). Generation 2 is needed here to mount the disk and change the partition model to GUID Partition Table (GPT). Select **Next**. ![Screenshot of Specify Generation page](media/device-images-convert-generation-2/specify-generation.png) Hyper-V only supports Generation 2 images in VHDX and Generation 1 images in VHD. Azure only supports Generation 2 images in VHD. Therefore, we're creating a Generation 1 VHD image here in order to convert it to a Generation 2 VHD image.
8. On the **Assign Memory** page, set **Startup memory** to at least 1024 MB, preferably 4096 MB. Select **Next**. ![Screenshot of Hyper-V assign memory](media/device-images-convert-generation-2/assign-memory.png)
9. On the **Configure Networking** page, select **Default Switch** &gt; **Next**.
10. On the **Connect Virtual Hard Disk** page, select **Use an existing virtual hard disk**. ![Screenshot of connect virtual hard disk page](media/device-images-convert-generation-2/connect-virtual-hard-disk.png)
11. For **Location**, select **Browse** and select the VHD that you downloaded earlier.
12. Select **Next** and on the **Summary** page select **Finish**.

## Convert the Master Boot Record to the GUID partition

1. Create a WinPE media ISO. For instructions on how to create an ISO, see [Create bootable WinPE media](/en-us/windows-hardware/manufacture/desktop/winpe-create-usb-bootable-drive). Alternatively, boot from a Windows 11 ISO and press Shift + F10 to display a CMD prompt.
2. In Hyper-V Manager, under **Virtual Machines**, select the new VM, and then under **Actions** select **Settings**.
3. In the left navigation pane, under **IDE Controller 1**, select **DVD Drive**.
4. Under **DVD Drive**, under **Controller**, select **IDE Controller 1**.
5. Select **Image file** and browse to the new ISO file you created.
6. Select **OK**.
7. Under **Actions**, select **Start**.
8. Wait for the wpeinit command prompt to open.
9. To convert the Master Boot Record (MBR) to the GUID Partition Table (GPT) partition, run the following two commands in the wpeinit window. The GPT is the new standard for Generation 2 based VMs.
    1. To determine the correct disk for conversion and validate it, run `mbr2gpt /validate /disk:0`.
    2. To convert the disk to the GUID Partition Table (GPT), run `mbr2gpt /convert /disk:0` For more information on MBR2GPT, see the [MBR2GPT.exe documentation](/en-us/windows/deployment/mbr-to-gpt).
10. After the commands run successfully, move on to the next step.

## Convert the disk to a fixed size and VHD format

1. Shut down the virtual machine.
2. In Hyper-V Manager, select the new virtual machine &gt; **Edit disk** (under **Actions**).
3. On the **Before You Begin** page, select **Next**.
4. On the **Locate Disk** page, **Browse** to the location of the converted disk &gt; **Next**.
5. On the **Choose Action** page, select **Compact** &gt; **Finish**. ![Screenshot of choose compact action](media/device-images-convert-generation-2/choose-action-compact.png)
6. After the process completes, select the new virtual machine again &gt; **Edit disk**.
7. On the **Before You Begin** page, select **Next**.
8. On the **Locate Disk** page, **Browse** to the location of the converted disk &gt; **Next**.
9. On the **Choose Action** page, select **Convert** &gt; **Next**. ![Screenshot of choose convert action](media/device-images-convert-generation-2/choose-action-convert.png)
10. On the **Choose Disk Format** page, select **VHD** &gt; **Next**. ![Screenshot of choose VHD disk format](media/device-images-convert-generation-2/choose-disk-format-vhd.png)
11. On the **Choose Disk Type** page, select **Fixed size** &gt; **Next**. ![Screenshot of choose fixed disk type](media/device-images-convert-generation-2/choose-disk-type-fixed.png)
12. On the **Configure Disk** page, **Browse** to a new location for the disk to be created &gt; **Next**. ![Screenshot of saving the disk](media/device-images-convert-generation-2/save-disk.png)
13. On the **Summary** page, confirm all of the details are correct and select **Finish**.
14. After the process completes, dismount the WinPE ISO by following these steps:
    1. In Hyper-V Manager, under **Virtual Machines**, select the new VM, and then under **Actions** select **Settings**.
    2. In the left navigation pane, select **IDE Controller 1**.
    3. Under **DVD Drive**, under **Controller**, select **IDE Controller 1**.
    4. Select **OK**.

## Upload the converted VHD to Azure

1. Upload the converted VHD back to Azure. You can use [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/). For other upload options, see [Upload a generalized Windows VHD and use it to create new VMs in Azure](/en-us/azure/virtual-machines/windows/upload-generalized-managed).
    Note

    Make sure that the VHD remains **VHD in fixed size**. **VHDX as format** isn’t supported on Azure.
2. Go to the [Azure portal](https://portal.azure.com), open **Images** &gt; **Create**.
3. Fill in the required fields and make sure to select **Gen 2** for **VM generation**.
4. Select **Review + Create**.
5. (Optional) After the image is created, you can upload it. For instructions on how to upload, see [Upload a VHD to Azure or copy a managed disk to another region - Azure PowerShell](/en-us/azure/virtual-machines/windows/disks-upload-vhd-to-managed-disk-powershell).
6. You can now add the device image to Windows 365.
