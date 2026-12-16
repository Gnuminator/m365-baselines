---
source: https://learn.microsoft.com/purview/sit-defn-france-health-insurance-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1cXjKBoayrM6gseWLFyxFaTWS3w="
last_modified: Wed, 09 Dec 2026 10:33:30 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-france-health-insurance-number
sha256: ca80c77db6d177e376574bf15576c7d557979cb2378c81be287ca88c2fd6765d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# France health insurance number entity definition

## Format

21-digit number

## Pattern

21-digit number:

- 10 digits
- an optional space
- 10 digits
- an optional space
- a digit

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- the regex `Regex_France_Health_Insurance_Number` finds content that matches the pattern.
- a keyword from `Keyword_France_Health_Insurance_Number` is found.

```xml
      <!-- France Health Insurance Number -->
      <Entity id="9bc2069e-76df-4ff9-ac02-2f519469e236" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_France_Health_Insurance_Number"/>
          <Match idRef="Keyword_France_Health_Insurance_Number"/>
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_France\_health\_insurance\_number

- insurance card
- carte vitale
- carte d'assuré social
