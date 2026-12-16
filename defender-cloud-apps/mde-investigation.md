---
source: https://learn.microsoft.com/defender-cloud-apps/mde-investigation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MZrLrml+ticZmExhXgUmzC015f0="
last_modified: Mon, 14 Dec 2026 13:38:01 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/mde-investigation
sha256: d6f8a9b97dc84b3d0c8b15c7130e873b5bc04fa50d55d255277f7c1c2fa276e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate apps discovered by Microsoft Defender for Endpoint - Microsoft Defender for Cloud Apps

The Microsoft Defender for Cloud Apps [integration with Microsoft Defender for Endpoint](mde-integration) provides a seamless Shadow IT visibility and control solution. Our integration enables Defender for Cloud Apps administrators to investigate discovered devices, network events, and app usage. Before you begin, make sure you meet the prerequisites, including configuring the Defender for Endpoint integration.

## Prerequisites

Before performing the procedures in this article, make sure that you've completed the [Defender for Endpoint and Defender for Cloud Apps integration](mde-integration).

## Investigate discovered devices in Defender for Cloud Apps

After you integrate Defender for Endpoint with Defender for Cloud Apps, investigate discovered device data in the cloud discovery dashboard.

1. In the Microsoft Defender portal, under **Cloud Apps**, select **Cloud Discovery** &gt; **Dashboard**.
2. At the top of the **Cloud Discovery Dashboard** page, select **Defender-managed endpoints**. The Defender-managed endpoints stream contains data from any operating systems mentioned in Defender for Cloud Apps [integration prerequisites](mde-integration#prerequisites).

At the top of the Cloud Discovery dashboard, you'll see the number of discovered devices added after the Defender for Endpoint and Defender for Cloud Apps integration was configured.

1. Select the **Devices** tab.
2. Drill down into each device that's listed, and use the tabs to view the investigation data. Find correlations between the devices, the users, IP addresses, and apps that were involved in incidents:

    - **Overview**:

        - **Device risk level**: Shows how risky the device's profile is relative to other devices in your organization, as indicated by the severity (high, medium, low, informational). Defender for Cloud Apps uses device profiles from Defender for Endpoint for each device based on advanced analytics. Activity that is anomalous to a device's baseline is evaluated and determines the device's risk level. Use the device risk level to determine which devices to investigate first.
        - **Transactions**: Information about the number of transactions that took place on the device over the selected period of time.
        - **Total traffic**: Information about the total amount of traffic (in MB) over the selected period of time.
        - Uploads: Information about the total amount of traffic (in MB) uploaded by the device over the selected period of time.
        - **Downloads**: Information about the total amount of traffic (in MB) downloaded by the device over the selected period of time.
    - **Discovered apps**: Lists all the discovered apps that were accessed by the device.
    - **User history**: Lists all the users who signed in to the device.
    - **IP address history**: Lists all the IP addresses that were assigned to the device.

As with any other cloud discovery source, you can export the data from the **Defender-managed endpoints** report for further investigation.

Note

- Defender for Endpoint forwards data to Defender for Cloud Apps in chunks of ~4 MB (~4000 endpoint transactions)
- If the 4 MB limit isn't reached within 1 hour, Defender for Endpoint reports all the transactions performed over the last hour.

### Discover apps via Defender for Endpoint when the endpoint is behind a network proxy

Defender for Cloud Apps can discover Shadow IT network events detected from Defender for Endpoint devices that are working in the same environment as a network proxy. For example, if your Windows 10 endpoint device is in the same environment as ZScalar, Defender for Cloud Apps can discover Shadow IT applications via the **Win10 Endpoint Users** stream.

## Investigate device network events in Microsoft Defender

Network events are timeline records of device connections captured by Defender for Endpoint that help you investigate app-related activity on specific devices.

Note

Network events should be used to investigate discovered apps and not used to debug missing data.

Use the following steps to gain more granular visibility on device's network activity in Microsoft Defender for Endpoint:

1. In the Microsoft Defender Portal, under **Cloud Apps**, select **Cloud Discovery**. Then select the **Devices** tab.
2. Select the machine you want to investigate and then in the top-left select **View in Microsoft Defender for Endpoint**.
3. In the Defender portal, under **Assets** -&gt; **Devices** &gt; {selected device}, select **Timeline**.
4. Under **Filters**, select **Network events**.
5. Investigate the device's network events as required.

![Screenshot of the Microsoft Defender XDR device timeline filtered to show network events for the selected device.](media/mde-selected-device.png)

## Investigate app usage in Microsoft Defender XDR with advanced hunting

[Advanced hunting](/en-us/defender-xdr/advanced-hunting-overview) is a query-based threat hunting tool in Microsoft Defender XDR that lets you explore raw telemetry data. Use the following steps to gain more granular visibility on app-related network events in Defender for Endpoint:

1. In the Microsoft Defender Portal, under **Cloud Apps**, select **Cloud Discovery**. Then select the **Discovered apps** tab.
2. Select the app you want to investigate to open its drawer.
3. Select the app's **Domain** list and then copy the list of domains.
4. In Microsoft Defender XDR, under **Hunting**, select **Advanced hunting**.
5. Paste the following query and replace `<DOMAIN_LIST>` with the list of domains you copied earlier.

    ```kusto
    DeviceNetworkEvents
    | where RemoteUrl has_any ("<DOMAIN_LIST>")
    | order by Timestamp desc
    ```
6. Run the query and investigate network events for this app.

    ![Screenshot of Advanced hunting query results in Microsoft Defender XDR showing network events for the investigated app domains.](media/mde-advanced-hunting.png)

## Investigate unsanctioned apps in Microsoft Defender

Every attempt to access an unsanctioned app triggers an alert in the Defender portal with in-depth details about the entire session. The alert details enable you to perform deeper investigations into attempts to access unsanctioned apps, as well as providing additional relevant information for use in endpoint device investigation.

Sometimes, access to an unsanctioned app isn't blocked, either because the endpoint device isn't configured correctly or if the enforcement policy hasn't yet propagated to the endpoint. When access to an unsanctioned app isn't blocked because of endpoint misconfiguration or policy propagation delays, Defender for Endpoint administrators receive an alert in the Defender portal that the unsanctioned app wasn't blocked.

![Screenshot of a Microsoft Defender XDR alert indicating that access to an unsanctioned app was detected but not blocked on an endpoint device.](media/mde-unsanctioned-app-alert.png)

Note

- It takes up to two hours after you tag an app as **Unsanctioned** for app domains to propagate to endpoint devices.
- By default, apps and domains marked as **Unsanctioned** in Defender for Cloud Apps, will be blocked for all endpoint devices in the organization.
- Currently, full URLs are not supported for unsanctioned apps. Therefore, when unsanctioning apps configured with full URLs, they are not propagated to Defender for Endpoint and will not be blocked. For example, `google.com/drive` is not supported, while `drive.google.com` is supported.
- In-browser notifications may vary between different browsers.
