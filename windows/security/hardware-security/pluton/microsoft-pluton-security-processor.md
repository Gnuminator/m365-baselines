---
source: https://learn.microsoft.com/windows/security/hardware-security/pluton/microsoft-pluton-security-processor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aatWa2dDFO1cPUnQV9c/nvewA5I="
last_modified: Fri, 04 Dec 2026 02:37:55 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/pluton/microsoft-pluton-security-processor
sha256: 985e21f1ef383952b93184bf915a9ffe2e333add324de90e3cdf351876ca6782
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Pluton security processor

## Microsoft Pluton security processor at a glance

Microsoft Pluton is a hardware security processor designed by Microsoft and built into the system-on-chip (SoC) by silicon partners. It provides a hardware-based root of trust to help isolate and protect credentials, identities, and encryption keys on supported Windows 11 devices. Pluton isolates sensitive cryptographic operations and key material from code running on the main CPU cores. Integrating this protection into the SoC reduces the attack surface associated with communication between separate security chips and the CPU, helping defend against physical attacks.

Microsoft authors and maintains Pluton firmware, with updates delivered through Windows Update to simplify security maintenance, enable ongoing improvements and deliver newer features without requiring a hardware refresh. Pluton complements other Windows security capabilities and can operate alongside a separate TPM, providing hardware-isolated protection beyond TPM functionality.

Microsoft Pluton is currently available on devices with the following chipsets running on Windows 11:

1. **AMD**: Ryzen™ 6000, 7000, 8000, 9000 and Ryzen™ AI Series processors
2. **Intel®:** Core™ Series Processors - Ultra 200V Series, Ultra Series 3 and Series 3 processors
3. **Qualcomm**: Snapdragon® 8cx Gen 3 and Snapdragon® X Series and X2 Series processors
4. **NVidia**: RTX Spark™ N1X processors

### Learn more

- [Meet the Microsoft Pluton processor: The security chip designed for the future of Windows PCs](https://www.microsoft.com/security/blog/2020/11/17/meet-the-microsoft-pluton-processor-the-security-chip-designed-for-the-future-of-windows-pcs/)
- [Microsoft Pluton security processor](/en-us/windows/security/hardware-security/pluton/microsoft-pluton-security-processor)
- [Understanding the Microsoft Pluton security processor](https://techcommunity.microsoft.com/blog/windows-itpro-blog/understanding-the-microsoft-pluton-security-processor/4370413)

## Microsoft Pluton security processor in depth

Microsoft Pluton is built with [Zero Trust](/en-us/security/zero-trust/zero-trust-overview) principles at its core, and combines dedicated security hardware, Microsoft-authored firmware, and Windows software integration. These layers work together to isolate sensitive cryptographic operations and support security improvements over time.

Pluton is built on proven technology used in Xbox and Azure Sphere, and provides hardened integrated security capabilities to Windows 11 devices in collaboration with leading silicon partners. For more information, see [Meet the Microsoft Pluton processor – The security chip designed for the future of Windows PCs](https://www.microsoft.com/security/blog/2020/11/17/meet-the-microsoft-pluton-processor-the-security-chip-designed-for-the-future-of-windows-pcs/).

## How can Pluton help customers?

Pluton is built with the goal of providing customers with better end-to-end security experiences. It does so by doing three things:

1. **Security and reliability across devices and services**: Pluton is designed, built, and maintained through collaboration across Microsoft teams. This integrated approach supports reliable, hardware-backed security experiences spanning Windows devices and cloud services, helping organizations advance their Zero Trust strategy.
2. **Security innovation and resilience**: Customer feedback and Microsoft threat intelligence inform Pluton’s evolution. On supported platforms, a Rust-based firmware foundation helps reduce memory-safety vulnerabilities, strengthening the foundation for ongoing security improvements.
3. **Continuous improvement and simplified maintenance**: Microsoft delivers Pluton firmware updates through Windows Update, providing a consistent servicing path for security fixes and new capabilities. This integration helps organizations keep security processor firmware current alongside Windows updates.

## Microsoft Pluton security architecture overview

![Diagram showing the Microsoft Pluton security processor architecture](../images/pluton/pluton-security-architecture.png)

Pluton Security subsystem consists of the following layers:

| - | Description |
| --- | --- |
| **Hardware** | Pluton Security Processor is a secure element tightly integrated into the SoC subsystem. It provides an isolated execution environment, dedicated memory and hardware support for cryptographic operations. |
| **Firmware** | Microsoft authored firmware implements security capabilities and exposes interfaces used by Windows. The firmware is stored in the flash storage available on the motherboard. When the system boots, the firmware is loaded as a part of Pluton Hardware initialization. During Windows startup, a copy of this firmware (or the latest firmware obtained from Windows Update, if available) is loaded in the operating system. For more information, see Firmware load flow |
| **Software** | Operating system drivers and applications available to an end user provide access to supported Pluton capabilities. |

## Firmware load flow

Pluton verifies firmware integrity before execution and uses rollback protection to help prevent older, vulnerable firmware from being loaded. Firmware executes within Pluton's isolated security environment, rather than on the main CPU cores.

Firmware updates delivered through Windows Update complement UEFI capsule updates to firmware stored in the motherboard's SPI flash storage. Together, these mechanisms support servicing during system boot and Windows startup.

During system boot, Pluton loads firmware from Serial Peripheral Interface (SPI) flash storage as part of hardware initialization. During Windows startup, Windows can load newer Pluton firmware delivered through Windows Update. If newer firmware isn't available, Pluton continues using the firmware loaded during hardware initialization. This diagram illustrates this process:

![Diagram showing the Microsoft Pluton Firmware load flow](../images/pluton/pluton-firmware-load.png)

## Windows edition and licensing requirements

The following table lists the Windows editions that support Microsoft Pluton:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Microsoft Pluton license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).
