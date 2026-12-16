---
source: https://learn.microsoft.com/exchange/policy-and-compliance/ediscovery/copy-results-to-discovery-mailboxes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "M0y4YQ3fvbzdtB/mhdw7Xk9JCYw="
last_modified: Wed, 09 Dec 2026 22:29:28 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/ediscovery/copy-results-to-discovery-mailboxes
sha256: e1b9e34177573b58abc38409a431fe6d6c47d24b649faf179b2e30fec7b1f038
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Copy eDiscovery search results to a discovery mailbox

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

After you create an In-Place eDiscovery search in Exchange Server, you can use the Exchange admin center (EAC) to copy the results to a discovery mailbox. You can also use the Exchange Management Shell to start an eDiscovery search that was created using the **New-MailboxSearch** cmdlet, which will copy the results to the discovery mailbox that was specified when you created the search.

## What do you need to know before you begin?

- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "In-Place eDiscovery" entry in the [Messaging policy and compliance permissions in Exchange Server](../../permissions/feature-permissions/policy-and-compliance-permissions) topic.
- An eDiscovery search has to be created, by using the EAC or the Exchange Management Shell, before you can copy the search results. For details, see [Create an In-Place eDiscovery search in Exchange Server](create-searches).
- Exchange Server Setup creates a discovery mailbox called **Discovery Search Mailbox** to copy search results. You can create additional discovery mailboxes. For details, see [Create a Discovery Mailbox](../../create-a-discovery-mailbox-exchange-2013-help).
- It might take 5 minutes or longer to copy search results to a discovery mailbox, depending on the number of mailbox items returned in the results.
- To learn how to open the Exchange Management Shell in your on-premises Exchange organization, see [Open the Exchange Management Shell](/en-us/powershell/exchange/open-the-exchange-management-shell).

## Use the EAC to copy search results

1. In the EAC, go to **Compliance management** &gt; **In-Place eDiscovery & Hold**.
2. In the list view, select an eDiscovery search.
3. Click **Search**![Search icon.](../../exchangeserver/media/itpro_eac_.png), and then click **Copy search results** from the drop-down list.
4. In **Copy Search Results**, select from the following options:

    - **Include unsearchable items**: Select this check box to include mailbox items that couldn't be searched (for example, messages with attachments of file types that couldn't be indexed by Exchange Search). For more information, see [Unsearchable Items in Exchange eDiscovery](../../unsearchable-items-in-exchange-ediscovery-exchange-2013-help).
    - **Enable de-duplication**: Select this check box to exclude duplicate messages. Only a single instance of a message will be copied to the discovery mailbox.
    - **Enable full logging**: Select this check box to include a full log in search results.
    - **Send me mail when the copy is completed**: Select this check box to get an email notification when the search is completed.
    - **Copy results to this discovery mailbox**: Click **Browse** to select the discovery mailbox where you want the search results copied to.

        ![Copy Search Results.](../../exchangeserver/media/ta_mrm_copysearchresults.gif)
5. Click **Copy** to start the process to copy the search results to the specified discovery mailbox.
6. Click **Refresh**![Refresh icon.](../../exchangeserver/media/itpro_eac_refreshicon.png) to update the information about the copying status that is displayed in the details pane.
7. When copying is complete, click **Open** to open the discovery mailbox to view the search results.

## Use the Exchange Management Shell to copy search results

After using the **New-MailboxSearch** cmdlet to create an In-Place eDiscovery search, you need to start the search to copy messages to the discovery mailbox you specified in the *TargetMailbox* parameter. For information about creating eDiscovery searches by using the Exchange Management Shell, see:

- [Create an In-Place eDiscovery search in Exchange Server](create-searches)
- [New-MailboxSearch](/en-us/powershell/module/exchangepowershell/new-mailboxsearch)

In the following example, you would run the following command to start an eDiscovery search named *Fabrikam Investigation* to copy the search results to the discovery mailbox that was specified by the *TargetMailbox* parameter when the search was created.

```PowerShell
Start-MailboxSearch "Fabrikam Investigation"
```

If you used the *EstimateOnly* switch to get an estimate of the search results, you have to remove the switch before you can copy the search results. You also have to specify a discovery mailbox to copy to search results to. For example, say you created an estimate-only search by using the following command:

```PowerShell
New-MailboxSearch "FY15 Q2 Financial Results" -StartDate "04/01/2015" -EndDate "06/30/2015" -SourceMailboxes "DG-Finance" -SearchQuery '"Financial" AND "Fabrikam"' -EstimateOnly -IncludeUnsearchableItems

```

To copy the results of this search to a discovery mailbox, you would run the following commands:

```PowerShell
Set-MailboxSearch "FY15 Q2 Financial Results" -EstimateOnly $false -TargetMailbox "Discovery Search Mailbox"
```

```PowerShell
Start-MailboxSearch "FY15 Q2 Financial Results"
```

For more information about these cmdlets, see the following topics:

- [Set-Mailboxsearch](/en-us/powershell/module/exchangepowershell/set-mailboxsearch)
- [Start-MailboxSearch](/en-us/powershell/module/exchangepowershell/start-mailboxsearch)

## More information

- After you copy search results to the discovery mailbox, you can also export those search results to a PST file. For more information, see [Export eDiscovery search results to a PST file](export-results-to-pst). Note that you can export search results without having to copy them to a discovery mailbox. You can create an estimate-only search, start it, and then export the search results.
- For more information about unsearchable items, see [Unsearchable Items in Exchange eDiscovery](../../unsearchable-items-in-exchange-ediscovery-exchange-2013-help).
- If you're copying all mailbox content within a specific date range (by not specifying any keywords in the search criteria), then all unsearchable items within that date range will be automatically included in the search results. Therefore, don't select the **Include unsearchable items** checkbox when copying search results. Otherwise, a duplicate copy of all unsearchable items will be copied to the discovery mailbox.
- In addition to copying the search results to a discovery mailbox, you can also estimate or preview the search results for a selected search.

    - **Estimate search results**: This option returns an estimate of the total size and number of items that will be returned by the search based on the criteria you specified. Estimates are displayed in the details pane in the EAC.
    - **Preview search results**: This option lets you preview the search results returned by the search instead of having to copy them to a discovery mailbox to view. This lets you quickly determine whether the search results are relevant. After you preview the results, you can revise your search query to narrow the search results and rerun the search. Items in the preview page are read-only versions of the actual search results, so you can't move, edit, delete or forward on the preview page.

        For more information, see [Use the EAC to estimate or preview search results](create-searches#use-the-eac-to-estimate-or-preview-search-results).
