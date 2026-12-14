---
source: https://learn.microsoft.com/defender-endpoint/onboard-client
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "A6vP6jyDEqiaDN22B1imslWQ+pI="
last_modified: Fri, 04 Dec 2026 03:49:22 GMT
learn_updated_at: 2026-11-17T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/onboard-client
sha256: 875deeda35ca70097d6bc7fa54c91aa7b9b13b3de463a21fe4a73bf30ef17efb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Onboard Windows client devices to Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

## Overview of onboarding client devices

Note

The Defender deployment tool can be used to deploy Defender endpoint security on Windows and Linux devices. The tool is a lightweight, self-updating application that streamlines the deployment process. For more information, see [Deploy Microsoft Defender endpoint security to Windows devices using the Defender deployment tool](/en-us/defender-endpoint/defender-deployment-tool-windows) and [Deploy Microsoft Defender endpoint security to Linux devices using the Defender deployment tool (preview)](/en-us/defender-endpoint/linux-install-with-defender-deployment-tool).

To onboard Windows client devices, follow this general process:

1. Make sure to review the [Minimum requirements for Defender for Endpoint](minimum-requirements).
2. In the [Microsoft Defender portal](https://security.microsoft.com), go to **System** &gt; **Settings** &gt; **Endpoints**, and then, under **Device management**, select **Onboarding**.

    [![Screenshot showing device onboarding in the Microsoft Defender portal for Defender for Endpoint.](media/mde-device-onboarding-ui.png)](media/mde-device-onboarding-ui.png#lightbox)
3. Under **Select operating system to start onboarding process**, select the operating system for the device.
4. Under **Connectivity type**, select either **Streamlined** or **Standard**. (See [prerequisites for streamlined connectivity](configure-device-connectivity#prerequisites).)
5. Under **Deployment method**, select an option. Then download the onboarding package (and installation package, if there's one available). Follow the instructions to onboard your devices. The following table lists available deployment methods:

    | Operating system | Deployment method |
    | --- | --- |
    | Windows 11 Windows 10 Windows 365 | [Local script (up to 10 devices)](configure-endpoints-script) [Microsoft Intune / Mobile Device Management](configure-endpoints-mdm) [Microsoft Configuration Manager](configure-endpoints-sccm) [Group Policy](configure-endpoints-gp) [VDI scripts](configure-endpoints-vdi) |
    | Windows 8.1 Enterprise or Pro Windows 7 SP1 Enterprise or Pro | [Microsoft Monitoring Agent](update-agent-mma-windows) |

Warning

Repackaging the Defender for Endpoint installation package is not a supported scenario. Doing so can negatively impact the integrity of the product and lead to adverse results, including but not limited to triggering tampering alerts and updates failing to apply.
