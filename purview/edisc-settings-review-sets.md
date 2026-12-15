---
source: https://learn.microsoft.com/purview/edisc-settings-review-sets
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+G7fFCFx/EQvpfJYfPyelbybke0="
last_modified: Wed, 09 Dec 2026 06:49:38 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/edisc-settings-review-sets
sha256: f1b40733160a284e822dba8ddba95762d51f9c5037e968c46c6f5b22c4cb378e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about review set settings in eDiscovery cases

You can configure grouping settings for each Microsoft Purview eDiscovery case to control how the data in a review set is grouped and displayed. You can turn on the **Enable group** setting only for review sets in cases created in your organization after March 15, 2023.

Depending on when the case is created, items in a review set can be grouped in two ways:

- **Group review set items by Group ID and Thread ID**: When enabled, review set items are grouped by *Group ID* and *Thread ID*. This setting is the default for all cases created after March 15, 2023.
- **Group review set items by Family ID and Conversation ID**: When disabled, review set items are grouped by *Family ID* and *Conversation ID*. This setting is the default for all cases created before March 15, 2023.

For more information about review set grouping, see [Group and view documents in a review set](edisc-review-set-view).

Tip

Get started with Microsoft Security Copilot to explore new ways to work smarter and faster using the power of AI. Learn more about [Microsoft Security Copilot in Microsoft Purview](copilot-in-purview-overview).

## Enable review set grouping settings for a case

To enable review set grouping settings for a case:

1. Go to the [Microsoft Purview portal](https://purview.microsoft.com) and sign in with the credentials for a user account assigned eDiscovery permissions.
2. Select the **eDiscovery** solution card, then select **Cases** in the left navigation.
3. Select a case, then select **Case settings**.
4. On **Case settings**, select **Review sets**.
5. Select the **Enable group** toggle to enable grouping review set items by *Group ID* and *Thread ID*.

Note

For cases created before March 15, 2023, the **Enable group** toggle is disabled. Item grouping in review sets for these cases is based on *Family ID* and *Conversation ID*.

## Disable review set grouping settings for a case

To disable review set grouping settings for a case:

1. Go to the [Microsoft Purview portal](https://purview.microsoft.com) and sign in with the credentials for a user account assigned eDiscovery permissions.
2. Select the **eDiscovery** solution card, then select **Cases** in the left navigation.
3. Select a case, then select **Case settings**.
4. On **Case settings**, select **Review sets**.
5. Select the **Enable group** toggle to disable grouping review set items by *Group ID* and *Thread ID*. Item grouping in review sets for cases is now based on *Family ID* and *Conversation ID*.
