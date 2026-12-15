---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-health-data-retrieval
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1qL+PP2dKhxA2fcZ5b6rOasj9RA="
last_modified: Sat, 05 Dec 2026 09:54:07 GMT
learn_updated_at: 2026-09-18T07:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-health-data-retrieval
sha256: a439420c5f60596272716820238d7d8243b70c611bf3483598ace30f75cf8ded
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect Health instructions data retrieval - Microsoft Entra ID

This document describes how to use Microsoft Entra Connect to retrieve data from Microsoft Entra Connect Health.

Note

This article provides steps about how to delete personal data from the device or service and can be used to support your obligations under the GDPR. For general information about GDPR, see the [GDPR section of the Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview) and the [GDPR section of the Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPRGetStarted).

## Retrieve email addresses configured for health alerts

To retrieve the email addresses for all of your users that are configured in Microsoft Entra Connect Health to receive alerts, use the following steps.

1. Open [Microsoft Entra Connect Health](https://aka.ms/aadconnecthealth).
2. Select **Sync errors**.
3. Select **Notification settings** on the command bar.
4. In the notification settings panel, review whether Global Administrators receive notifications and the addresses listed under the custom email recipients section.

[![Screenshot of the Connect Health notification settings panel with callouts for enabling email, choosing recipients, and saving changes.](media/how-to-connect-health-data-retrieval/connect-health-notification-settings.png)](media/how-to-connect-health-data-retrieval/connect-health-notification-settings.png#lightbox)

## Retrieve all sync errors

To retrieve a list of all sync errors, use the following steps.

1. Open [Microsoft Entra Connect Health](https://aka.ms/aadconnecthealth), and then select **Sync errors**.
2. Select **Export** on the command bar. The browser downloads a CSV file that contains the recorded sync errors.
