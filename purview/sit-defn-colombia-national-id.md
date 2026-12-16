---
source: https://learn.microsoft.com/purview/sit-defn-colombia-national-id
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "EnJ/lTt1hNxA2fEguz35uz9emLg="
last_modified: Wed, 09 Dec 2026 10:30:17 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-colombia-national-id
sha256: 32611568f01f04d501f7501a57a7f427773d1c1c69cda64f458a939cf3728d16
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Colombia national ID entity definition

## Format

Eight to 10 digits with optional separators (dots or commas).

## Pattern

Eight to 10 digits:

- Two digits followed by six digits (with optional dot or comma separators between groups of three), or
- The digit 1 followed by nine digits (with optional dot or comma separators between groups of three)

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Checksum

No

## Definition

A data loss prevention (DLP) policy has medium confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_colombia_national_id_number` finds content that matches the pattern.
- A keyword from `Keywords_colombia_national_id_number` is found.

```xml
    <!-- Colombia National ID -->
    <Entity id="00aa00aa-bb11-cc22-dd33-44ee44ee44ee" patternsProximity="300" recommendedConfidence="75">
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_colombia_national_id_number" />
        <Match idRef="Keywords_colombia_national_id_number" />
      </Pattern>
    </Entity>
```

## Keywords

### Keywords\_colombia\_national\_id\_number

- Cedula
- Cédula
- documento de identificacion
- documento de identificación
- NUIP
- Número Único de Identificación
