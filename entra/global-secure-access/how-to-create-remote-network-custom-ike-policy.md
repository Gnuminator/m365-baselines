---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-create-remote-network-custom-ike-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XIBYK4jXYnENqBwnght7cVSDY24="
last_modified: Sat, 05 Dec 2026 09:50:41 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-create-remote-network-custom-ike-policy
sha256: 8efa50f9f5ae8f5dc5279de3f65aa2a0f5fa307c0b797c91400aa7bd889ee118
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a remote network with a custom IKE policy - Global Secure Access

IPSec tunnel is a bidirectional communication. This article provides the steps to set up the communication channel in Microsoft Entra admin center and the Microsoft Graph API. The other side of the communication is configured on your customer premises equipment (CPE).

## Prerequisites

To create a remote network with a custom Internet Key Exchange (IKE) policy, you must have:

- A **Global Secure Access Administrator** role in Microsoft Entra ID.
- Received the connectivity information from Global Secure Access onboarding.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## How to create a remote network with a custom IKE policy

If you prefer to add custom IKE policy details to your remote network, you can do so when you add the device link to your remote network. You can complete this step in the Microsoft Entra admin center or using the Microsoft Graph API.

# [Microsoft Entra admin center](#tab/microsoft-entra-admin-center)
To create a remote network with a custom IKE policy in the Microsoft Entra admin center:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Remote networks**.
3. Select **Create remote network**.
4. Provide a name and region for your remote network and select **Next: Connectivity**.
5. Select **+ Add a link** to add the connectivity details of your CPE.

### Add a link - General tab

There are several details to enter on the General tab. Pay close attention to the Peer and Local Border Gateway Protocol (BGP) addresses. *The peer and local details are reversed, depending on where the configuration is completed.*

![Screenshot of the General tab with examples in each field.](media/how-to-create-remote-network-custom-ike-policy/add-device-link.png)

1. Enter the following details:

    - **Link name**: Name of your CPE.
    - **Device type**: Choose a device option from the dropdown list.
    - **Device IP address**: Public IP address of your device.
    - **Device BGP address**: Enter the BGP IP address of your CPE.
        - This address is entered as the *local* BGP IP address on the CPE.
    - **Device ASN**: Provide the autonomous system number (ASN) of the CPE.
        - A BGP-enabled connection between two network gateways requires that they have different ASNs.
        - Refer to the [valid ASN values](reference-remote-network-configurations#valid-asn) list for reserved values that can't be used.
    - **Redundancy**: Select either *No redundancy* or *Zone redundancy* for your IPSec tunnel.
    - **Zone redundancy local BGP address**: This optional field shows up only when you select **Zone redundancy**.
        - Enter a BGP IP address that *isn't* part of your on-premises network where your CPE resides *and* is different from **Local BGP address**.
    - **Bandwidth capacity (Mbps)**: Specify tunnel bandwidth. Available options are 250, 500, 750, and 1,000 Mbps.
    - **Local BGP address**: Enter a BGP IP address that *isn't* part of your on-premises network where your CPE resides.
        - For example, if your on-premises network is 10.1.0.0/16, then you can use 10.2.0.4 as your Local BGP address.
        - This address is entered as the *peer* BGP​​ IP address on your CPE.
        - Refer to the [valid BGP addresses](reference-remote-network-configurations#valid-bgp-addresses) list for reserved values that can't be used.
2. Select **Next**.

### Add a link - Details tab

Important

You must specify both a Phase 1 *and* Phase 2 combination on your CPE.

1. **IKEv2** is selected by default. Currently only IKEv2 is supported.
2. Change the **IPSec/IKE policy** to **Custom**.
3. Select your Phase 1 combination details for **Encryption**, **IKEv2 integrity**, and **DHGroup**.

    - The combination of details you select must align with the available options listed in the [Remote network valid configurations](reference-remote-network-configurations) reference article.
4. Select your Phase 2 combinations for **IPsec encryption**, **IPsec integrity**, **PFS group**, and **SA lifetime (seconds)**.

    - The combination of details you select must align with the available options listed in the [Remote network valid configurations](reference-remote-network-configurations) reference article.
5. Whether you choose Default or Custom, the IPSec/IKE policy you specify must match the crypto policy on your CPE.
6. Select **Next**.

    ![Screenshot of the custom details for the device link.](media/how-to-create-remote-network-custom-ike-policy/device-link-details.png)

### Add a link Security tab

1. Enter the Pre-shared key (PSK) and Zone Redundancy Pre-shared key (PSK). The same secret key must be used on your respective CPE. The Zone Redundancy Pre-shared key (PSK) field only appears if redundancy is set on the first page in creating the link.
2. Select **Save**.

![Screenshot of the Security tab for adding a device link.](media/how-to-create-remote-network-custom-ike-policy/pre-shared-key.png)

# [Microsoft Graph API](#tab/microsoft-graph-api)
Remote networks with a custom IKE policy can be created using Microsoft Graph on the `/beta` endpoint.

Important

APIs under the `/beta` version in Microsoft Graph are subject to change. Use of these APIs in production applications is not supported. For details, see [Microsoft Graph versioning and support](/en-us/graph/versioning-and-support).

1. Sign in to [Graph Explorer](https://aka.ms/ge).
2. Select **POST** as the HTTP method from the dropdown.
3. Set the API version to **beta**.
4. Add the following query, then select **Run query**.

```http
    POST https://graph.microsoft.com/beta/networkAccess/connectivity/remoteNetworks/{remoteNetworkId}/deviceLinks
Content-Type: application/json

{
    "name": "custom link",
    "ipAddress": "114.20.4.14",
    "deviceVendor": "ciscoMeraki",
    "tunnelConfiguration": {
        "saLifeTimeSeconds": 300,
        "ipSecEncryption": "gcmAes128",
        "ipSecIntegrity": "gcmAes128",
        "ikeEncryption": "aes128",
        "ikeIntegrity": "sha256",
        "dhGroup": "ecp384",
        "pfsGroup": "ecp384",
        "@odata.type": "#microsoft.graph.networkaccess.tunnelConfigurationIKEv2Custom",
        "preSharedKey": "SHAREDKEY"
    },
    "bgpConfiguration": {
        "localIpAddress": "10.1.1.11",
        "peerIpAddress": "10.6.6.6",
        "asn": 65000
    },
    "redundancyConfiguration": {
        "redundancyTier": "zoneRedundancy",
        "zoneLocalIpAddress": "10.1.1.12"
    },
    "bandwidthCapacityInMbps": "mbps250"
}
```

---
