---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/confluence-cloud-result-layout
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Y6KBZK06EROWK8xsREhZeTUW0Wk="
last_modified: Sat, 05 Dec 2026 08:29:16 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/confluence-cloud-result-layout
sha256: 18ed66054c3225a3048164c5082fa774f640f6eb4aa94b64f867a300c90a67d5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Result Layout for Confluence Cloud connector - Microsoft 365 Copilot connectors

The [Confluence Cloud Microsoft 365 Copilot connector](confluence-cloud-overview) allows your organization to index Confluence content. After you configure the connector and index data from the Confluence site, users can search for that content in Microsoft Search.

To set up the search result page, you need to:

1. Set up [search vertical](/en-us/microsoftsearch/manage-verticals).
2. Set up [search result type](/en-us/microsoftsearch/manage-result-types).

This article provides sample result layout JSON required for setting up your result layout for the Confluence Cloud Copilot connector.

## Prerequisites

Configure the Confluence Cloud Copilot connector. To consume the sample result layout JSON as-is, select the following properties for indexing with the mentioned [search schema](deployment-overview).

Note

- **Retrieve** search attribute is required for displaying a property in the search result template. A property can have other search attributes also.

| Property | Search schema attribute required |
| --- | --- |
| Title | Retrieve |
| URL | Retrieve |
| UpdatedByName | Retrieve |
| UpdatedOn | Retrieve |
| Content | Content property |

## Result layout

With this sample, your search results look like the following.

[![Example of a layout for the Confluence Cloud Copilot connector.](media/confluence-cloud/confluence-cloud-example-layout.png)](media/confluence-cloud/confluence-cloud-example-layout.png#lightbox)

The following example shows the JSON file associated with the layout.

```json
{
    "type": "AdaptiveCard",
    "version": "1.3",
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
                            "url": "https://searchuxcdn.blob.core.windows.net/designerapp/images/DefaultMRTIcon.png",
                            "horizontalAlignment": "center",
                            "size": "small"
                        }
                    ],
                    "horizontalAlignment": "center"
                },
                {
                    "type": "Column",
                    "width": "stretch",
                    "items": [
                        {
                            "type": "ColumnSet",
                            "columns": [
                                {
                                    "type": "Column",
                                    "width": "auto",
                                    "items": [
                                        {
                                            "type": "TextBlock",
                                            "text": "[${Title}](${Url})",
                                            "weight": "bolder",
                                            "size": "medium",
                                            "maxLines": 3,
                                            "color": "accent"
                                        }
                                    ],
                                    "spacing": "none"
                                }
                            ],
                            "spacing": "small"
                        },
                        {
                            "type": "TextBlock",
                            "text": "[${Url}](${Url})",
                            "spacing": "small",
                            "weight": "bolder",
                            "color": "dark"
                        },
                        {
                            "type": "Container",
                            "items": [
                                {
                                    "type": "TextBlock",
                                    "text": "**${UpdatedByName}** modified {{DATE(${UpdatedOn})}}",
                                    "spacing": "small",
                                    "$when": "${UpdatedByName!='' && UpdatedOn!=''}"
                                },
                                {
                                    "type": "TextBlock",
                                    "text": "Modified on {{DATE(${UpdatedOn})}}",
                                    "spacing": "small",
                                    "$when": "${UpdatedByName=='' && UpdatedOn!=''}"
                                },
                                {
                                    "type": "TextBlock",
                                    "text": "Modified by __${UpdatedByName}__",
                                    "spacing": "small",
                                    "$when": "${UpdatedByName!='' && UpdatedOn==''}"
                                }
                            ],
                            "spacing": "small"
                        },
                        {
                            "type": "TextBlock",
                            "text": "${ResultSnippet}",
                            "maxLines": 2,
                            "wrap": true,
                            "spacing": "small"
                        }
                    ],
                    "spacing": "medium"
                }
            ]
        }
    ],
    "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
    "$data": {
        "UpdatedOn": "2019-09-25T06:08:39Z,SHORT",
        "ResultSnippet": "Marketing team at Contoso.., and looking at the Contoso Marketing documents on the team site. This contains the data from FY20 and will taken over to FY21...Marketing Planning is ongoing for FY20..",
        "UpdatedByName": "Amanda Brady",
        "Url": "https://modernacdesigner.azurewebsites.net",
        "Title": "Contoso Marketing Analysis - Q3 FY18"
    }
}
```
