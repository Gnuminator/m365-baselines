---
source: https://learn.microsoft.com/windows/configuration/provisioning-packages/provisioning-install-icd
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "j07e3t3zR+ykwNqioniSR7igshg="
last_modified: Fri, 04 Dec 2026 08:11:14 GMT
learn_updated_at: 2026-02-19T18:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/provisioning-packages/provisioning-install-icd
sha256: 8274deee8e5aaa48155108985e7d62c738b0e5e1420823d53e802ea55b161655
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install Windows Configuration Designer

Use the Windows Configuration Designer tool to create provisioning packages to easily configure devices running Windows client. Windows Configuration Designer is primarily used by IT departments for business and educational institutions who need to provision bring-your-own-device (BYOD) and business-supplied devices.

On devices running Windows client, you can install [the Windows Configuration Designer app](https://www.microsoft.com/store/apps/9nblggh4tx22) from the Microsoft Store.

## Supported platforms

Windows Configuration Designer can create provisioning packages for Windows client desktop, including Windows IoT Core, Microsoft Surface Hub, and Microsoft HoloLens. You can run Windows Configuration Designer on the following operating systems:

**Client OS**:

- Windows 11
- Windows 10 - x86 and amd64

**Server OS**:

- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

Warning

You must run Windows Configuration Designer on Windows client to configure Microsoft Entra enrollment using any of the wizards.

## Current Windows Configuration Designer limitations

- When running Windows Configuration Designer on Windows releases earlier than Windows 10, version 2004 you might need to enable TLS 1.2, especially if using Bulk Enrollment Tokens. You may see the error message in the `icd.log` file: `Error: AADSTS1002016: You are using TLS version 1.0, 1.1 and/or 3DES cipher which are deprecated to improve the security posture of Azure AD` For more information, see [Enable TLS 1.2 on client or server operating systems](/en-us/troubleshoot/azure/active-directory/enable-support-tls-environment#enable-tls-12-on-client-or-server-operating-systems-).
- Windows Configuration Designer doesn't work properly when the Group Policy setting **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Internet Explorer** &gt; **Security Zones: Use only machine settings** is enabled. When this policy is set, each step displays oversized buttons that fill the **Windows Configuration Designer** window. Additionally, the various options and descriptions that are normally to the right of the buttons aren't displayed because the buttons take up all of the space in the **Windows Configuration Designer** window. To resolve the problem, run Windows Configuration Designer on a device that doesn't have this policy enabled.
- You can only run one instance of Windows Configuration Designer on your computer at a time.
- When adding apps and drivers, all files stored in the same folder are imported, and may cause errors during the build process.
- The Windows Configuration Designer UI doesn't support multivariant configurations. Instead, you must use the Windows Configuration Designer command-line interface to configure multivariant settings. For more information, see [Create a provisioning package with multivariant settings](provisioning-multivariant).
- In Windows Configuration Designer, you can only build one project at a time. You can open multiple projects at the same time, but you can only build one at a time.
- To enable the simplified authoring jscripts to work on a server SKU running Windows Configuration Designer, you must enable **Allow websites to prompt for information using scripted windows**:

    1. Open Internet Explorer.
    2. Go to **Settings** &gt; **Internet Options** &gt; **Security** &gt; **Custom level**.
    3. Select **Allow websites to prompt for information using scripted windows** &gt; **Enable**.
- If you copy a Windows Configuration Designer project from one PC to another PC, then:

    - Copy all the associated files for the deployment assets with the project, including apps and drivers.
    - Copy all the files to the same path as the original PC.

    For example, when you add a driver to a provisioned package, you must copy the `.INF` file to a local directory on the PC that's running Windows Configuration Designer. If you don't copy the `.INF` file, and use a copied version of this project on a different PC, then Windows Configuration Designer might resolve the file paths to the original PC.
- **Recommended**: Before starting, copy all source files to the PC running Windows Configuration Designer. Don't use external sources, like network shares or removable drives. Using local files reduces the risk of interrupting the build process from a network issue, or from disconnecting the USB device.
