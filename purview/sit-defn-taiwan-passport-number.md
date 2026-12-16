---
source: https://learn.microsoft.com/purview/sit-defn-taiwan-passport-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "C90cYpZijQe0joAzsgtiLRFzDZ4="
last_modified: Wed, 09 Dec 2026 10:25:11 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-taiwan-passport-number
sha256: b2b1830bc9a6a1098840e5927eae8a11cd9456018a0fd0121c70a1ea000d6d24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Taiwan passport number entity definition

## Format

- biometric passport number: nine digits
- non-biometric passport number: nine digits

## Pattern

biometric passport number:

- the character "3"
- eight digits

non-biometric passport number:

- nine digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_taiwan_passport` finds content that matches the pattern.
- A keyword from `Keyword_taiwan_passport` is found.

```xml
<!-- Taiwan Passport Number -->
<Entity id="e7251cb4-4c2c-41df-963e-924eb3dae04a" recommendedConfidence="75" patternsProximity="300">
  <Pattern confidenceLevel="75">
     <IdMatch idRef="Regex_taiwan_passport"/>
     <Match idRef="Keyword_taiwan_passport"/>
  </Pattern>
</Entity>
```

## Keywords

### Keyword\_taiwan\_passport

- ROC passport number
- Passport number
- Passport no
- Passport Num
- Passport #
- 护照
- 中華民國護照
- Zhōnghuá Mínguó hùzhào
