---
source: https://learn.microsoft.com/entra/identity/hybrid/on-demand-provision
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "idNMMjE2xrthP9y6XLEGTRRijpg="
last_modified: Sat, 05 Dec 2026 09:54:23 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/on-demand-provision
sha256: 925646d8fda8afd75d7426de37bd3215a5d1db95fd17159a22c55c13e421716d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# On-demand provisioning using cloud sync - Microsoft Entra ID

You can use cloud sync to test configuration changes by applying these changes to a single user. This on-demand provisioning helps you validate and verify that the changes made to the configuration were applied properly and are being correctly synchronized to Microsoft Entra ID. This feature is only available in cloud sync and not Microsoft Entra Connect.

## Steps to use on-demand provisioning

To use on-demand provisioning, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Under **Configuration**, select your configuration.
2. On the left, select **Provision on demand**.
3. Enter the distinguished name of a user and select the **Provision** button.
4. Once the process completes, a success screen appears with four green check marks. Any errors appear on the left side of the screen.
