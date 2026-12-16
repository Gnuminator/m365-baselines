---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/enhance-copilot-discovery
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NTZBSrqK6MxStwr0k0i6Md1uKl8="
last_modified: Sat, 05 Dec 2026 00:15:57 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/enhance-copilot-discovery
sha256: 1b57e205cf66e86b1dc7f68e065b20ae19b80af830452b2887bd3d59ab962189
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enhance Copilot Discovery of connectors content - Microsoft 365 Copilot connectors

This article describes how to optimize Microsoft 365 Copilot connector connection names and descriptions to enhance Copilot discovery of the connector content. Choose a meaningful connection name and description to help Copilot better match the connector content to the user's request.

## Connection name

Assign a **representative and concise name** to each connection. The connection name should reflect the nature and intended use of the content to help users identify and access the relevant information.

## Connector description

You can **modify the connection name and description** for Microsoft-built connectors in the admin portal at any time to reflect updates or changes to the content. Updates are usually reflected within minutes.

Note

To update descriptions for on-premises connectors, use the Copilot connectors API. For more information, see [Update externalConnection](/en-us/graph/api/externalconnectors-externalconnection-update)

To update the connector description:

1. In the Microsoft 365 admin center, go to **Settings** &gt; **Copilot** &gt; **Connectors**.
2. Select the connector that you want to update. The connector details open in the right pane.
3. On the connector details, select **Edit description** and enter the updated description.
4. Choose **Save**.

### Best practices for connector descriptions

The connector description helps users to locate the content they're looking for. Include the following elements in your description:

- A brief overview of the content type.
- The scope of the content available within the connection.
- Keywords that users might use to find the content (for example, tickets, wiki, knowledge base, How to).
- Alternative names for the connection that users might be familiar with.

The following table shows some examples of effective connector descriptions.

| Connector | Description |
| --- | --- |
| Jira | This connection to Jira contains tickets to track issues related to software development and business project management. Jira may also be used for service desk tickets, product management, and other daily work item management. It is used to run scrums and track progress on initiatives, especially within engineering and product teams. Keywords: Issues, Bugs, Tasks, Sub-tasks, Epic, User Story, Tickets, Backlog, Atlassian Jira |
| ServiceNow Tickets | This connection is used to manage and track customer requests and IT incidents. Businesses use this tool to enhance their service delivery and ensure issues are resolved on time. |
| ADO Work Items | This connection to Azure DevOps Work items contains tickets to track software development and business projects. It is used by engineering and product teams to track daily work, run scrums and track progress on initiatives. Keywords: Work items, Bugs, Tasks, Epic, User Story, Tickets, Backlog, Issue, ADO, Azure DevOps |
| Salesforce | Salesforce CRM stores a wide range of data to support various business functions. Types of data stored in Salesforce CRM include common record categories such as Leads, Accounts, Contacts, Opportunities, and Cases. Salesforce CRM's data model is designed to make data understandable and accessible, representing database tables as objects, columns as fields, and rows as records. The content in this connection can also be referred to as SFDC, Salesforce data or Salesforce Sales cloud. |
| BambooHR | This connection to BambooHR people data populates profiles of people in Microsoft 365 Copilot experiences like Teams or CoPilot. It's used to see or query about e.g., titles, emails, managers, and other people-related data. |
