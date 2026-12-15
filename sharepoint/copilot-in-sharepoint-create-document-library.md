---
source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-document-library
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "poGrEBpuobWryntCfkpikUy2ilg="
last_modified: Fri, 04 Dec 2026 19:27:08 GMT
learn_updated_at: 2026-09-25T11:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-create-document-library
sha256: 88b2f76d1ea5b1fa495cec0c0abdcc4170e4d8bc5e86bc567d65fcd13f3baf9f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create document library with AI - SharePoint in Microsoft 365

By using Copilot in SharePoint to create a document library, you can go from a simple description to a well configured, metadata-rich document library. Instead of manually creating a library, defining columns, and setting up tagging rules, describe what the library is for and optionally provide a sample file. Copilot in SharePoint then generates the library name, description, and a complete metadata schema - with columns that automatically tag new documents as they're added.

This feature is useful for organizations that need to quickly create well-organized document libraries, such as:

- **Finance and accounting:** Invoice repositories, expense report libraries, financial statement archives.
- **Legal and compliance:** Contract libraries, regulatory filing repositories, policy document collections.
- **Project management:** Project deliverable libraries, product specs, milestone documentation.
- **Human resources:** Employee records libraries, benefits documentation, training material collections.

## How AI-powered library creation works

The library creation process uses AI to handle the setup that would otherwise require manual configuration by a site owner or content manager.

1. **You describe the purpose:** Provide a natural language description of what the library is for, for example, "I need a library for vendor invoices."
2. **You provide a sample file (recommended):** Upload an example or seed file that represents the type of content to store. AI uses this file to better understand the document structure and suggest relevant metadata fields. If you don't provide a sample file, AI generates the library configuration from your description alone.
3. **AI generates the configuration:** Based on your description and sample file, AI proposes a library name, description, and a metadata schema with columns tailored to your type of document.
4. **AI creates and configures the library:** The library is created, your sample file is copied to the library if you provided one, and AI-powered columns are configured. These columns use prompts to extract metadata from supported files added to the library.

## Prerequisites

1. Users must have a Microsoft Copilot license assigned.
2. Copilot in SharePoint is on by default for licensed users; no opt-in step is required. To control availability, see [Get started with Copilot in SharePoint](copilot-in-sharepoint-get-started#manage-availability-of-copilot-in-sharepoint).
3. Users must have permissions to create document libraries on the SharePoint site.

## Steps for creating a library with AI

1. From the site home page or site contents page, select **+ New** &gt; **Document library**.
2. Select the AI-assisted creation process.
3. Describe the purpose of the library in the text field. For example:
    - "I need a library to store and organize vendor invoices."
    - "A library for marketing campaign assets and deliverables."
    - "Repository for employee onboarding documents."
4. Optionally, upload a sample file to help AI understand the structure of your documents. You can select a file from:
    - The current SharePoint site
    - A OneDrive location
    - Your local device
5. Review the AI-generated library configuration:
    - **Library name:** A descriptive name based on your input.
    - **Library description:** A summary of the library's purpose.
6. Select **Create** to confirm. AI creates the library, copies over your sample file, and configures the metadata columns.

## AI-powered columns

When you create the library, it includes AI-powered columns based on the metadata schema generated from your description and sample file. These columns use prompts to extract and populate metadata from supported files.

- **Automatic tagging:** When you upload or drop documents into the library, AI reads the content and automatically populates the column values. You can review and update values as needed.
- **User control:** You can review the schema and the underlying prompts during creation and anytime after that.

## Supported file types

AI-powered library creation uses the same underlying [Autofill feature](/en-us/microsoft-365/documentprocessing/autofill-overview) that reads document content and populates metadata values. This feature means the same file type compatibility applies to both the initial sample file you provide during library creation and to any documents you add to the library afterward.
