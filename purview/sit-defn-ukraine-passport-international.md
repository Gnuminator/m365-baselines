---
source: https://learn.microsoft.com/purview/sit-defn-ukraine-passport-international
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PrJn2n0ocwzcOrXl4uvTN1Z09Z8="
last_modified: Wed, 09 Dec 2026 10:37:40 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-ukraine-passport-international
sha256: bedf8f908ae9c511a0da22281e80abd944b0d599e3c4f9cb7c834de37344b0ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ukraine Passport Number (International) entity definition

## Format

eight-character alphanumeric pattern

## Pattern

eight-character alphanumeric pattern:

- two letters or digits
- six digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_Ukraine_Passport_International` finds content that matches the pattern.
- A keyword from `Keyword_Ukraine_Passport_International` is found.

```xml
      <!-- Ukraine Passport International -->
      <Entity id="cfbe032d-22e0-4f28-ab68-d66e9641f1e2" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_Ukraine_Passport_International"/>
          <Match idRef="Keyword_Ukraine_Passport_International"/>
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_ukraine\_passport\_international

- ukraine passport
- passport number
- passport no
- паспорт України
- номер паспорта
