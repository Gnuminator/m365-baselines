---
source: https://learn.microsoft.com/purview/sit-defn-south-korea-passport-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+KQZUswvxliPeX1qOTQ5K0awiEQ="
last_modified: Wed, 09 Dec 2026 01:41:10 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-south-korea-passport-number
sha256: e8a0a69e8ec9127915eca7b943a9b7ae2d70d4fbcf1b01423423de2087241486
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# South Korea passport number entity definition

## Format

Nine alphanumeric characters; only specific values are allowed.

## Pattern

- a letter (M|S|R|O|D) followed by
- eight digits

Or

- a letter (M|S|R|O|D) followed by
- three digits followed by
- one letter followed by
- four digits

## Checksum

Not applicable

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_south_korea_passport_number` finds content that matches the pattern.
- A keyword from `Keyword_south_korea_passport_number` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_south\_korea\_passport\_number finds content that matches the pattern.

```xml
      <!-- South Korea Passport Number -->
      <Entity id="cb725748-0f69-4282-8a03-e9b222a10a18" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Regex_south_korea_passport_number" />
          <Match idRef="Keyword_south_korea_passport_number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Regex_south_korea_passport_number" />
        </Pattern>
      </Entity>
```

## Keywords

**Keyword\_south\_korea\_passport\_number**

- passport#
- passport #
- passportno
- passport no
- passportnumber
- passport number
- passportnumbers
- passport numbers
- 여권 번호
- 한국어 여권
- 여권 번호
- 여권번호
- 한국 여권
- 한국여권
- 한국 여권 번호
