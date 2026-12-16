---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/jira-cloud-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/qM1jtOd3kk0M+HfBjKHfoXR6Eg="
last_modified: Fri, 04 Dec 2026 04:11:35 GMT
learn_updated_at: 2026-11-20T21:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/jira-cloud-overview
sha256: 470f8993b672329d412b0cad531524bf93c97bc484d87b72a6b211947d4feda4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Jira Cloud connector overview - Microsoft 365 Copilot connectors

The Jira Cloud Microsoft 365 Copilot connector enables your organization to index Jira Cloud issues and make them searchable in Microsoft 365 experiences, including Microsoft 365 Copilot and Microsoft Search experiences. When you integrate Jira Cloud with Microsoft 365, users can quickly discover issues, projects, and related data, improving productivity and collaboration.

Important

The connector supports **Jira Cloud-hosted instances** only. Jira Server and Jira Data Center versions aren't supported.

## Why use the Jira Cloud connector to index your data?

The Jira Cloud connector crawls Jira Cloud data and indexes issues (tickets) to allow users to:

- Search Jira issues directly in Microsoft 365 Copilot and Microsoft Search.
- Ask Copilot questions related to project tracking, support queries, or task execution, such as:
    - Find the issue with the mobile app not loading.
    - Look for Jira tasks reported by John to update documentation about API migration.
    - Summarize CP-1234.

The connector uses semantic search to help users find relevant content based on keywords, preferences, and social connections.

The following examples are potential use cases for the Jira Cloud connector:

- Quickly locate Jira issues without leaving Microsoft 365.
- Summarize issue details in Copilot for reporting or decision-making.
- Allow project managers and developers to stay informed about tasks and blockers.

## Build agents with the Jira Cloud connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/copilot-studio-agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that users can use to retrieve information from the Jira Cloud connector.

- **Project tracking**

    - Show all Jira issues assigned to me that are due this week.
    - Summarize the status of project Alpha based on Jira issues.
- **Issue details**

    - Give me the details of issue DESK-101, including priority and assignee.
    - What are the blockers for the API migration task in Jira?
- **Reporting**

    - Generate a summary of all high-priority bugs reported in the last seven days.
    - List Jira tasks created by John in the past month.
- **Collaboration**

    - Find Jira issues that mention "mobile app performance" and share with the team.
    - Show unresolved issues in the customer support project.

## Capabilities

The Jira Cloud connector provides the following capabilities:

- Index Jira Cloud issues across projects.
- Enable natural language queries in Copilot for project and task-related information.
- Support incremental and full crawls for data freshness.
- Provide customizable schema for properties like title, description, status, and assignee.

## Limitations

The Jira Cloud connector has the following limitations:

- The connector doesn't support Jira Server or Jira Data Center.
- Attachments aren't indexed.
- The connector doesn't support the **Any user logged in** application role for granting issue access.

## Data types indexed from Jira Cloud

The connector indexes Jira Cloud issues and their associated metadata, including:

- **Title**
- **Issue description**
- **Issue status**
- **Project name**
- **Created and updated dates**
- **Assignee name**
- **Priority**

Custom fields can also be indexed. If a selected custom field is missing from some issue types, the field is ingested as `NULL`.

## Custom data filters

The Jira Cloud connector includes the following custom data filters for Copilot Search:

- Assignee
- Project

## Permissions model and access control

The connector supports two search permission modes:

- **Everyone**: Indexed data appears in search results for all users.
- **Only people with access to this data source**: Indexed data appears only for users who have access in Jira.

To enable security trimming, the connector requires:

- Jira user email IDs for mapping to Microsoft Entra ID.
- Appropriate Jira permissions, such as:
    - **Browse projects** (mandatory for crawling issues)
    - **Issue-level security permissions** (optional)
    - **Browse users and groups** (optional for security trimming)
