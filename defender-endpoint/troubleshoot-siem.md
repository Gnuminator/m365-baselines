---
source: https://learn.microsoft.com/defender-endpoint/troubleshoot-siem
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "FJX8XLv60wpZ7emBvyGa+ejB36s="
last_modified: Mon, 14 Dec 2026 11:46:40 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-siem
sha256: 2e4f32f8c98e4f6619c80480eb726b503f50ddef630647d6bacee9e5136d98b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot SIEM tool integration issues in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Note

**Try our new APIs using MS Graph security API**. Find out more at: [Use the Microsoft Graph security API - Microsoft Graph | Microsoft Learn](/en-us/graph/api/resources/security-api-overview).

The new Microsoft Defender XDR alerts API, released to public preview in MS Graph, is the official and recommended API for customers migrating from the SIEM API. See [Migrate from the MDE SIEM API to the Microsoft Defender XDR alerts API](configure-siem).

You might need to troubleshoot issues while pulling detections in your SIEM tools.

This page provides detailed steps to troubleshoot issues you might encounter.

## Learn how to get a new client secret

If your client secret expires or if you've misplaced the copy provided when you were enabling the SIEM tool application, you'll need to get a new secret.

1. Log in to the [Azure management portal](https://portal.azure.com).
2. Select **Microsoft Entra ID**.
3. Select your tenant.
4. Click **App registrations**. Then in the applications list, select the application.
5. Select **Certificates & Secrets** section, Click on New Client Secret, then provide a description and specify the validity duration.
6. Click **Save**. The key value is displayed.
7. Copy the value and save it in a safe place.

## Error when getting a refresh access token

If you encounter an error when trying to get a refresh token when using the threat intelligence API or SIEM tools, you'll need to add reply URL for relevant application in Microsoft Entra ID.

1. Log in to the [Azure management portal](https://ms.portal.azure.com).
2. Select **Microsoft Entra ID**.
3. Select your tenant.
4. Click **App Registrations**. Then in the applications list, select the application.
5. Add the following URL:

    - For the European Union: `https://winatpmanagement-eu.securitycenter.windows.com/UserAuthenticationCallback`
    - For the United Kingdom: `https://winatpmanagement-uk.securitycenter.windows.com/UserAuthenticationCallback`
    - For the United States: `https://winatpmanagement-us.securitycenter.windows.com/UserAuthenticationCallback`.
6. Click **Save**.

## Error while enabling the SIEM connector application

If you encounter an error when trying to enable the SIEM connector application, check the pop-up blocker settings of your browser. It might be blocking the new window being opened when you enable the capability.
