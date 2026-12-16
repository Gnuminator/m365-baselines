---
source: https://learn.microsoft.com/purview/sit-defn-indonesia-passport-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "SpqcJVoiIx0EjUHlBaIMAwfX+I0="
last_modified: Wed, 09 Dec 2026 12:24:51 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-indonesia-passport-number
sha256: 0c317b80454a3374867408189b476db9fd57a995dbe049036a312a045be0e15b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Indonesia passport number entity definition

## Format

Seven to Nine alphanumeric characters

## Pattern

- one or two letters
- followed by six or seven digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_indonesia_passport_number` finds content that matches the pattern.
- A keyword from `Keyword_indonesia_passport_numbe` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_indonesia_passport_number` finds content that matches the pattern.

```xml
    <!-- Indonesia Passport Number -->
    <Entity id="d0001c83-e72f-4360-98d3-f5a41dc5a380" patternsProximity="300" recommendedConfidence="75" relaxProximity="true">
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_indonesia_passport_number" />
        <Match idRef="Keyword_indonesia_passport_number" />
      </Pattern>
      <Pattern confidenceLevel="65">
        <IdMatch idRef="Regex_indonesia_passport_number" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_indonesia\_passport\_number

- passport#
- passport #
- passportno
- passport no
- passportnumber
- passport number
- passportnumbers
- passport numbers
- passport
- passport no.
- passportno#
- passport book
- passportbook#
- paspor
- nomor paspor
- paspornomor
- paspor no
- no. paspor.
