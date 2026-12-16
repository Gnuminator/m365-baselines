---
source: https://learn.microsoft.com/purview/sit-defn-uk-national-health-service-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bS7/exbgtrXn1oXNqdNT2GdykMw="
last_modified: Wed, 09 Dec 2026 12:27:45 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-uk-national-health-service-number
sha256: d04a5b4e70f7feca04ff68d2f2f7ed4a2b83561d432b6dec63988fac772ec27b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# U.K. national health service number entity definition

## Format

Ten digits separated by optional spaces

## Pattern

Ten digits:

- three digits
- a space (optional)
- three digits
- a space (optional)
- four digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_uk_nhs_number` finds content that matches the pattern.
- One of the following cases is true:
    - A keyword from `Keyword_uk_nhs_number` is found.
    - A keyword from `Keyword_uk_nhs_number1` is found.
    - A keyword from `Keyword_uk_nhs_number_dob` is found.
- The checksum passes.

```xml
<!-- U.K. NHS Number -->
<Entity id="3192014e-2a16-44e9-aa69-4b20375c9a78" patternsProximity="300" recommendedConfidence="85">
    <Pattern confidenceLevel="85">
        <IdMatch idRef="Func_uk_nhs_number" />
        <Any minMatches="1">
          <Match idRef="Keyword_uk_nhs_number" />
          <Match idRef="Keyword_uk_nhs_number1" />
          <Match idRef="Keyword_uk_nhs_number_dob" />
        </Any>
    </Pattern>
</Entity>
```

## Keywords

### Keyword\_uk\_nhs\_number

- national health service
- nhs
- health services authority
- health authority

### Keyword\_uk\_nhs\_number1

- patient id
- patient identification
- patient no
- patient number

### Keyword\_uk\_nhs\_number\_dob

- GP
- DOB
- D.O.B
- Date of Birth
- Birth Date
