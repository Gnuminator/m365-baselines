---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/trusted-boot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xK7vnNwSZCvgd6rVpU1nzPdDA1s="
last_modified: Tue, 08 Dec 2026 19:22:14 GMT
learn_updated_at: 2026-12-08T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/trusted-boot
sha256: ac5b555a61030bb801e684dcb7636ced22b5e7b882ddf98420638caf5f4917a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure boot and Trusted Boot

## Secure boot at a glance

Windows 11 requires all PCs to use the Secure Boot feature of the Unified Extensible Firmware Interface (UEFI). When a Windows 11 device starts, Secure Boot and Trusted Boot work together to prevent malware and corrupted components from loading. Secure Boot provides initial protection, then Trusted Boot continues the process.

Secure Boot creates a safe and trusted path from the UEFI through the Windows kernel's Trusted Boot sequence. Signature-enforcement handshakes throughout the boot sequence between the UEFI, bootloader, kernel, and application environments block malware attacks on the Windows boot sequence.

To reduce the risk of firmware rootkits, the PC verifies the digital signature of the firmware at the start of the boot process. Secure Boot then checks the digital signature of the OS bootloader and all code that runs before the operating system starts, ensuring that the signature and code are uncompromised and trusted according to the Secure Boot policy.

Trusted Boot continues the process that Secure Boot starts. The Windows bootloader verifies the digital signature of the Windows kernel before loading it. The Windows kernel verifies every other component of the Windows startup process, including boot drivers, startup files, and any antimalware product's early-launch antimalware (ELAM) driver. If any of these files are tampered with, the bootloader detects the problem and refuses to load the corrupted component. Often, Windows can automatically repair the corrupted component, restoring the integrity of Windows and allowing the PC to start normally.

### Learn more

- [Secure the Windows boot process](/en-us/windows/security/operating-system-security/system-security/secure-the-windows-10-boot-process)
- [Secure Boot and Trusted Boot](/en-us/windows/security/operating-system-security/system-security/trusted-boot)

## Secure boot in depth

This article describes Secure Boot and Trusted Boot, security measures built into Windows 11.

Secure Boot and Trusted Boot help prevent malware and corrupted components from loading when a Windows 11 device is starting. Secure Boot starts with initial boot-up protection, and then Trusted Boot picks up the process. Together, Secure Boot and Trusted Boot help to ensure your Windows 11 system boots up safely and securely.

The first step in protecting the operating system is to ensure that it boots securely after the initial hardware and firmware boot sequences safely finish their early boot sequences. Secure Boot makes a safe and trusted path from the Unified Extensible Firmware Interface (UEFI) through the Windows kernel's Trusted Boot sequence. Malware attacks on the Windows boot sequence are blocked by the signature-enforcement handshakes throughout the boot sequence between the UEFI, bootloader, kernel, and application environments.

As the PC begins the boot process, it first verifies that the firmware is digitally signed, reducing the risk of firmware rootkits. Secure Boot then checks all code that runs before the operating system, and checks the OS bootloader's digital signature to ensure that it's trusted by the Secure Boot policy and hasn't been tampered with.

## Trusted Boot

Trusted Boot picks up the process that started with Secure Boot. The Windows bootloader verifies the digital signature of the Windows kernel before loading it. The Windows kernel, in turn, verifies every other component of the Windows startup process, including boot drivers, startup files, and your anti-malware product's early-launch anti-malware (ELAM) driver. If any of these files were tampered, the bootloader detects the problem and refuses to load the corrupted component. Tampering or malware attacks on the Windows boot sequence are blocked by the signature-enforcement handshakes between the UEFI, bootloader, kernel, and application environments.

Often, Windows can automatically repair the corrupted component, restoring the integrity of Windows and allowing the Windows 11 device to start normally.

## Windows edition and licensing requirements

The following table lists the Windows editions that support Secure Boot and Trusted Boot:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Secure Boot and Trusted Boot license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).
