---
source: https://learn.microsoft.com/windows/deployment/do/delivery-optimization-endpoints
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "lkRWfzoMuAcmAgUEldfDr8qFnGw="
last_modified: Fri, 04 Dec 2026 03:10:46 GMT
learn_updated_at: 2026-10-06T20:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-endpoints
sha256: d8b191c031c00dd773ac0e7bf1202a20bfba853d84a8e082fb11b06be5b10e59
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Connected Cache content and services endpoints

This article lists the content and services endpoints to allow in your firewall to be used by Microsoft Connected Cache. Use the table below to reference any particular content types or services endpoints that are required for [Connected Cache on a Configuration Manager distribution point](/en-us/mem/configmgr/core/plan-design/hierarchy/microsoft-connected-cache), [Connected Cache managed in Azure](waas-microsoft-connected-cache), or both.

Note

All ports are outbound.

[Learn more](/en-us/windows/deployment/update/windows-update-security#securing-content-delivery) about how the content delivered via these endpoints is done securely.

Note

Microsoft Connected Cache for ISP does not support Teams and Intune Win32 Apps.

Allow the following endpoints for Microsoft Connected Cache to cache supported content from the internet:

| Content Type | Endpoints | Protocol/Port(s) | Additional Information |
| --- | --- | --- | --- |
| Windows Update  Windows Defender  Windows Drivers  Windows Store | \*.dl.delivery.mp.microsoft.com  \*.windowsupdate.com | HTTP / 80 | [Complete list](/en-us/windows/privacy/manage-windows-2004-endpoints) of endpoints for Windows Update services and payload. |
| Edge Browser | \*.dl.delivery.mp.microsoft.com | HTTP / 80 | [Complete list](/en-us/deployedge/microsoft-edge-security-endpoints) of endpoints for Edge Browser. |
| M365 app updates | \*.officecdn.microsoft.com  \*.cdn.office.net  \*.static.microsoft | HTTP / 80 | [Complete list](/en-us/office365/enterprise/office-365-endpoints) of endpoints for M365 app updates. |
| Intune Win32 apps | \*.manage.microsoft.com | HTTP / 80  HTTPs / 443 | [Complete list](/en-us/mem/intune/fundamentals/intune-endpoints) of endpoints for Intune Win32 apps updates. |
| Teams | \*.static.microsoft  \*.dl.delivery.mp.microsoft.com | HTTPs / 443 | [Complete list](/en-us/office365/enterprise/office-365-endpoints) of endpoints for M365 app updates. |
| New Outlook companion apps | \*.res.cdn.office.net  \*.static.microsoft | HTTP / 80  HTTPs / 443 | Future support is planned for peering and Connected Cache. |
| Xbox | \*.xboxlive.com | HTTP / 80 | Currently only PC Game Pass games are supported, future support is planned for Xbox Console games. |

The following endpoints are used in the deployment and management of a Microsoft Connected Cache server:

| Service | Endpoints | Protocol/Port(s) | Additional Information |
| --- | --- | --- | --- |
| Delivery Optimization Service | \*.do.dsp.mp.microsoft.com | HTTPs / 443 | Note: TLS inspection will break this connection due to certificate pinning. |
| IoT Edge / IoT Hub communication | \*.azure-devices.net  \*.global.azure-devices-provisioning.net  \*.azurecr.io  \*.blob.core.windows.net  \*.mcr.microsoft.com  \*.github.com | HTTPs / 443 | [Complete list](/en-us/azure/iot-hub/iot-hub-devguide-protocols) of Azure IoT Hub communication protocols and ports. Azure IoT Guide to understanding Azure IoT Hub endpoints. |
| Windows Subsystem for Linux (WSL) | \*.ubuntu.com  api.snapcraft.io  release-assets.githubusercontent.com  releases.githubusercontent.com  raw.github.com | HTTP / 80  HTTPs / 443 | Used by Linux distribution image in WSL when deploying Connected Cache to a Windows host machine. |
| Microsoft package updates | packages.microsoft.com  download.microsoft.com | HTTP / 80  HTTPs / 443 | Used to deploy required Connected Cache packages to Windows and Linux host machines. |
| Azure IoT Identity Service | aka.ms  raw.githubusercontent.com | HTTPs / 443 | Checks the identity service version file is the latest version. |
| Signature validation | microsoft.com/pkiops | HTTP / 80 | Validates signature integrity of deployment scripts. |
