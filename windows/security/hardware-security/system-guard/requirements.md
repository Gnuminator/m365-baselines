---
source: https://learn.microsoft.com/windows/security/hardware-security/system-guard/requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4Skhq6CI3DNkfbqNmLWa2eEg0s8="
last_modified: Fri, 04 Dec 2026 10:23:36 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/system-guard/requirements
sha256: 8170cd392672ca1d9ff4f8c00abc2e28feb61579d119478b60afcde24fa235b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# System Guard Secure Launch platform requirements

This reference describes hardware and firmware implementation requirements for platform builders integrating System Guard Secure Launch. For an explanation of the feature, see [System Guard overview](./). For administrator procedures on an existing device, see [Configure System Guard Secure Launch](configure).

The requirements below cover the following processor families. They aren't a complete list of processors supported by Windows 11, and processor generation alone doesn't establish that a device supports Secure Launch. The platform's firmware and other hardware must also meet the relevant requirements.

- Intel® vPro™ processors starting with Intel® Coffeelake, Whiskeylake, or later silicon
- AMD® processors starting with Zen2 or later silicon
- Qualcomm® processors with SD850 or later chipsets

## Requirements for Intel® vPro™ processors starting with Intel® Coffeelake, Whiskeylake, or later silicon

| Name | Description |
| --- | --- |
| 64-bit CPU | A 64-bit computer with minimum four cores (logical processors) is required for hypervisor and Virtualization-based security (VBS). For more information about Hyper-V, see [Hyper-V on Windows Server 2016](/en-us/windows-server/virtualization/hyper-v/hyper-v-on-windows-server) or [Introduction to Hyper-V on Windows 10](/en-us/virtualization/hyper-v-on-windows/about/). For more information about hypervisor, see [Hypervisor Specifications](/en-us/virtualization/hyper-v-on-windows/reference/tlfs). |
| Trusted Platform Module (TPM) 2.0 | Platforms must support a discrete TPM 2.0. Integrated/firmware TPMs aren't supported, except Intel chips that support Platform Trust Technology (PTT), which is a type of integrated hardware TPM that meets the TPM 2.0 spec. |
| Windows DMA Protection | Platforms must meet the Windows DMA Protection Specification (all external DMA ports must be off by default until the OS explicitly powers them). |
| SMM communication buffers | All SMM communication buffers must be implemented in EfiRuntimeServicesData, EfiRuntimeServicesCode, EfiACPIMemoryNVS, or EfiReservedMemoryType memory types. |
| SMM Page Tables | Must NOT contain any mappings to EfiConventionalMemory (for example no OS/VMM owned memory). Must NOT contain any mappings to code sections within EfiRuntimeServicesCode. Must NOT have execute and write permissions for the same page Must allow ONLY that TSEG pages can be marked executable and the memory map must report TSEG EfiReservedMemoryType. BIOS SMI handler must be implemented such that SMM page tables are locked on every SMM entry. |
| Modern/Connected Standby | Platforms must support Modern/Connected Standby. |
| TPM AUX Index | Platform must set up a AUX index with index, attributes, and policy that exactly corresponds to the AUX index specified in the TXT DG with a data size of exactly 104 bytes (for SHA256 AUX data). (NameAlg = SHA256)  Platforms must set up a PS (Platform Supplier) index with: <br>- Exactly the "TXT PS2" style Attributes on creation as follows:<br>    - AuthWrite<br>    - PolicyDelete<br>    - WriteLocked<br>    - WriteDefine<br>    - AuthRead<br>    - WriteDefine<br>    - NoDa<br>    - Written<br>    - PlatformCreate<br>- A policy of exactly PolicyCommandCode(CC = TPM2\_CC\_UndefineSpaceSpecial) (SHA256 NameAlg and Policy)<br>- Size of exactly 70 bytes<br>- NameAlg = SHA256<br>- Also, it must have been initialized and locked (TPMA\_NV\_WRITTEN = 1, TPMA\_NV\_WRITELOCKED = 1) at time of OS launch.<br><br> PS index data DataRevocationCounters, SINITMinVersion, and PolicyControl must all be 0x00 |
| AUX Policy | The required AUX policy must be as follows: <br>- A = TPM2\_PolicyLocality (Locality 3 & Locality 4)<br>- B = TPM2\_PolicyCommandCode (TPM\_CC\_NV\_UndefineSpecial)<br>- authPolicy = {A} OR {{A} AND {B}}<br>- authPolicy digest = 0xef, 0x9a, 0x26, 0xfc, 0x22, 0xd1, 0xae, 0x8c, 0xec, 0xff, 0x59, 0xe9, 0x48, 0x1a, 0xc1, 0xec, 0x53, 0x3d, 0xbe, 0x22, 0x8b, 0xec, 0x6d, 0x17, 0x93, 0x0f, 0x4c, 0xb2, 0xcc, 0x5b, 0x97, 0x24 |
| TPM NV Index | Platform firmware must set up a TPM NV index for use by the OS with: <br>- Handle: 0x01C101C0<br>- Attributes:<br>    - TPMA\_NV\_POLICYWRITE<br>    - TPMA\_NV\_PPREAD<br>    - TPMA\_NV\_OWNERREAD<br>    - TPMA\_NV\_AUTHREAD<br>    - TPMA\_NV\_POLICYREAD<br>    - TPMA\_NV\_NO\_DA<br>    - TPMA\_NV\_PLATFORMCREATE<br>    - TPMA\_NV\_POLICY\_DELETE<br>- A policy of:<br>    - A = TPM2\_PolicyAuthorize(MSFT\_DRTM\_AUTH\_BLOB\_SigningKey)<br>    - B = TPM2\_PolicyCommandCode(TPM\_CC\_NV\_UndefineSpaceSpecial)<br>    - authPolicy = {A} OR {{A} AND {B}}<br>    - Digest value of 0xcb, 0x45, 0xc8, 0x1f, 0xf3, 0x4b, 0xcf, 0x0a, 0xfb, 0x9e, 0x1a, 0x80, 0x29, 0xfa, 0x23, 0x1c, 0x87, 0x27, 0x30, 0x3c, 0x09, 0x22, 0xdc, 0xce, 0x68, 0x4b, 0xe3, 0xdb, 0x81, 0x7c, 0x20, 0xe1 |
| Platform firmware | Platform firmware must carry all code required to execute an Intel® Trusted Execution Technology secure launch: <br>- Intel® SINIT ACM must be carried in the OEM BIOS<br>- Platforms must ship with a production ACM signed by the correct production Intel® ACM signer for the platform |
| Platform firmware update | It's recommended to update System firmware via UpdateCapsule in Windows Update. |

## Requirements for AMD® processors starting with Zen2 or later silicon

| Name | Description |
| --- | --- |
| 64-bit CPU | A 64-bit computer with minimum four cores (logical processors) is required for hypervisor and Virtualization-based security (VBS). For more information about Hyper-V, see [Hyper-V on Windows Server 2016](/en-us/windows-server/virtualization/hyper-v/hyper-v-on-windows-server) or [Introduction to Hyper-V on Windows 10](/en-us/virtualization/hyper-v-on-windows/about/). For more information about hypervisor, see [Hypervisor Specifications](/en-us/virtualization/hyper-v-on-windows/reference/tlfs). |
| Trusted Platform Module (TPM) 2.0 | Platforms must support a discrete TPM 2.0 OR Microsoft Pluton TPM. |
| Windows DMA Protection | Platforms must meet the Windows DMA Protection Specification (all external DMA ports must be off by default until the OS explicitly powers them). |
| SMM communication buffers | All SMM communication buffers must be implemented in EfiRuntimeServicesData, EfiRuntimeServicesCode, EfiACPIMemoryNVS, or EfiReservedMemoryType memory types. |
| SMM Page Tables | Must NOT contain any mappings to EfiConventionalMemory (for example no OS/VMM owned memory). Must NOT contain any mappings to code sections within EfiRuntimeServicesCode. Must NOT have execute and write permissions for the same page BIOS SMI handler must be implemented such that SMM page tables are locked on every SMM entry. |
| Modern/Connected Standby | Platforms must support Modern/Connected Standby. |
| TPM NV Index | Platform firmware must set up a TPM NV index for use by the OS with: <br>- Handle: 0x01C101C0<br>- Attributes:<br>    - TPMA\_NV\_POLICYWRITE<br>    - TPMA\_NV\_PPREAD<br>    - TPMA\_NV\_OWNERREAD<br>    - TPMA\_NV\_AUTHREAD<br>    - TPMA\_NV\_POLICYREAD<br>    - TPMA\_NV\_NO\_DA<br>    - TPMA\_NV\_PLATFORMCREATE<br>    - TPMA\_NV\_POLICY\_DELETE<br>- A policy of:<br>    - A = TPM2\_PolicyAuthorize(MSFT\_DRTM\_AUTH\_BLOB\_SigningKey)<br>    - B = TPM2\_PolicyCommandCode(TPM\_CC\_NV\_UndefineSpaceSpecial)<br>    - authPolicy = {A} OR {{A} AND {B}}<br>    - Digest value of 0xcb, 0x45, 0xc8, 0x1f, 0xf3, 0x4b, 0xcf, 0x0a, 0xfb, 0x9e, 0x1a, 0x80, 0x29, 0xfa, 0x23, 0x1c, 0x87, 0x27, 0x30, 0x3c, 0x09, 0x22, 0xdc, 0xce, 0x68, 0x4b, 0xe3, 0xdb, 0x81, 0x7c, 0x20, 0xe1 |
| Platform firmware | Platform firmware must carry all code required to execute Secure Launch: <br>- AMD® Secure Launch platforms must ship with AMD® DRTM driver devnode exposed and the AMD® DRTM driver installed<br><br>Platform must have AMD® Secure Processor Firmware Anti-Rollback protection enabled  Platform must have AMD® Memory Guard enabled. |
| Platform firmware update | It's recommended to update System firmware via UpdateCapsule in Windows Update. |

## Requirements for Qualcomm® processors with SD850 or later chipsets

| Name | Description |
| --- | --- |
| Monitor Mode Communication | All Monitor Mode communication buffers must be implemented in either EfiRuntimeServicesData (recommended), data sections of EfiRuntimeServicesCode as described by the Memory Attributes Table, EfiACPIMemoryNVS, or EfiReservedMemoryType memory types |
| Monitor Mode Page Tables | All Monitor Mode page tables must: <br>- NOT contain any mappings to EfiConventionalMemory (for example no OS/VMM owned memory)<br>- They must NOT have execute and write permissions for the same page<br>- Platforms must only allow Monitor Mode pages marked as executable<br>- The memory map must report Monitor Mode as EfiReservedMemoryType<br>- Platforms must provide mechanism to protect the Monitor Mode page tables from modification |
| Modern/Connected Standby | Platforms must support Modern/Connected Standby. |
| Platform firmware | Platform firmware must carry all code required to launch. |
| Platform firmware update | It's recommended to update System firmware via UpdateCapsule in Windows Update. |
