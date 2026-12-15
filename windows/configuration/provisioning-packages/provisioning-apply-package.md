---
source: https://learn.microsoft.com/windows/configuration/provisioning-packages/provisioning-apply-package
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "pH5quAT7WY0/whwb8nJavvCHCLw="
last_modified: Fri, 04 Dec 2026 09:40:57 GMT
learn_updated_at: 2024-07-09T22:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/provisioning-packages/provisioning-apply-package
sha256: b3653b51667dc2cc14e619de8c56fcdd0798426b8ef732bc5f7324504d01ab60
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Apply a provisioning package

Provisioning packages can be applied to a device during initial setup (out-of-box experience or "OOBE") and after ("runtime").

Note

- Applying a provisioning package to a desktop device requires administrator privileges on the device.
- You can interrupt a long-running provisioning process by pressing ESC.
- In addition to the following methods, you can use the PowerShell cmdlet [Install-ProvisioningPackage](/en-us/powershell/module/provisioning/Install-ProvisioningPackage) with `-LogsDirectoryPath` to get logs for the operation.

## During initial setup

To apply a provisioning package from a USB drive during initial setup:

1. Start with a device on the initial setup screen. If the device goes past this screen, reset the device to start over. To reset, go to **Settings** &gt; **System** &gt; [**Recovery**](ms-settings:recovery) &gt; **Reset this PC**.

    ![The first screen when setting up a new PC.](images/oobe.png)
2. Insert the USB drive. If nothing happens when you insert the USB drive, press the Windows key five times.

    - If there's only one provisioning package on the USB drive, the provisioning package is applied. See step 5.
    - If there's more than one provisioning package on the USB drive, Windows setup recognizes the drive and asks how you want to provision the device. Select **Install provisioning package** and select **Next**.

    ![What would you like to do?](images/provisioning-oobe-choice.png)
3. Select the provisioning package (`.ppkg`) that you want to apply, and select **Yes**.

    ![Choose a package.](images/provisioning-oobe-choose-package.png)
4. The selected provisioning package is applied to the device.

    ![Setting up your PC.](images/provisioning-oobe-installing.png)
5. Wait for the device to load and begin applying the provisioning package. After you see "You can remove your removable media now!" you can remove your USB drive. Windows continues to provision the device.

## After initial setup

Provisioning packages can be applied after initial setup through Windows settings or by double-clicking a provisioning package.

### Windows Settings

1. Insert the USB drive, then navigate to **Settings** &gt; **Accounts** &gt; [**Access work or school**](ms-settings:workplace) &gt; **Add or remove a provisioning package** &gt; **Add a package**.

    ![Add or remove a provisioning package.](images/provisioning-runtime-manage-packages.png)
2. Choose the method you want to use, such as **Removable Media**.

    ![Choose a method.](images/provisioning-runtime-choose-package.png)
3. Select the provisioning package (`.ppkg`) that you want to apply, and select **Add**.

    ![Select and add a package.](images/provisioning-runtime-add-package.png)
4. Provisioning packages require administrator privileges as they can modify system policies and run scripts at the system level. Ensure you trust the package you're installing before accepting the User Account Control (UAC) prompt. Select **Yes**.

    ![Do you want to allow changes to your device?](images/provisioning-runtime-uac.png)
5. The provisioning runtime asks if the package is from a source you trust. Verify that you're applying the correct package and that it's trusted. Select **Yes, add it**.

    ![Do you trust this package?](images/provisioning-runtime-trust.png)

### Apply Directly

To apply a provisioning package directly, such as from a USB drive, folder, network, or SharePoint site:

1. Navigate to the provisioning package and double-click it to begin the installation.

    ![Double-click package to being installation.](images/provisioning-runtime-click-to-install.png)
2. Provisioning packages require administrator privileges as they can modify system policies and run scripts at the system level. Ensure you trust the package you're installing before accepting the UAC prompt. Select **Yes**.

    ![Do you want to allow changes to your device?](images/provisioning-runtime-uac.png)
3. The provisioning runtime asks if the package is from a source you trust. Verify that you're applying the correct package and that it's trusted. Select **Yes, add it**.

    ![Do you trust this package?](images/provisioning-runtime-trust.png)
