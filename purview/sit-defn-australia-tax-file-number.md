---
source: https://learn.microsoft.com/purview/sit-defn-australia-tax-file-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "o0StH9C/EXmLB7liOdzcAoG3EJU="
last_modified: Wed, 09 Dec 2026 01:26:52 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-australia-tax-file-number
sha256: 6280c4481d7ef07fb6b9f3e2e05a69fa447efcff9628767cdf019415738f327c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australia tax file number entity definition

## Format

Eight to nine digits

## Pattern

Eight to nine digits typically presented with spaces as follows:

- three digits
- an optional space
- three digits
- an optional space
- two to three digits where the last digit is a check digit

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_australian\_tax\_file\_number finds content that matches the pattern.
- A keyword from Keyword\_Australia\_Tax\_File\_Number is found.
- The checksum passes.

```xml
   <!-- Australia Tax File Number -->
    <Entity id="e29bc95f-ff70-4a37-aa01-04d17360a4c5" patternsProximity="300" recommendedConfidence="85">
      <Pattern confidenceLevel="85">
        <IdMatch idRef="Func_australian_tax_file_number" />
        <Match idRef="Keyword_Australia_Tax_File_Number" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_australia\_tax\_file\_number

- australian business number
- marginal tax rate
- medicare levy
- portfolio number
- service veterans
- withholding tax
- individual tax return
- tax file number
- tfn
