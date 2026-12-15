---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/microsoft-defender-application-guard/reqs-md-app-guard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CNEumCB73g5pQlvlhGFpq7v2v6U="
last_modified: Fri, 04 Dec 2026 09:40:53 GMT
learn_updated_at: 2025-04-15T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/microsoft-defender-application-guard/reqs-md-app-guard
sha256: 5e67ff2a0fca95ed2adfe404db2537e6da8ae076bca6f37c409f4b740b9e19c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# System requirements for Microsoft Defender Application Guard

Note

- Microsoft Defender Application Guard, including the [Windows Isolated App Launcher APIs](/en-us/windows/win32/api/isolatedapplauncher/), is deprecated for Microsoft Edge for Business and [will no longer be updated](/en-us/windows/whats-new/feature-lifecycle). To learn more about Microsoft Edge security capabilities, see [Microsoft Edge For Business Security](/en-us/deployedge/ms-edge-security-for-business).
- Starting with Windows 11, version 24H2, Microsoft Defender Application Guard, including the [Windows Isolated App Launcher APIs](/en-us/windows/win32/api/isolatedapplauncher/), is no longer available.
- Because Application Guard is deprecated there will not be a migration to Edge Manifest V3. The corresponding browser extensions and associated Windows Store app are no longer available. If you want to block unprotected browsers until you are ready to retire MDAG usage in your enterprise, we recommend using AppLocker policies or [Microsoft Edge management service](/en-us/deployedge/microsoft-edge-management-service). For more information, see [Microsoft Edge and Microsoft Defender Application Guard](/en-us/deployedge/microsoft-edge-security-windows-defender-application-guard).

The threat landscape is continually evolving. While hackers are busy developing new techniques to breach enterprise networks by compromising workstations, phishing schemes remain one of the top ways to lure employees into social engineering attacks. Microsoft Defender Application Guard is designed to help prevent old, and newly emerging attacks, to help keep employees productive.

Note

Given the technological complexity, the security promise of Microsoft Defender Application Guard (MDAG) may not hold true on VMs and in VDI environments. Hence, MDAG is currently not officially supported on VMs and in VDI environments. However, for testing and automation purposes on non-production machines, you may enable MDAG on a VM by enabling Hyper-V nested virtualization on the host.

## Hardware requirements

Your environment must have the following hardware to run Microsoft Defender Application Guard.

Note

Application Guard currently isn't supported on Windows 11 ARM64 devices.

| Hardware | Description |
| --- | --- |
| 64-bit CPU | A 64-bit computer with minimum four cores (logical processors) is required for hypervisor and Virtualization-based security (VBS). For more info about Hyper-V, see [Hyper-V on Windows Server 2016](/en-us/windows-server/virtualization/hyper-v/hyper-v-on-windows-server) or [Introduction to Hyper-V on Windows 10](/en-us/virtualization/hyper-v-on-windows/about/). For more info about hypervisor, see [Hypervisor Specifications](/en-us/virtualization/hyper-v-on-windows/reference/tlfs). |
| CPU virtualization extensions | Extended page tables, also called *Second Level Address Translation (SLAT)* **AND** One of the following virtualization extensions for VBS: VT-x (Intel) **OR** AMD-V |
| Hardware memory | Microsoft requires a minimum of 8-GB RAM |
| Hard disk | 5-GB free space, solid state disk (SSD) recommended |
| Input/Output Memory Management Unit (IOMMU) support | Not required, but recommended |

## Software requirements

Your environment must have the following software to run Microsoft Defender Application Guard.

| Software | Description |
| --- | --- |
| Operating system | Windows 10 Enterprise or Education editions, version 1809 or later  Windows 10 Professional edition, version 1809 or later (only [standalone mode](/en-us/windows/security/application-security/application-isolation/microsoft-defender-application-guard/install-md-app-guard#standalone-mode) is supported)  Windows 11 Education or Enterprise editions  Windows 11 Professional edition (only [Standalone mode](/en-us/windows/security/application-security/application-isolation/microsoft-defender-application-guard/install-md-app-guard#standalone-mode) is supported) |
| Browser | Microsoft Edge |
| Management system  (only for managed devices) | [Microsoft Intune](/en-us/mem/intune/) **OR** [Microsoft Configuration Manager](/en-us/mem/configmgr/) **OR** [Group Policy](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc753298%28v=ws.11%29) **OR** Your current, company-wide, non-Microsoft mobile device management (MDM) solution. For info about non-Microsoft MDM solutions, see the documentation that came with your product. |
