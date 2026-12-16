---
source: https://learn.microsoft.com/defender-endpoint/connected-applications
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PJpMRsJ/6s/bw4O3yel4YgNj1SY="
last_modified: Mon, 14 Dec 2026 13:38:42 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/connected-applications
sha256: 66c7c99c7e39c05f0bf7fd00baf2352805ce6bbef1d54a400efbe35e58fe9e19
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connected applications in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Connected applications integrates with the Defender for Endpoint platform using APIs.

Applications use standard OAuth 2.0 protocol to authenticate and provide tokens for use with Microsoft Defender for Endpoint APIs. In addition, Microsoft Entra applications allow tenant admins to set explicit control over which APIs can be accessed using the corresponding app.

You'll need to follow [these steps](api/apis-intro) to use the APIs with the connected application.

From the left navigation menu, select **Partners & APIs** (under **Endpoints**) &gt; **Connected applications**.

## View connected application details

The Connected applications page provides information about the Microsoft Entra applications connected to Microsoft Defender for Endpoint in your organization. You can review the usage of the connected applications: last seen, number of requests in the past 24 hours, and request trends in the last 30 days.

[![The connected applications](media/connected-apps.png)](media/connected-apps.png#lightbox)

## Edit, reconfigure, or delete a connected application

The **Open application settings** link opens the corresponding Microsoft Entra application management page in the Azure portal. From the Azure portal, you can manage permissions, reconfigure, or delete the connected applications.
