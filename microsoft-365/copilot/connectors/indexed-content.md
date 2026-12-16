---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/indexed-content
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7SFt1kXJyzZiaqsxk6u2UzQLV7k="
last_modified: Fri, 04 Dec 2026 12:13:27 GMT
learn_updated_at: 2026-11-06T21:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/indexed-content
sha256: cd1b32f46c5f717d3e92a2148c388068c99cb62f4411aa46bca808e60ce67676
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Search and validate indexed connector content - Microsoft 365 Copilot connectors

When you test a Microsoft 365 Copilot connection, use the index browser to verify connector content indexing. To verify properties and user access, review the metadata and access control lists (ACLs) of indexed items. This review also helps troubleshoot search problems. If users report problems accessing items, you can check whether the item was indexed correctly and includes the correct data.

![Screenshot that shows what users can see when they enter an item ID of an indexed item.](media/manage-connector/index-search.png)

## Index browser

When you enter an item ID to check its index status, you can view the following details if the item is indexed:

- Name of the Content - The name of the indexed item.
- Status - The current status of the item and its last refresh time.
- Properties - Indicates the status of all properties defined during configuration for the item.
- Permissions - Lists all groups and individual users associated with the item. If the status is **allow**, all users in those groups can view the item. If the status is **deny**, users in those groups can't access the item. If you configure access permissions as **Allow everyone** instead of **Only people with access** for the connection, everyone can see all items in the index, and no specific permissions are enforced.
- Check user access - Search for a specific user to verify their access to the item. Enter the user name or email address to display a list of groups to which the user belongs. If the user is denied access to any of these groups, their overall permission to view the item is revoked.

Note

- In permissions, you can see users shown individually (outside of a group) in the data source and groups within the data source. To check for a user present in a group, use **Check user access**.
- If a user doesn't appear in **Check user access**, it might be due to a failed user mapping or the user not being discovered (for example, the Microsoft Entra ID user ID wasn't found). To resolve this issue, verify that the user has access in the data source and review the user mapping formula and the error reports.

To search for indexed content, enter the unique identifier of the item in the index browser.

| Connector name | Input per item ID | Where to find the item ID |
| --- | --- | --- |
| ADO WI | ID | Use the work item ID. |
| ADO Wiki | Organization name, page ID | Found in the URL. For example, in this URL: `https://dev.azure.com/IdentityDivision/DevEx/_wiki/wikis/DevEx.wiki/74398/Passkey-FAQ`, the organization name is `IdentityDivision`, and the page ID is 74398. |
| ServiceNow KB | Article number Sys ID of the knowledge base | For article number, copy the KB number of the article; for example, `KB0123456`.For the sys\_id of the knowledge base, go to the knowledge base that contains the article, right-click the header bar, and select **Copy sys\_id**. You can also select the **menu (three-line)** button &gt; **Copy sys\_id**.For more information, see [ServiceNow documentation](https://docs.servicenow.com/csh?topicname=c_UniqueRecordIdentifier.html&amp;version=latest). |
| ServiceNow Catalog | Sys\_Id.value | Go to the record, right-click the header bar, and select Copy sys\_id. You can also select the **menu (three-line)** button &gt; **Copy sys\_id**. For more information, see [ServiceNow documentation](https://docs.servicenow.com/csh?topicname=c_UniqueRecordIdentifier.html&amp;version=latest). |
| ServiceNow Tickets | Sys\_Id.value | Go to the record, right-click the header bar, and select **Copy sys\_id**. You can also select the **menu (three-line)** button &gt; **Copy sys\_id**. For more information, see [ServiceNow documentation](https://docs.servicenow.com/csh?topicname=c_UniqueRecordIdentifier.html&amp;version=latest). |
| Salesforce | ID | Found in the URL. |
| Intranet (Cloud/OnPrem) | URL | Final URL, all lowercase. |
| Jira | Issue ID | For information, see [How to get issue id from the Jira User Interface](https://confluence.atlassian.com/jirakb/how-to-get-issue-id-from-the-jira-user-interface-1115156394.html#:%7E:text=User%20needs%20to%20get%20the%20issue%20id%20in%20an%20easier). |
| Confluence (Cloud/OnPrem) | Page blog post ID | Found in the item ID of the URL. Examples can be found in the Confluence Cloud URL from the data source. |
| PagerDuty Incidents | Incident ID | Found in the incident URL. For example, in this URL: `https://contoso.pagerduty.com/incidents/Q2E4AJBLCXV8CS`, the incident ID is `Q2E4AJBLCXV8CS`. |
| PagerDuty Escalation Policies | Policy ID | Found in the escalation policy URL. For example, in this URL: `https://contoso.pagerduty.com/escalation_policies/P1H1CV3`, the policy ID is `P1H1CV3`. |
| PagerDuty Schedules | Schedule ID | Found in the schedule URL. For example, in this URL: `https://contoso.pagerduty.com/schedules/P25H5CH`, the schedule ID is `P25H5CH`. |
| CSV | Unique identifier list, item key | Admin configured details. |
| Azure SQL, Oracle DB, MS SQL | Values to all the columns in unique key columns | Admin configured details. |
| Mediawiki | Page ID, namespace, sourceUrl | Admin configured details. |
| ADLS gen 2 | File URI | Admin configured details. |
| Sharepoint | GUID | Admin configured details. |
| FileShare | Filepath | Admin configured details. |
| Custom connector | Item ID | Admin configured details. |
| SAP | user ID | Admin configured details. |
| BambooHR | Employee ID (EeId) | Go to the user profile in BambooHR. The Employee ID (EeId) is found in the URL. For example, in this URL: `https://contoso.bamboohr.com/employees/employee.php?id=4&page=2078`, the Employee ID (EeId) is `4`. |
| Trello | Card ID | 1. **Open the card**: Click the card you need the ID for. 2. **Get the URL**: Copy the URL from your browser's address bar. 3. **Add `.json`**: Add `.json` to the end of the URL and press Enter. 4. **Find the ID**: Look for the `"id"` value near the top of the response. |
| GitHub Cloud Issues | Issue URL | Found in the URL. For example, in `https://github.com/contoso/project/issues/123`, use the complete issue URL. |
| GitHub Cloud Pull Requests | Pull request URL | Found in the URL. For example, in `https://github.com/contoso/project/pull/456`, use the complete pull request URL. |
| GitHub Cloud Knowledge | Repository name, file path | Found in the URL. For example, in `https://github.com/contoso/project/blob/main/docs/README.md`, the repository full name is `contoso/project`, and the file path is `docs/README.md`. |
| GitHub Server Issues | Issue URL | Found in the URL. For example, in `https://github.com/organization/project/issues/123`, use the complete issue URL. |
| GitHub Server Pull Requests | Pull request URL | Found in the URL. For example, in `https://github.com/organization/project/pull/456`, use the complete pull request URL. |
| GitHub Server Knowledge | Knowledge URL | Found in the URL. For example, use the complete URL `https://github.contoso.com/organization/project/blob/main/docs/README.md.` |
| Zoom | Meeting UUID | Use the UUID of the specific meeting instance, not the meeting ID. For information on finding the UUID, see [Zoom Meeting API querying tips](https://developers.zoom.us/blog/meeting-api-querying-tips-part1/). |

## Examples

### Item status is partially indexed

An item status of **Partially indexed** indicates that the item is missing some information, such as properties, user details, or content, but remains searchable in Microsoft Search and Microsoft 365 Copilot. To ensure the item is complete, review the **Errors** tab for any errors.

### Item status is deny all

An item status of **Deny all** indicates that the item is indexed but remains inaccessible to all users, as shown by an empty response in the permissions tab. Although the item is present in the index, users can't view it.

For ServiceNow Knowledge connectors, the **Deny all** status might occur for the following reasons:

- **Advanced user criteria applied on knowledge article and simple flow used during connection setup instead of advanced flow** - If the connection is configured with simple flow and advanced user criteria is applied to knowledge articles in the **Cannot read** section, the item status might be **Deny all**. Try removing the advanced criteria and triggering a full crawl, or complete the connection setup by using the [advanced flow method](servicenow-knowledge-admin-setup#set-up-rest-api).
- **Advanced user criteria applied on knowledge base and simple flow used during connection setup instead of advanced flow** - If the connection is configured with simple flow and advanced user criteria is applied on a knowledge base in the **Cannot read** or **Cannot contribute** section, the item status might be **Deny all** for the articles within that knowledge base. Identify the knowledge base the article belongs to and remove the advanced criteria, or complete the connection setup by using the [advanced flow method](servicenow-knowledge-admin-setup#set-up-rest-api).

Temporary issues might also cause a **Deny all** status that is resolved during the next full crawl.

### Item status is allowed for everyone

When you configure an item to be visible to everyone, all users in the organization can access it, regardless of the permissions set in the data source.

If an item is discovered but not indexed, check the **Errors** tab for any issues that prevented the indexing process.

Note

- Changes to user or group permissions (ACLs) might take up to 24 hours to reflect in Microsoft Search and Microsoft 365 Copilot.
- Permissions updates occur during a full crawl, not an incremental crawl.
- If your data source permissions change after the last full crawl, you must trigger a new full crawl on-demand or schedule it to update the index.
- When testing in Microsoft Search or Microsoft 365 Copilot, ensure that you're searching with a searchable or queryable property. For more information, see [Manage schema](/en-us/microsoftsearch/manage-search-schema).
