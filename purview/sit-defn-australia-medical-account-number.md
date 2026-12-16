---
source: https://learn.microsoft.com/purview/sit-defn-australia-medical-account-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cP3mfMdPgW0jNdOXRtYGoBtmqUk="
last_modified: Wed, 09 Dec 2026 11:58:22 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-australia-medical-account-number
sha256: 0f0686c5dd0d8e83ec0386d47aed45b0b76f84d960c9d4724b9f2f356200e4bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australia medical account number entity definition

## Format

10-11 digits

## Pattern

10-11 digits:

- First digit is in the range 2-6
- Ninth digit is a check digit
- Tenth digit is the issue digit
- 11th digit (optional) is the individual number

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_australian\_medical\_account\_number finds content that matches the pattern.
- A keyword from Keyword\_Australia\_Medical\_Account\_Number is found.
- The checksum passes.

```xml
  <!-- Australia Medical Account Number -->
<Entity id="104a99a0-3d3b-4542-a40d-ab0b9e1efe63" recommendedConfidence="85" patternsProximity="300">
    <Pattern confidenceLevel="85">
     <IdMatch idRef="Func_australian_medical_account_number"/>
     <Match idRef="Keyword_Australia_Medical_Account_Number"/>
    </Pattern>
</Entity>
```

## Keywords

### Keyword\_Australia\_Medical\_Account\_Number

- bank account details
- medicare payments
- mortgage account
- bank payments
- information branch
- credit card loan
- department of human services
- local service
- medicare
