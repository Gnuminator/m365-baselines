---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Pllk9Ags64SNJXRAQ7X5yobM9Zk="
last_modified: Sat, 05 Dec 2026 08:29:07 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/adobe-experience-manager-assets-overview
sha256: de81a7899ef70cc49d90e64b7f538b4ca1a994d1fe0d67be4ccfb08ded1baaaf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Adobe Experience Manager Assets connector overview - Microsoft 365 Copilot connectors

The Adobe Experience Manager (AEM) Assets Copilot connector indexes published assets from your AEM Assets instance so users can discover, preview, and reuse brand‑approved content directly in Microsoft 365 Copilot and Microsoft Search across Microsoft 365. This integration helps reduce app‑switching and ensures that teams work with authoritative, on‑brand materials.

## Why use the Adobe Experience Manager Assets connector to index your data?

Many organizations rely on AEM Assets as their central digital asset management (DAM) system for brand libraries—images, videos, documents, design files, and reusable creative elements. The connector removes silos by integrating published assets into Microsoft 365 so people can quickly discover, preview, and reuse approved content in their daily tools. Common benefits include:

- **Centralized asset discovery:** Surface AEM‑managed, published digital assets across Microsoft 365 (Copilot, Microsoft Search) to ensure access to authoritative, on‑brand content.
- **Brand consistency at scale:** Find approved logos, product images, templates, and campaign materials for use in Word, PowerPoint, Teams, and more.
- **Enhanced productivity:** Use natural‑language across Copilot to search, reference, summarize, and preview assets without leaving Microsoft 365.

The following table lists use cases for different audiences.

| Department/Role | Use case | Business benefit |
| --- | --- | --- |
| Marketing & Brand | Locate and utilize current assets, streamline collaboration on marketing projects, and access the latest materials directly through Copilot. | Ensures campaigns use current, accurate assets. |
| Sales & Pre‑Sales | Assemble proposals and decks using product visuals, case‑study PDFs, and datasheets sourced from AEM Assets in Copilot and Microsoft Search. | Accelerates proposal creation and improves personalization. |
| All employees | Self‑serve authoritative, reusable assets (templates, icon sets, product photos) via Microsoft Search and Copilot. | Reduces context switches; improves consistency across deliverables. |

## Build agents with the Adobe Experience Manager Assets connector

Developers can use this connector as a knowledge source in declarative agents they build with [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Agent Builder in Microsoft 365 Copilot](/en-us/microsoft-365/copilot/extensibility/agent-builder), or the [Microsoft 365 Agents Toolkit](/en-us/microsoft-365/developer/overview-m365-agents-toolkit).

### Example prompts

The following examples show prompts that agent builders can use to help their users retrieve information from Adobe Experience Manager Assets:

- Find latest assets for the summer promotion campaign.
- Find approved logo set and brand guidelines PDF.
- Find product hero images for Brand X.
- Find assets for APAC region product launch.

## Adobe Experience Manager Assets connector capabilities and limitations

The Adobe Experience Manager Assets connector allows users to:

- Index the published assets of your AEM Assets instance.
- Customize crawl frequency to fit your data refresh needs.
- Create workflows using this connection with plugins from Copilot Studio.
- Apply ingestion filters based on page paths (exact matches and regular-expression phrase matches).
- Apply ingestion filters based on metadata properties (standard and custom) using JSON paths and operators.
- Use [Semantic search in Copilot](/en-us/microsoftsearch/semantic-index-for-copilot) to help users find relevant content.

The Adobe Experience Manager Assets connector has the following limitations:

- It doesn't crawl user identities or access permissions. All published assets that this connector indexes are visible to all Microsoft 365 users in the tenant (from Microsoft Search or Copilot).
- It supports only Adobe Experience Manager Assets (Cloud). Other AEM solutions such as Sites require separate connectors.

## Data types indexed from Adobe Experience Manager Assets

By default, the connector indexes metadata for published assets across all supported file types, including PDF, PNG, JPG, and others. For PDF files smaller than 100 MB, the connector also indexes the file content. For other file types, and for PDF files that exceed 100 MB, the connector indexes only metadata. This setup allows users to discover published assets in Copilot and Microsoft Search, while full content-based retrieval currently supports only PDF files under 100 MB.

## Permissions model and access control

By default, all published assets indexed with the connector are visible to all Microsoft 365 users in your tenant, from Microsoft Search or Copilot. Admins can optionally stage rollout to validate with a limited audience before broad deployment and use content filtering (paths and metadata) to select which assets are indexed.
