---
source: https://learn.microsoft.com/purview/sit-defn-portugal-citizen-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "E94fSbrlWc8IQfuse1l9Inyj1/g="
last_modified: Wed, 09 Dec 2026 10:28:55 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-portugal-citizen-card-number
sha256: acdc1710e3a62c847da017d7e28b423e8f5a4e4a8b77c6e55645de4034095816
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Portugal citizen card number entity definition

## Format

Twelve alphanumeric characters

## Pattern

Twelve alphanumeric characters:

- Eight digits
- An optional space or dash "-"
- One digit
- An optional space
- Two characters
- One check digit

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_portugal_citizen_card` finds content that matches the pattern.
- A keyword from `Keyword_portugal_citizen_card` is found.

```xml
<!-- Portugal Citizen Card Number -->
<Entity id="91a7ece2-add4-4986-9a15-c84544d81ecd" recommendedConfidence="85" patternsProximity="300">
  <Pattern confidenceLevel="85">
     <IdMatch idRef="Regex_portugal_citizen_card"/>
     <Match idRef="Keyword_portugal_citizen_card"/>
  </Pattern>
</Entity>
```

## Keywords

### Keyword\_portugal\_citizen\_card

- bilhete de identidade
- cartão de cidadão
- citizen card
- document number
- documento de identificação
- id number
- identification no
- identification number
- identity card no
- identity card number
- national id card
- nic
- número bi de portugal
- número de identificação civil
- número de identificação fiscal
- número do documento
- portugal bi number
