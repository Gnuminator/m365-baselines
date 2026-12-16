---
source: https://learn.microsoft.com/purview/sit-defn-philippines-national-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "SFa9rNu+Hrcai3SwHpuwbkkje7M="
last_modified: Wed, 09 Dec 2026 12:24:09 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-philippines-national-identification-number
sha256: 6805f29000ef0577cca38facb4852758778b006c3a167a0c6cb393f54b2d10cf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Philippines National ID entity definition

## Format

Twelve digits plus optional delimiters

## Pattern

- four digits
- followed by hyphen (optional)
- four digits
- followed by hyphen (optional)
- four digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regx `Regex_phillipines_national_id` finds content that matches the pattern.
- A keyword from `Keyword_phillipines_national_id` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regx `Regex_phillipines_national_id` finds content that matches the pattern.

```xml
<!-- Philippines National ID -->
    <Entity id="3257da62-3d98-44ca-a923-6f8b0cd94b7f" patternsProximity="300" recommendedConfidence="75" relaxProximity="true">
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_phillipines_national_id" />
        <Match idRef="Keyword_phillipines_national_id" />
      </Pattern>
      <Pattern confidenceLevel="65">
        <IdMatch idRef="Regex_phillipines_national_id" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_phillipines\_national\_id

- PhilSys
- Phil ID
- National ID
- PSN
- PhilSys Number
- ID number
- National identification number
