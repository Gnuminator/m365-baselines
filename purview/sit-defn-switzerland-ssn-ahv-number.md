---
source: https://learn.microsoft.com/purview/sit-defn-switzerland-ssn-ahv-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7WAHfX/RQzLSC/RG5IKyVRzUq8c="
last_modified: Wed, 09 Dec 2026 12:22:27 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-switzerland-ssn-ahv-number
sha256: 6fda931feb972bb953d3185818e06961af25819b3ad2b194dee8ac8c68416702
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Swiss Social Security Number AHV entity definition

The Swiss Social Security Number AHV (Alters- und Hinterlassenenversicherung) is a unique personal identification number used in Switzerland.

## Format

13-digit number

## Pattern

13-digit number:

- three digits - 756
- an optional dot
- four digits
- an optional dot
- four digits
- an optional dot
- two digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A data loss prevention (DLP) policy has high confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_swiss_social_security_number_ahv` finds content that matches the pattern.
- A keyword from `Keywords_swiss_social_security_number_ahv` is found.

A DLP policy has medium confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_swiss_social_security_number_ahv` finds content that matches the pattern.

```xml
      <!-- Swiss SSN AHV Number -->
      <Entity id="277cfa4b-6eaa-4a1b-9492-099dec849971" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_swiss_social_security_number_ahv" />
          <Match idRef="Keywords_swiss_social_security_number_ahv" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_swiss_social_security_number_ahv" />
        </Pattern>
      </Entity>
```

## Keywords

The following keywords are used for detection. These include Social Security Number (SSN) and AHV variations in multiple languages.

### Keyword\_swiss\_ssn\_AHV\_number

- `ahv`
- `ssn`
- `pid`
- `insurance number`
- `personalidno#`
- `social security number`
- `personal id number`
- `personal identification no.`
- `insuranceno#`
- `uniqueidno#`
- `unique identification no.`
- `avs number`
- `personal identity no versicherungsnummer`
- `identifikationsnummer`
- `einzigartige identität nicht`
- `sozialversicherungsnummer`
- `identification personnelle id`
- `numéro de sécurité sociale`
