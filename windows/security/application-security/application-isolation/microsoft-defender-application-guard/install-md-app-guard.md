---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/microsoft-defender-application-guard/install-md-app-guard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "z8bFFvqgypeDhwj98xpEO6F1hq8="
last_modified: Sat, 05 Dec 2026 09:01:20 GMT
learn_updated_at: 2025-04-15T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/microsoft-defender-application-guard/install-md-app-guard
sha256: db2bf043991e07294c861ba03bca0e37ee608925e1bf0f37c210647e3a9deec3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable hardware-based isolation for Microsoft Edge

Note

- Microsoft Defender Application Guard, including the [Windows Isolated App Launcher APIs](/en-us/windows/win32/api/isolatedapplauncher/), is deprecated for Microsoft Edge for Business and [will no longer be updated](/en-us/windows/whats-new/feature-lifecycle). To learn more about Microsoft Edge security capabilities, see [Microsoft Edge For Business Security](/en-us/deployedge/ms-edge-security-for-business).
- Starting with Windows 11, version 24H2, Microsoft Defender Application Guard, including the [Windows Isolated App Launcher APIs](/en-us/windows/win32/api/isolatedapplauncher/), is no longer available.
- Because Application Guard is deprecated there will not be a migration to Edge Manifest V3. The corresponding browser extensions and associated Windows Store app are no longer available. If you want to block unprotected browsers until you are ready to retire MDAG usage in your enterprise, we recommend using AppLocker policies or [Microsoft Edge management service](/en-us/deployedge/microsoft-edge-management-service). For more information, see [Microsoft Edge and Microsoft Defender Application Guard](/en-us/deployedge/microsoft-edge-security-windows-defender-application-guard).

Before you continue, review [System requirements for Microsoft Defender Application Guard](reqs-md-app-guard) to review the hardware and software installation requirements for Microsoft Defender Application Guard.

Note

Microsoft Defender Application Guard is not supported on VMs and VDI environment. For testing and automation on non-production machines, you may enable WDAG on a VM by enabling Hyper-V nested virtualization on the host.

## Prepare for Microsoft Defender Application Guard

Before you can install and use Microsoft Defender Application Guard, you must determine which way you intend to use it in your enterprise. You can use Application Guard in either **Standalone** or **Enterprise-managed** mode.

### Standalone mode

Employees can use hardware-isolated browsing sessions without any administrator or management policy configuration. In this mode, you must install Application Guard and then the employee must manually start Microsoft Edge in Application Guard while browsing untrusted sites. For an example of how this works, see the [Application Guard in standalone mode](test-scenarios-md-app-guard) testing scenario.

Standalone mode is applicable for:

- Windows 10 Enterprise edition, version 1709 and later
- Windows 10 Pro edition, version 1803 and later
- Windows 10 Education edition, version 1809 and later
- Windows 11 Enterprise, Education, or Pro editions

## Enterprise-managed mode

You and your security department can define your corporate boundaries by explicitly adding trusted domains and by customizing the Application Guard experience to meet and enforce your needs on employee devices. Enterprise-managed mode also automatically redirects any browser requests to add nonenterprise domain(s) in the container.

Enterprise-managed mode is applicable for:

- Windows 10 Enterprise edition, version 1709 and later
- Windows 10 Education edition, version 1809 and later
- Windows 11 Enterprise or Education editions

The following diagram shows the flow between the host PC and the isolated container.

![Flowchart for movement between Microsoft Edge and Application Guard.](images/application-guard-container-v-host.png)

## Install Application Guard

Application Guard functionality is turned off by default. However, you can quickly install it on your employee's devices through the Control Panel, PowerShell, or your mobile device management (MDM) solution.

### Install from Control Panel

1. Open the **Control Panel**, select **Programs,** and then select **Turn Windows features on or off**.

    ![Windows Features, turning on Microsoft Defender Application Guard.](images/turn-windows-features-on-off.png)
2. Select the check box next to **Microsoft Defender Application Guard** and then select **OK** to install Application Guard and its underlying dependencies.

### Install from PowerShell

Note

Ensure your devices have met all system requirements prior to this step. PowerShell will install the feature without checking system requirements. If your devices don't meet the system requirements, Application Guard may not work. This step is recommended for enterprise managed scenarios only.

1. Select the **Search** icon in the Windows taskbar and type **PowerShell**.
2. Right-click **Windows PowerShell**, and then select **Run as administrator** to open Windows PowerShell with administrator credentials.
3. Type the following command:

    ```powershell
    Enable-WindowsOptionalFeature -Online -FeatureName Windows-Defender-ApplicationGuard
    ```
4. Restart the device to install Application Guard and its underlying dependencies.

### Install from Intune

Important

Make sure your organization's devices meet [requirements](reqs-md-app-guard) and are [enrolled in Intune](/en-us/mem/intune/enrollment/device-enrollment).

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Endpoint security** &gt; **Attack surface reduction** &gt; **Create Policy**, and do the following:

    - In the **Platform** list, select **Windows 10 and later**.
    - In the **Profile** type, select **App and browser isolation**.
    - Select **Create**.
3. In the **Basics** tab, specify the **Name** and **Description** for the policy. Select **Next**.
4. In the **Configuration settings** tab, configure the **Application Guard** settings, as desired. Select **Next**.
5. In the **Scope tags** tab, if your organization is using scope tags, choose **+ Select scope tags**, and then select the tags you want to use. Select **Next**.

    To learn more about scope tags, see [Use role-based access control (RBAC) and scope tags for distributed IT](/en-us/mem/intune/fundamentals/scope-tags).
6. In the **Assignments** page, select the users or groups that receive the policy. Select **Next**.

    To learn more about assigning policies, see [Assign policies in Microsoft Intune](/en-us/mem/intune/configuration/device-profile-assign).
7. Review your settings, and then select **Create**.

After the policy is created, any devices to which the policy should apply will have Microsoft Defender Application Guard enabled. Users might have to restart their devices in order for protection to be in place.
