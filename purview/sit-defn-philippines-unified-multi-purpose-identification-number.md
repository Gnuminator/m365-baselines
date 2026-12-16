---
source: https://learn.microsoft.com/purview/sit-defn-philippines-unified-multi-purpose-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "IGQAm888uj/mWqVtdM/LO+Gjjrk="
last_modified: Wed, 09 Dec 2026 02:15:12 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-philippines-unified-multi-purpose-identification-number
sha256: 6536c2c5b9439a81eb30216b973edea23b3582910d733a7b4c52f4fd4a9b744b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Philippines Unified Multi-Purpose ID Number entity definition

## Format

12 digits separated by hyphens

## Pattern

12 digits:

- four digits
- a hyphen
- seven digits
- a hyphen
- one digit

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_philippines_unified_id` finds content that matches the pattern.
- A keyword from `Keyword_philippines_id` is found.

```xml
<!-- Philippines Unified Multi-Purpose ID number -->
<Entity id="019b39dd-8c25-4765-91a3-d9c6baf3c3b3" recommendedConfidence="75" patternsProximity="300">
  <Pattern confidenceLevel="75">
     <IdMatch idRef="Regex_philippines_unified_id"/>
     <Match idRef="Keyword_philippines_id"/>
  </Pattern>
</Entity>
```

## Keywords

### Keyword\_philippines\_id

- Unified Multi-Purpose ID
- UMID
- Identity Card
- Pinag-isang Multi-Layunin ID
