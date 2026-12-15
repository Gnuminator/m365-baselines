---
source: https://learn.microsoft.com/windows-365/link/plugin-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qxWGJumPjpgPJFAqxAG5dDrXrLU="
last_modified: Fri, 11 Dec 2026 08:21:36 GMT
learn_updated_at: 2026-12-11T00:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/plugin-configuration
sha256: 4635e8605bd976ebefe89b330f4c7ba198f4ba897b8ee6f08f65cbc5996c6fb3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# plugin configuration

Important

Plugin configuration is in public preview. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability. Visit this page to learn more about [previews in Windows 365](../public-preview).

## Overview

Windows 365 Link devices support high-fidelity Microsoft Teams meetings. To optimize meetings in supported third-party communication apps, you can configure Zoom VDI and Cisco Webex VDI plugins to offload audio and video processing from the Cloud PC to the local Windows 365 Link device.

## Prerequisites

To configure and use plugins, you need:

- Permissions to manage settings in Microsoft Intune.
- The **Cloud PC Device (Link) user** role.
- A Windows 365 Link device and a Cloud PC to connect to.
- A Microsoft Entra device security group that contains the target Cloud PCs.

## Configure automatic plugin installation

Create a Remote Connection Experience policy to enable plugin installation on Windows 365 Link devices when users connect to targeted Cloud PCs.

Important

Plugin configuration is a device-specific setting. Assign the policy to a device group that contains the Cloud PC names, not the physical Windows 365 Link device names or user accounts.

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices** &gt; **Cloud PC Settings** under **Manage Windows 365 Cloud PCs**.
3. Select **Create** &gt; **Remote Connection Experience**.
4. Enter a name and an optional description for the policy.
5. On the **Configuration settings** page, under **Automatic plugin installation**, set **Plugin Configuration** to **Enable**.
6. Enter the configuration text for the plugin you want to enable. See Zoom VDI plugin or Cisco Webex VDI plugin.
7. Add any applicable scope tags.
8. On the **Assignments** page, select **Add groups**, and then select the device security group that contains the target Cloud PCs.
9. Select **Next**, and then select **Create** on the **Review + save** page.

For more information about creating and managing these policies, see [Remote connection experience](../enterprise/remote-connection-experience#add-a-new-setting).

### Zoom VDI plugin

Enter the following configuration text:

```text
store,9p98zg4qr5t6,ZoomVideoCommunicationsIn.ZoomVDIPluginForWindows3_r9fg4ykbbcwvc
```

### Cisco Webex VDI plugin

```text
store,9N5JHSR1GZKK,11384CiscoSystems.WebExAppVDIPluginforW365Link-Dev_m9mdm569nt5rg
```

## Complete installation

After you configure the policy, installation on the Windows 365 Link device and the Cloud PC.

Important

When the communication app prompts for permission to access the camera or microphone, select **Yes**.

1. Start the Windows 365 Link device and connect to a targeted Cloud PC. The connection triggers installation of the configured VDI plugins on the Windows 365 Link device.
2. Inside the Cloud PC, download and install the corresponding VDI client application:

    - **Zoom:** See [VDI releases and downloads](https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0063810).
    - **Cisco Webex:** See [VDI Release Notes](https://help.webex.com/en-us/article/ntp1us7/Webex-App-%7C-VDI-release-notes)
3. After installation, verify that the communication app connects to its plugin:

    - **Zoom**: See [Zoom VDI](https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0060160#h_2447103412681719346212388)
    - **Cisco Webex**: See [Cisco Webex VDI](https://help.webex.com/en-us/article/nrbgeodb/Join-a-Webex-meeting)

## Troubleshooting

- If the device is in use when the plugin is configured, installation will start on next logon.
- For all questions, concerns or ideas related to call quality or experience in the communication apps, reach out directly to the provider.

#### Collect Intune diagnostics

Use the Microsoft Intune admin center to collect device diagnostics. For steps, see [Collect diagnostics from a Windows device](/en-us/intune/device-management/actions/collect-diagnostics?tabs=reg&amp;pivots=windows#how-to-collect-diagnostics-from-the-intune-admin-center).

### Known issues and unsupported features

Zoom Clips feature
