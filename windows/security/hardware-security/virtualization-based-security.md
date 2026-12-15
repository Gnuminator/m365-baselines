---
source: https://learn.microsoft.com/windows/security/hardware-security/virtualization-based-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MMwhTz2eQ86mZJ+eLnLGxf+PP04="
last_modified: Fri, 04 Dec 2026 03:29:59 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/virtualization-based-security
sha256: a1acae5c051c908b245cc8a12f6e55610611bad3a217fb4171653fc3b7f0041d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Virtualization-based security (VBS)

## Virtualization-based security (VBS) at a glance

Virtualization-based security (VBS) provides the isolation foundation for Windows security features shown under Core isolation. VBS uses hardware virtualization features to host a secure kernel separated from the operating system. This separation means that even if the operating system is compromised, the secure kernel remains protected. The isolated VBS environment protects processes, such as security solutions and credential managers, from other processes running in memory. Even if malware gains access to the main OS kernel, the hypervisor and virtualization hardware help prevent the malware from executing unauthorized code or accessing platform secrets in the VBS environment. VBS implements virtual trust level 1 (VTL1), which has a higher trust level than the virtual trust level 0 (VTL0) implemented in the main kernel.

[![Diagram of VBS architecture.](../images/feature-overviews/vbs-diagram.png)](../images/feature-overviews/vbs-diagram.png#lightbox)

VBS uses virtual trust levels to isolate security-sensitive operations and data from the normal Windows kernel. Components running in VTL1 can protect memory from direct access by code running in VTL0. This isolation helps protect sensitive assets even if the normal operating system kernel is compromised.

### Learn more

- [Virtualization-based security (VBS)](/en-us/windows-hardware/design/device-experiences/oem-vbs)
- [Expanding memory integrity protection across Windows devices](https://techcommunity.microsoft.com/blog/windows-itpro-blog/expanding-memory-integrity-protection-across-windows-devices/4551984)
