---
source: https://learn.microsoft.com/azure/sentinel/hunts-custom-queries
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "3RFmQ0NxNxyVG2/ahvsMRJ8xzIA="
last_modified: Sat, 05 Dec 2026 09:20:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/hunts-custom-queries
sha256: 9373eaca0edbc9949ad19ca594d956fe52c423e693a139a0956462de968894fe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create custom hunting queries in Microsoft Sentinel - Microsoft Sentinel

## Overview

Hunt for security threats across your organization's data sources with custom hunting queries. Microsoft Sentinel provides built-in hunting queries to help you find issues in the data you have on your network. In addition to built-in hunting queries, you can create custom hunting queries. For more information about hunting queries, see [Threat hunting in Microsoft Sentinel](hunting).

## Create a new query

To create a custom hunting query, first open **Hunting** in Microsoft Sentinel, and then select the **Queries** tab.

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Threat management** select **Hunting**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), use either navigation path:

    - In Microsoft Sentinel: **Microsoft Sentinel &gt; Threat management &gt; Hunting**.
    - In ISOC main navigation menu: **Investigation & response &gt; Hunts**.
2. Select the **Queries** tab.
3. From the command bar, select **New query**.

# [Defender portal](#tab/defender-portal)
[![Save query](media/hunts-custom-queries/save-query-defender.png)](media/hunts-custom-queries/save-query-defender.png#lightbox)

# [Azure portal](#tab/azure-portal)
## [![Save query](media/hunts-custom-queries/save-query.png)](media/hunts-custom-queries/save-query.png#lightbox)

---
4. Fill in all the blank fields.

    1. Create entity mappings by selecting entity types, identifiers, and columns.

        ![Screenshot for mapping entity types in hunting queries.](media/hunting/map-entity-types-hunting.png)
    2. Map MITRE ATT&CK techniques to your hunting queries by selecting the tactic, technique, and sub-technique (if applicable).

        [![New query](media/hunting/mitre-attack-mapping-hunting.png)](media/hunting/new-query.png#lightbox)
5. When your finished defining your query, select **Create**.

## Clone an existing query

Clone a custom or built-in query and edit it as needed.

1. From the **Hunting** &gt; **Queries** tab, select the hunting query you want to clone.
2. Select the ellipsis (...) in the line of the query you want to modify, and select **Clone**.

# [Defender portal](#tab/defender-portal)
[![Clone query](media/hunts-custom-queries/clone-hunting-query-defender.png)](media/hunts-custom-queries/clone-hunting-query-defender.png#lightbox)

# [Azure portal](#tab/azure-portal)
## [![Clone query](media/hunts-custom-queries/clone-hunting-query.png)](media/hunts-custom-queries/clone-hunting-query.png#lightbox)

---
3. Edit the query and other fields as appropriate.
4. Select **Create**.

## Edit an existing custom query

Only queries that come from a custom content source can be edited. Queries from other content sources, such as content hub solutions or repositories, must be edited in the content source where the query was originally created.

1. From the **Hunting** &gt; **Queries** tab, select the hunting query you want to change.
2. Select the ellipsis (...) in the line of the query you want to change, and select **Edit**.
3. Update the **Query** field with the updated query. You can also change the entity mapping and techniques.
4. When finished select **Save**.
