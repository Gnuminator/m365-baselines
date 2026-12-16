---
source: https://learn.microsoft.com/purview/sit-defn-australia-company-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MXF5QR+PUIK+6STCRIMOn+uPNjE="
last_modified: Wed, 09 Dec 2026 10:27:02 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-australia-company-number
sha256: 3f590eac57b0e9a8767c213a719febb053c774a40a4fc8f3badef47d3e4cabe9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australia company number entity definition

## Format

nine digits with delimiters

## Pattern

nine digits with delimiters:

- three digits
- a space
- three digits
- a space
- three digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_Australian\_Company\_Number finds content that matches the pattern.
- A keyword from Keyword\_Australian\_Company\_Number is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_Australian\_Company\_Number finds content that matches the pattern.

```xml
      <!-- Australia Company Number -->
      <Entity id="b1fba4f7-7b3e-4bb9-8f9a-9366df604dbb" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_Australian_Company_Number" />
          <Match idRef="Keyword_Australian_Company_Number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Func_Australian_Company_Number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_australia\_company\_number

- acn
- australia company no
- australia company no#
- australia company number
- australian company no
- australian company no#
- australian company number
