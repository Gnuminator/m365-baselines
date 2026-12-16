---
source: https://learn.microsoft.com/copilot/manage/content-provenance-ai-generated
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Rbh850VsOazlsFjV0mdA6ueFri4="
last_modified: Fri, 04 Dec 2026 04:20:42 GMT
learn_updated_at: 2026-12-01T20:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/content-provenance-ai-generated
sha256: 327a1524326c03b8f658e18a97af7dcad6d4a6739fa359a05e6d3f92061348c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provenance for AI-Generated Text in Microsoft 365 Copilot and Office

Microsoft supports transparency requirements for AI-generated and altered text, including those under Article 50 of the EU AI Act.

In addition to content provenance provided through AI models, Microsoft also provides information to indicate that text content was created or altered by AI functionality within Microsoft 365 Copilot and Office applications. This article explains the layers of provenance information that Microsoft 365 uses for AI-generated text, how they work together, and what they mean for you.

## What is content provenance?

Content provenance is information that helps identify where content came from, how it was created, and whether it was changed. The provenance information that Microsoft 365 uses for AI-generated text is machine-readable. It's designed to be read by software rather than seen on the page, so it doesn't add visible labels or change how your content looks.

Microsoft 365 takes a layered approach that marks AI-generated text in a machine-readable way.

| Marker | Applies to | How it works |
| --- | --- | --- |
| C2PA content credentials | Word, Excel, and PowerPoint files created from the Copilot application and unaltered by a user. | Digitally signed metadata, based on the open C2PA standard, recording that the file was generated with AI |
| Office provenance marker | Word, Excel, and PowerPoint files that are created using Office with Copilot assistance, or created using Copilot. | Machine-readable metadata stored within the file and preserved as the document is edited, saved and co-authored in Microsoft 365 apps |
| AI generated text watermark | Text an underlying AI model generates, including chat responses and text Copilot writes directly into documents. | An imperceptible watermark embedded as the text is generated, so it travels with the text |

**C2PA Content Credentials:** C2PA is the open industry standard for content provenance. Files that Copilot creates, such as Word, Excel, PowerPoint and PDF files, can carry C2PA content credentials. Office documents are edited continuously, often by several people at once. The current C2PA standard doesn't yet support Office editing and co-authoring. As a result, a C2PA manifest may not be preserved when a document is edited or co-authored.

**Office Provenance Marker:** When Word, Excel or PowerPoint files are created or edited using Office that has AI capabilities, Office adds a machine-readable provenance marker inside the file as metadata. This provenance marker is a Globally Unique Identifier (a GUID) stored in a new XML part within Office documents created or edited through AI-enabled experiences. The GUID is used to mark a document created or edited using an AI-enabled Office product. The presence of this GUID does not indicate that all content in the document was AI-generated, or that AI was necessarily used to generate specific content, but that some content in the file, or the file itself, was created or edited with the assistance of AI. The Office provenance marker stays with a document through editing and co-authoring, even if a C2PA manifest is not preserved.

**AI Generated Text Watermark:** When an AI model generates text, the text is watermarked. This happens both in AI chats and when AI generates text directly into Office documents. This machine readable watermark identifies the text as AI-generated. Specific model providers detection tooling can be used to detect and confirm this.

These various markers work as layers to reinforce each other.

## Understanding provenance information

Provenance information can help provide transparency about whether AI capabilities were used to create or change content. Keep the following in mind:

- Provenance information indicates whether AI capabilities were involved in creating or changing content. It doesn't determine whether the content is accurate, so review AI-generated content before you share or publish it.
- People and AI often work on the same content. Provenance information isn't a record of who wrote each part or who is responsible for publishing it.
- Some actions can remove or alter provenance information, such as rewriting text, converting a file to another format, or saving it in an app that doesn't preserve the metadata.
