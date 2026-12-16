---
source: https://learn.microsoft.com/defender-endpoint/deploy-manage-report-microsoft-defender-antivirus
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "joVmLdGl3EilN+fgc/tPlr0N//k="
last_modified: Fri, 04 Dec 2026 08:23:20 GMT
learn_updated_at: 2026-11-17T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/deploy-manage-report-microsoft-defender-antivirus
sha256: 6642f1271535ed584266e835ec223881fe75c22d16fa1f9631278eaf087d1cf9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy, manage, and report on Microsoft Defender Antivirus - Microsoft Defender for Endpoint

You can manage and report on Microsoft Defender Antivirus using one of several tools, such as:

- Deploy, manage, and report on Microsoft Defender Antivirus
    - Microsoft Intune
    - Configuration Manager
    - PowerShell
    - Group Policy and Microsoft Entra ID
    - Windows Management Instrumentation

This article describes these options for deployment, management, and reporting.

## Prerequisites

### Supported operating systems

Microsoft Defender Antivirus is installed as a core part of Windows 10 and 11, and is included in Windows Server 2016 and later.

Note

Windows Server 2012 requires Microsoft Defender for Endpoint.

## Microsoft Intune

Microsoft Intune is the recommended tool for configuring and distributing Defender for Endpoint features to devices. However, Intune is a separate product that isn't part of Defender for Endpoint, and it isn't included in all subscriptions. To use Intune, you need a subscription that includes it, or you can buy it separately as a standalone subscription or add-on. If you don't have Intune, you can use any of the other methods in this article. For more information, see [Microsoft Intune licensing](/en-us/intune/intune-service/fundamentals/licenses).

With Intune, you can manage device security through policies, such as a policy to configure Microsoft Defender Antivirus and other security capabilities in Defender for Endpoint. To learn more, see [Use policies to manage device security](/en-us/intune/intune-service/protect/endpoint-security#use-policies-to-manage-device-security).

For reporting, you can choose from several options:

- [Use the Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender-portal), which includes a [device inventory list](machines-view-overview). To access the device inventory, in the Microsoft Defender portal (https://security.microsoft.com/), go to **Assets** &gt; **Devices**. The device inventory list displays onboarded devices along with their health state and risk level.
- [Manage devices with Intune](/en-us/intune/intune-service/remote-actions/device-management), which includes the ability to view detailed information about devices and take action. [Available actions](/en-us/intune/intune-service/remote-actions/device-management#available-device-actions) include starting an antivirus scan, restarting a device, locating a device, wiping a device, and more.

## Configuration Manager

With Configuration Manager, you can manage security and malware on Configuration Manager client computers. Use the [Endpoint Protection point site system role](/en-us/intune/configmgr/protect/deploy-use/endpoint-protection-site-role) and [enable Endpoint Protection with custom client settings](/en-us/intune/configmgr/protect/deploy-use/endpoint-protection-configure-client). You can use [default and customized antimalware policies](/en-us/defender-office-365/anti-malware-policies-configure).

For reporting, you can choose from several options:

- [Use the Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender-portal), which includes a [device inventory list](machines-view-overview). To access the device inventory, in the Microsoft Defender portal (https://security.microsoft.com/), go to **Assets** &gt; **Devices**. The device inventory list displays onboarded devices along with their health state and risk level.
- [Use Intune to view device details](/en-us/intune/intune-service/remote-actions/device-inventory).
- Use the default [Configuration Manager Monitoring workspace](/en-us/intune/configmgr/apps/deploy-use/monitor-applications-from-the-console).
- [Create email alerts](/en-us/intune/configmgr/protect/deploy-use/endpoint-configure-alerts).
- If your organization has Defender for Endpoint, you can also use the [Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender-portal), which includes a [device inventory list](machines-view-overview). To access the device inventory, in the Microsoft Defender portal (https://security.microsoft.com/), go to **Assets** &gt; **Devices**. The device inventory list displays onboarded devices along with their health state and risk level.

## PowerShell

You can use PowerShell with Group Policy or Configuration Manager to manage Microsoft Defender Antivirus on client devices. You can also use PowerShell to manage Microsoft Defender Antivirus manually on individual devices that aren't managed by a security team.

- Use the appropriate [Get- cmdlets available in the Defender module](/en-us/powershell/module/defender).
- Use the [Set-MpPreference](/en-us/powershell/module/defender/set-mppreference) and [Update-MpSignature](/en-us/powershell/module/defender/update-mpsignature) cmdlets that are available in the Defender module.

For reporting, you can choose from the following options:

- [Use the Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender-portal), which includes a [device inventory list](machines-view-overview). To access the device inventory, in the Microsoft Defender portal (https://security.microsoft.com/), go to **Assets** &gt; **Devices**. The device inventory list displays onboarded devices along with their health state and risk level.
- [Use Intune to view device details](/en-us/intune/intune-service/remote-actions/device-inventory).
- Use the default [Configuration Manager Monitoring workspace](/en-us/intune/configmgr/apps/deploy-use/monitor-applications-from-the-console).

## Group Policy and Microsoft Entra ID

You can use a Group Policy Object to deploy configuration changes and ensure Microsoft Defender Antivirus is enabled. Use Group Policy Objects (GPOs) to [configure update options for Microsoft Defender Antivirus](manage-protection-update-schedule-microsoft-defender-antivirus) and [configure Windows Defender features](configure-microsoft-defender-antivirus-features).

For reporting, keep in mind that device reporting isn't available with Group Policy.

- You can generate a list of Group Policies to determine if any settings or policies aren't applied.
- If your organization has Defender for Endpoint, you can also use the [Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender-portal), which includes a [device inventory list](machines-view-overview). To access the device inventory, in the Microsoft Defender portal (https://security.microsoft.com/), go to **Assets** &gt; **Devices**. The device inventory list displays onboarded devices along with their health state and risk level.

## Windows Management Instrumentation

With Windows Management Instrumentation (WMI), you can manage Microsoft Defender Antivirus with Group Policy or Configuration Manager. You can also use WMI to manage Microsoft Defender Antivirus manually on individual devices that aren't managed by a security team.

- Use the [Set method of the MSFT_MpPreference class](/en-us/previous-versions/windows/desktop/defender/set-msft-mppreference) and the [Update method of the MSFT_MpSignature class](/en-us/previous-versions/windows/desktop/defender/update-msft-mpsignature).
- Use the [MSFT_MpComputerStatus](/en-us/previous-versions/windows/desktop/defender/msft-mpcomputerstatus) class and the get method of associated classes in the [Windows Defender WMIv2 Provider](/en-us/windows/win32/wmisdk/wmi-providers).

For reporting, Windows events comprise several security event sources, including Security Account Manager (SAM) events ([enhanced for Windows 10](/en-us/windows/whats-new/whats-new-windows-10-version-1507-and-1511)). Also see [Security auditing](/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/security-auditing-overview) and [Windows Defender events](troubleshoot-microsoft-defender-antivirus).
