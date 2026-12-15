---
source: https://learn.microsoft.com/purview/data-security-investigations-ref-supported-file-types
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Jrve5KsmDq5pJwVAaAL8S+RWKmE="
last_modified: Wed, 09 Dec 2026 06:49:09 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-security-investigations-ref-supported-file-types
sha256: 10830e700c456fdb16eb969dd269e10fa1b772616534b03f46aaabfbf16aedfa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Supported file types in Data Security Investigations

Microsoft Purview Data Security Investigations supports Optical Character Recognition (OCR) text extraction for supported image file types. The following table lists the currently supported image file types and indicates if a file type is supported for file identification, metadata extraction, and OCR text extraction.

## Image

Extraction of images is part of adding items to an investigation scope and automatic OCR processing isn't an additional charge for your organization.

| Mime type | File identification | Metadata extraction | OCR text extraction | Possible Extensions |
| --- | --- | --- | --- | --- |
| image/bmp | Yes | Yes | Yes | .bmp |
| image/emf | Yes | Yes | Yes | .emf |
| image/gif | Yes | Yes | Yes | .gif |
| image/jpeg | Yes | Yes | Yes | .jpeg; .jpg |
| image/png | Yes | Yes | Yes | .png |
| image/svg+xml | Yes | Yes | Yes | .svg |
| image/tiff | Yes | Yes | Yes | .tif |
| image/vnd.dwg | Yes | Yes | Yes | .dwg; .dxf |
| image/wmf | Yes | Yes | Yes | .wmf |

Note

The **OCR text extraction** column indicates that you can extract text from these image formats when data is [automatically vectorized](data-security-investigations-scope#automatic-vectorization). OCR text extraction occurs automatically during data preparation and the extracted text is vectorized for use in AI-based analysis tools.
