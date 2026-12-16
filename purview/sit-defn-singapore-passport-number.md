---
source: https://learn.microsoft.com/purview/sit-defn-singapore-passport-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5DC1yRurH/4T9dy0NSIwzNvSdrQ="
last_modified: Wed, 09 Dec 2026 10:26:28 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-singapore-passport-number
sha256: 027555ea416cf70bdab4855d99a40b8a53be8a8e2925f45d21182184ce9dc26a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Singapore passport number entity definition

## Format

Nine alphanumeric characters with only specific values for letters.

## Pattern

- a letter e/E or k/K followed by
- seven digits followed by
- a letter

## Checksum

Not applicable

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A Data Loss Protection (DLP) policy has high confidence of detection for this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_singapore_passport_number` finds content that matches the pattern.
- A keyword from `Keyword_singapore_passport_number` is found.

A DLP policy has low confidence of detection for this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_singapore\_passport\_number finds content that matches the pattern.

```xml
      <!-- Singapore Passport Number -->
      <Entity id="4081ae73-c4ec-405d-932c-8b36ae35b20c" patternsProximity="300" recommendedConfidence="85" relaxProximity="true">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Regex_singapore_passport_number" />
          <Match idRef="Keyword_singapore_passport_number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Regex_singapore_passport_number" />
        </Pattern>
      </Entity>
```

## Keywords

**Keyword\_singapore\_passport\_number**

- passport#
- passport #
- passportno
- passport no
- passportnumber
- passport number
- passportnumbers
- passport numbers
- pasport#
- pasport #
- pasportno
- pasport no
- pasportnumber
- pasport number
- pasportnumbers
- pasport numbers
- no. pasport
- nombor pasport
- nomborpasport
