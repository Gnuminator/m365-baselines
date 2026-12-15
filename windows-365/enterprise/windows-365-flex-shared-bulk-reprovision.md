---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-shared-bulk-reprovision
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g1OWpK450p/AQiymbGo/MPpjhv8="
last_modified: Sat, 05 Dec 2026 08:16:26 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-shared-bulk-reprovision
sha256: eb9e1ab64e510b00f85bcf552ec8604d5d35f7df92c49aeb8c88ec36ca4f88c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bulk reprovision Windows 365 Flex Cloud PCs in Shared mode

Windows 365 Flex Cloud PCs created in Shared mode can be reprovisioned in bulk. Any data saved to individual Cloud PCs is removed.

Using bulk actions to reprovision multiple Cloud PCs at a time can help you:

- Apply new configurations. For example, apply a new image.
- Revert all Windows 365 Flex Cloud PCs in Shared mode to a known configuration. This action can help minimize configuration discrepancies that might across your pool of available shared Cloud PCs. Such discrepancies might arise over time when different policies or updates are applied to individual systems.

## Bulk reprovision Windows 365 Flex Cloud PCs in Shared mode

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies**.
2. Select a provisioning policy for Windows 365 Flex Cloud PCs.
3. Select **Reprovision**.
4. In the **Would you like to continue** &gt; **Keep a percentage of devices available** box, type the percentage of the devices you want to keep available during the reprovisioning action. If you set a value more than 0%, reprovisioning rolls out over all the Cloud PCs and always keeps that percentage of Cloud PCs available for use.

    When choosing the percentage, consider the following information:

    - The percentage you set is the number of Cloud PCs that remain available while the rest of the Cloud PCs are reprovisioned. After a number of Cloud PCs equal to the percentage are reprovisioned (and available for use), the previously set aside Cloud PCs start reprovisioning.
    - The Cloud PCs don't reprovision while users are still signed in. To force disconnection of users, start the reprovision, type 0%, then use the **Restart** remote action on each Cloud PC.
    - The minimum number of devices that will be reprovisioned is one. For example, if you have one Cloud PC and you specify 99%, that one device will still be reprovisioned, even though the closest whole number is one Cloud PC to be available.
    - The system rounds down to the nearest whole number. For example, if the total number of Cloud PCs is 150 and you keep 27% available, the result is 40.5 Cloud PCs. This number is rounded down to keep 40 Cloud PCs available at a time.

## Schedule bulk reprovision Windows 365 Flex Cloud PCs in Shared mode

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Provision Cloud PCs** &gt; **Provisioning policies**.
2. Select a provisioning policy for Windows 365 Flex Cloud PCs.
3. Select **Reprovision** &gt; **Schedule reprovision**.
4. Choose the time and date (in UTC time) for the first reprovision event.
5. Under **Repeat every**, select *Once*, *Weekly*, or *Monthly*. Weekly and Monthly options can be used to periodically reprovision the entire collection of Windows 365 Flex shared devices.
