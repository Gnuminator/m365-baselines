---
source: https://learn.microsoft.com/purview/sit-defn-cyprus-identity-card
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "S2Zb6a3SMyqOTLz9rWplBH27hZE="
last_modified: Wed, 09 Dec 2026 10:24:31 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-cyprus-identity-card
sha256: 8ca2b1554022b5539b45c0832f8a12f3296a9b78fe1bf77f1b7b8e64169d1c54
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cyprus identity card entity definition

## Format

10 digits without spaces and delimiters

## Pattern

10 digits

## Checksum

Not applicable

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_cyprus_eu_national_id_card` finds content that matches the pattern.
- A keyword from `Keywords_cyprus_eu_national_id_card` is found.

```xml
      <!-- Cyprus Identity Card -->
      <Entity id="3ba8afe5-7a6c-4929-8247-0001b6878438" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_cyprus_eu_national_id_card" />
          <Match idRef="Keywords_cyprus_eu_national_id_card" />
        </Pattern>
      </Entity>
```

## Keywords

### Keywords\_cyprus\_eu\_national\_id\_card

- id card number
- identity card number
- kimlik karti
- national identification number
- personal id number
- ταυτοτητασ
