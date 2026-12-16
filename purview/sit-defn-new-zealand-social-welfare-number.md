---
source: https://learn.microsoft.com/purview/sit-defn-new-zealand-social-welfare-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RF/CuZFIJWAh9AExY+XfAjurFQI="
last_modified: Wed, 09 Dec 2026 12:19:39 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-new-zealand-social-welfare-number
sha256: 950072334cb74d153e90260f40e37ae7928916bb5a34bfb70d0a77a028e10d46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# New Zealand social welfare number entity definition

## Format

nine digits

## Pattern

nine digits

- three digits
- an optional hyphen
- three digits
- an optional hyphen
- three digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_newzealand_social_welfare_number` finds content that matches the pattern.
- A keyword from `Keywords_newzealand_social_welfare_number` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_newzealand_social_welfare_number` finds content that matches the pattern.

```xml
      <!-- Newzealand Social Welfare Number -->
      <Entity id="20f3c48d-4ac1-4cd2-86bd-34ecc1826e9d" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_newzealand_social_welfare_number" />
          <Match idRef="Keywords_newzealand_social_welfare_number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Func_newzealand_social_welfare_number" />
        </Pattern>
      </Entity>
    </Version>
```

## Keywords

### Keyword\_new\_zealand\_social\_welfare\_number

- social welfare #
- social welfare#
- social welfare No.
- social welfare number
- swn#
