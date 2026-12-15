---
source: https://learn.microsoft.com/windows/security/operating-system-security/driver-security/kernel-mode-code-signing-and-integrity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LLeeVaMwUj5k5YXE6tyUxImYl9o="
last_modified: Sat, 05 Dec 2026 02:54:17 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/driver-security/kernel-mode-code-signing-and-integrity
sha256: 1832433bce742ce5cf345b7ba8a6c94e009f7089f3da76789ea3c82e4cceb42a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Kernel-mode code signing and integrity

## Code signing and integrity at a glance

To ensure that Windows files are trustworthy and haven't been tampered with, the Windows code integrity process verifies the signature of each file that runs in the Windows kernel. On systems enforcing Smart App Control or an App Control for Business policy, Windows extends code integrity verification to every user mode binary that runs as well. Code signing is core to establishing the integrity of firmware, drivers, and software across the Windows platform. Code signing creates a digital signature by encrypting the hash of the file with the private key from a code-signing certificate and embedding that signature into the file or a catalog of signatures. The Windows code integrity process verifies the integrity of the signed file by comparing its hash to the signed hash, and confirms that the signer is a reputable publisher.

The Windows environment evaluates the digital signature on Windows boot code, Windows kernel code, and Windows user mode applications. Before code integrity runs, Secure Boot verifies the signature on bootloaders, Option ROMs, and other boot components to ensure that the files are unmodified and come from a trusted and reputable publisher. For drivers that Microsoft doesn't publish, Kernel mode code integrity verifies the signature on kernel drivers and requires that drivers be signed by Windows or certified by the [Windows Hardware Compatibility Program (WHCP)](/en-us/windows-hardware/design/compatibility/). This program ensures that third-party drivers are compatible with various hardware and Windows and that the drivers are from vetted driver developers.

### Learn more

- [Driver signing](/en-us/windows-hardware/drivers/install/driver-signing)
- [Kernel-mode driver signing policy](/en-us/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later-)
- [App Control for Business](../../application-security/application-control/app-control-for-business/appcontrol)
- [Malicious and vulnerable driver blocklists](malicious-and-vulnerable-driver-blocklists)
- [Memory integrity](../../hardware-security/enable-virtualization-based-protection-of-code-integrity)
- [Secure Boot](../system-security/trusted-boot)
