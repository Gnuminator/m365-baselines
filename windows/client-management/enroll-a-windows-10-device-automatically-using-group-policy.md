---
source: https://learn.microsoft.com/windows/client-management/enroll-a-windows-10-device-automatically-using-group-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pQafFJHkcV5Rr9sAO3DTGmTsBnE="
last_modified: Fri, 04 Dec 2026 02:41:36 GMT
learn_updated_at: 2026-05-28T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/enroll-a-windows-10-device-automatically-using-group-policy
sha256: f26a955d31b313aa002b8e2946a6f556194de831741bb38523e95ff9ccfe4a41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll a Windows device automatically using Group Policy

You can use a Group Policy to trigger autoenrollment to Mobile Device Management (MDM) for Active Directory (AD) domain-joined devices.

The group policy created on your local AD triggers enrollment into Intune without any user interaction. This cause-and-effect mechanism means you can automatically mass-enroll a large number of domain-joined corporate devices into Microsoft Intune. The enrollment process starts in the background once you sign in to the device with your Microsoft Entra account.

**Requirements**:

- The Active Directory joined device must be running a [supported version of Windows](/en-us/windows/release-health/supported-versions-windows-client).
- The enterprise has configured a Mobile Device Management (MDM) service.
- The on-premises Active Directory must be [integrated with Microsoft Entra ID (via Microsoft Entra Connect)](/en-us/azure/architecture/reference-architectures/identity/azure-ad).
- Service connection point (SCP) configuration. For more information, see [configuring the SCP using Microsoft Entra Connect](/en-us/azure/active-directory/devices/how-to-hybrid-join). For environments not publishing SCP data to AD, see [Microsoft Entra hybrid join targeted deployment](/en-us/azure/active-directory/devices/hybrid-join-control#targeted-deployment-of-microsoft-entra-hybrid-join-on-windows-current-devices).
- The device shouldn't already be enrolled in Intune using the classic agents (devices managed using agents fail enrollment with `error 0x80180026`).
- The minimum Windows Server version requirement is based on the Microsoft Entra hybrid join requirement. For more information, see [How to plan your Microsoft Entra hybrid join implementation](/en-us/azure/active-directory/devices/hybrid-azuread-join-plan).

Tip

For more information, see the following topics:

- [How to configure automatic registration of Windows domain-joined devices with Microsoft Entra ID](/en-us/azure/active-directory/active-directory-conditional-access-automatic-device-registration-setup)
- [How to plan your Microsoft Entra hybrid join implementation](/en-us/azure/active-directory/devices/hybrid-azuread-join-plan)
- [Microsoft Entra integration with MDM](azure-active-directory-integration-with-mdm)

The autoenrollment relies on the presence of an MDM service and the Microsoft Entra registration for the PC. Once the enterprise has registered its AD with Microsoft Entra ID, a Windows PC that is domain joined is automatically Microsoft Entra registered.

Note

In Windows 10, version 1709, the enrollment protocol was updated to check whether the device is domain-joined. For details, see [\[MS-MDE2\]: Mobile Device Enrollment Protocol Version 2](/en-us/openspecs/windows_protocols/ms-mde2/4d7eadd5-3951-4f1c-8159-c39e07cbe692). For examples, see section 4.3.1 RequestSecurityToken of the MS-MDE2 protocol documentation.

When the autoenrollment Group Policy is enabled, a task is created in the background that initiates the MDM enrollment. The task uses the existing MDM service configuration from the Microsoft Entra information of the user. If multifactor authentication is required, the user gets prompted to complete the authentication. Once the enrollment is configured, the user can check the status in the Settings page.

- Starting in Windows 10, version 1709, when the same policy is configured in Group Policy and MDM, Group Policy policy takes precedence over MDM.
- Starting in Windows 10, version 1803, a new setting allows you to change precedence to MDM. For more information, see [Windows Group Policy vs. Intune MDM Policy who wins?](/en-us/archive/blogs/cbernier/windows-10-group-policy-vs-intune-mdm-policy-who-wins).

For this policy to work, you must verify that the MDM service provider allows Group Policy initiated MDM enrollment for domain-joined devices.

## Configure the autoenrollment for a group of devices

To configure autoenrollment using a group policy, use the following steps:

1. Create a Group Policy Object (GPO) and enable the Group Policy **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **MDM** &gt; **Enable automatic MDM enrollment using default Microsoft Entra credentials**.
2. Create a Security Group for the PCs.
3. Link the GPO.
4. Filter using Security Groups.

If you don't see the policy, get the latest ADMX for your Windows version. To fix the issue, use the following procedures. The latest MDM.admx is backwards compatible.

1. Download the administrative templates for the desired version:

    - [Windows 11, version 23H2](https://www.microsoft.com/download/details.aspx?id=105667)
    - [Windows 11, version 22H2](https://www.microsoft.com/download/details.aspx?id=104593)
    - [Windows 10, version 22H2](https://www.microsoft.com/download/details.aspx?id=104677)
2. Install the package on the Domain Controller.
3. Navigate to `C:\Program Files (x86)\Microsoft Group Policy`, and locate the appropriate subdirectory depending on the installed version.
4. Copy the PolicyDefinitions folder to `\\contoso.com\SYSVOL\contoso.com\policies\PolicyDefinitions`.

    If this folder doesn't exist, then copy the files to the [central policy store](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store) for your domain.
5. Wait for the SYSVOL DFSR replication to be completed for the policy to be available.

## Configure the autoenrollment Group Policy for a single PC

This procedure is only for illustration purposes to show how the new autoenrollment policy works. It's not recommended for the production environment in the enterprise.

1. Run `GPEdit.msc`. Choose **Start**, then in the text box type `gpedit`.
2. Under **Best match**, select **Edit group policy** to launch it.
3. In **Local Computer Policy**, select **Administrative Templates** &gt; **Windows Components** &gt; **MDM**.
4. Double-click **Enable automatic MDM enrollment using default Microsoft Entra credentials**. Select **Enable**, select **User Credential** from the dropdown **Select Credential Type to Use**, then select **OK**.

    [![MDM autoenrollment policy.](images/autoenrollment-policy.png)](images/autoenrollment-policy.png#lightbox)

    Note

    In Windows 10, version 1903 and later, the MDM.admx file was updated to include the **Device Credential** option to select which credential is used to enroll the device. The default behavior for older releases is to revert to **User Credential**.

    **Device Credential** is only supported for Microsoft Intune enrollment in scenarios with Co-management or [Azure Virtual Desktop multi-session host pools](/en-us/mem/intune/fundamentals/azure-virtual-desktop-multi-session) because the Intune subscription is user centric. User credentials are supported for [Azure Virtual Desktop personal host pools](/en-us/mem/intune/fundamentals/azure-virtual-desktop).

When a group policy refresh occurs on the client, a task is created and scheduled to run every five minutes for one day. The task is called **Schedule created by enrollment client for automatically enrolling in MDM from Microsoft Entra ID**. To see the scheduled task, launch the Task Scheduler app.

If two-factor authentication is required, you're prompted to complete the process. Here's an example screenshot.

![Screenshot of Two-factor authentication notification.](images/autoenrollment-2-factor-auth.png)

Tip

You can avoid this behavior by using Conditional Access Policies in Microsoft Entra ID. Learn more by reading [What is Conditional Access?](/en-us/azure/active-directory/conditional-access/overview).

## Verify enrollment

To verify successful enrollment to MDM, go to **Start** &gt; **Settings** &gt; **Accounts** &gt; **Access work or school**, then select your domain account.Select **Info** to see the MDM enrollment information.

![Screenshot of Work School Settings.](images/autoenrollment-settings-work-school.png)

Note

If you don't see the **Info** button or the enrollment information, enrollment might have failed. Check the status in Task Scheduler app and see [Diagnose MDM enrollment](mdm-diagnose-enrollment).

## Task Scheduler app

Select **Start**, then in the text box type `task scheduler`. Under **Best match**, select **Task Scheduler** to launch it.

In **Task Scheduler Library**, open **Microsoft &gt; Windows** , then select **EnterpriseMgmt**.

[![Autoenrollment scheduled task.](images/autoenrollment-scheduled-task.png)](images/autoenrollment-scheduled-task.png#lightbox)

To see the result of the task, move the scroll bar to see the **Last Run Result**. You can see the logs in the **History** tab.

The message **0x80180026** is a failure message (`MENROLL_E_DEVICE_MANAGEMENT_BLOCKED`), which can be caused by enabling the **Disable MDM Enrollment** policy.

Note

The GPEdit console doesn't reflect the status of policies set by your organization on your device. It's only used by the user to set policies.
