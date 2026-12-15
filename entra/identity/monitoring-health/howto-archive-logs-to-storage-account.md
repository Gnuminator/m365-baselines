---
source: https://learn.microsoft.com/entra/identity/monitoring-health/howto-archive-logs-to-storage-account
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "eJGMqax6cN2DyLvi1gV1CKp4sUo="
last_modified: Mon, 07 Dec 2026 09:23:00 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-archive-logs-to-storage-account
sha256: 37acb699697d339f4ac7917876a4610aaa5438eff0062a3e7bd73ef5b357959b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to archive activity logs to a storage account - Microsoft Entra ID

If you need to store Microsoft Entra activity logs for longer than the [default retention period](reference-reports-data-retention), you can archive your logs to a storage account. We recommend that you use a general storage account and not a Blob storage account. For storage pricing information, see the [Azure Storage pricing calculator](https://azure.microsoft.com/pricing/calculator/?service=storage).

## Prerequisites

To use this feature, you need:

- An Azure subscription. If you don't have an Azure subscription, you can [sign up for a free trial](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- An Azure storage account you have `ListKeys` permissions for. Learn how to [create a storage account](/en-us/azure/storage/common/storage-account-create).
- A user who's a [Security Administrator](../role-based-access-control/permissions-reference#security-administrator) for the Microsoft Entra tenant.

## Archive logs to an Azure storage account

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](../role-based-access-control/permissions-reference#security-administrator).
2. Browse to **Entra ID** &gt; **Monitoring & health** &gt; **Diagnostic settings**. You can also select **Export Settings** from either the **Audit Logs** or **Sign-ins** page.
3. Select **+ Add diagnostic setting** to create a new integration or select **Edit setting** for an existing integration.
4. Enter a **Diagnostic setting name**. If you're editing an existing integration, you can't change the name.
5. Select the log categories that you want to stream.

1. Under **Destination Details** select the **Archive to a storage account** check box.
2. Select the appropriate **Subscription** and **Storage account** from the menus.

    ![Screenshot of the diagnostic settings](media/howto-archive-logs-to-storage-account/diagnostic-settings-storage.png)

Note

The Diagnostic settings storage retention feature has been deprecated. If you're editing a diagnostic setting created when the retention option was available, those fields are still visible. For details on this change, see [**Migrate from diagnostic settings storage retention to Azure Storage lifecycle management**](/en-us/azure/azure-monitor/essentials/migrate-to-azure-storage-lifecycle-policy).

1. Select **Save** to save the setting.
2. Close the window to return to the diagnostic settings page.
