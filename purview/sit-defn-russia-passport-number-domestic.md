---
source: https://learn.microsoft.com/purview/sit-defn-russia-passport-number-domestic
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ncW1ioWQDWpXOVV8bdBtFGlpRjI="
last_modified: Wed, 09 Dec 2026 10:28:26 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-russia-passport-number-domestic
sha256: f69197775d1d79646ed35b5124055538b4de0f5e65a42ee6e117ddd7fdcefb2c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Russian Passport Number (Domestic) entity definition

## Format

10-digit number

## Pattern

10-digit number:

- two digits
- an optional space or hyphen
- two digits
- an optional space
- six digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_Russian_Passport_Number_Domestic` finds content that matches the pattern.
- A keyword from `Keyword_Russian_Passport_Number` is found.

```xml
      <!-- Russian Passport Number Domestic -->
      <Entity id="76ec2f5d-cedb-48e1-8070-1998794af445" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_Russian_Passport_Number_Domestic" />
          <Match idRef="Keyword_Russian_Passport_Number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_russia\_passport\_number\_domestic

- passport number
- passport no
- passport #
- passport id
- passportno#
- passportnumber#
- паспорт нет
- паспорт id
- pоссийской паспорт
- pусский номер паспорта
- паспорт#
- паспортid#
- номер паспорта
- номерпаспорта#
