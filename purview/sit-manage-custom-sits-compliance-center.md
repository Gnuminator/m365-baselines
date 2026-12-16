---
source: https://learn.microsoft.com/purview/sit-manage-custom-sits-compliance-center
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vBR4Fo37MWloPPlhhq+AdsxDHm8="
last_modified: Wed, 09 Dec 2026 06:50:35 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-manage-custom-sits-compliance-center
sha256: 0df428313dd72a94df70d0b0e85e5bda5c27515cc98823d748b3060087834212
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage custom sensitive information types

This article walks you through the steps to modify and remove an existing custom sensitive information type.

## Modify custom sensitive information types

To modify a custom sensitive information type, perform the following steps:

1. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com) &gt; **Information Protection** &gt; **Classifiers** &gt; **Sensitive info types** and choose the sensitive information type from the list that you want to modify.
2. Choose **Edit**.
3. You can add other patterns, with unique primary and supporting elements, confidence levels, character proximity, and [**additional checks**](sit-regex-validators-additional-checks#sensitive-information-type-additional-checks) or edit/remove the existing ones.

## Delete custom sensitive information types

Note

You can only remove custom sensitive information types; you can't remove built-in sensitive information types.

Important

Before your remove a custom sensitive information type, verify that no DLP policies or Exchange mail flow rules (also known as *transport rules*) still reference the custom sensitive information type that you plan to remove.

1. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com) &gt; **Information Protection** &gt; **Classifiers** &gt; **Sensitive info types** and choose the sensitive information type that you want to delete.
