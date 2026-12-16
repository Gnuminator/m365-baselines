---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/mediawiki-connector
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8+pP+15y0NJ39/HL7tDqMQfye9E="
last_modified: Sat, 05 Dec 2026 08:29:36 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/mediawiki-connector
sha256: a22dabcf8020c8e3a77f2073bc3ebd4c2f37edea022d73781e2a2617b2590e44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# MediaWiki connector - Microsoft 365 Copilot connectors

The MediaWiki Copilot connector allows your organization to discover and index data from a wiki created by using MediaWiki software. This connector indexes specified content into Microsoft Search and Microsoft 365 Copilot and supports periodic crawls to keep the index up to date.

This article is for anyone who configures, runs, and monitors a MediaWiki Copilot connector. It supplements the general setup process and shows instructions that apply only to the MediaWiki Copilot connector. This article also includes information about Limitations.

Note

The wiki should be hosted under subdirectory/wiki.

## Step 1: Add a connector in the Microsoft 365 admin center

[Add the MediaWiki Copilot connector](https://admin.microsoft.com/adminportal/home#/microsoft-365/copilot/connectors/Connectors/add?ms_search_referrer=microsoft-365/copilot/connectorsDocs_MediaWiki&amp;type=MediaWiki)

Follow the general [setup instructions](deployment-overview).

## Step 2: Name the connection

Follow the general [setup instructions](deployment-overview).

## Step 3: Configure the connection settings

Enter your **Wiki URL** and choose the **Authentication type** from the drop-down menu of options. The options are **None**, **Basic**, and **OAuth 2.0 Microsoft Entra ID**.

If you choose **Basic** as the Authentication type, you need to provide the **Username** and **Password** for the wiki.

If you choose **OAuth 2.0 Microsoft Entra ID** as the authentication type, you need to provide the **Resource ID** of the wiki installation. You also need to provide the **client ID** and **client secret** generated on the Microsoft Entra Application registration page.

## Step 4: Manage search permissions

The MediaWiki Copilot connector only supports search permissions visible to **Everyone**. Indexed data appears in the search results and is visible to all users in the organization.

## Step 5: Assign property labels

Follow the general [setup instructions](deployment-overview).

## Step 6: Manage schema

Follow the general [setup instructions](deployment-overview).

## Step 7: Choose refresh settings

Follow the general [setup instructions](deployment-overview).

## Step 8: Review connection

Follow the general [setup instructions](deployment-overview).

## Limitations

The MediaWiki Copilot connector has these limitations in the preview release:

- Supports only cloud-based wikis.
- Supports only Basic or OAuth 2.0 with Microsoft Entra ID or Azure authentication.
- Doesn't support namespace selection for indexing. Indexes only main, category, and file namespaces.
- Doesn't support Access Control Lists (ACLs). Thus, indexed pages are visible to all users in the organization.

## Troubleshooting

After publishing your connection, you can review the status in the **Connectors** section of the [admin center](https://admin.microsoft.com). To learn how to make updates and deletions, see [Manage your connector](manage-connector).

You can find troubleshooting steps for commonly seen issues [here](troubleshoot-media-wiki-connector).

If you have issues or want to provide feedback, contact [Microsoft Graph | Support](https://developer.microsoft.com/en-us/graph/support).
