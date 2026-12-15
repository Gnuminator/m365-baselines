---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/deploy/windows-autopatch-post-reg-readiness-checks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2iadmYPL3uS85hF+9o6jJZHLF80="
last_modified: Fri, 04 Dec 2026 05:10:04 GMT
learn_updated_at: 2026-12-01T20:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-post-reg-readiness-checks
sha256: 2f2d776328438fd7eaaa3455995715fd1e6214ed2c2447506c434752152f6a00
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Post-device registration readiness checks

One of the most expensive aspects of the software update management process is to ensure devices are always healthy to receive and report software updates for each software update release cycle.

Having a way of measuring, quickly detecting, and remediating when something goes wrong with ongoing change management processes is important; it helps mitigate high Helpdesk ticket volumes, reduces cost, and improves overall update management results.

Windows Autopatch provides proactive device readiness information about devices that are and aren't ready to be fully managed by the service. IT admins can easily detect and fix device-related issues that prevent them from achieving their update management compliance report goals.

## Device readiness scenarios

Windows Autopatch divides device readiness into two different scenarios:

| Scenario | Description |
| --- | --- |
| Prerequisite checks | Ensures devices follow software-based requirements before being registered with the service. |
| Post-device registration readiness checks | Provides continuous monitoring of device health for registered devices.<br>IT admins can easily detect and remediate configuration mismatches in their environments or issues that prevent devices from having one or more software update workloads fully managed by the Windows Autopatch service. Software workloads include:<br><br>- Windows quality updates<br>- Feature updates<br>- Microsoft Office<br>- Microsoft Teams<br>- Microsoft Edge<br><br><br>Configuration mismatches can leave devices in a vulnerable state, out of compliance, and exposed to security threats. |

### Device readiness checks available for each scenario

| Required device readiness (prerequisite checks) before device registration (powered by Intune Graph API) | Required post-device registration readiness checks |
| --- | --- |
| - Windows OS (build, architecture, and edition)<br>- Managed by either Intune or ConfigMgr co-management<br>- ConfigMgr co-management workloads<br>- Last communication with Intune<br>- Personal or non-Windows devices | - Windows OS (build, architecture, and edition)<br>- Windows updates & Office Group Policy Object (GPO) versus Intune mobile device management (MDM) policy conflict<br>- Bind network endpoints (Microsoft Defender, Microsoft Teams, Microsoft Edge, Microsoft Office)<br>- Internet connectivity |

The status of each post-device registration readiness check is shown in Windows Autopatch **Devices** blade under the **Not registered** tab. You can take appropriate actions on devices that aren't ready to be fully managed by the Windows Autopatch service.

## Devices blade: Registered and Not registered tabs

You deploy software updates to secure your environment, but these deployments only reach healthy and active devices. Unhealthy or not-ready devices affect the overall software update compliance.

Figuring out device health can be challenging and disruptive to the end user when IT admins can't:

- Obtain proactive data sent by the device to the service, or
- Proactively detect and remediate issues

Windows Autopatch has devices readiness states within its [**Autopatch group membership report**](windows-autopatch-register-devices#windows-autopatch-groups-membership-report). Each state provides IT admins monitoring information on which devices might have potential device health issues.

| Tab | Description |
| --- | --- |
| Registered | - **Ready**<br>    - Passed the prerequisite checks<br>    - Registered with Windows Autopatch<br>    - No active alerts targeted to the device<br>- **Not Ready**<br>    - Devices that didn’t pass one or more post-device registration readiness checks<br>    - Devices that didn't communicate with the Microsoft Intune service in the last 28 days |
| Not registered | - **Prerequisite failed**<br>    - Devices with the **Prerequisite failed** status didn't pass one or more prerequisite checks during the device registration process.<br>- **Excluded**<br>    - Devices with the Excluded status are removed from the Windows Autopatch service |

## Details about the post-device registration readiness checks

A healthy or active device in Windows Autopatch is:

- Online
- Actively sending data
- Passing all post-device registration readiness checks

Windows Autopatch provides post-device registration readiness information for registered devices. For current readiness and policy conflict information, use [Windows Autopatch update readiness](/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-update-readiness-overview), the [Update readiness checker](/en-us/windows/deployment/windows-autopatch/monitor/update-readiness-checker), and the [Windows Autopatch management status report](/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-management-status-report).

The following list shows the post-device registration readiness checks that Windows Autopatch performs:

| Requirement or reported condition | Description |
| --- | --- |
| **Windows OS build, architecture, and edition** | Checks to see if devices support Windows 1809+ build (10.0.17763), 64-bit architecture, and either Pro or Enterprise SKUs. |
| **Windows update policies managed via Microsoft Intune** | Checks to see if devices have Windows Updates policies managed via Microsoft Intune (MDM). |
| **Windows update policies managed via Group Policy Object (GPO)** | Checks to see if devices have Windows update policies managed via GPO. Windows Autopatch doesn't support Windows update policies managed via GPOs. You must manage Windows update through Microsoft Intune. |
| **Microsoft Office update policy managed via Group Policy Object (GPO)** | Checks to see if devices have Microsoft Office updates policies managed via GPO. Windows Autopatch doesn't support Microsoft Office update policies managed via GPOs. You must manage Office updates through Microsoft Intune or another Microsoft Office policy management method where Office update bits are downloaded directly from the Office Content Delivery Network (CDN). |
| **Windows Autopatch network endpoints** | Windows Autopatch services must be able to reach a set of [network endpoints](../prepare/windows-autopatch-configure-network) for the various aspects of the Windows Autopatch service. |
| **Microsoft Teams network endpoints** | Devices with Microsoft Teams must be able to reach a set of [network endpoints](../prepare/windows-autopatch-configure-network) for software updates management. |
| **Microsoft Edge network endpoints** | Devices with Microsoft Edge must be able to reach a set of [network endpoints](../prepare/windows-autopatch-configure-network) for software updates management. |
| **Internet connectivity** | Checks to see if a device has internet connectivity to communicate with Microsoft cloud services. Windows Autopatch uses the PingReply class. Windows Autopatch tries to ping at least three different Microsoft's public URLs two times each, to confirm that ping results aren't coming from the device's cache. |

## Post-device registration readiness checks workflow

See the following diagram for the post-device registration readiness checks workflow:

[!\[Diagram of post-device registration readiness checks in Windows Autopatch.\](../media/windows-autopatch-post-device-registration-readiness-checks.png)
 A three-role process of post-device registration readiness checks from start to end. The roles include IT admin, Windows Autopatch service, and a Microsoft Cloud Managed Desktop Extension in Microsoft Intune. Various steps and decisions take place, starting with the IT admin opening a Windows Autopatch Device Registration Group and ending when the Windows Autopatch service identifies an issue or when the IT admin sees no devices in the Not registered or Not ready tabs.](../media/windows-autopatch-post-device-registration-readiness-checks.png#lightbox)

| Step | Description |
| --- | --- |
| **Steps 1-7** | For more information, see the [Device registration overview diagram](windows-autopatch-device-registration-overview). |
| **Step 8: Perform readiness checks** | 1. Once devices are successfully registered with Windows Autopatch, the devices are added to the **Ready** tab.<br>2. Windows Autopatch evaluates readiness for registered devices. |
| **Step 9: Check readiness status** | Windows Autopatch records the resulting readiness state in the Device Readiness component. |
| **Step 10: Add devices to the Not ready** | When a registered device has a reported readiness issue, it's added to the **Not ready** tab so that IT admins can review the Windows Autopatch recommendation. |
| **Step 11: IT admin understands what the issue is and remediates** | The IT admin checks and remediates issues in the Devices blade (**Not ready** tab). The displayed status changes after Windows Autopatch receives and processes the relevant device information. |

## FAQ

| Question | Answer |
| --- | --- |
| **How frequent are the post-device registration readiness checks?** | The Readiness information is updated through more than one process. Intune contact information, device-side results when available, and service processing can arrive at different times. A report refresh interval doesn't guarantee that every check runs at that interval. |
| **What to expect when one or more checks fail?** | Devices are automatically sent to the **Ready** tab once they're successfully registered with Windows Autopatch. When devices don't meet one or more post-device registration readiness checks, the devices are moved to the **Not ready** tab. IT admins can learn about these devices and take appropriate actions to remediate them. Windows Autopatch provides information about the failure and how to potentially remediate devices.<br>After remediation, the displayed status changes after Windows Autopatch receives and processes the relevant information. |
