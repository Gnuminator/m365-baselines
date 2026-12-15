---
source: https://learn.microsoft.com/microsoftteams/rooms/802-1x-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LCBvE2aj8lOeDDwrMIGS8k99MEM="
last_modified: Fri, 04 Dec 2026 08:59:28 GMT
learn_updated_at: 2025-09-11T17:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/802-1x-authentication
sha256: 4cfbd65e1f3e860baf9f4a2ad2658ca1db7d2ee06c8695949d76948578df98fa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Implementing 802.1x Authentication for Microsoft Teams Rooms on Windows - Microsoft Teams

For customers looking to implement 802.1x in network environments especially Zero Trust networks, Microsoft Teams Rooms for Windows offers support similar to that of other Windows devices. This article outlines the necessary steps for setting up and deploying 802.1x authentication.

Important

For Teams Rooms on Android devices consult with your device manufacturer for guidance on support for 802.1x network authentication.

## Prerequisites

Before you begin, ensure that your network devices and AAA/RADIUS server are enabled for 802.1x LAN authentication. Configuration details vary depending upon your chosen vendor for these solutions. 802.1x is currently not supported on Teams Rooms for Android due to the lack of support for LAN profiles in Intune for Android. Refer to your device manufacturer to verify that your device can operate in a 802.1x LAN environment.

## Steps to Configure 802.1x Authentication

The following steps assume a ground up configuration to enable 802.1x for your Teams Rooms devices. Review these steps carefully and only implement those items applicable to your network.

### Step 1: Enable 802.1x LAN Authentication

Ensure that your network devices and AAA/RADIUS server are enabled for 802.1x LAN authentication. Configuration details vary depending on your chosen vendor for these solutions.

### Step 2: Configure Intune for Certification Distribution and Authentication

Use a PKCS certificate profile to provision devices with certificates in Microsoft Intune. For detailed instructions, refer to [Use a PKCS certificate profile to provision devices with certificates in Microsoft Intune](/en-us/mem/intune/protect/certificates-pfx-configure).

### Step 3: Create a Wired Network Profile within Intune

Configure 802.1x wired network settings for macOS and Windows devices in Microsoft Intune. For detailed instructions, refer to [Configure 802.1x wired network settings for macOS and Windows devices in Microsoft Intune](/en-us/mem/intune/configuration/wi-fi-settings-windows).

### Step 4: Enroll Your Teams Rooms Devices to Intune

Ensure your Teams Rooms devices are enrolled in Intune. For detailed instructions, refer to [Enrolling Microsoft Teams Rooms on Windows devices with Microsoft Endpoint Manager](https://techcommunity.microsoft.com/t5/microsoft-teams/enrolling-microsoft-teams-rooms-on-windows-devices-with-microsoft/ba-p/1744120).

### Step 5: Configure EAP on Your Teams Rooms on Windows

Configure Extensible Authentication Protocol (EAP) on your Teams Rooms on Windows. For detailed instructions, refer to [Configure EAP profiles and settings in Windows](/en-us/windows-server/networking/technologies/extensible-authentication-protocol/configure-eap-profiles?tabs=netsh-wifi%2Cpowershell-vpn%2Csettings-wifi%2Cgroup-policy-wifi).

With these steps in place, your 802.1x environment and Teams Rooms on Windows devices will be configured to ensure your Teams Rooms devices are managed and identified on your network.
