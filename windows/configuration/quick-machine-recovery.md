---
source: https://learn.microsoft.com/windows/configuration/quick-machine-recovery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dOMo5iVg0sJ8+17/ufXclXaD88g="
last_modified: Fri, 04 Dec 2026 03:47:38 GMT
learn_updated_at: 2026-11-19T03:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/quick-machine-recovery/
sha256: a82087bc676125ad4ef683a762c55708798b489ed75f226d1ac40ea9d28d3393
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quick machine recovery

Quick machine recovery is a feature that enables the recovery of Windows devices when they encounter critical errors that prevent them from booting. This feature can automatically search for remediations in the cloud and recover from widespread boot failures, significantly reducing the burden on IT administrators when multiple devices are affected.

Building on the foundation of [Startup Repair](https://support.microsoft.com/topic/85deb0b9-fa3d-44a3-a3d0-d0f1515c2c9b), quick machine recovery uses a secure and connected [Windows Recovery Environment](https://support.microsoft.com/topic/0eb14733-6301-41cb-8d26-06a12b42770b) (WinRE) to scan Windows Update for remediation options. This allows devices to be recovered without requiring manual intervention.

## How it works

There are two main settings of quick machine recovery: cloud remediation and auto remediation.

### Cloud remediation

Cloud remediation is the process of using Windows Update to find remediations and fix issues on devices:

- When enabled, devices connect to the network and use Windows Update during recovery scenarios.
- When disabled, Windows uses Startup Repair as a local recovery option.

[![Screenshot of quick machine recovery boot while attempting to connect to the network.](images/quick-machine-recovery-network.png)](images/quick-machine-recovery-network.png#lightbox)

Note

Quick machine recovery is a best-effort feature. It might not always be able to find a solution for every issue.

### Auto remediation

Auto remediation allows you to automate the recovery process:

- When enabled, the device connects automatically to Windows Update and tries to find a remediation. If a solution isn't found on the first attempt, the user is guided to other recovery options by default, or the device can be configured to auto retry without requiring manual intervention.

[![Screenshot of the Windows Recovery Environment in the auto remediation screen, showing the default one-time scan guiding user to other recovery options if an initial scan did not find a solution.](images/auto-remediation-one-time.png)](images/auto-remediation-one-time.png#lightbox)[![Screenshot of the Windows Recovery Environment in the auto remediation screen, showing that the device is configured for looped scan and retries to find a solution.](images/auto-remediation-looped.png)](images/auto-remediation-looped.png#lightbox)

- When disabled or not configured, the device requires manual intervention to continue the recovery process.

[![Screnshot of Windows Recovery Environment showing the quick machine recovery option.](images/quick-machine-recovery-winre.png)](images/quick-machine-recovery-winre.png#lightbox)

### Quick machine recovery process

Here are the phases of the quick machine recovery process:

1. **Device crash**: When the device fails to boot repeatedly, the system automatically detects the issue and initiates the recovery process.
2. **Boot to recovery**: The device boots into the recovery environment to initiate the quick machine recovery process.
3. **Network connection**: After a network connection is established, the device scans Windows Update for remediations.
4. **Remediation**
    - If no solution is found and the system is configured with the default one-time scan setting, the user is guided to other recovery options.
    - If no solution is found and the system is configured with retry scanning intervals, the system retries the process based on the configured retry scanning intervals and timeouts.
    - If a solution is found, the system downloads and applies it.
5. **Restart**: After a remediation is applied, the device restarts:
    - If the solution is successful, the device boots into Windows.
    - If the solution fails, the device restarts into the recovery environment again and the process repeats from step 2.

[![Diagram of quick machine recovery showing the five phases of recovery.](images/diagram.png)](images/diagram.png#lightbox)

## Configuration

### Default configuration

Cloud remediation is enabled by default with one-time scan auto remediation on systems that are not under enterprise management:

- Windows Home edition devices
- Windows Pro edition devices that are not domain joined and not enrolled in enterprise endpoint management

Cloud remediation is disabled by default on enterprise-managed systems, allowing organizations to choose the configuration that best meets their needs:

- Windows Enterprise and Education edition devices
- Windows Pro edition devices that are domain joined or managed by an organization
- Windows Server 2025 edition devices

If you don't modify the cloud remediation setting, the default behavior automatically updates when a system transitions between unmanaged and enterprise-managed states. If you explicitly configure cloud remediation settings, those administrator-defined settings continue to apply regardless of whether the system transitions between unmanaged and enterprise-managed states.

### Configuration options

The configuration options consist of:

- Enable or disable cloud remediation.
- Enable or disable auto remediation.
- Configure auto remediation to one-time scan or looped scanning intervals to optimize remediation triggers.
- Configure network connections to ensure smooth recovery workflows.
    Important

    Currently, only wired and WPA/WPA2 password-based Wi-Fi networks are supported. Ensure that your network uses this configuration for compatibility.

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [CSP](#tab/csp)
You can configure devices with the [Recovery CSP](/en-us/windows/client-management/mdm/recovery-csp#quickmachinerecovery).

# [Command prompt](#tab/cmd)
To configure quick machine recovery using the command line, create an XML file with the desired settings. Then use the `reagentc.exe` command to apply those settings.

Use the following command to apply the settings:

```cmd
reagentc.exe /setrecoverysettings /path settings.xml
```

Use `settings.xml` as a placeholder for the path to the XML file containing the quick machine recovery configuration.

### XML file example

The following XML file example configures quick machine recovery with the following settings:

- The Wi-Fi network has an SSID `ContosoWiFi` and a password `ContosoWiFiPassword`.
- Cloud remediation is enabled (`state="1"`).
- Auto remediation is enabled (`state="1"`).
    - The `totalwaittime` is set to 2,400 minutes (40 hours) and the `waitinterval` is set to 120 minutes (2 hours). Once configured, the system waits for 40 hours before restarting and checks for remediation every 2 hours.

```xml
<?xml version='1.0' encoding='utf-8'?>

<WindowsRE>
    <WifiCredential>
        <Wifi ssid="ContosoWiFi" password="ContosoWiFiPassword" />
    </WifiCredential>
    <CloudRemediation state="1" />
    <AutoRemediation state="1" totalwaittime="2400" waitinterval="120"/>
</WindowsRE>
```

### Remove recovery settings

To remove the configured recovery settings, run the following command from an elevated command prompt:

```cmd
reagentc.exe /clearrecoverysettings
```

# [Settings](#tab/settings)
Here are the steps to configure quick machine recovery from Windows Settings:

1. Open **Settings** and go to **System** &gt; **Recovery**, or use the following shortcut:
2. Select **Quick machine recovery**.
3. To enable quick machine recovery, turn the **Quick machine recovery** toggle to **On**.
4. To enable auto remediation, turn the **Automatically check for solutions** toggle to **On**.
5. Configure the **Look for solutions** dropdown to **Once** for one-time scan, or a retry interval for looped scan.

[![Screenshot of the Setting app - Recovery - Quick machine recovery - showing the quick machine recovery options.](images/quick-machine-recovery-settings.png)](images/quick-machine-recovery-settings.png#lightbox)

# [GPO](#tab/gpo)
You can configure Windows Server devices with [Group Policy](/en-us/troubleshoot/windows-server/group-policy/configure-quick-machine-recovery-via-group-policy).

Note

Group Policy is only available for Windows Server 2025 editions at this time.

---

### Verify recovery settings

To check the configured recovery settings, run the following command from an elevated command prompt:

```cmd
reagentc.exe /getrecoverysettings
```

Output example:

```console
C:\>reagentc.exe /getrecoverysettings
<?xml version='1.0' encoding='utf-8'?>

<WindowsRE>
    <WifiCredential>
        <Wifi ssid="ContosoWiFi" password="ContosoWiFiPassword" />
    </WifiCredential>
    <CloudRemediation state="1" />
    <AutoRemediation state="1" totalwaittime="2400" waitinterval="120"/>
</WindowsRE>

REAGENTC.EXE: Operation Successful.
```

### Manage quick machine recovery approvals with Windows Autopatch

The settings earlier in this section turn quick machine recovery features on or off on the device. If you manage devices via Windows Autopatch, you can also control whether an available remediation is approved to apply. Make that choice in your Windows quality update policy:

- **Automatic approval**: Remediations are approved automatically, with an optional deferral period.
- **Manual approval**: Remediations require review and approval before devices can receive them. This is the default for new quality update policies.
- **Pause**: You can pause an approved remediation at any time. Pausing stops new devices from receiving the remediation but doesn't remove it from devices that already installed it.

Important

Devices enrolled in Windows Autopatch have cloud remediation and auto remediation turned on automatically.

- You don't need to deploy the Recovery CSP (for example, through Microsoft Intune) to turn on **EnableCloudRemediation** or **EnableAutoRemediation** on Windows Autopatch-enrolled devices.
- Windows Autopatch service settings take precedence over device-side settings, including Recovery CSP policies delivered through mobile device management (MDM). A Recovery CSP policy can't turn off cloud remediation or auto remediation on a Windows Autopatch-enrolled device. For example, you can't keep cloud remediation on and turn auto remediation off through CSP while the device is enrolled in Windows Autopatch.
- Quick machine recovery settings deployed through any other method (such as Group Policy, scripts, or a custom OMA-URI policy) don't override the Windows Autopatch settings.
- Remediations apply only after you approve them in the device's Windows quality update policy. Use **Manual approval** or **Pause** to control which remediations reach devices.

If a Windows Autopatch-managed device doesn't apply an expected remediation, check whether it's approved or paused for that device's quality update policy in the Microsoft Intune admin center.

For setup steps, see [Quick machine recovery updates in Windows Autopatch](/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-quick-machine-recovery-updates).

## Test mode

Note

Test mode is currently available to Windows client devices enrolled in the [Windows Insider Program](https://www.microsoft.com/windowsinsider/getting-started)'s [Experimental channel](https://www.microsoft.com/windowsinsider/preview-windows).

Quick machine recovery offers a *test mode*. This controlled, simulated environment allows you to experience the auto remediation process without triggering an actual system failure. Use it to verify that the recovery experience functions as expected before deployment to production systems.

[![Screenshot of the Windows boot screen where quick machine recovery is attempting to connect to the network.](images/quick-machine-recovery-test-mode.png)](images/quick-machine-recovery-test-mode.png#lightbox)

To simulate the quick machine recovery experience, use the following commands from an elevated command prompt:

1. Enable test mode:

    ```cmd
    reagentc.exe /SetRecoveryTestmode
    ```
2. Configure Windows to boot to WinRE on the next boot:

    ```cmd
    reagentc.exe /BootToRe
    ```
3. Restart your device. The system goes through auto remediation of a simulated crash and restarts back to Windows. During the recovery process, quick machine recovery test mode might require network connectivity to retrieve remediation content. If a supported Wi‑Fi profile is configured to connect automatically or device is connected to Ethernet, WinRE attempts to connect to the network automatically. Otherwise, follow the prompts in "Let's connect you to a network" to establish connectivity before remediation continues. To learn more about supported Wi-Fi profiles for automatic connection in WinRE and how to manage this feature, see [Windows Recovery Environment (Windows RE)](/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference).

    Note

    If after restart the device goes into WinRE instead of starting test mode, follow these steps:

    1. In WinRE, select **Continue** to boot Windows normally.
    2. In Windows, execute the two commands:

        - `reagentc.exe /Disable`
        - `reagentc.exe /Enable`
    3. Retry the quick machine recovery simulation starting from step 1.
4. Once your device boots back to Windows, verify whether the test remediation is successfully applied.

## Verify remediation

If a relevant remediation is applied to the device, it appears under **Settings** &gt; **Windows Update** &gt; **[Update history](ms-settings:windowsupdate-history)**, listed within the **Quality updates** section.

[![Screenshot of the Setting app - Windows Update - showing the installation of a quick machine recovery update.](images/update-history.png)](images/update-history.png#lightbox)

### ![](../images/icons/feedback.svg) Provide feedback

To provide feedback for quick machine recovery, open [**Feedback Hub**](feedback-hub://?tabid=2&amp;newFeedback=true&amp;feedbackType=1) and use the category **Recovery and Uninstall** &gt; **Quick Machine Recovery**.
