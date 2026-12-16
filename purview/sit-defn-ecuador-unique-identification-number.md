---
source: https://learn.microsoft.com/purview/sit-defn-ecuador-unique-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1imSDVIPeOyLwIO3BUUzKOOIruk="
last_modified: Wed, 09 Dec 2026 12:24:11 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-ecuador-unique-identification-number
sha256: ce2cbc7488a33fa51d2d79ff23f9242855dad5ae5b10e98b762eb6670b3764fe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ecuador unique identification number entity definition

## Format

Ten digits

## Pattern

- two digits in the range of 01 to 30 or can be either 90 or 99
- followed by eight digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_Ecuador_Unique_Identification_Number` finds content that matches the pattern.
- A keyword from `Keyword_Ecuador_Unique_Identification_Number` is found.
- The checksum passes.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regex `Regex_Ecuador_Unique_Identification_Number` finds content that matches the pattern.
- The checksum passes.

```xml
    <!-- Ecuador Unique Identification Number -->
    <Entity id="bc99c8a0-95ea-410e-9b7c-05e51b02e469" patternsProximity="300" recommendedConfidence="85" relaxProximity="true">
      <Pattern confidenceLevel="85">
        <IdMatch idRef="Regex_Ecuador_Unique_Identification_Number" />
        <Match idRef="Keyword_Ecuador_Unique_Identification_Number" />
      </Pattern>
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_Ecuador_Unique_Identification_Number" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_Ecuador\_Unique\_Identification\_Number

- Identity card
- Id card
- idnumber#
- id number
- identity no
- identitynumber#
- identity number
- National insurance
- national identification number
- national id
- NI Number
- NI No.
- NI #
- NI#
- insurance#
- insurancenumber
- nationalinsurance#
- nationalinsurancenumber
- national insurance number
- Seguro
- número de seguro Nacional
- numero de seguro
- numero de identidad
- Identificación nacional
