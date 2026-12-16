---
source: https://learn.microsoft.com/purview/sit-defn-argentina-national-identity-numbers
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ScL15Ck35anC/t4HVjrGpNVIvyY="
last_modified: Wed, 09 Dec 2026 10:24:57 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-argentina-national-identity-numbers
sha256: 2e6d08fcd351fe907cac591f16e627b321dac09991ad5c3f70cb5b94fadea7c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Argentina national identity (DNI) number entity definition

## Format

Eight digits with or without periods

## Pattern

Eight digits:

- two digits
- an optional period
- three digits
- an optional period
- three digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_argentina\_national\_id finds content that matches the pattern.
- A keyword from Keyword\_argentina\_national\_id is found.

```xml
<!-- Argentina National Identity (DNI) Number -->
<Entity id="eefbb00e-8282-433c-8620-8f1da3bffdb2" recommendedConfidence="75" patternsProximity="300">
   <Pattern confidenceLevel="75">
      <IdMatch idRef="Regex_argentina_national_id"/>
      <Match idRef="Keyword_argentina_national_id"/>
  </Pattern>
</Entity>
```

## Keywords

### Keyword\_argentina\_national\_id

- Argentina National Identity number
- cedula
- cédula
- dni
- documento nacional de identidad
- documento número
- documento numero
- registro nacional de las personas
- rnp
