---
source: https://learn.microsoft.com/purview/sit-defn-us-individual-taxpayer-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "6J9R8xV9KGtcyFln44WRIL2IQew="
last_modified: Wed, 09 Dec 2026 10:32:22 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-us-individual-taxpayer-identification-number
sha256: 35d279f7f1516719fdfbba837efd512967ca60add0d0f0dea15f87182a51b348
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# U.S. individual taxpayer identification number (ITIN) entity definition

## Format

nine digits, optionally formatted with spaces or dashes

## Pattern

formatted:

- the digit "9"
- two digits
- a space or dash (optional)
- two digits "50" to "65", "70" to "88", “90” to “92” and “94” to “99” for the fourth and fifth digit
- a space, or dash (optional)
- four digits

unformatted:

- the digit "9"
- two digits
- two digits "50" to "65", "70" to "88", “90” to “92”, and “94” to “99” for the fourth and fifth digits
- four digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_formatted_itin` finds content that matches the pattern.
- A keyword from `Keyword_itin` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_unformatted_itin` finds content that matches the pattern.
- A keyword from `Keyword_itin` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_formatted_itin` or `Func_unformatted_itin` finds content that matches the pattern.

```xml
    <!-- U.S. Individual Taxpayer Identification Number (ITIN) -->
    <Entity id="e55e2a32-f92d-4985-a35d-a0b269eb687b" patternsProximity="300" recommendedConfidence="75">
      <Pattern confidenceLevel="85">
        <IdMatch idRef="Func_formatted_itin" />
        <Match idRef="Keyword_itin" />
      </Pattern>
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Func_unformatted_itin" />
        <Match idRef="Keyword_itin" />
      </Pattern>
      <Pattern confidenceLevel="65">
        <IdMatch idRef="Func_formatted_itin" />
      </Pattern>
      <Pattern confidenceLevel="65">
        <IdMatch idRef="Func_unformatted_itin" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_itin

- taxpayer
- tax id
- tax identification
- itin
- i.t.i.n.
- ssn
- tin
- social security
- tax payer
- itins
- taxid
- individual taxpayer
