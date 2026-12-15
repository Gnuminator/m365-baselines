---
source: https://learn.microsoft.com/windows-365/link/restricted-network-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Gn7Yzdl4GYtGLWF4uhVQbyNuVvU="
last_modified: Sat, 05 Dec 2026 08:16:34 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/restricted-network-requirements
sha256: 372c777777ed436e4b6e902e9726f333be1053f83567224b6630c4e19fb8e449
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using Windows 365 Link in Restricted  Network Environments

Learn how to deploy Windows 365 Link in restricted network environments.

## Overview

There are multiple networking options for Windows 365 Link, and this document provides guidance on various options for the enterprise. Each customer's configuration and requirements may vary, so close collaboration with your networking and security teams may be required for a successful deployment.

## Windows 365 Link connectivity background

Windows 365 Link connects to Windows 365 through specific Microsoft service endpoints. These endpoints support authentication, management, and updates.

- **Authentication endpoints:** Validate user credentials and device status.
- **Device management endpoints:** Intune management.
- **Update endpoints:** Deliver policy and software updates.

Refer: [Connection endpoints for Windows 365 Link | Microsoft Learn](/en-us/windows-365/link/connection-endpoints)

No user data or apps are stored on the local device. All activity, files, and apps remain in the Cloud PC VM environment. No user data is sent over the network from the Windows 365 Link Device. This approach keeps your local device secure and reduces the requirement for network inspection on the physical device.

![User's image](media/restricted-network-requirements/image.png)

The only 'User Traffic' from a Windows 365 Link device is the Encrypted DS session to the Cloud PC VM, and media traffic offloaded from Teams or similar calling applications.

In general, protections such as proxy servers, network inspection tools, and DLP tooling, should be set against the Cloud PC VM, rather than the Windows 365 Link device.

## Recommendation: Use an unrestricted network

For most scenarios where customers want to protect internal networks from unknown devices, one recommendation would be to connect Windows 365 Link devices to a network that doesn't have any connectivity to internal data or applications, but only internet access, like that provided to guest users. This setup is simple and reliable. To protect your organization, secure the Cloud PC VM with multifactor authentication, conditional access policies, and device compliance checks.

- Open network access supports updates and policy enforcement, while protecting internal applications.
- Security is managed at the Cloud PC VM, not the endpoint device.
- Monitor Cloud PC VMs to detect and respond to threats.

This approach fits in with the move to 'Zero Trust' networking principles and allows for easy onboarding and expansion of Windows 365 Link, with less ongoing maintenance.

## Use an Enrollment Network

If you do require Windows 365 Link devices to be connected to a more restricted network, then the first step is to get the Windows 365 Link device to join Entra and enroll into Intune, to allow for any required policies to be deployed to the device. Most customers in this scenario have specific networks with fewer restrictions to allow for initial enrollment, such as in a build room. This network needs access to the endpoints listed here: [Connection endpoints for Windows 365 Link | Microsoft Learn](/en-us/windows-365/link/connection-endpoints). We do support connectivity via a captive portal, if necessary.

## Connect to a MAC-restricted network

If your network restricts access by device to MAC address, then collecting the MAC addresses for Windows 365 Link will be required. This can't be obtained from the device directly and must be obtained from Intune.

To do this follow these steps:

1. **Enroll the device in Intune:** Use an enrollment network to initially onboard the device into Intune.
2. **Collect MAC address:** Intune will log both the Ethernet and Wifi MAC address of the device under the 'Hardware' tab.
3. **Allowlist MAC Address:** Allow the relevant MAC address in your network infrastructure.

You can also use Microsoft Graph PowerShell to obtain a list of the MAC addresses for Link devices in your organization in bulk.

Get-mgdevicemanagementmanageddevice -Filter "Model eq 'Windows 365 Link'" | % {Get-MgDeviceManagementManagedDevice -ManagedDeviceId $\_.id} | select DeviceName,SerialNumber,EthernetMACaddress,WifiMacaddress

## Certificate Requirements

If your organization uses certificate-based authentication, you'll additionally have to use an Enrollment Network. Full details of certificate configurations for Windows 365 Link are located here: [Certificates and networking for Windows 365 Link devices | Microsoft Learn](/en-us/windows-365/link/certificates-networking)

1. **Enroll the device in Intune:** Use an enrollment network to initially onboard the device into Intune.
2. **Enroll certificates:** Connect devices to the enrollment network and use Intune Policies to issue and install certificates.
3. **Move devices to production:** After installing certificates, connect devices to the restricted production network for Windows 365 Link use.

Note

Windows 365 Link is a shared device. Therefore, you should deploy device certificates instead of user certificates for Wi-Fi Authentication.

## Summary

Deploying Windows 365 Link in a restricted network requires planning and precise setup. Understand the endpoint requirements, use an open network when possible, and configure an enrollment network for initial device onboarding.
