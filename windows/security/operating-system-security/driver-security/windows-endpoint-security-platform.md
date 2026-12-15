---
source: https://learn.microsoft.com/windows/security/operating-system-security/driver-security/windows-endpoint-security-platform
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JX32bFIpaMcZhv5rNtznvkJi63A="
last_modified: Sat, 05 Dec 2026 07:20:38 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/driver-security/windows-endpoint-security-platform
sha256: 5dcc366e10e3893fd86db5823139957475adc04c2d7f80b47ba742f1ac3a04c5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows endpoint security platform

## The Windows endpoint security platform at a glance

The Windows endpoint security platform (WESP) is a Windows component that provides secure access to system monitoring and protection capabilities for use by antimalware, monitoring, and other endpoint protection software via user-mode APIs. This allows developers of endpoint security solutions to provide protection capabilities without requiring the use of kernel-mode drivers.

Leveraging user-mode APIs rather than relying on kernel-mode drivers greatly reduces the impact of errors or misconfigurations on the stability of systems. The platform provides secure and efficient access to many capabilities that previously required kernel-mode drivers. In addition, the platform provides an alternative mechanism for early boot monitoring and access to [Protected Process Light (PPL)](/en-us/windows/win32/services/protecting-anti-malware-services-) without requiring an [Early Launch Antimalware (ELAM)](/en-us/windows-hardware/drivers/install/early-launch-antimalware) driver.

### Learn more

- [The windows endpoint security platform](https://aka.ms/windowsendpointsecurityplatform)
- [The Windows Resiliency Initiative: building resilience for a future-ready enterprise](https://blogs.windows.com/windowsexperience/2025/06/26/the-windows-resiliency-initiative-building-resilience-for-a-future-ready-enterprise/)
- [Windows security and resiliency innovations](https://blogs.windows.com/windowsexperience/2025/11/18/preparing-for-whats-next-windows-security-and-resiliency-innovations-help-organizations-mitigate-risks-recover-faster-and-prepare-for-the-era-of-ai/)
