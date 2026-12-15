---
source: https://learn.microsoft.com/windows/security/hardware-security/secured-core-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eGAaJeofh21VSokSOevJFBf0zYQ="
last_modified: Fri, 04 Dec 2026 05:35:44 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/secured-core-pc
sha256: 586a1744eb5836fc004448661841be3ba89de671c366c1367eb27818c607e2d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secured-core PC

## Secured-core PC at a glance

Secured-core PCs combine hardware, firmware, and Windows security capabilities to provide additional protection for devices, identities, and sensitive data. Developed through collaboration between Microsoft, PC manufacturers, and silicon partners, they are particularly suited to organizations handling sensitive information, including financial services, government, and healthcare. They build on foundational Windows protections with additional defenses against firmware-level attacks

Secured-core PCs bring together complementary protections:

1. **Hardware-backed trust**: Trusted Platform Module (TPM) 2.0 and Secure Boot help establish a trusted foundation for startup and protect security-sensitive operations.
2. **Operating system protection**: Virtualization-based security (VBS) and memory integrity, also called hypervisor-protected code integrity (HVCI), help protect Windows from malicious kernel code.
3. **Firmware protection**: Platform-specific capabilities (such as System Guard Secure Launch) help establish a trusted operating system environment and limit the impact of vulnerable firmware.
4. **Memory access protection**: Kernel Direct Memory Access (DMA) Protection helps prevent supported external peripherals from gaining unauthorized access to system memory after Windows loads.

Together, these protections help defend against attacks that target firmware, the Windows startup process, and the operating system kernel. Secured-core PCs give organizations a stronger security foundation for protecting sensitive information, complemented by ongoing updates and effective device management.

## Learn more

- [Windows 11 Secured-core PC requirements](/en-us/windows-hardware/design/device-experiences/oem-highly-secure-11).
- [System Guard Secure Launch and SMM protection](system-guard/).
- [Firmware attack surface reduction](/en-us/windows-hardware/drivers/bringup/firmware-attack-surface-reduction).
- [Secured-core configuration lock](/en-us/windows/client-management/config-lock).
