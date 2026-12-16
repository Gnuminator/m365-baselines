---
source: https://learn.microsoft.com/purview/sit-defn-germany-identity-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "N8D1PMF+BPYjNJX6+CyP98VdHm8="
last_modified: Wed, 09 Dec 2026 10:21:15 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-germany-identity-card-number
sha256: 21cc422a102216be6a48dac93c4265cb4068cc7ff9cdc1b4e423564e401d36d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Germany identity card number entity definition

## Format

since 1 November 2010: Nine to 11 letters and digits

from 1 April 1987 until 31 October 2010: 10 digits

## Pattern

since 1 November 2010: 9 to 11 characters alphanumeric pattern

- one L, M, N, P, R, T, V, W, X, Y (case insensitive)
- eight digits or letters in C, F, G, H, J, K, L, M, N, P, R, T, V, W, X, Y and Z (case insensitive)
- optional check digit
- Optional d/D

from 1 April 1987 until 31 October 2010:

- 10 digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_german_id_card_with_check` finds content that matches the pattern (10 to 11 characters alphanumeric pattern (post 2010)).
- A keyword from `Keyword_germany_id_card` is found.
- The checksum passes.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_germany_id_card` finds content that matches the pattern (9 characters without check digit issued post-2010 or 10 digits pattern issued pre-2010).
- A keyword from `Keyword_germany_id_card` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_german_id_card_with_check` finds content that matches the pattern (10 to 11 characters alphanumeric pattern (post 2010)).
- The checksum passes.

```xml
      <!-- Germany Identity Card Number -->
      <Entity id="e577372f-c42e-47a0-9d85-bebed1c237d4" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
         <IdMatch idRef="Regex_germany_id_card" />
         <Match idRef="Keyword_germany_id_card" />
        </Pattern>
        <Version minEngineVersion="15.20.4545.000">
          <Pattern confidenceLevel="85">
           <IdMatch idRef="Func_german_id_card_with_check" />
            <Match idRef="Keyword_germany_id_card" />
          </Pattern>
          <Pattern confidenceLevel="65">
           <IdMatch idRef="Func_german_id_card_with_check" />
          </Pattern>
        </Version>
      </Entity>
```

## Keywords

### Keyword\_germany\_id\_card

- ausweis
- gpid
- identification
- identifikation
- identifizierungsnummer
- identity card
- identity number
- id-nummer
- personal id
- personalausweis
- persönliche id nummer
- persönliche identifikationsnummer
- persönliche-id-nummer
