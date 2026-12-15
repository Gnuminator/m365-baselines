---
source: https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0aXo0H+Bw8Uvi3XwNQkMJAYq7d4="
last_modified: Tue, 08 Dec 2026 03:48:41 GMT
learn_updated_at: 2026-12-08T03:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-prompt-gallery
sha256: 112c692458758e6285bafff8dbf2d63f118315ab59a4abddb362a53cfe302272
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand Prompt Gallery in Copilot

Microsoft Prompt Gallery in Copilot is a resource of Microsoft-created prompts, videos, and articles that help your users understand and use Microsoft Copilot effectively. Prompt Gallery is available within Microsoft Copilot or Copilot Chat.

As an admin, you can use analytics and reporting tools to track usage and engagement with Prompt Gallery content, including the following data:

- The saved, liked, and shared prompts of a specific user.
- The prompts shared with a specific team.

For information on how you can export this data, see [Export prompts that users saved, liked, or shared in Prompt Gallery](copilot-prompt-gallery-export-prompts).

This article covers Prompt Gallery architecture, data flows, security, and privacy.

## Overview

[![Screenshot showing the prompts available to try in Copilot Prompt Gallery.](media/copilot-prompts/copilot-prompt-gallery-overview.png)](media/copilot-prompts/copilot-prompt-gallery-overview.png#lightbox)

Prompt Gallery is a comprehensive catalog of Copilot prompts that highlights key scenarios and capabilities of Microsoft Copilot, designed to help users become proficient in using Copilot to accomplish their tasks. The Prompt Gallery contains Microsoft-curated prompts (under **Suggested**), as well as prompts created and saved by users (under **Your Prompts**) and by team (under **Teams**).

Copilot prompts can be saved and shared across teams using Prompt Gallery to promote consistency and collaboration. Each prompt within Prompt Gallery includes tips for personalization and extension, allowing users to tailor experiences to organizational needs.

For more information about how your users can use Copilot Prompt Gallery, see [Learn about Copilot prompts](https://support.microsoft.com/topic/f6c3b467-f07c-4db1-ae54-ffac96184dd5) and [Sharing prompts with your team](https://support.microsoft.com/topic/2fa7a228-8645-4dc4-beec-d75d6d0bc752).

## Compliance considerations

Prompt Gallery processes and manages data in a structured manner to ensure compliance and security. The following are key data compliance considerations:

1. Authenticated users can access Prompt Gallery from Microsoft Copilot. Unauthenticated users can only see Microsoft-authored prompts online at [Copilot Prompts](https://m365.cloud.microsoft/copilot-prompts), however, users must authenticate to try any of them in Copilot.
2. Prompt Gallery accesses Microsoft-authored Copilot prompts from the public catalog.
3. Prompt Gallery also accesses user-created Copilot prompts from user and group collections in the Microsoft 365 Substrate data store.

The Copilot prompts are stored in collections within the Substrate Data Store, which is a storage type that allows applications to store files and data and enables efficient indexing and search. There are collections for users and groups, all of which are within the tenant boundary. All data is encrypted, transported via a secure pipeline, and is accessible only via Substrate APIs.
