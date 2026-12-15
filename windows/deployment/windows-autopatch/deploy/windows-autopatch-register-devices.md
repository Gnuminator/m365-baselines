---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/deploy/windows-autopatch-register-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nsxlA5+LQKWmLHGvlSx7E9i4yaY="
last_modified: Sat, 05 Dec 2026 09:00:35 GMT
learn_updated_at: 2026-12-01T20:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-register-devices
sha256: 565753818daa2405c5efee84df500ae562d196838115a16b7b5e8f31258a3fc2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Register devices with Windows Autopatch groups

Important

If you're new to Windows Autopatch, it takes up to 48 hours for devices to appear as registered in the [Windows Autopatch groups membership report](windows-autopatch-register-devices#windows-autopatch-groups-membership-report). During this 48-hour period, devices undergo the necessary onboarding processes before appearing as registered.

A Windows Autopatch group is a logical container or unit that groups several [Microsoft Entra groups](/en-us/entra/fundamentals/groups-view-azure-portal), and software update policies. For more information, see [Windows Autopatch groups](windows-autopatch-groups-overview).

When you [create a Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#create-an-autopatch-group) or [edit a Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#edit-an-autopatch-group), the device-based Microsoft Entra groups you use are scanned on an ongoing basis to see if new devices need to be added to the Autopatch group.

## Detailed device registration workflow diagram

See the following detailed workflow diagram. The diagram covers the Windows Autopatch device registration process:

[![Diagram of the device registration workflow.](../media/windows-autopatch-device-registration-workflow-diagram.png)](../media/windows-autopatch-device-registration-workflow-diagram.png#lightbox)

| Step | Description |
| --- | --- |
| **Step 1: Assign Entra Groups** | IT admin identifies the Microsoft Entra group they want to assign when they [create a Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#create-an-autopatch-group) or [edit a Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#edit-an-autopatch-group). |
| **Step 2: Discover devices** | The Windows Autopatch Discover Devices function discovers devices (hourly) that the IT admin previously added from Microsoft Entra groups used with Autopatch groups in **step 1**. Windows Autopatch uses the Microsoft Entra device ID to query device attributes in both Microsoft Intune and Microsoft Entra ID when registering devices into its service.<br>1. Once devices are discovered from the Microsoft Entra group, the same function gathers and saves additional device attributes into its memory during the discovery operation. The following device attributes are gathered from Microsoft Entra ID in this step:<br>    - **AzureADDeviceID**<br>    - **OperatingSystem**<br>    - **DisplayName (Device name)**<br>    - **AccountEnabled**<br>    - **RegistrationDateTime**<br>    - **ApproximateLastSignInDateTime**<br>2. In this same step, the Windows Autopatch discover devices function calls another function, the device prerequisite check function. The device prerequisite check function evaluates software-based device-level prerequisites to comply with Windows Autopatch device readiness requirements before registration. |
| **Step 3: Check prerequisites** | The Windows Autopatch prerequisite function makes an Intune Graph API call to sequentially validate device readiness attributes required for the registration process. For detailed information, see the Detailed prerequisite check workflow diagram section. The service checks the following device readiness attributes, and prerequisites:<br>1. **If the device is Intune-managed or not.** Windows Autopatch looks to see if the Microsoft Entra device ID has an Intune device ID associated with it.<br>    1. If **yes**, it means this device is enrolled into Intune. If the device is managed by Intune, the Windows Autopatch prerequisite check function continues to the next prerequisite check, which evaluates whether the device checked into Intune in the last 28 days.<br>    2. If **not**, it means the device isn't enrolled into Intune; hence it can't be managed by the Windows Autopatch service. If the device is not managed by Intune, the Windows Autopatch service can't gather device attributes such as operating system version, Intune enrollment date, device name, and other attributes. When this happens, the Windows Autopatch service uses the Microsoft Entra device attributes gathered and saved to its memory in **step 3.1.i**.<br>        - Once it has the device attributes gathered from Microsoft Entra ID in **step 3.1.i**, the device is flagged with the **Prerequisite failed** status, and the device's Windows Autopatch readiness status appears as **Not registered** in the Windows Autopatch groups membership report. Review the reasons why the device wasn't registered into Windows Autopatch and remediates the device. Specifically, check why the device wasn't enrolled into Intune.<br>        - A common reason is when the Microsoft Entra device ID is stale, it doesn't have an Intune device ID associated with it anymore. To remediate, [clean up any stale Microsoft Entra device records from your tenant](windows-autopatch-register-devices#clean-up-dual-state-of-hybrid-azure-ad-joined-and-azure-registered-devices-in-your-azure-ad-tenant).<br>2. **If the device is a Windows device or not.** Windows Autopatch looks to see if the device is a Windows and corporate-owned device.        - **If yes**, it means this device can be registered with the service because it's a Windows corporate-owned device.<br>        - **If not**, it means the device is a non-Windows device, or it's a Windows device but it's a personal device.<br>3. **Windows Autopatch checks the Windows SKU family**. The SKU must be either:<br>    - **Enterprise**<br>    - **Pro**<br>    - **Pro Workstation**<br>    - **Education**<br>    - **Pro Education**<br>4. **If the device meets the operating system requirements**, Windows Autopatch checks whether the device is either:<br>    - **Only managed by Intune.**<br>If the device is only managed by Intune, the device is marked as Passed all prerequisites.    - **Co-managed by both Configuration Manager and Intune.** If the device is co-managed by both Configuration Manager and Intune, an additional prerequisite check is evaluated to determine if the device satisfies the co-management-enabled workloads required by Windows Autopatch to manage devices in a co-managed state. The required co-management workloads evaluated in this step are:<br>        - **Windows Updates policies**<br>        - **Device configuration**<br>    - If Windows Autopatch determines that one of these workloads isn't enabled on the device, the service marks the device as **Prerequisite failed** and the device's Autopatch readiness status appears as **Not registered** in the **Windows Autopatch groups membership report**. |
| **Step 4: Calculate dynamic distribution and assign devices** | Microsoft Entra Groups, which are directly assigned to a deployment ring, adds those devices to the Microsoft Entra Group that Windows Autopatch creates for that deployment ring.<br>If you choose to use dynamic distribution, the Windows Autopatch service distributes the devices you selected. The service takes a percentage of the devices in the dynamic pool and adds them to the relevant Microsoft Entra groups. Devices that are members of Microsoft Entra groups that are directly assigned aren't included in the dynamic pool.<br><br>If you have fewer than 100 devices in a Windows Autopatch group, the distribution might not match your selection. |
| **Step 5: Post-device registration** | After you register devices, post-device registration actions occur. For more information, see [post-device registration readiness checks](windows-autopatch-post-reg-readiness-checks). |
| **Step 6: Review device registration status** | IT admins review the device's Windows Autopatch readiness status. Devices are either **Registered** or **Not registered** in the **Windows Autopatch groups membership report**.<br>1. If the device was **successfully registered**, the device's Windows Autopatch readiness status appears as **Registered** in the **Windows Autopatch groups membership report**.<br>2. If **not**, the device's Windows Autopatch readiness status appears as **Not registered** in the **Windows Autopatch groups membership report**. |
| **Step 7: End of registration workflow** | This is the end of the Windows Autopatch device registration workflow. |

## Detailed prerequisite check workflow diagram

As described in **step 3** in the previous Detailed device registration workflow diagram, the following diagram is a visual representation of the prerequisite construct for the Windows Autopatch device registration process. The prerequisite checks run sequentially.

[![Diagram of the prerequisite check workflow.](../media/windows-autopatch-prerequisite-check-workflow-diagram.png)](../media/windows-autopatch-prerequisite-check-workflow-diagram.png#lightbox)

## Windows Autopatch groups membership report

Windows Autopatch has a Windows Autopatch groups membership report that provides the following information:

- Windows Autopatch group membership (only if the device is added to a Windows Autopatch group)
- Update status
- Policies that target each device

Note

You can configure custom roles to access the Windows Autopatch groups membership report, including the various device actions.

To **Assign ring** the user requires a minimum of **Windows Autopatch Group/Read permissions**. Use the dropdown menu to select the deployment ring to move devices to, the menu only displays deployment rings in the users' scope.

To view the device's properties, the minimum permission required is **Manage Devices/Read**.

Scoped admins can only move devices between deployment rings in the same Windows Autopatch group, with the same scope tags.

For more information, see [Windows Autopatch role-based access controls](../prepare/windows-autopatch-role-based-access-control).

### View the Windows Autopatch groups membership report

**To view the Windows Autopatch groups membership report:**

1. In the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Tenant administration** in the left pane.
2. Under **Windows Autopatch**, select Windows **Autopatch groups**.
3. Select the Windows **Autopatch group membership** tab.

When you add a device to a Windows Autopatch group, you see a readiness status. Each readiness status helps you determine if there are any actions to take or if the device is ready for the service.

#### Readiness statuses

| Windows Autopatch readiness status in the Windows Autopatch groups membership report | Substatus description |
| --- | --- |
| Registered | - **Ready**: Devices successfully passed all prerequisite checks and successfully registered with Windows Autopatch. Additionally, ready devices successfully passed all [post-device registration readiness checks](windows-autopatch-post-reg-readiness-checks) and don't have any active alerts targeting them.<br>- **Not ready**: These devices were successfully registered with Windows Autopatch. However, these devices:<br>    - Failed to pass one or more [post-device registration readiness checks](windows-autopatch-post-reg-readiness-checks).<br>    - Aren't ready to have one or more software update workloads managed by the service.<br>    - The device didn't communicate with Microsoft Intune in the last 28 days<br>    - The device has a conflict with policies or with Windows Autopatch group membership |
| Not registered | - **Windows Autopatch group conflict**: The device has a conflict with Windows Autopatch group membership<br>- **Prerequisites failed**: The device failed to pass one or more [post-device registration readiness checks](windows-autopatch-post-reg-readiness-checks).<br>- **Excluded**: Devices with this status are removed from the Windows Autopatch service only. Microsoft assumes you manage these devices yourself in some capacity. |

### Supported scenarios when nesting other Microsoft Entra groups

Windows Autopatch also supports the following Microsoft Entra nested group scenarios:

Microsoft Entra groups synced up from:

- On-premises Active Directory groups (Windows Server AD)
- [Configuration Manager collections](/en-us/mem/configmgr/core/clients/manage/collections/create-collections#bkmk_aadcollsync)

## Windows Autopatch on Windows 365 Enterprise workloads

Windows 365 Enterprise gives IT admins the option to register devices with the Windows Autopatch service as part of the Windows 365 provisioning policy creation. This option provides a seamless experience for admins and users to ensure your Cloud PCs are always up to date. When IT admins decide to manage their Windows 365 Cloud PCs with Windows Autopatch, the Windows 365 provisioning policy creation process calls Windows Autopatch device registration APIs to register devices on behalf of the IT admin.

**To register new Windows 365 Cloud PC devices with Windows Autopatch from the Windows 365 Provisioning Policy:**

1. Go to the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. In the left pane, select **Devices**.
3. Navigate to **Provisioning** &gt; **Windows 365**.
4. Select **Provisioning policies** &gt; **Create policy**.
5. Provide a policy name and select **Join Type**. For more information, see [Device join types](/en-us/windows-365/enterprise/identity-authentication#device-join-types).
6. Select **Next**.
7. Choose the desired image and select **Next**.
8. Under the **Microsoft managed services** section, select **Windows Autopatch**.
9. Assign your policy accordingly and select **Next**.
10. Select **Create**. Now your newly provisioned Windows 365 Enterprise Cloud PCs are automatically enrolled and managed by Windows Autopatch.

For more information, see [Create a Windows 365 Provisioning Policy](/en-us/windows-365/enterprise/create-provisioning-policy).

## Windows Autopatch on Azure Virtual Desktop workloads

Windows Autopatch is available for your Azure Virtual Desktop workloads. Enterprise admins can provision their Azure Virtual Desktop workloads to be managed by Windows Autopatch using the existing device registration process.

Windows Autopatch provides the same scope of service with virtual machines as it does with [physical devices](windows-autopatch-device-registration-overview). However, Windows Autopatch defers any Azure Virtual Desktop specific support to Azure support, unless otherwise specified.

### Prerequisites

Windows Autopatch for Azure Virtual Desktop uses the same [prerequisites](../prepare/windows-autopatch-prerequisites) as Windows Autopatch, and the [Azure Virtual Desktop prerequisites](/en-us/azure/virtual-desktop/prerequisites).

The service supports:

- Personal persistent virtual machines

The following Azure Virtual Desktop features aren't supported:

- Multi-session hosts
- Pooled nonpersistent virtual machines
- Remote app streaming

### Deploy Autopatch on Azure Virtual Desktop

You can register Azure Virtual Desktop workloads into Windows Autopatch by using the same method as your physical devices.

For ease of deployment, nest a dynamic device group in your Windows Autopatch device registration group. The dynamic device group targets the **Name** prefix defined in your session host, but **excludes** any multi-session session hosts. For example:

| Group name | Dynamic membership name |
| --- | --- |
| Windows Autopatch - Host Pool Session Hosts | - `(device.displayName -contains "AP")`<br>- `(device.deviceOSType -ne "Windows 10 Enterprise for Virtual Desktops")` |

### Clean up dual state of Microsoft Entra hybrid joined and Azure registered devices in your Microsoft Entra tenant

An [Microsoft Entra dual state](/en-us/entra/identity/devices/hybrid-join-plan#handling-devices-with-azure-ad-registered-state) occurs when a device is initially connected to Microsoft Entra ID as an [Microsoft Entra registered](/en-us/entra/identity/devices/concept-device-registration) device. However, when you enable Microsoft Entra hybrid join, the same device is connected twice to Microsoft Entra ID but as a [Hybrid Microsoft Entra device](/en-us/entra/identity/devices/concept-hybrid-join).

In the dual state, you end up having two Microsoft Entra device records with different join types for the same device. In this case, the Hybrid Microsoft Entra device record takes precedence over the Microsoft Entra registered device record for any type of authentication in Microsoft Entra ID, which makes the Microsoft Entra registered device record stale.

It's recommended to detect and clean up stale devices in Microsoft Entra ID before registering devices with Windows Autopatch, see [How To: Manage stale devices in Microsoft Entra ID](/en-us/entra/identity/devices/manage-stale-devices).

Warning

If you don't clean up stale devices in Microsoft Entra ID before registering devices with Windows Autopatch, you might end up seeing devices failing to meet the **Intune or Cloud-Attached (Device must be either Intune-managed or Co-managed)** prerequisite check in the **Not ready** tab because it expects that these stale Microsoft Entra devices aren't enrolled into the Intune service anymore.

### Contact support for Windows Autopatch group registration-related incidents

Support is available either through Windows 365, or the Windows Autopatch Service Engineering team for device registration-related incidents.

- For Windows 365 support, see [Get support](/en-us/mem/get-support).
- For Azure Virtual Desktop support, see [Get support](https://azure.microsoft.com/support/create-ticket/).
- For Windows Autopatch support, see [Submit a support request](../manage/windows-autopatch-support-request). You can only submit a support request if you have E3+ or F3 licenses. For more information, see [Features and capabilities](../overview/windows-autopatch-overview).

## Device management lifecycle scenarios

There are a few more device management lifecycle scenarios to consider when planning to register devices in a Windows Autopatch group.

### Device refresh

If a device was previously registered into a Windows Autopatch group, but it needs to be reimaged, you must run one of the device provisioning processes available in Microsoft Intune to reimage the device.

The device is rejoined to Microsoft Entra ID (either Hybrid or Microsoft Entra-only). Then, re-enrolled into Intune as well. No further action is required from you or the Windows Autopatch service, because the Microsoft Entra device ID record of that device remains the same.

### Device repair and hardware replacement

If you need to repair a device that you previously registered into the Windows Autopatch service by replacing the motherboard, nonremovable network interface cards (NIC), or hard drive, you must re-register the device into the Windows Autopatch service. Major hardware changes generate a new hardware ID. These changes include:

- SMBIOS UUID (motherboard)
- MAC address (nonremovable NICs)
- OS hard drive's serial, model, and manufacturer information

When one of these hardware changes occurs, Microsoft Entra ID creates a new device ID record for that device, even if it's technically the same device.

Important

If a new Microsoft Entra device ID is generated for a device that you previously registered into the Windows Autopatch service, even if it's technically the same device, you must add the new Microsoft Entra device ID either through device direct membership or through nested Microsoft Entra dynamic or assigned group in the Windows Autopatch group experience. This process guarantees that the newly generated Microsoft Entra device ID is registered with Windows Autopatch and that the service continues to manage the device's software updates.
