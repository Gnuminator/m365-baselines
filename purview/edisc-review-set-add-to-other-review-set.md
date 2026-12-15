---
source: https://learn.microsoft.com/purview/edisc-review-set-add-to-other-review-set
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qsoqNLkhhQQLJ+DJf4nJFo0sNYk="
last_modified: Wed, 09 Dec 2026 06:49:33 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/edisc-review-set-add-to-other-review-set
sha256: 3572f81e847e658982b3818043c309171cdeeb28dd533136e2f8606286e13784
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add items from a review set to another review set in eDiscovery

In some cases, you might need to select documents from one review set and work with them individually in another review set. This approach is especially useful if you culled content in a review set and want to run analytics on the subset of data.

Follow the workflow in this article to add content from one review set to another.

Tip

Get started with Microsoft Security Copilot to explore new ways to work smarter and faster using the power of AI. Learn more about [Microsoft Security Copilot in Microsoft Purview](copilot-in-purview-overview).

## Create a review set

Before you start, you need to create a review set to add the data to. You can add a new review set on the **Review sets** tab of the case. For more information, see [Create a review set](edisc-review-set-manage).

## Step 1: Identify content to add to another review set

You can add content from one review set to another review set by selecting specific documents in the source review set or by selecting all items returned by a [review set query](edisc-review-set-search), which filters items based on search criteria you define. If you're adding selected items, select the items, select **Action**, and then select **Add to another review set**.

## Step 2: Specify options for adding to another review set

In the **Add to another review set** flyout, complete the following steps:

1. Select the review set you want to add the items to.
2. Choose from the following content options:

    - **Selected documents only**
    - **All filtered documents**
    - **All documents in the review set**
3. In the **Additional information** section, select options to include all metadata (by selecting the **Metadata** check box) from the items and whether to include the tags (by selecting the **Tags** check box) from the source review set when the documents are added to the new review set.
4. After you select **OK**, a new process named **Adding data to another review set** is created to add the content to another review set. You can go to the **Process manager** in the new review set to monitor the progress of this process.
