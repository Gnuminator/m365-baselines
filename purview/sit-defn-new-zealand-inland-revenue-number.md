---
source: https://learn.microsoft.com/purview/sit-defn-new-zealand-inland-revenue-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "6bs8FwTwfwLaDOy4au8Aq5/RywA="
last_modified: Wed, 09 Dec 2026 12:24:00 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-new-zealand-inland-revenue-number
sha256: 051715ea27b9de02c99ae610e6883d332d277ce81b38250497f2d610ce83b638
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# New Zealand inland revenue number entity definition

## Format

eight or nine digits with optional delimiters

## Pattern

eight or nine digits with optional delimiters

- two or three digits
- an optional space or hyphen
- three digits
- an optional space or hyphen
- three digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_new_zealand_inland_revenue_number` finds content that matches the pattern.
- A keyword from `Keywords_new_zealand_inland_revenue_number` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_new_zealand_inland_revenue_number` finds content that matches the pattern.

```xml
      <!-- New Zealand Inland Revenue Number -->
      <Entity id="dd0fe2bc-7bcf-455f-bac1-83b1e3eb25fd" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_new_zealand_inland_revenue_number" />
          <Match idRef="Keywords_new_zealand_inland_revenue_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_new_zealand_inland_revenue_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_new\_zealand\_inland\_revenue\_number

- ird no.
- ird no#
- nz ird
- new zealand ird
- ird number
- inland revenue number
