---
source: https://learn.microsoft.com/intune-education/windows-autopilot-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "E+DcHON6Qc2309wY6SHQ/ZHQiIs="
last_modified: Sat, 05 Dec 2026 20:45:19 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/windows-autopilot-setup
sha256: 4345d12091e1cd762e1764158fbeecd7084a87bc6bf5362d7b6eaf478cc5ecfa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Intune for Education devices with Windows Autopilot - Intune for Education

**Applies to**:

- Windows

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

Windows Autopilot is a cloud-based provisioning technology that's used in schools to set up and preconfigure new devices, getting them ready for productive use during the school year. Windows Autopilot was designed with school IT departments in mind and provides:

- Easy device setup: Students power on their devices, connect them to the internet, and sign in. Windows Autopilot automatically configures each device from the cloud and gets them ready for the classroom.
- Time and cost savings in large-scale deployments: Students and teachers can provision devices themselves. IT departments no longer need to set up provisioning in large warehouses and hire a fleet of technicians to set up student PCs.
- Always up to date: Custom images and provisioning packages on USBs can quickly become outdated. With Windows Autopilot, student PCs always get configured with the latest Intune policies and apps.
- Easy reset: Initiate a remote Windows Autopilot Reset from Intune for Education to quickly reset student PCs that are having issues. During a reset, all apps, settings, and user data are removed while the devices remain enrolled in Microsoft Entra ID and Intune. After the wipe, student PCs automatically receive the latest Intune policies, which prepares them for the classroom again.

    ![An infographic titled &quot;3 Steps to classroom-ready with Windows Autopilot for EDU&quot; that shows the high-level steps to set up devices, from hardware vendor to first day of class.](media/windows-autopilot-graphic-1910.png)

## Autopilot deployment in user-driven mode

Intune for Education supports Windows Autopilot deployment profiles in user-driven mode. User-driven mode simplifies the out-of-the-box (OOBE) experience so that students and teachers can easily configure their devices. During setup, they're walked through a series of screens that instruct them to:

1. Plug in the device and turn it on.
2. Choose a language.
3. Choose a keyboard.
4. Optionally choose a second keyboard.
5. Connect to a Wi-Fi network with internet access, or connect to a wired network.
6. Type in the school's username and password.

When they get to the enrollment status page, the device locks until setup is complete.

## Prerequisites

Complete these requirements before you begin Windows Autopilot setup in Intune for Education.

1. Meet Windows Autopilot requirements: Make sure your school and devices meet [the software, networking, licensing, and configuration requirements](/en-us/autopilot/requirements) for Windows Autopilot.
2. Determine user permissions: During registration, a [Microsoft partner](https://partner.microsoft.com/) assigns group tags to your devices. If you require different user permissions on different devices, instruct your partner to split the devices into two group tags, according to permissions. Provide names for each group. For example, if teachers get admin permissions on devices and students don't, you could name one group *Contoso Teachers*, and name another *Contoso Students*.
3. Order and register your devices: After you or the Microsoft partner orders the devices from the OEM provider, register the devices for the Autopilot deployment service. Connect with a partner through [Microsoft Partner Center](https://partner.microsoft.com) and work with them to register the devices. The partner obtains a CSV with the devices' information from the OEM and then uploads it to Partner Center.

    Note

    You can manually register devices with Windows Autopilot, but we recommend you work with someone to auto-register devices. The manual process is primarily for testing and evaluation scenarios and requires you to harvest and upload the hardware hashes from devices. The Microsoft Endpoint Configuration Manager and Windows PowerShell methods can't be used to capture hardware hashes from devices running Windows 11 SE. For more information, see [Manually register devices with Windows Autopilot](/en-us/autopilot/add-devices).
4. Set up your tenant for [Intune for Education](edu-tenant-general-settings) and configure [School Data Sync (SDS)](/en-us/schooldatasync/school-data-sync-overview): After it syncs your school's information, SDS automatically creates a group for each school in the district, and creates student and teacher groups.
5. Configure school branding: Go to the Microsoft Entra admin center to add your organization's branding to your school devices. For instructions, see [Customize your Microsoft Entra sign-in page](/en-us/entra/fundamentals/how-to-customize-branding).

### Things to consider

Factors such as network and number of devices can affect or delay your setup experience.

- Multiple student devices download data at the same time, which could overload your network.
- All devices need to be plugged in or fully charged, which could be a challenge at scale.
- Configuration can take up to one hour per device. It could take even longer if they're downloading large apps, such as Office, or if multiple students are using the same network.

## Create dynamic group for Autopilot devices

Create a dynamic group to quickly group Autopilot-registered devices. When you set a group tag rule, you automatically create and populate a group with the devices you tagged during Autopilot registration. Dynamic groups eliminate the need to select and group devices one by one.

Group tags are assigned to devices during Windows Autopilot registration. Make sure you communicate with your Microsoft partner about your need for group tags before registration begins.

![Screenshot of Groups page, Create group, highlighting dynamic group settings.](media/dynamic-group-tag-1910.png)

1. Go to **Groups** &gt; **Create group**.
2. Enter a name for your group.
3. Under **Group type**, select **Dynamic**.
4. Under **Rules**:

    a. Select **Devices**.

    b. Select **On this platform** and then select **Windows**.

    c. Select **Where** and then choose **Device group tag starts with** from the menu.

    d. Enter the name of the group tag given during registration. For example, *Contoso Teachers*.
5. Select **Create group**. All Autopilot-registered devices with the specified group tag will be added to your new group.

    After you create the group, you can configure an Autopilot deployment profile for it.

## Configure Autopilot deployment profiles

If you're setting up Windows Autopilot in your tenant for the first time, start with the **All Devices** group. Configure a default Autopilot deployment profile for this group with standard user permissions. Then you can create deployment profiles with administrator permissions for other groups.

To configure a default account with standard user permissions:

1. Sign in to Intune for Education.
2. Go to **Groups**.
3. Select **All Devices** from the list of groups.
4. Expand **Settings**, and then select **Windows device settings**.
5. Expand the **Enrollment** settings, and then go to the **Windows Autopilot** section.
6. Next to **Configure Autopilot deployment profile for devices**, select **User-driven**. After you select this option, the user account type appears.

    ![Screenshot of All Devices group, Windows Autopilot settings, with user-driven mode and standard user account selected.](media/user-driven-deployment-1910.png)
7. By default, a **Standard** user account type is selected. If you want all users in your tenant to be admins on their devices, select **Administrator** instead.

Tip

If only some of your users need admin permissions, create a group and deployment profile just for them. For example, if you want your staff to have admin privileges, create a group that's made up of your staff's devices. Then complete steps 2 through 6 in this section to create a deployment profile with an administrator user account type.

## Configure settings and apps

If each device in your school is used by a single user, follow these recommendations:

- Configure tenant-wide settings under the **All Devices** group.
- Configure group-specific settings and apps under user groups.

You can configure settings and apps under the default groups created by SDS. You can also create custom groups specific to your school system, such as *6th grade students*, and configure settings and apps there.

If the devices in your school are shared by all students, they most likely have similar settings and apps. Configure all common settings and apps under the **All Devices** group. Configure other apps and settings in the device groups where they apply.

## Distribute devices

After you finish the configuration and deliver devices to each school, distribute them to students and teachers. They can set up the devices at home or at school, as long as there's a reliable network. For a brief overview of what the OOBE is like, see User-driven mode.

## Monitor devices

From the dashboard, go to **Reports** &gt; **Autopilot deployment** to monitor the enrollment status of your school's devices.

Use the report to quickly identify failed enrollments. To see more details or troubleshoot a failed enrollment, select a device name and then select **Windows Autopilot details**.

## Troubleshoot devices

If you experience a problem during Windows Autopilot setup, see [Troubleshooting Windows Autopilot](/en-us/autopilot/troubleshooting-faq#troubleshooting-windows-autopilot-overview).

## Windows Autopilot Reset

When a device experiences issues during the school year, use Autopilot Reset to reset it to a healthy state. You can also do a reset on a group of devices. For more information, see [Autopilot Reset](autopilot-reset).
