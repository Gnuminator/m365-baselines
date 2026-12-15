---
source: https://learn.microsoft.com/windows/security/hardware-security/enhanced-sign-in-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xZ/Nqf7rqqfbvcwwiCDcGJUNx9I="
last_modified: Fri, 04 Dec 2026 09:09:54 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/enhanced-sign-in-security
sha256: fc89e2924814e64689cff67a05dc32fa93caaecdafeff7a39f5075ae06c120dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Hello Enhanced Sign-in Security (ESS)

## Windows Hello Enhanced Sign-in Security (ESS) at a glance

Windows Hello supports Enhanced Sign-in Security, which uses specialized hardware and software components to raise the security bar even higher for biometric sign-in.

Enhanced Sign-in Security biometrics uses Virtualization-based security (VBS) and the TPM to isolate user authentication processes and data and secure the pathway by which the information is communicated.

These specialized components protect against a class of attacks that includes biometric sample injection, replay, and tampering. For example, fingerprint readers must implement Secure Device Connection Protocol, which uses key negotiation and a Microsoft-issued certificate to protect and securely store user authentication data. For facial recognition, components such as the Secure Devices (SDEV) table and process isolation with trustlets help prevent more attack classes.

For devices with built-in sensors, device manufacturers configure Enhanced Sign-in Security during the manufacturing process. Secured-core PCs typically support this feature. For facial recognition, Enhanced Sign-in Security is supported by specific silicon and camera combinations - to learn more about specific services, check with the device manufacturer. Fingerprint authentication is available across all processor types. Reach out to specific OEMs for support details.

Enhanced Sign-in Security also supports compatible external fingerprint readers. Desktop PCs, docked laptops, and other Windows 11 devices without an integrated sensor can use an ESS-capable peripheral fingerprint reader to get the same hardware-backed protection for biometric sign-in. Users enroll a supported reader from Settings &gt; Accounts &gt; Sign-in options, so organizations can extend secure biometric sign-in across more of their fleet.

## Learn more

- [Windows Hello Enhanced Sign-in Security](/en-us/windows-hardware/design/device-experiences/windows-hello-enhanced-sign-in-security)
