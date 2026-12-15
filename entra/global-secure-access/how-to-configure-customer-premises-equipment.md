---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-customer-premises-equipment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iqs9+c6G6Qu7zb4XlC3mbxbsMbA="
last_modified: Sat, 05 Dec 2026 09:50:39 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-customer-premises-equipment
sha256: 750a0f599d8c6d61717743731c30c9fcb99710882793f82d2ff4bf37a9db2505
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to configure routers for remote networks - Global Secure Access

## Overview

IPSec tunnel is a bidirectional communication. One side of the communication is established when [adding a device link to a remote network](how-to-manage-remote-network-device-links) in Global Secure Access. During that process, you enter your public IP address and border gateway protocol (BGP) addresses in the Microsoft Entra admin center to tell us about your network configurations.

This article provides the steps to set up the other side of the communication channel.

## Prerequisites

To configure your customer premises equipment (CPE), you must have:

- A **Global Secure Access Administrator** role in Microsoft Entra ID.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).
- To configure your CPE, you must have completed the Global Secure Access onboarding process.

## How to configure your customer premises equipment

You can set up the CPE using the Microsoft Entra admin center or using the Microsoft Graph API. When you create a remote network and add your device link information, configuration details are generated. These details are needed to configure your CPE.

# [Microsoft Entra admin center](#tab/microsoft-entra-admin-center)
1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a **Global Secure Access Administrator**.
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Remote networks**.
3. Select **View configuration** for the remote network you need to configure.

    [![Screenshot of the configuration details with the Microsoft information highlighted.](media/how-to-configure-customer-premises-equipment/remote-network-view-configuration.png)](media/how-to-configure-customer-premises-equipment/remote-network-view-configuration.png#lightbox)
4. Locate and save Microsoft's public IP address `endpoint` from the panel that opens.

    ![Screenshot that shows the view configuration details panel.](media/how-to-configure-customer-premises-equipment/view-configuration-details-panel.png)
5. In the preferred interface for *your CPE*, enter the IP address you saved in the previous step. This step completes the IPSec tunnel configuration.

The following diagram highlights each of the major sections of the device configuration details. Text descriptions of each section follow the diagram.

[![Diagram of the configuration details with each section highlighted.](media/how-to-configure-customer-premises-equipment/device-configuration-map.png)](media/how-to-configure-customer-premises-equipment/device-configuration-map-expanded.png#lightbox)

- The `branchId` and `branchName` represent the remote network details.
- The `displayName` is the device link name.
- The `endpoint`, `asn`, `bgpAddress`, and `region` represent the Microsoft connectivity details. Enter these details on your CPE.
- For zone redundant device links, a second set of details are generated.
- `PeerConfiguration` and the subsequent details represent the CPE connectivity details.
- If you've configured more devices, their details follow.

Important

The crypto profile you specified for the device link should match with what you specify on your CPE. If you chose the "default" IKE policy when configuring the device link, use the configurations described in the **[Remote network configurations](reference-remote-network-configurations)** article.

# [Microsoft Graph API](#tab/microsoft-graph-api)
Follow these instructions to download the connectivity information for your remote network.

1. Sign in to [Graph Explorer](https://aka.ms/ge).
2. Select **GET** as the HTTP method from the dropdown.
3. Set the API version to **beta**.
4. Run the following query to list your remote networks and their device links:

    ```http
    GET https://graph.microsoft.com/beta/networkaccess/connectivity/branches
    ```
5. Run the following query to get the connectivity information, replacing `{branchSiteId}` with the ID of your remote network and `{deviceLinkId}` with the ID of your device link:

    ```http
    GET https://graph.microsoft.com/beta/networkAccess/connectivity/branches/{branchSiteId}/deviceLinks/{deviceLinkId}
    ```

The details in the response are similar to the device configuration details found in the Microsoft Entra admin center.

---
