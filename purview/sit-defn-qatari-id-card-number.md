---
source: https://learn.microsoft.com/purview/sit-defn-qatari-id-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1WDq/eQ3Uw2uEzvlZ5OiEWF/kCE="
last_modified: Wed, 09 Dec 2026 01:20:02 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-qatari-id-card-number
sha256: be9dc2416302fff92cb4f7f82d15ccd5bf70a39cf91ec5c0379337210cca6edb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Qatari ID Card Number entity definition

## Format

11 digits

## Pattern

11 digits:

- a digit, either 2 or 3
- two digits representing the last two numbers of year of birth
- three digits representing ISO country code
- five digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A data loss prevention (DLP) policy has high confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_qatari\_id\_card finds content that matches the pattern.
- A keyword from Keyword\_qatari\_id\_card is found.

A DLP policy has medium confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_qatari\_id\_card finds content that matches the pattern.

```xml
     <!-- Qatari ID Card Number-->
        <Entity id="52b1b60e-a4be-4b5a-a67b-6f9bbb7811da" patternsProximity="300" recommendedConfidence="85" relaxProximity="true">
          <Pattern confidenceLevel="85">
            <IdMatch idRef="Regex_qatari_id_card" />
            <Match idRef="Keyword_qatari_id_card" />
          </Pattern>
          <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_qatari_id_card" />
          </Pattern>
        </Entity>
```

## Keywords

### Keyword\_qatari\_id\_card

- GP
- DOB
- D.O.B
- Date of Birth
- Birth Date
- date of issue
- date of expiry
