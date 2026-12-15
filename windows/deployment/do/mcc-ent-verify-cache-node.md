---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-verify-cache-node
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d5XbVMifsboKqJDFXqdfJ9SGWBw="
last_modified: Sat, 05 Dec 2026 09:00:00 GMT
learn_updated_at: 2025-07-23T19:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-verify-cache-node
sha256: a979a946818b5b982de56c13362767a08cb9238759af29087b3198d558e72150
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Verify Microsoft Connected Cache for Enterprise and Education cache node functionality

This article describes how to verify that a Microsoft Connected Cache for Enterprise and Education cache node is functioning correctly.

These steps should be taken after deploying Connected Cache software to a [Windows](mcc-ent-deploy-to-windows) or [Linux](mcc-ent-deploy-to-linux) host machine.

If you're deploying Connected Cache to an environment with a network proxy, follow step 1 and 2 and verify that these calls don't get blocked by your network proxy.

## Steps to verify functionality of Connected Cache node

1. To verify that the Connected Cache container on the host machine is running and reachable, run the following command from the host machine:

    ```powershell
    wget http://localhost/filestreamingservice/files/7bc846e0-af9c-49be-a03d-bb04428c9bb5/Microsoft.png?cacheHostOrigin=dl.delivery.mp.microsoft.com
    ```

    If successful, there should be an HTTP response with StatusCode 200.
2. To verify that Windows client devices in your network can reach the Connected Cache node, visit the following address from a web browser on a Windows client device:

    `http://[HostMachine-IP-address]/filestreamingservice/files/7bc846e0-af9c-49be-a03d-bb04428c9bb5/Microsoft.png?cacheHostOrigin=dl.delivery.mp.microsoft.com`

    If successful, the Windows client device should begin to download a small image file from the Connected Cache node.

## Configure Windows clients to use Connected Cache node

1. To configure a Windows client device to request content from a Connected Cache node, you need to set the device's [DOCacheHost](waas-delivery-optimization-reference#cache-server-hostname) or [DOCacheHostSource](waas-delivery-optimization-reference#cache-server-hostname) policies. This can be done using your preferred Mobile Device Management (MDM) software or Group Policy. More information on configuring these policies can be found in the [Delivery Optimization configuration documentation](delivery-optimization-configure#3-using-connected-cache).
2. To check how much content an individual Windows client has downloaded from a Connected Cache node, open the [Delivery Optimization activity monitor](/en-us/microsoft-365-apps/updates/delivery-optimization#viewing-data-about-the-use-of-delivery-optimization) on the Windows client device.

    You should see a donut chart titled **Download Statistics**. If the Windows client has downloaded content from the cache node, you'll see a segment of the donut labeled **From Microsoft cache server**. This segment currently aggregates all content downloaded from any Connected Cache node, so it may not be possible to determine which specific cache node the content was downloaded from.
