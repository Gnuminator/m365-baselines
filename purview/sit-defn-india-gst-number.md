---
source: https://learn.microsoft.com/purview/sit-defn-india-gst-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "OnBpyabms1aT6pVQL9zfARLZZow="
last_modified: Wed, 09 Dec 2026 10:26:56 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-india-gst-number
sha256: 48f515ebaaadbe4a0f7eed1d9b5e4aa68a03b178ee68ae70542d2276a2050116
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# India GST Number entity definition

## Format

15 character alphanumeric pattern

## Pattern

15 letters or digits:

- two digits representing valid state code
- an optional space or dash
- ten characters representing Permanent Account Number (PAN)
- one letter or digit
- an optional space or dash
- one letter 'z' or 'Z'
- an optional space or dash
- one check digit

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_india_gst_number` finds content that matches the pattern.
- A keyword from `Keyword_india_gst_number` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_india_gst_number` finds content that matches the pattern.

```xml
    <!-- India GST number  -->
      <Entity id="9f5a721c-2fd2-446a-a27e-0c02fbe4630c" patternsProximity="300" recommendedConfidence="85" relaxProximity="true">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_india_gst_number" />
          <Match idRef="Keyword_india_gst_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_india_gst_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_india\_gst\_number

- gst
- gstin
- goods and services tax
- goods and service tax
