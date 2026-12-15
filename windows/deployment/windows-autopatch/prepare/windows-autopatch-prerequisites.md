---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "RppL2/e8cFoMdk6odj6CaTHS6Ek="
last_modified: Fri, 04 Dec 2026 04:31:01 GMT
learn_updated_at: 2026-05-14T18:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites
sha256: 4ee2c8c3a23e11239010e5b1b1af01dc0e9457ab7f29fc40e2c47d4ab3bba6c2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites

## Licenses and entitlements

Windows Autopatch is available to the following licenses:

- Microsoft 365 Business Premium (for more information on available licenses, see [Microsoft 365 licensing](https://www.microsoft.com/microsoft-365/business/compare-all-microsoft-365-business-products-b))
- Windows 10/11 Education A3 or A5 (included in Microsoft 365 A3 or A5)
- Windows 10/11 Enterprise E3 or E5 (included in Microsoft 365 F3, E3, or E5)
- Windows 10/11 Enterprise E3 or E5 VDA

**For more details on licensing requirements for hotpatching, see [Hotpatch prerequisites](../manage/windows-autopatch-hotpatch-updates).**

### Feature entitlement

For more information about feature entitlement, see [Features and capabilities](../overview/windows-autopatch-overview#features-and-capabilities). Features are accessed through the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).

| Symbol | Meaning |
| --- | --- |
| ✔️ | All features available |
| ❌ | Feature not available |

#### Windows 10 and later update policy management

| Feature | Business Premium | A3+ | E3+ | F3 |
| --- | --- | --- | --- | --- |
| Releases | ✔️ | ✔️ | ✔️ | ✔️ |
| Update rings | ✔️ | ✔️ | ✔️ | ✔️ |
| Quality updates | ✔️ | ✔️ | ✔️ | ✔️ |
| Feature updates | ✔️ | ✔️ | ✔️ | ✔️ |
| Driver and firmware updates | ✔️ | ✔️ | ✔️ | ✔️ |

#### Tenant management

| Feature | Business Premium | A3+ | E3+ | F3 |
| --- | --- | --- | --- | --- |
| Autopatch groups | ✔️ | ✔️ | ✔️ | ✔️ |
| New feature and change management communications | ✔️ | ✔️ | ✔️ | ✔️ |
| Release schedule and status communications | ✔️ | ✔️ | ✔️ | ✔️ |
| Support requests | ❌ | ❌ | ✔️ | ✔️ |

#### Reporting

| Feature | Business Premium | A3+ | E3+ | F3 |
| --- | --- | --- | --- | --- |
| Intune Reports | ✔️ | ✔️ | ✔️ | ✔️ |
| Quality updates | ✔️ | ✔️ | ✔️ | ✔️ |
| Feature updates | ✔️ | ✔️ | ✔️ | ✔️ |
| Device readiness | ✔️ | ✔️ | ✔️ | ✔️ |

## General infrastructure requirements

| Area | Prerequisite details |
| --- | --- |
| Licensing terms and conditions for products and services | For more information about licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/). |
| Microsoft Entra ID and Intune | Microsoft Entra ID P1 or P2 and Microsoft Intune are required.<br>Microsoft Entra ID must either be the source of authority for all user accounts, or user accounts must be synchronized from on-premises Active Directory using the latest supported version of Microsoft Entra Connect to enable Microsoft Entra hybrid join.<br><br>- For more information, see [Microsoft Entra Connect](/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect) and [Microsoft Entra hybrid join](/en-us/entra/identity/devices/how-to-hybrid-join)<br>- For more information on supported Microsoft Entra Connect versions, see [Microsoft Entra Connect:Version release history](/en-us/entra/identity/hybrid/connect/reference-connect-version-history). |
| Connectivity | All Windows Autopatch devices require connectivity to multiple Microsoft service endpoints from the corporate network. For the full list of required IPs and URLs, see [Configure your network](windows-autopatch-configure-network). |
| Device management | [Devices must be already enrolled with Microsoft Intune](/en-us/mem/intune/user-help/enroll-windows-10-device) before registering with Windows Autopatch. Intune must be set as the Mobile Device Management (MDM) authority or co-management must be turned on and enabled on the target devices.<br>At a minimum, the Windows Update and Device configuration workloads must be set to Pilot Intune or Intune. You must also ensure that the devices you intend on bringing to Windows Autopatch are in the targeted device collection. For more information, see co-management requirements for Windows Autopatch.<br><br>Other device management prerequisites include:<br><br>- Devices must be corporate-owned. Windows bring-your-own-devices (BYOD) are blocked during device registration prerequisite checks.<br>- Devices must be managed by either Intune or Configuration Manager co-management. Devices only managed by Configuration Manager aren't supported.<br>- Devices must be in communication with Microsoft Intune in the last 28 days. Otherwise, the devices aren't registered with Autopatch.<br>- Devices must be connected to the internet.<br><br><br>See [Register your devices](../deploy/windows-autopatch-register-devices) for more details on device prerequisites and on how the device registration process works with Windows Autopatch.<br><br>For more information on co-management, see [co-management for Windows devices](/en-us/mem/configmgr/comanage/overview). |
| Data and privacy | Deployment scheduling controls are always available. However, to take advantage of the unique deployment protections tailored to your population, devices must share diagnostic data with Microsoft. For these features, at minimum, the deployment service requires devices to send [diagnostic data](/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization#diagnostic-data-settings) at the Required level (previously called *Basic*) for these features.<br>- Optional level (previously Full) for Windows 11 devices<br>- Enhanced level for Windows 10 devices<br><br><br>For more information on Windows Autopatch privacy practices, see [Windows Autopatch Privacy](../overview/windows-autopatch-privacy). |

## Windows editions, build version, and architecture

The following Windows editions, build version, and architecture **applies if you have**:

- Business Premium, A3+, E3+ or F3 licenses
- [Registered devices with Windows Autopatch](../deploy/windows-autopatch-register-devices)

The following Windows 10/11 editions, build version, and architecture are supported when [devices are registered with Windows Autopatch](../deploy/windows-autopatch-register-devices):

- Windows 11 Professional, Education, Enterprise, Pro Education, or Pro for Workstations editions
- Windows 11 IoT Enterprise edition
- Windows 10 Professional, Education, Enterprise, Pro Education, or Pro for Workstations editions
- Windows 10 IoT Enterprise edition

Windows Autopatch service supports Windows client devices on the **General Availability Channel**.

Important

Windows Autopatch supports registering [Windows 10 and Windows 11 Long-Term Servicing Channel (LTSC)](/en-us/windows/whats-new/ltsc/overview) devices that are being currently serviced by the [Windows 10 LTSC](/en-us/windows/release-health/release-information) or [Windows 11 LTSC](/en-us/windows/release-health/windows11-release-information). The service only supports managing the [Windows quality updates](../operate/windows-autopatch-windows-quality-update-overview) workload for devices currently serviced by the LTSC. Windows Update client policies and Windows Autopatch don't offer Windows feature updates for devices that are part of the LTSC. You must either use [LTSC media](https://www.microsoft.com/evalcenter/evaluate-windows-10-enterprise) or the [Configuration Manager Operating System Deployment capabilities to perform an in-place upgrade](/en-us/windows/deployment/deploy-windows-cm/upgrade-to-windows-10-with-configuration-manager) for Windows devices that are part of the LTSC.

## Configuration Manager co-management requirements

The following Windows editions, build version, and architecture **applies if you have**:

- Business Premium, A3+, E3+ or F3 licenses
- [Registered devices with Windows Autopatch](../deploy/windows-autopatch-register-devices)

| Requirement | Description |
| --- | --- |
| Supported Configuration Manager version | Use a currently supported [Configuration Manager version](/en-us/mem/configmgr/core/servers/manage/updates#supported-versions). |
| Configuration Manager must be [cloud-attached with Intune (co-management)](/en-us/mem/configmgr/cloud-attach/overview) | Must have the following co-management workloads enabled and set to either **Intune** or **Pilot Intune**:<br>- Windows Update policies workload<br>- Device configuration workload<br><br><br>If you’re using **Pilot Intune**, in the **Staging** tab, the device must be in the collections that correspond to the three workloads that Windows Autopatch requires.<br><br>- If you selected Intune for one workload and Pilot Intune for the other two workloads, your devices only need to be in the two Pilot Intune collections.<br>- If you have different collection names for each workload, your devices must be in CoMgmtPilot.<br><br><br>**You or your Configuration Manager administrator are responsible for adding your Autopatch devices to these collections. Windows Autopatch doesn’t change or add to these collections.**<br><br>For more information, see [paths to co-management](/en-us/mem/configmgr/comanage/quickstart-paths). |

Note

You can use scan source in order to control which update types come from Windows Server Update Services (WSUS) and which come from the cloud (Windows Update) managed by Windows Autopatch. Learn more at [Use Windows Update client policies and Windows Server Update Services (WSUS) together](/en-us/windows/deployment/update/wufb-wsus).

## Required Intune permissions

For more information on roles and permissions, see [Role-based access control](windows-autopatch-role-based-access-control) in Windows Autopatch.
