---
source: https://learn.microsoft.com/defender-business/mdb-manage-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1Rj5pp0dJBFRRWurL1ciLXNI6dU="
last_modified: Sat, 05 Dec 2026 09:20:47 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-manage-devices
sha256: 31824ad0e77e198e6af094e92efc0b953b1a1036761fc7c7d4cbe7b3bda37b2f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Devices in Microsoft Defender for Business - Microsoft Defender for Business

In Defender for Business, you can manage devices as follows:

- View a list of onboarded devices to see their risk level, exposure level, and health state
- Take action on a device that has threat detections
- View the state of Microsoft Defender Antivirus
- Onboard a device to Defender for Business
- Offboard a device from Defender for Business

## View the list of onboarded devices

Use the following steps to view onboarded devices on the **Device inventory** page.

![Screenshot of device inventory](media/mdb-device-inventory.png)

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Assets** &gt; **Devices**. Or, go directly to the **Device inventory** [page](https://security.microsoft.com/machines).
2. On the **Device inventory** page, you can see the list of devices and view some information about them.
3. Select a device from the list to open the details pane for the device, where you can learn more about the status of the device and take actions.

If no devices are listed, see [Onboard devices to Defender for Business](mdb-onboard-devices).

## Take action on a device that has threat detections

Use the following steps to take available response actions on a device that has threat detections.

![Screenshot of a selected device with details and actions available.](media/mdb-selected-device.png)

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Assets** &gt; **Devices**. Or, go directly to the **Device inventory** [page](https://security.microsoft.com/machines).
2. On the **Device inventory** page, select a device from the list.
3. In the details pane that opens, select ![](media/defender-portal-icon-more-actions.png)**More**, and then select an available action, for example, **Run antivirus scan** or **Initiate Automated Investigation**.

## View the state of Microsoft Defender Antivirus

Microsoft Defender Antivirus is a key component of next-generation protection in Defender for Business. To view the state of Microsoft Defender Antivirus, you have several options:

- Use the [Device health report](mdb-reports#device-health-report).
- Use methods such as PowerShell, Group Policy, or the Windows Security app as described in [How to confirm the state of Microsoft Defender Antivirus](/en-us/defender-endpoint/microsoft-defender-antivirus-compatibility#how-to-confirm-the-state-of-microsoft-defender-antivirus).

Microsoft Defender Antivirus has one of the following states on devices:

- **Active mode** (*recommended*): Defender Antivirus is the exclusive antivirus app on a device onboarded to Defender for Business. It scans files and remediates threats. You can view detection information in the Microsoft Defender portal and in the Windows Security app on Windows devices.

    We recommend active mode so devices onboarded to Defender for Business get all of the following types of protection:

    - **Real-time protection**: Locates and stops malware from running on devices.
    - **Cloud protection**: Works with Defender Antivirus and the Microsoft Cloud to identify new threats, sometimes even before a single device is affected.
    - **Network protection**: Helps protect against phishing scams, exploit-hosting sites, and malicious content on the internet.
    - **Web content filtering**: Regulates access to websites based on content categories, such as adult content, high bandwidth, and legal liability, across all browsers.
    - **Protection from potentially unwanted applications**: For example:

        - Advertising software.
        - Bundled software that offers to install other, unsigned software.
        - Evasion software that attempts to evade security features.
- **Passive mode**: A non-Microsoft antivirus or antimalware product is installed on a device onboarded to Defender for Business. Defender Antivirus can detect threats and can receive security intelligence and platform updates. Defender Antivirus doesn't remediate threats.

    You can automatically switch to active mode by uninstalling the non-Microsoft antivirus or antimalware product.
- **Disabled mode**: Also known as *uninstalled mode*. A non-Microsoft antivirus or antimalware product is installed on a device that isn't onboarded to Defender for Business. Defender Antivirus isn't currently running on the device. It might be automatically disabled or manually disabled. Defender Antivirus can't detect or remediate threats on the device.

    You can switch to active mode by completing the following steps:

    1. Uninstall the non-Microsoft antivirus or antimalware solution.
    2. Onboard the device to Defender for Business.

### What to expect when Microsoft Defender Antivirus detects threats

When Microsoft Defender Antivirus detects a threat, the following things happen:

- Users receive [notifications in Windows](https://support.microsoft.com/windows/feeca47f-0baf-5680-16f0-8801db1a8466).
- Detections are listed in the [Windows Security app](/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/windows-defender-security-center) on the **Protection history** page.
- If you [secured your Windows devices](/en-us/microsoft-365/admin/security-and-compliance/m365bp-devices-enrollment), the threat detections and insights are available on the **Threats and antivirus** page in the [Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home#/activethreats).

    Tip

    In Microsoft 365 Business Premium, if you have more than 800 devices [enrolled in Microsoft Intune](/en-us/intune/intune-service/fundamentals/deployment-guide-enrollment), you're prompted to view threat detections and insights from Microsoft Intune instead of from the **Threats and antivirus** page.

In most cases, users don't need to take any further action. As soon as a malicious file or program is detected on a device, Microsoft Defender Antivirus blocks it and prevents it from running. Plus, newly detected threats are added to the antivirus and anti-malware engine so that other devices and users are also protected.

If a user needs to take action, for example, approve the removal of a malicious file, the action is shown in the notification they receive. To learn more about actions that Microsoft Defender Antivirus takes on a user's behalf, or actions users might need to take, see [Protection History](https://support.microsoft.com/office/f1e5fd95-09b4-46d1-b8c7-1059a1e09708).

To learn more about different threats, see [Microsoft Security Intelligence Threats](https://www.microsoft.com/wdsi/threats) where you can take the following actions:

- View current information about top threats.
- View the latest threats for a specific region.
- Search the threat encyclopedia for details about a specific threat.

## Onboard a device

To onboard a device to Defender for Business, see [Onboard devices to Defender for Business](mdb-onboard-devices).

## Offboard a device

To remove a device from Defender for Business, see [Offboarding a device](mdb-offboard-devices).
