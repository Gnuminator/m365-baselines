---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/windows-defender-security-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FtfpL5K8eXrNOQ0KEUB68ORtjsQ="
last_modified: Fri, 04 Dec 2026 23:07:53 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/windows-defender-security-center
sha256: f0c3803930da7fdffcab2154b6f5115ca4f72ea73cfc9d52ae1c97a13dcf7408
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Security

This article describes **Windows Security** settings, and provides information on configuring certain features, including:

- [Showing and customizing contact information](wdsc-customize-contact-information)
- [Hiding notifications](wdsc-hide-notifications)

![Screenshot of the Windows Security showing that the device is protected and five icons for each of the features.](images/security-center-home.png)

Note

**Windows Security** is a client interface on Windows 10, version 1703 and later. It isn't the Microsoft Defender Security Center web portal console that is used to review and manage [Microsoft Defender for Endpoint](/en-us/microsoft-365/security/defender-endpoint/).

You can't uninstall **Windows Security**, but you can do one of the following actions:

- Disable the interface on Windows Server 2016.
- Hide all of the sections on client computers.
- Disable Microsoft Defender Antivirus, if needed. For more information, see [Enable and configure Microsoft Defender Antivirus always-on protection in group policy](/en-us/microsoft-365/security/defender-endpoint/configure-real-time-protection-microsoft-defender-antivirus).

For more information about each section, options for configuring the sections, and how to hide each of them, see the following articles:

- [Virus & threat protection](wdsc-virus-threat-protection), which has information and access to antivirus ransomware protection settings and notifications, including Controlled folder access, and sign-in to Microsoft OneDrive.
- [Account protection](wdsc-account-protection), which has information and access to sign-in and account protection settings.
- [Firewall & network protection](wdsc-firewall-network-protection), which has information and access to firewall settings, including Windows Firewall.
- [App & browser control](wdsc-app-browser-control), covering Windows Defender SmartScreen settings and Exploit protection mitigations.
- [Device security](wdsc-device-security), which provides access to built-in device security settings.
- [Device performance & health](wdsc-device-performance-health), which has information about drivers, storage space, and general Windows Update issues.
- [Family options](wdsc-family-options), which include access to parental controls along with tips and information for keeping kids safe online.

Note

If you hide all sections, then **Windows Security** shows a restricted interface, as in the following screenshot:

![Windows Security with all sections hidden by group policy.](images/wdsc-all-hide.png)

## Open Windows Security

- Select the icon in the notification area on the taskbar.

    ![Screenshot of the icon for the Windows Security on the Windows task bar.](images/security-center-taskbar.png)
- Search the Start menu for **Windows Security**.

    ![Screenshot of the Start menu showing the results of a search for the Windows Security, the first option with a large shield symbol is selected.](images/security-center-start-menu.png)
- Open an area from Windows **Settings** &gt; **Privacy & security** &gt; **Windows Security**.

    ![Screenshot of Windows Settings showing the different areas available in the Windows Security.](images/settings-windows-defender-security-center-areas.png)

Note

Settings configured with management tools, such as group policy, Microsoft Intune, or Microsoft Configuration Manager, take precedence over the settings in the Windows Security.

## How Windows Security works with Windows security features

Important

**Microsoft Defender Antivirus** and **Windows Security** use similarly named services for specific purposes.

The **Windows Security** uses the Windows Security Service (*SecurityHealthService* or *Windows Security Health Service*), which in turn utilizes the Windows Security Center Service (*wscsvc*). This service makes sure that **Windows Security** provides the most up-to-date information about the protection status on the endpoint. This information includes protection offered by third-party antivirus products, Windows Firewall, third-party firewalls, and other security protection.

These services don't affect the state of Microsoft Defender Antivirus. Disabling or modifying these services doesn't disable Microsoft Defender Antivirus. It leads to a lowered protection state on the endpoint, even if you're using a third-party antivirus product.

Microsoft Defender Antivirus is [disabled automatically when a third-party antivirus product is installed and kept up to date](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-antivirus-compatibility).

**Windows Security** operates as a separate app or process from each of the individual features, and displays notifications through the Action Center.

It acts as a collector or single place to see the status and perform some configuration for each of the features.

If you disable any of the individual features, it prevents that feature from reporting its status in **Windows Security**. For example, if you disable a feature through group policy or other management tools, such as Microsoft Configuration Manager, **Windows Security** itself still runs and shows status for the other security features.

Important

If you individually disable any of the services, it doesn't disable the other services or **Windows Security** itself.

For example, [using a third-party antivirus disables Microsoft Defender Antivirus](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-antivirus-compatibility). However, **Windows Security** still runs, shows its icon in the taskbar, and displays information about the other features, such as Windows Defender SmartScreen and Windows Firewall.

Warning

Disabling the Windows Security Center Service doesn't disable Microsoft Defender Antivirus or [Windows Firewall](../../network-security/windows-firewall/). If you disable the Windows Security Center Service, or configure its associated group policy settings to prevent it from starting or running, **Windows Security** might display stale or inaccurate information about any antivirus or firewall products installed on the device.

It may also prevent Microsoft Defender Antivirus from enabling itself if you have an old or outdated third-party antivirus, or if you uninstall any third-party antivirus products you might have previously installed. This will significantly lower the protection of your device and could lead to malware infection.
