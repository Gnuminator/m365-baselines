---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/azure-devops-wiki-connector-result-layout
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "z6GQdygrFKD5s0W90/vBJTqfD/c="
last_modified: Sat, 05 Dec 2026 08:29:12 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/azure-devops-wiki-connector-result-layout
sha256: d78126b7aae56c8976c60ba11ce28ac281a83755ae6c3b4d58dde1bf14e8af6c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Result layout for the Azure DevOps Wiki connector - Microsoft 365 Copilot connectors

The [Azure DevOps Wiki Microsoft 365 Copilot connector](azure-devops-wiki-overview) enables your organization to index wikis from the Azure DevOps service. After you configure the connector and index content, you need to set up a search result page.

To set up the search result page, you need to:

1. Set up [search vertical](/en-us/microsoftsearch/manage-verticals).
2. Set up [search result type](/en-us/microsoftsearch/manage-result-types).

This article provides a result layout JSON example to set up your result layout for the Azure DevOps Wiki Copilot connector.

## Before you get started

You must have configured the Azure DevOps Wiki Copilot connector. To consume the sample result layout JSON, you must select the following properties for indexing.

Note

The **Retrieve** search attribute is required for displaying a property in the search result template. A property can have other search attributes also.

| Property | Search schema attribute required |
| --- | --- |
| Title | Retrieve |
| RemoteURL | Retrieve |
| LastPublishedAuthorName | Retrieve |
| LastPublishedDate | Retrieve |
| Content | Content property |
| Organization | Retrieve |
| Project | Retrieve |
| WikiIdentifier | Retrieve |

## Result layout

The following example shows what search results look like.

[![Example of a layout for Azure DevOps Wiki Copilot connector.](media/ado-wiki/azure-devops-wiki-connector-example-layout.png)](media/ado-wiki/azure-devops-wiki-connector-example-layout.png#lightbox)

The following is the associated JSON file.

```json
{
    "type": "AdaptiveCard",
    "version": "1.0",
    "body": [
        {
            "type": "ColumnSet",
            "columns": [
                {
                    "type": "Column",
                    "width": "auto",
                    "items": [
                        {
                            "type": "Image",
                            "url": "https://searchuxcdn.blob.core.windows.net/designerapp/images/AzureDevOpsLogo.png",
                            "horizontalAlignment": "Center",
                            "altText": "Not available",
                            "width": "-1px",
                            "size": "Small"
                        }
                    ]
                },
                {
                    "type": "Column",
                    "width": 8,
                    "items": [
                        {
                            "type": "TextBlock",
                            "text": "[${Title}](${RemoteURL})",
                            "color": "Accent",
                            "size": "Medium",
                            "weight": "Bolder"
                        },
                        {
                            "type": "TextBlock",
                            "text": "__${LastPublishedAuthorName}__ modified on {{DATE(${LastPublishedDate})}}",
                            "spacing": "Small"
                        },
                        {
                            "type": "ColumnSet",
                            "columns": [
                                {
                                    "type": "Column",
                                    "width": "stretch",
                                    "items": [
                                        {
                                            "type": "TextBlock",
                                            "text": "__Organization:__ ${Organization}"
                                        }
                                    ]
                                },
                                {
                                    "type": "Column",
                                    "width": "stretch",
                                    "items": [
                                        {
                                            "type": "TextBlock",
                                            "text": "__Project:__ ${Project}"
                                        }
                                    ]
                                },
                                {
                                    "type": "Column",
                                    "width": "stretch",
                                    "items": [
                                        {
                                            "type": "TextBlock",
                                            "text": "__Wiki:__ ${WikiIdentifier}"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "type": "TextBlock",
                            "text": "${ResultSnippet}",
                            "wrap": true,
                            "maxLines": 3,
                            "spacing": "Medium"
                        }
                    ],
                    "horizontalAlignment": "Center",
                    "spacing": "Medium"
                }
            ]
        }
    ],
    "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
    "$data": {
    }
}

```
