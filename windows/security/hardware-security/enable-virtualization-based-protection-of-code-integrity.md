---
source: https://learn.microsoft.com/windows/security/hardware-security/enable-virtualization-based-protection-of-code-integrity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TA6A/ZwWwgk/JyYXoP3oGy3vicw="
last_modified: Fri, 04 Dec 2026 02:32:32 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/enable-virtualization-based-protection-of-code-integrity
sha256: 95e1e39b944b5a55fadd958a63685962be2be726181bb02a9d894cd214fe28e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable memory integrity

## Hypervisor-protected code integrity (HVCI) at a glance

Memory integrity, also called Hypervisor-protected code integrity (HVCI), leverages VBS to move kernel mode code integrity (KMCI) decisions into a hypervisor‑protected environment, reducing reliance on the Windows kernel for enforcing trust, while all kernel code continues to execute in the normal kernel. This feature helps prevent attacks that attempt to modify kernel-mode code for things like drivers. KMCI validates kernel-mode code against Windows code-integrity policy and checks that it hasn’t been tampered with before it runs. HVCI ensures that only validated code can execute in kernel mode. The hypervisor uses processor virtualization extensions to enforce memory protections that prevent kernel-mode software from executing code that the code integrity subsystem doesn't first validate.

HVCI protects against common attacks like WannaCry that rely on the ability to inject malicious code into the kernel. On supported Windows versions, HVCI also enforces the Microsoft vulnerable-driver blocklist, which can help disrupt techniques used by ransomware such as BlackByte 2.0 when the abused driver is included on the blocklist.

Memory integrity is enabled by default on many new Windows 11 devices that meet hardware and compatibility requirements. Microsoft is also expanding enablement to eligible existing Windows 11 devices. Actual protection depends on device eligibility, driver compatibility, policy, rollout assignment, and restart. Existing explicit user or administrator settings are respected.

**Learn more:**

- [Expanding memory integrity protection across Windows devices](https://techcommunity.microsoft.com/blog/windows-itpro-blog/expanding-memory-integrity-protection-across-windows-devices/4551984)
- [Memory integrity default enablement](/en-us/windows-hardware/design/device-experiences/oem-hvci-enablement)

## Hypervisor-protected code integrity (HVCI) in depth

Warning

Some applications and hardware device drivers may be incompatible with memory integrity. This incompatibility can cause devices or software to malfunction and in rare cases may result in a boot failure (blue screen). Such issues may occur after memory integrity has been turned on or during the enablement process itself. If compatibility issues occur, see Troubleshooting for remediation steps.

**Memory integrity** is a Virtualization-based security (VBS) feature available in Windows. Memory integrity and VBS improve the threat model of Windows and provide stronger protections against malware trying to exploit the Windows kernel. VBS uses the Windows hypervisor to create an isolated virtual environment that becomes the root of trust of the OS that assumes the kernel can be compromised. Memory integrity is a critical component that protects and hardens Windows by running kernel mode code integrity within the isolated virtual environment of VBS. Memory integrity also restricts kernel memory allocations that could be used to compromise the system.

Note

- Memory integrity is sometimes referred to as *hypervisor-protected code integrity (HVCI)* or *hypervisor enforced code integrity*, and was originally released as part of *Device Guard*. Device Guard is no longer used except to locate memory integrity and VBS settings in Group Policy or the Windows registry.
- Memory integrity works better with Intel Kabylake and higher processors with *Mode-Based Execution Control*, and AMD Zen 2 and higher processors with *Guest Mode Execute Trap* capabilities. Older processors rely on an emulation of these features, called *Restricted User Mode*, and will have a bigger impact on performance. When nested virtualization is enabled, memory integrity works better when the VM is version &gt;= 9.3.
- Azure VMs do not support memory integrity where **Secure Boot with DMA** is selected. If this is selected, VBS will show as enabled but not running. For this reason, please make sure to choose **Secure Boot** only using one of the methods below.

## Memory integrity features

- Protects modification of the Control Flow Guard (CFG) bitmap for kernel mode drivers.
- Helps protect kernel-mode code integrity, which validates kernel-mode code against Windows code-integrity policy.

## How to turn on memory integrity

To enable memory integrity on Windows devices with supporting hardware throughout an enterprise, use any of these options:

# [Windows Security](#tab/security)
### Enable memory integrity using Windows Security

**Memory integrity** can be turned on in **Windows Security** settings and found at **Windows Security** &gt; **Device security** &gt; **Core isolation details** &gt; **Memory integrity**. For more information, see [Device protection in Windows Security](https://support.microsoft.com/help/4096339/windows-10-device-protection-in-windows-defender-security-center).

Beginning with Windows 11 22H2, **Windows Security** shows a warning if memory integrity is turned off. The warning indicator also appears on the Windows Security icon in the Windows Taskbar and in the Windows Notification Center. The user can dismiss the warning from within **Windows Security**.

# [Intune/CSP](#tab/intune)
### Enable memory integrity using Intune

Use the **Virtualization Based Technology** &gt; **Hypervisor Enforced Code Integrity** setting using the [settings catalog](/en-us/mem/intune/configuration/settings-catalog) to enable memory integrity. You can also use the HypervisorEnforcedCodeIntegrity node in the [VirtualizationBasedTechnology CSP](/en-us/windows/client-management/mdm/policy-csp-virtualizationbasedtechnology).

# [GPO](#tab/gpo)
### Enable memory integrity using Group Policy

1. Use Group Policy Editor (gpedit.msc) to either edit an existing GPO or create a new one.
2. Navigate to **Computer Configuration** &gt; **Administrative Templates** &gt; **System** &gt; **Device Guard**.
3. Double-click **Turn on Virtualization Based Security**.
4. Select **Enabled**. Under **Virtualization Based Protection of Code Integrity**, select **Enabled without UEFI lock**. Only select **Enabled with UEFI lock** if you want to prevent memory integrity from being disabled remotely or by policy update. Once enabled with UEFI lock, you must have access to the UEFI BIOS menu to turn off Secure Boot if you want to turn off memory integrity.

    ![Enable memory integrity using Group Policy.](images/enable-hvci-gp.png)
5. Select **OK** to close the editor.

To apply the new policy on a domain-joined computer, either restart or run `gpupdate /force` in an elevated Command Prompt.

# [Registry](#tab/reg)
### Enable memory integrity using registry

Set the following registry keys to enable memory integrity. These registry keys provide a similar set of configuration options to those provided by Group Policy.

Important

- Among the commands that follow, you can choose settings for **Secure Boot** and **Secure Boot with DMA**. In most situations, we recommend that you choose **Secure Boot**. This option provides Secure Boot with as much protection as is supported by a given computer's hardware. A computer with input/output memory management units (IOMMUs) will have Secure Boot with DMA protection. A computer without IOMMUs will simply have Secure Boot enabled.
- If you select **Secure Boot with DMA**, memory integrity and the other VBS features will only be turned on for computers that support DMA. That is, for computers with IOMMUs only. Any computer without IOMMUs will not have VBS or memory integrity protection.
- All drivers on the system must be compatible with virtualization-based protection of code integrity; otherwise, your system may fail. We recommend that you enable these features on a group of test computers before you enable them on users' computers.

Recommended settings (to enable memory integrity without UEFI Lock):

```cmd
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "EnableVirtualizationBasedSecurity" /t REG_DWORD /d 1 /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "RequirePlatformSecurityFeatures" /t REG_DWORD /d 1 /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "Locked" /t REG_DWORD /d 0 /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Enabled" /t REG_DWORD /d 1 /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Locked" /t REG_DWORD /d 0 /f
```

If you want to customize the preceding recommended settings, use the following registry keys.

- To enable VBS only (no memory integrity):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "EnableVirtualizationBasedSecurity" /t REG_DWORD /d 1 /f
    ```
- To enable VBS and require Secure boot only (value 1):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "RequirePlatformSecurityFeatures" /t REG_DWORD /d 1 /f
    ```
- To enable VBS with Secure Boot and DMA protection (value 3):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "RequirePlatformSecurityFeatures" /t REG_DWORD /d 3 /f
    ```
- To enable VBS without UEFI lock (value 0):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "Locked" /t REG_DWORD /d 0 /f
    ```
- To enable VBS with UEFI lock (value 1):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "Locked" /t REG_DWORD /d 1 /f
    ```
- To enable memory integrity:

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Enabled" /t REG_DWORD /d 1 /f
    ```
- To enable memory integrity without UEFI lock (value 0):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Locked" /t REG_DWORD /d 0 /f
    ```
- To enable memory integrity with UEFI lock (value 1):

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Locked" /t REG_DWORD /d 1 /f
    ```
- To enable VBS (and memory integrity) in mandatory mode:

    ```cmd
    reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard" /v "Mandatory" /t REG_DWORD /d 1 /f
    ```

    The **Mandatory** setting prevents the OS loader from continuing to boot in case the Hypervisor, Secure Kernel or one of their dependent modules fails to load.

    Important

    Special care should be used before enabling this mode, since, in case of any failure of the virtualization modules, the system will refuse to boot.
- To gray out the memory integrity UI and display the message `This setting is managed by your administrator`:

    ```cmd
    reg delete HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity /v "WasEnabledBy" /f
    ```
- To let memory integrity UI behave normally (Not grayed out):

    ```cmd
    reg add HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity /v "WasEnabledBy" /t REG_DWORD /d 2 /f
    ```

# [App Control](#tab/appcontrol)
### Enable memory integrity using App Control for Business

You can use App Control policy to turn on memory integrity using any of the following techniques:

1. Use the [App Control Wizard](https://aka.ms/wdacwizard) to create or edit your App Control policy and select the option **Hypervisor-protected Code Integrity** on the **Policy Rules** page of the Wizard.
2. Use the [Set-HVCIOptions](/en-us/powershell/module/configci/set-hvcioptions) PowerShell cmdlet.
3. Edit your App Control policy XML and modify the value set for the `<HVCIOptions>` element.

Note

If your App Control policy is set to turn memory integrity on, it will be turned on even if the policy is in audit mode.

---

### Validate enabled VBS and memory integrity features

#### Use Win32\_DeviceGuard WMI class

Windows 10, Windows 11, and Windows Server 2016 and higher have a WMI class for VBS-related properties and features: **Win32\_DeviceGuard**. This class can be queried from an elevated Windows PowerShell session by using the following command:

```powershell
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard
```

Note

Mode Based Execution Control property will only be listed as available starting with Windows 10 version 1803 and Windows 11 version 21H2. This value is reported for both Intel's *Mode-Based Execution Control* and AMD's *Guest Mode Execute Trap* capabilities.

The output of this command provides details of the available hardware-based security features and those features that are currently enabled.

- **InstanceIdentifier**: A string that is unique to a particular device and set by WMI.
- **Version**: This field lists the version of this WMI class. The only valid value now is **1.0**.
- **AvailableSecurityProperties**: This field helps to enumerate and report state on the relevant security properties for VBS and memory integrity.

    | Value | Description |
    | --- | --- |
    | **0** | If present, no relevant properties exist on the device. |
    | **1** | If present, hypervisor support is available. |
    | **2** | If present, Secure Boot is available. |
    | **3** | If present, DMA protection is available. |
    | **4** | If present, Secure Memory Overwrite is available. |
    | **5** | If present, NX protections are available. |
    | **6** | If present, SMM mitigations are available. |
    | **7** | If present, MBEC/GMET is available. |
    | **8** | If present, APIC virtualization is available. |
- **CodeIntegrityPolicyEnforcementStatus**: This field indicates the code integrity policy enforcement status.

    | Value | Description |
    | --- | --- |
    | **0** | Off |
    | **1** | Audit. |
    | **2** | Enforced. |
- **RequiredSecurityProperties**: This field describes the required security properties to enable VBS.

    | Value | Description |
    | --- | --- |
    | **0** | Nothing is required. |
    | **1** | If present, hypervisor support is needed. |
    | **2** | If present, Secure Boot is needed. |
    | **3** | If present, DMA protection is needed. |
    | **4** | If present, Secure Memory Overwrite is needed. |
    | **5** | If present, NX protections are needed. |
    | **6** | If present, SMM mitigations are needed. |
    | **7** | If present, MBEC/GMET is needed. |
- **SecurityServicesConfigured**: This field indicates whether Credential Guard or memory integrity is configured.

    | Value | Description |
    | --- | --- |
    | **0** | No services are configured. |
    | **1** | If present, Credential Guard is configured. |
    | **2** | If present, memory integrity is configured. |
    | **3** | If present, System Guard Secure Launch is configured. |
    | **4** | If present, SMM Firmware Measurement is configured. |
    | **5** | If present, Kernel-mode Hardware-enforced Stack Protection is configured. |
    | **6** | If present, Kernel-mode Hardware-enforced Stack Protection is configured in Audit mode. |
    | **7** | If present, Hypervisor-Enforced Paging Translation is configured. |
- **SecurityServicesRunning**: This field indicates whether Credential Guard or memory integrity is running.

    | Value | Description |
    | --- | --- |
    | **0** | No services running. |
    | **1** | If present, Credential Guard is running. |
    | **2** | If present, memory integrity is running. |
    | **3** | If present, System Guard Secure Launch is running. |
    | **4** | If present, SMM Firmware Measurement is running. |
    | **5** | If present, Kernel-mode Hardware-enforced Stack Protection is running. |
    | **6** | If present, Kernel-mode Hardware-enforced Stack Protection is running in Audit mode. |
    | **7** | If present, Hypervisor-Enforced Paging Translation is running. |
- **SmmIsolationLevel**: This field indicates the SMM isolation level.
- **UsermodeCodeIntegrityPolicyEnforcementStatus**: This field indicates the user mode code integrity policy enforcement status.

    | Value | Description |
    | --- | --- |
    | **0** | Off |
    | **1** | Audit. |
    | **2** | Enforced. |
- **VirtualizationBasedSecurityStatus**: This field indicates whether VBS is enabled and running.

    | Value | Description |
    | --- | --- |
    | **0** | VBS isn't enabled. |
    | **1** | VBS is enabled but not running. |
    | **2** | VBS is enabled and running. |
- **VirtualMachineIsolation**: This field indicates whether virtual machine isolation is enabled.
- **VirtualMachineIsolationProperties**: This field indicates the set of virtual machine isolation properties that are available.

    | Value | Description |
    | --- | --- |
    | **1** | AMD SEV-SNP |
    | **2** | Virtualization-based Security |
    | **3** | Intel TDX |

#### Use msinfo32.exe

Another method to determine the available and enabled VBS features is to run msinfo32.exe from an elevated PowerShell session. When you run this program, the VBS features are displayed at the bottom of the **System Summary** section.

[![Virtualization-based security features in the System Summary of System Information.](images/system-information-virtualization-based-security.png)](images/system-information-virtualization-based-security.png#lightbox)

## Troubleshooting

- If a device driver fails to load or crashes at runtime, you might be able to update the driver using **Device Manager**.
- If you experience a critical error during boot or your system is unstable after turning on memory integrity, you can recover using the Windows Recovery Environment (Windows RE).
    1. First, disable any policies that are used to enable VBS and memory integrity, for example Group Policy.
    2. Then, boot to Windows RE on the affected computer, see [Windows RE Technical Reference](/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference).
    3. After logging in to Windows RE, set the memory integrity registry key to off:

        ```cmd
        reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Enabled" /t REG_DWORD /d 0 /f
        ```
    4. Finally, restart your device.

Note

If you turned on memory integrity with UEFI lock, you will need to disable Secure Boot to complete the Windows RE recovery steps.

## Memory integrity deployment in virtual machines

Memory integrity can protect a Hyper-V virtual machine, just as it would a physical machine. The steps to enable memory integrity are the same from within the virtual machine.

Memory integrity protects against malware running in the guest virtual machine. It doesn't provide extra protection from the host administrator. From the host, you can disable memory integrity for a virtual machine:

```powershell
Set-VMSecurity -VMName <VMName> -VirtualizationBasedSecurityOptOut $true
```

### Requirements for running memory integrity in Hyper-V virtual machines

- The Hyper-V host must run at least Windows Server 2016 or Windows 10 version 1607.
- The Hyper-V virtual machine must be Generation 2, and running at least Windows Server 2016 or Windows 10.
- Memory integrity and [nested virtualization](/en-us/virtualization/hyper-v-on-windows/user-guide/nested-virtualization) can be enabled at the same time. To enable the Hyper-V role on the virtual machine, you must first install the Hyper-V role in a Windows nested virtualization environment.
- Virtual Fibre Channel adapters aren't compatible with memory integrity. Before attaching a virtual Fibre Channel Adapter to a virtual machine, you must first opt out of Virtualization-based security using `Set-VMSecurity`.
- The AllowFullSCSICommandSet option for pass-through disks isn't compatible with memory integrity. Before configuring a pass-through disk with AllowFullSCSICommandSet, you must first opt out of Virtualization-based security using `Set-VMSecurity`.
