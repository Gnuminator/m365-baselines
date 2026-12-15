---
source: https://learn.microsoft.com/hololens/hololens-provisioning
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "trW+B/55SIWKlJTg2OyJtFDfAhk="
last_modified: Sat, 05 Dec 2026 22:12:50 GMT
learn_updated_at: 2025-03-10T05:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/hololens/hololens-provisioning
sha256: c8e0551daa374bb83788f093a2677ae2fb1e64f4744d7602fa76cdce7410e02b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure HoloLens by using a provisioning package (HoloLens)

[Windows provisioning](/en-us/windows/configuration/provisioning-packages/provisioning-packages) makes it easy for IT administrators to configure end user devices without imaging. Windows Configuration Designer is a tool for configuring images and runtime settings that are then built into provisioning packages.

Some of the HoloLens configurations that you can apply in a provisioning package include the following:

- Upgrade HoloLens (1st gen) to [Windows Holographic for Business](/en-us/previous-versions/mixed-reality/hololens-1/hololens1-upgrade-enterprise)
- Set up a local account
- Set up a Wi-Fi connection
- Apply certificates to the device
- Enable Developer Mode
- Configure Kiosk mode by following our [detailed instructions](hololens-kiosk?tabs=ppkgmak#steps-in-configuring-kiosk-mode-for-hololens).

## Provisioning package HoloLens wizard

The HoloLens wizard helps you configure the following settings in a provisioning package:

- Upgrade HoloLens (1st gen) from Windows Holographic to the Enterprise edition, Windows Holographic for Business

    Note

    These settings can only be applied to HoloLens (1st gen) if the provisioning package includes an edition upgrade license to Windows Holographic for Business, or if the device has [already been upgraded to Windows Holographic for Business](/en-us/previous-versions/mixed-reality/hololens-1/hololens1-upgrade-enterprise).
- Configure the HoloLens first experience (OOBE)
- Configure the Wi-Fi network
- Enroll the device in Microsoft Entra ID, or create a local account
- Add certificates
- Enable Developer Mode
- Configure kiosk mode by following our [detailed instructions](hololens-kiosk?tabs=ppkgmak#steps-in-configuring-kiosk-mode-for-hololens).

Warning

You must run Windows Configuration Designer on Windows 10 to configure Microsoft Entra enrollment using any of the wizards.

Provisioning packages can include management instructions and policies, custom network connections and policies, and more.

Tip

Use the desktop wizard to create a package with the common settings, then switch to the advanced editor to add other settings, apps, and policies.

## Download Windows Configuration Manager

Download Windows Configuration Manager [from the Microsoft Store](https://www.microsoft.com/store/apps/9nblggh4tx22). It includes HoloLens 2 capabilities.

If you know you'll be using an offline PC, first download and install the [Windows Assessment and Deployment Kit (ADK) for Windows 10](https://developer.microsoft.com/windows/hardware/windows-assessment-deployment-kit), then select **Configuration Designer** from the **Select the features you want to install** dialog box. ADK doesn't include HoloLens 2 capabilities, so follow the [offline app installation instructions](hololens-recovery#download-arc-without-using-the-app-store) for Advanced Recovery Companion, then select **Make Windows Configuration Designer**.

## Create the provisioning package

1. Open Windows Configuration Designer (by default, %windir%\Program Files (x86)\Windows Kits\10\Assessment and Deployment Kit\Imaging and Configuration Designer\x86\ICD.exe).

    ![Enter project details.](images/icd-create-options-1703.png)
2. Select **Provision HoloLens devices**, select your HoloLens device, and select **Next**.
3. Name your project and select **Finish**.

    ![ICD start options.](images/example-project.png)
4. Read the instructions on the **Getting started** page and select **Next**. The pages for desktop provisioning walk you through the following steps.

    ![Getting started.](images/wcd-steps.png)

Important

When you build a provisioning package, you may include sensitive information in the project files and in the provisioning package (.ppkg) file. Although you have the option to encrypt the .ppkg file, project files are not encrypted. You should store the project files in a secure location and delete the project files when they are no longer needed.

### Configure settings

#### 1. Set up device
![Select enterprise license file and configure OOBE](images/set-up-device-details.png)
Browse to and select the Enterprise license file to upgrade the HoloLens edition. You can also toggle **Yes** or **No** to hide parts of the first experience.

To set up the device without the need to connect to a Wi-Fi network, toggle **Skip Wi-Fi setup** to **On**, then select a region and timezone in which the device will be used.

#### 2. Set up network
![Enter network SSID and type](images/set-up-network-details-desktop.png)
In this section, you can enter the details of the Wi-Fi wireless network that the device should automatically connect to. To do this, select **On**, enter the SSID, the network type (**Open** or **WPA2-Personal**), and (if **WPA2-Personal**) the password for the wireless network.

#### 3. Add accounts
![Join  Microsoft Entra ID or create a local account](images/account-management-details.png)
You can join the device to Microsoft Entra, or create a local account on the device. Before you use a Windows Configuration Designer wizard to configure bulk Microsoft Entra enrollment, [set up Microsoft Entra join in your organization](/en-us/azure/active-directory/devices/azureadjoin-plan#configure-your-device-settings).

The **maximum number of devices per user** setting in your Microsoft Entra tenant determines how many times the bulk token that you get in the wizard can be used. To join the device to Microsoft Entra, select that option and enter a friendly name for the bulk token you'll get using the wizard. Set an expiration date for the token (maximum is 30 days from the date you get the token). Select **Get bulk token**. In the **Let's get you signed in** window, enter an account that has permissions to join a device to Microsoft Entra, and then the password. Select **Accept** to give Windows Configuration Designer the necessary permissions.

To create a local account, select that option and enter a user name and password.

#### 4. Add certificates
![Add a certificate](images/add-certificates-details.png)
To provision the device with a certificate, select **Add a certificate**. Enter a name for the certificate, and then browse to and select the certificate to be used.

#### 5. Set up for developers
![Developer setup](images/developer-setup-details.png)
Toggle **Yes** or **No** to enable Developer Mode on the HoloLens. [Learn more about Developer Mode.](/en-us/windows/uwp/get-started/enable-your-device-for-development#developer-mode) While Developer Mode is not suggested for deployments at scale, once you have enabled Developer Mode you can also choose to set Device Portal login credentials.

#### 6. Finish
![Finish details](images/finish-details.png)
Do not set a password to protect your provisioning package. If the provisioning package is protected by a password, provisioning the HoloLens device will fail.

After you're done, select **Create**. It only takes a few seconds. When the package is built, the location where the package is stored is displayed as a hyperlink at the bottom of the page.

## Create a provisioning package for HoloLens by using advanced provisioning

Note

To successfully apply a provisioning package that you create in **Advanced provisioning** to a HoloLens (1st gen), you do not need to include an edition upgrade license to Windows Holographic for Business. [See more on Windows Holographic for Business for HoloLens (1st gen)](/en-us/previous-versions/mixed-reality/hololens-1/hololens1-upgrade-enterprise).

1. On the Windows Configuration Designer start page, select **Advanced provisioning**.
2. In the **Enter project details** window, specify a name for your project and the location for your project. Optionally, enter a brief description to describe your project.
3. Select **Next**.
4. In the **Choose which settings to view and configure** window, select **Windows 10 Holographic**, and then select **Next**.
5. Select **Finish**.
6. Expand **Runtime settings** and customize the package by using any of the settings described later in this article.

    Important

    (For Windows 10, version 1607 only) If you create a local account in the provisioning package, you must change the password using the **Settings** app every 42 days. If the password is not changed during that period, the account might be locked out and unable to sign in. If the user account is locked out, you must [perform a full device recovery](https://developer.microsoft.com/windows/mixed-reality/reset_or_recover_your_hololens#perform_a_full_device_recovery).
7. Select **File** &gt; **Save**.
8. Read the warning that project files may contain sensitive information, and select **OK**.

    Important

    When you build a provisioning package, you may include sensitive information in the project files and in the provisioning package (.ppkg) file. Although you have the option to encrypt the .ppkg file, project files are not encrypted. You should store the project files in a secure location and delete the project files when they are no longer needed.
9. Select **Export** &gt; **Provisioning package**.
10. Change **Owner** to **IT Admin**. This sets the precedence of this provisioning package higher than provisioning packages applied to this device from other sources. Select **Next**.
11. Set a value for **Package Version**.

    Tip

    You can make changes to existing packages and change the version number to update previously applied packages.
12. On the **Select security details for the provisioning package**, select **Next**.

    Warning

    If you encrypt the provisioning package, provisioning the HoloLens device will fail.
13. Select **Next** to specify the output location where you want the provisioning package to go once it's built. By default, Windows Configuration Designer uses the project folder as the output location.

    Optionally, you can select **Browse** to change the default output location.
14. Select **Next**.
15. Select **Build** to start building the package. The project information is displayed in the build page and the progress bar indicates the build status.
16. When the build completes, select **Finish**.

## Apply a provisioning package to HoloLens during setup

HoloLens 2 devices on Windows Holographic, version 2004 or build [19041.1103](hololens-release-notes-2004#windows-holographic-version-2004) or later, may use a USB drive to apply a provisioning package. Copy the .ppkg file to the root of the USB drive. Provisioning packages will only be applied if they’re in the root of the USB drive. Multiple provisioning package present will be applied sequentially.

HoloLens 2 devices on [Windows Holographic version 20H2](hololens-release-notes-2004#windows-holographic-version-20h2) or later have newer features to help streamline and simplify this process making it automatic. Please review the following sections:

- [Auto-launch provisioning from USB](hololens-provisioning#auto-launch-provisioning-from-usb)
- [Auto-confirm provisioning packages in OOBE](hololens-provisioning#auto-confirm-provisioning-packages-in-oobe)
- [Automatic provisioning without using UI](hololens-provisioning#automatic-provisioning-without-using-ui)

1. Use the USB cable to connect the device to a PC (or USB drive for HoloLens 2 as mentioned above), and then start the device. Do not continue past the **First interactable moment** page of OOBE.

    - On HoloLens (1st gen), this page contains a blue box.
    - On HoloLens 2, this page contains a hummingbird.
2. Briefly press and release the **Volume Down** and **Power** buttons simultaneously.
3. HoloLens shows up as a device in File Explorer on the PC.
4. In File Explorer, drag and drop the provisioning package (.ppkg) onto the device storage.
5. Briefly press and release the **Volume Down** and **Power** buttons simultaneously again while on the **First interactable moment** page of OOBE.
6. The device asks you if you trust the package and would like to apply it. Confirm that you trust the package.
7. You will see whether the package was applied successfully or not. If it failed, you can fix your package and try again. If it succeeded, proceed with OOBE.

Note

If the device was purchased before August 2016, you will need to sign in to the device by using a Microsoft account, get the latest operating system update, and then reset the operating system in order to apply the provisioning package.

### Auto-launch provisioning from USB

These automated processes allow for less user interaction when USB Drives with Provisioning Packages are used during OOBE.

Before this release, users had to launch the provisioning screen manually during OOBE to provision using a button combination. Now they can skip the button combination by using a Provisioning Package on a USB storage drive.

1. Plug in the USB drive with the provisioning package during OOBE’s first intractable moment.
2. When the device is ready to be provisioned, it will automatically open the prompt with the provisioning page.

Note

If a USB drive is left plugged in while the device is booting, OOBE will enumerate existing USB storage device and watch for additional ones being plugged in.

Read up on [applying provisioning packages during OOBE](hololens-provisioning#apply-a-provisioning-package-to-hololens-during-setup).

### Auto-confirm provisioning packages in OOBE

These automated processes allow for less user interaction. When the Provisioning Package page is displayed, it will automatically apply all packages listed.

When the provisioning main screen comes up, OOBE will count down 10 seconds before automatically starting applying all provisioning packages. Users can still confirm or cancel within the 10 seconds after verifying the packages they expected.

### Automatic provisioning without using UI

These combined automatic processes allow for reduced device interactions for provisioning.

By combining the auto-launch of provisioning from USB devices and the auto-confirmation of provisioning packages, a user can provision HoloLens 2 devices automatically without using the device's UI or even wearing the device. You may continue to use the same USB drive and provisioning package for multiple devices. This is useful for deploying multiple devices at once in the same area.

1. [Create a Provisioning Package](hololens-provisioning) using [Windows Configuration Designer](https://www.microsoft.com/store/productId/9NBLGGH4TX22).
2. Copy the package to a USB storage drive.
3. [Flash your HoloLens 2](hololens-insider#ffu-download-and-flash-directions) to [19041.1361 or newer build](https://aka.ms/hololens2previewdownload).
4. When [Advanced Recovery Companion](https://www.microsoft.com/store/productId/9P74Z35SFRS8) has completed flashing your device unplug your USB-C cable.
5. Plug in your USB drive to the device.
6. When the HoloLens 2 device boots into OOBE it will automatically detect the provisioning package on the USB drive and launch the provisioning page.
7. After 10 seconds the device will automatically apply the provisioning package.

Your device is now configured and will display the Provisioning Successful screen.

## Apply/Remove a provisioning package to HoloLens after setup

Note

These steps apply to all HoloLens 2 devices and HoloLens (1st gen) devices on Windows Holographic, version 1809 and above.

On your PC, follow these steps:

1. Create a provisioning package as described at [Create a provisioning package for HoloLens using the HoloLens wizard](hololens-provisioning).
2. Connect the HoloLens device to a PC by using a USB cable. HoloLens shows up as a device in File Explorer on the PC.
3. Drag and drop the provisioning package to the Documents folder on the HoloLens.

On your HoloLens, follow these steps:

1. Go to **Settings** &gt; **Accounts** &gt; **Access work or school**.
2. In **Related Settings**, select **Add or remove a provisioning package**.
3. On the next page, select **Add a package** to launch the file picker and select your provisioning package. If the folder is empty, make sure you select **This Device** and select **Documents**.

After your package has been applied, it shows up in the list of **Installed packages**. To view the package details or to remove the package from the device, select the listed package.

## What you can configure

Provisioning packages make use of configuration service providers (CSPs). If you're not familiar with CSPs, see [Introduction to configuration service providers (CSPs) for IT pros](/en-us/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers).

In Windows Configuration Designer, when you create a provisioning package for Windows Holographic, the settings in **Available customizations** are based on [CSPs that are supported in Windows Holographic](/en-us/windows/client-management/mdm/configuration-service-provider-reference#csps-supported-in-hololens-devices). The following table describes settings that you might want to configure for HoloLens.

![Common runtime settings for HoloLens.](images/icd-settings.png)

| Setting | Description |
| --- | --- |
| **Certificates** | Deploy a certificate to HoloLens. |
| **ConnectivityProfiles** | Deploy a Wi-Fi profile to HoloLens. |
| **EditionUpgrade** | [Upgrade to Windows Holographic for Business.](/en-us/previous-versions/mixed-reality/hololens-1/hololens1-upgrade-enterprise) |
| **Policies** | Allow or prevent developer mode on HoloLens. [Policies supported by Windows Holographic for Business](/en-us/windows/client-management/mdm/policy-configuration-service-provider#hololenspolicies) |

## App install via Provisioning Package

Apps can be installed via provisioning packages on HoloLens 2 devices. This allows for an easily re-useable package you can use to help you distribute your apps. Read the full instructions for [deploying apps via Provisioning Packages](app-deploy-provisioning-package).

Note

HoloLens (1st gen) has limited support installing apps (**UniversalAppInstall**) by using a provisioning package. HoloLens (1st gen) devices only support installing an app via PPKG only during OOBE and only with user context installs.
