---
source: https://learn.microsoft.com/purview/sit-defn-japan-residence-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "B8+bfN9wfhAaGBPDujORkKLGoEw="
last_modified: Wed, 09 Dec 2026 07:28:08 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-japan-residence-card-number
sha256: cca2be9e4f379926be704f5c66d63a87678a87c081d3cf50e6f6f4cb7a51ac11
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Japanese Residence Card Number entity definition

## Format

Twelve letters and digits

## Pattern

Twelve letters and digits:

- two letters (not case-sensitive)
- eight digits
- two letters (not case-sensitive)

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A data loss prevention (DLP) policy has medium confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_jp_residence_card_number` finds content that matches the pattern.
- A keyword from `Keyword_jp_residence_card_number` is found.

```xml
<!--Japan Residence Card Number-->
-<Entity id="ac36fef2-a289-4e2c-bb48-b02366e89fc0" recommendedConfidence="75" patternsProximity="300">
   -<Pattern confidenceLevel="75">
      <IdMatch idRef="Regex_jp_residence_card_number"/>
      <Match idRef="Keyword_jp_residence_card_number"/>
   </Pattern>
</Entity>
```

## Keywords

### Keyword\_jp\_residence\_card\_number

- Residence card number
- Residence card no
- Residence card #
- 在留カード番号
- 在留カード
- 在留番号
