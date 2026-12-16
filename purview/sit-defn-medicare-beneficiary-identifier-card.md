---
source: https://learn.microsoft.com/purview/sit-defn-medicare-beneficiary-identifier-card
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "unuiu7z11nvYau6tytyXFJTaYoA="
last_modified: Wed, 09 Dec 2026 04:17:26 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-medicare-beneficiary-identifier-card
sha256: 9484884846cd1f04923f8ee3fe7f1aae28aea94d3a3862572156e731e0ef35ff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Medicare Beneficiary Identifier (MBI) card entity definition

## Format

11 character alphanumeric pattern

## Pattern

- one digit between 1 to 9
- one letter excluding S, L, O, I, B, Z
- one digit or letter excluding S, L, O, I, B, Z
- one digit
- an optional Hyphen
- one letter excluding S, L, O, I, B, Z
- one digit or letter excluding S, L, O, I, B, Z
- one digit
- an optional Hyphen
- two letters excluding S, L, O, I, B, Z
- two digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_mbi_card` finds content that matches the pattern.
- A keyword from `Keyword_mbi_card` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_mbi_card` finds content that matches the pattern.

```xml
    <!-- Medicare Beneficiary Identifier (MBI) card -->
      <Entity id="f753a286-f5cc-47e6-a592-4be25fd02591" patternsProximity="300" recommendedConfidence="75" relaxProximity="true">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Regex_mbi_card" />
          <Match idRef="Keyword_mbi_card" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_mbi_card" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_mbi\_card

- mbi
- mbi#
- medicare beneficiary #
- medicare beneficiary identifier
- medicare beneficiary no
- medicare beneficiary number
- medicare beneficiary#
