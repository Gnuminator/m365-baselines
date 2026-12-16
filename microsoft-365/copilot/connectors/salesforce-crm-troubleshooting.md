---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-crm-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nwHZ587W4pC0RpApVakOmMjWUOI="
last_modified: Sat, 05 Dec 2026 08:29:41 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-crm-troubleshooting
sha256: e37a14c62d0e9555e43985c407d1a4b6cde5a5b17b4d0fa34a2da9f02c54577b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Salesforce CRM connector - Microsoft 365 Copilot connectors

The Salesforce CRM Microsoft 365 Copilot connector enables your organization to index accounts, contacts, leads, opportunities, and cases from Salesforce so users can find that data in Microsoft 365 Copilot and Microsoft Search.

This article provides troubleshooting information for common errors that you might encounter when you deploy the Salesforce CRM connector.

To verify Salesforce configuration information to help troubleshoot errors, see [Set up the Salesforce service for connector ingestion](salesforce-crm-admin-setup).

## OAuth app scope names changed

The names of the selected OAuth scopes changed to the following names:

- **Access and manage your data (API)** is now **Manage user data via APIs (api)**
- **Perform requests on your behalf at any time (refresh\_token, offline\_access)** is now **Perform requests at any time (refresh\_token, offline\_access)**

If you configured the app before the scope rename, verify that the correct scopes are still selected in the External Client App's OAuth Settings.

## Insufficient permissions

Review the setup of the configured user profile. The `View Setup and Configuration` permission must be checked and the API must be enabled for `Org` and `Profile`.

![Salesforce view setup and configuration permission](media/salesforce-connector/sf-view-setup-troubleshoot.png)

Under **Administrative Permissions**, ensure `View Roles and Role Hierarchy`, `View All Profiles`, and `View All Users` permissions are in place. Under **Standard Object Permissions**, ensure `Read` and `View All` permissions to the following objects: Accounts, Cases, Contacts, Leads, and Opportunities.

## Can't search for items from a field

If you don't see any results from a particular field in Salesforce, make sure the connector indexes the field and that Field-Level Security isn't enabled for it.

- Check if the connector indexes the field in the **Manage Properties** section of the **Content** tab in your connector setup. Make sure the connector supports the field you're searching for.
- Check if the field is indexed for the specific item you're searching from the [Index browser](indexed-content). Make sure the field you're searching for on the item is in an **Indexed** state.
- Check the Field-Level Security settings in **Salesforce** from **Setup** &gt; **Object Manager** &gt; **Select Object** &gt; **Fields & Relationships** &gt; **Select Field name** &gt; **View Field Accessibility**. Make sure the field you're searching for doesn't have Field-Level Security enabled.

For more information about the types of errors, go to the **error details** page after selecting the connection. Select the **error code** to see more detailed errors. Also refer to [Monitor your connections](manage-connector) to learn more.

## Connection goes stale after 24 hours

If the connection shows an authorization error after approximately 24 hours, the refresh token policy is set to expire. To fix it:

1. In Salesforce, go to **Setup** &gt; **Apps** &gt; **External Client Apps** &gt; **External Client App Manager**.
2. Select the app used for the connector.
3. Select the **Policies** tab.
4. In **OAuth Policies**, set **Refresh Token Policy** to **Refresh token is valid until revoked**.
5. Select **Save**.

After updating the policy, re-authorize the connection in the Microsoft 365 admin center.

## Custom fields not appearing in search results

If custom fields you selected in the **Add Properties** panel aren't appearing in Copilot or Search results:

- Verify that the custom field still exists in the Salesforce org. Deleted or renamed fields are auto-deselected on the next crawl.
- Check that the connection completed at least one full crawl after you added the custom fields.
- If you promoted the field to a schema property, verify that the property or queryable limit wasn't exceeded. Open the **Add Properties** panel and check the budget counters.

If your scenario needs objects or fields not covered by the connector's default behavior, see [Build a custom Salesforce CRM connector](salesforce-custom-connector-sample) for a reference implementation built with the [Copilot connectors API](/en-us/graph/connecting-external-content-connectors-api-overview) (source code: [microsoft/Salesforce-Custom-Copilot-Connector](https://github.com/microsoft/Salesforce-Custom-Copilot-Connector)).

## Attachment files don't appear in Copilot responses

The connector extracts text from Salesforce CRM attachments and indexes the extracted text. Copilot can use this text to generate responses, but it doesn't retrieve or return the original attachment file in a response.

## Attachment ingestion limit

The connector can ingest up to 20 MB of attachment content for each Salesforce record (for example, an Account record). The connector ingests attachments in ascending order of file size. When the cumulative size of ingested attachments for a record reaches 20 MB, the connector stops ingesting attachment content for the remaining files and indexes only their file names.
