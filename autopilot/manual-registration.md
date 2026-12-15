---
source: https://learn.microsoft.com/autopilot/manual-registration
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "fdIqhnax27iLBuJG40TMlBiZ5SE="
last_modified: Fri, 04 Dec 2026 08:23:08 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/manual-registration
sha256: baa76b129949b70443c6a0fe3a440c2811f359484a5b0d8b73c6646ebc960e6d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manual Registration of Devices for Windows Autopilot

Ideally, the manufacturer, reseller, or distributor from which you purchased the device registers the device with Windows Autopilot. You can also register devices manually. You might need to manually register a device if:

- You obtained the device from a nonparticipant device manufacturer or reseller.
- The device is a virtual machine (VM).
- The device doesn't otherwise qualify for automatic registration, such as an existing legacy device.

The following diagram shows how manual registration and manufacturer registration might be used to deploy both new and existing devices with Windows Autopilot.

![Diagram that shows Windows Autopilot device registration process.](images/image2.png)

For a list of participant device manufacturers and device resellers, see [Windows Autopilot device manufacturers and resellers](https://www.microsoft.com/microsoft-365/windows/windows-autopilot).

To [manually register a device](add-devices), you need to capture a device's hardware hash. After you complete this process, you can upload the resulting hardware hash to the Windows Autopilot service. Because this process requires booting the device into Windows to obtain the hardware hash, manual registration is primarily intended for testing and evaluation scenarios.

Note

Customers can only register devices with a hardware hash. Other methods (PKID, tuple) are available through manufacturers or CSP partners. See [Windows Autopilot registration overview](registration-overview).

## Platforms for device registration

After the hardware hashes are captured from existing devices, they can be uploaded in any of the following ways:

- [Microsoft Intune](add-devices). Intune is the preferred mechanism for all customers.

    - The [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) is used for Intune device enrollment.
- Partner Center. Partner Center is used by CSP partners to register devices on behalf of customers.
- Microsoft 365 Business & Office 365 Admin - Microsoft 365 Business & Office 365 Admin is typically used by small and medium businesses (SMBs) who manage their devices using Microsoft 365 Business.
- Microsoft Store for Business. Since Microsoft Store for Business is deprecated, use another method instead.

Important

Microsoft Store for Business and Microsoft Store for Education is deprecated. The current capabilities of free apps can be used while they're still available. For more information about this change, see [Evolving the Microsoft Store for Business and Education](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/evolving-the-microsoft-store-for-business-and-education/ba-p/2569423) and [Microsoft Store for Business and Education](/en-us/microsoft-store/).

A summary of each platform's capabilities is provided in the following table:

| Platform/Portal | Register devices? | Create/Assign profile | Acceptable Device ID |
| --- | --- | --- | --- |
| OEM Direct API | YES - 1000 at a time max | NO | Tuple or PKID |
| [Partner Center](/en-us/partner-center/autopilot) | YES - 1000 at a time max | YES^3^ | Tuple or PKID or 4K HH |
| [Intune](add-devices) | YES - 500 at a time max | YES^12^ | 4K HH |
| [Microsoft Store for Business](/en-us/microsoft-store/add-profile-to-devices#manage-autopilot-deployment-profiles) | YES - 1000 at a time max | YES^4^ | 4K HH |
| [Microsoft 365 Business Premium](/en-us/microsoft-365/business/create-and-edit-autopilot-profiles) | YES - 1000 at a time max | YES^3^ | 4K HH |

- **^1^** Microsoft recommended platform to use.
- **^2^** Intune license required.
- **^3^** Feature capabilities are limited.
- **^4^** Device profile assignment to be retired from Microsoft Store for Business.

For more information about device IDs, see the following articles:

- [Device identification](registration-overview#device-identification)
- [Windows Autopilot device guidelines](autopilot-device-guidelines)
- [Add devices to a customer account](/en-us/partner-center/autopilot)

## Manually register devices with Windows Autopilot

For a guide on how to register devices with Windows Autopilot, see one of the following articles:

- [Manually register devices with Windows Autopilot](add-devices)
- [User-driven Microsoft Entra join: Register devices as Windows Autopilot devices](tutorial/user-driven/azure-ad-join-register-device)
- [User-driven Microsoft Entra hybrid join: Register devices as Windows Autopilot devices](tutorial/user-driven/hybrid-azure-ad-join-register-device)
- [Pre-provision Microsoft Entra join: Register devices as Windows Autopilot devices](tutorial/pre-provisioning/azure-ad-join-register-device)
- [Pre-provision Microsoft Entra hybrid join: Register devices as Windows Autopilot devices](tutorial/pre-provisioning/hybrid-azure-ad-join-register-device)
- [Self-deploying mode: Register devices as Windows Autopilot devices](tutorial/self-deploying/self-deploying-register-device)
