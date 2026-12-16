---
source: https://learn.microsoft.com/purview/sit-defn-ukraine-passport-domestic
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VszNLDvDeMNsx1NkY5OAjr0q63k="
last_modified: Wed, 09 Dec 2026 10:24:35 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-ukraine-passport-domestic
sha256: 1056e43dc68f1f66d5009ef2cf842744d6ae84aa38a7338f28edec41d04cb46e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ukraine Passport Number (Domestic) entity definition

## Format

nine digits

## Pattern

nine digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_Ukraine_Passport_Domestic` finds content that matches the pattern.
- A keyword from `Keyword_Ukraine_Passport_Domestic` is found.

```xml
      <!-- Ukraine Passport Domestic -->
      <Entity id="1817a540-221f-4459-9202-3bd78b81d803" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_Ukraine_Passport_Domestic"/>
          <Match idRef="Keyword_Ukraine_Passport_Domestic"/>
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_ukraine\_passport\_domestic

- ukraine passport
- passport number
- passport no
- паспорт України
- номер паспорта
- персональний
