---
source: https://learn.microsoft.com/windows-365/enterprise/zoom-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yFq/pqPr+X69ewVpHMmHzqj5PB4="
last_modified: Sat, 05 Dec 2026 08:16:30 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/zoom-support
sha256: 90e9830f8e57343e4f93799bedf262174a27da735616a4892f4b03e4cd83cd29
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Optimize Zoom on a Windows 365 Cloud PC

Zoom is a 3rd-party application that provides online meeting services including support for virtualized environments like Windows 365 Cloud PCs. The instructions in this article help you optimize traffic for Zoom meetings when using the Microsoft Remote Desktop client on a Windows PC to access a Cloud PC.

To optimize Zoom, you’ll need to install the Zoom VDI Client on the Cloud PC and the Zoom Azure Virtual Desktop plugin on the local Windows PC that the user will use to access the Cloud PC.

Note

If you run into issues with Zoom for VDI on your Cloud PC, contact Zoom support.

## Requirements

- **Windows Remote Desktop Client**\*
- **Windows App**
- **Operating system**: Windows

\* These don't support connections through a web browser.

## Install the Zoom VDI client on the Cloud PC

1. Have the user sign in to the Cloud PC as a local administrator and, in their browser, navigate to the [Zoom VDI downloads and backwards compatibility page](https://support.zoom.us/hc/en-us/articles/360041602711).
2. Locate and download the most recent VDI client version.
3. Run the MSI and follow the installation instructions.

Alternatively, the admin can deploy the Zoom VDI client. For more information about deploying apps, see the [Win32 App management guide](/en-us/mem/intune/apps/apps-win32-app-management).

## Install the plugin on the local Windows PC

1. Sign in to the Windows PC that will be used to access the Cloud PC.
2. In a browser, navigate to the VDI release version page matching the page you used to install the VDI client. For example, [VDI Release Version 5.16.6](https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0068823).
3. In the **Compatible Plugins** table, find the VDI client that you installed, and select the appropriate entry for **Azure Virtual Desktop**. For example, **Windows x86 or x64 (Phone and Meetings): 5.8.4.21112**. Only Windows clients are supported for these optimizations.
4. Run the MSI and follow the installation instructions.

Note

Zoom recommends that you use the same version numbers for both the VDI client and the plugin. Zoom doesn’t support running a plugin version higher than the VDI client version.

For more information on these installation steps, see Zoom’s [Getting started with VDI article](https://support.zoom.us/hc/en-us/articles/360031096531-Getting-Started-with-VDI).

## To use the optimized Zoom client

To benefit from these optimizations, users must sign in to their Cloud PC from a Windows PC. After doing so, the user can open Zoom from the Cloud PC.
