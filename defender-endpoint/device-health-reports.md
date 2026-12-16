---
source: https://learn.microsoft.com/defender-endpoint/device-health-reports
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hac5F3CM5a9KmCFhavdc3zsRhSM="
last_modified: Wed, 16 Dec 2026 01:35:03 GMT
learn_updated_at: 2026-12-15T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/device-health-reports
sha256: b4644e15a9f20c92792e1f82b77f24e5e509bc6adcf50dcf1c0c6bf72257e3e7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device health reporting in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

- [Microsoft Defender for Business](/en-us/defender-business/mdb-overview)

The Device Health report provides information about the devices in your organization. The Device Health report includes trending information showing the sensor health state, antivirus status, OS platforms, Windows 10 versions, and Microsoft Defender Antivirus update versions.

For the new Device health experience, see [Health dashboard overview (preview)](health-dashboard).

Important

For Windows Server 2012 R2 and Windows Server 2016 to appear in device health reports, these devices must be onboarded using the modern unified solution package. For more information, see [New functionality in the modern unified solution for Windows Server 2012 R2 and 2016](onboard-server#functionality-in-the-modern-unified-solution-for-windows-server-2016-and-windows-server-2012-r2).

In the Microsoft Defender portal navigation panel, select **Reports**, and then open **Device health and compliance**. The **Device health and compliance** dashboard in the Microsoft Defender portal is structured in two tabs:

- The [**Sensor health & OS** tab](device-health-sensor-health-os#sensor-health--os-tab) provides general operating system information, divided into three cards that display the following device attributes:

    - [Sensor health card](device-health-sensor-health-os#sensor-health-card)
    - [Operating systems and platforms card](device-health-sensor-health-os#operating-systems-and-platforms-card)
    - [Windows versions card](device-health-sensor-health-os#windows-versions-card)
- The [**Microsoft Defender Antivirus health** tab](device-health-microsoft-defender-antivirus-health#microsoft-defender-antivirus-health-tab) has eight cards that report on aspects of Microsoft Defender Antivirus:

    - [Antivirus mode card](device-health-microsoft-defender-antivirus-health#antivirus-mode-card)
    - [Antivirus engine version card](device-health-microsoft-defender-antivirus-health#antivirus-engine-version-card)
    - [Antivirus security intelligence version card](device-health-microsoft-defender-antivirus-health#antivirus-security-intelligence-version-card)
    - [Antivirus platform version card](device-health-microsoft-defender-antivirus-health#antivirus-platform-version-card)
    - [Recent antivirus scan results card](device-health-microsoft-defender-antivirus-health#recent-antivirus-scan-results-card)
    - [Antivirus engine updates card](device-health-microsoft-defender-antivirus-health#antivirus-engine-updates-card)
    - [Security intelligence updates card](device-health-microsoft-defender-antivirus-health#security-intelligence-updates-card)
    - [Antivirus platform updates card](device-health-microsoft-defender-antivirus-health#antivirus-platform-updates-card)

## Report access permissions

To access the Device Health report (the **Device health and compliance** dashboard) in the Microsoft Defender portal, the following permissions are required:

| Permission name | Permission type |
| --- | --- |
| View Data | Threat and vulnerability management (TVM) |

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

To assign the View Data - Threat and vulnerability management (TVM) permission for the Device health and antivirus compliance report:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com) using account with Security administrator or Global administrator role assigned.
2. In the navigation pane, select **Settings** &gt; **Endpoints** &gt; **Roles** (under **Permissions**).
3. Select the role you'd like to edit.
4. Select **Edit**.
5. In **Edit role**, on the **General** tab, in **Role name**, type a name for the role.
6. In **Description** type a brief summary of the role.
7. In **Permissions**, select **View Data**, and under **View Data** select **Threat and vulnerability management** (TVM).
