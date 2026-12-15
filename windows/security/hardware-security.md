---
source: https://learn.microsoft.com/windows/security/hardware-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Km71n0iVoCcH39nJhDZCZFbXYwA="
last_modified: Fri, 04 Dec 2026 05:59:51 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/
sha256: 00b84bacd21b5dd394f8c3a9ee29226b7f1b629fc95a91dc1731206cc18ce217
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hardware security

## Hardware security at a glance

Software alone can't fully stop attacks that target firmware, steal credentials, or tamper with a device before Windows starts. Windows 11 builds security into the hardware to protect devices from the moment they power on and while they run.

Microsoft works with silicon and device partners to build this protection in three layers: a hardware root of trust that confirms the device starts safely, silicon-assisted security that protects Windows while it runs, and devices designed with these protections turned on.

## Hardware root of trust

Confirms the device starts safely and keeps keys and credentials in dedicated hardware.

- [Trusted Platform Module (TPM) 2.0](tpm/trusted-platform-module-overview)
- [Microsoft Pluton security processor](pluton/microsoft-pluton-security-processor)
- [Secure boot](../operating-system-security/system-security/trusted-boot)

## Silicon-assisted security

Uses hardware capabilities to isolate sensitive operations and strengthen Windows protection.

- [Virtualization-based security (VBS)](virtualization-based-security)
- [Memory integrity](enable-virtualization-based-protection-of-code-integrity)
- [System Guard](system-guard/)
- [Kernel direct memory access (DMA) protection](kernel-dma-protection-for-thunderbolt)
- [Hypervisor-enforced paging translation (HVPT)](hypervisor-enforced-paging-translation)
- [Hardware-enforced stack protection](hardware-enforced-stack-protection)
- [Windows Hello Enhanced Sign-in Security (ESS)](enhanced-sign-in-security)

## Security-enhanced devices

Brings together advanced hardware and Windows security for stronger device protection.

- [Secured-core PCs](secured-core-pc)
- [Copilot+ PCs](copilot-plus-pcs)
