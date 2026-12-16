---
source: https://learn.microsoft.com/purview/sit-defn-philippines-passport-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4ztd4sA9OrDok0eUrf+spv+Ia28="
last_modified: Wed, 09 Dec 2026 10:37:05 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-philippines-passport-number
sha256: 9d74d6d91d857e09160aaad35f8273be7b0bc5543707131c3ec23b5ffd7414de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Philippines passport number entity definition

## Format

seven or eight or nine alphanumeric characters

## Pattern

Seven or eight or nine alphanumeric characters:

- one letter followed by six digits or
- two letters followed by six digits or
- two letters followed by seven digits or
- one letter followed by seven digits followed by one letter.

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_philippines\_passport\_number finds content that matches the pattern.
- A keyword from Keyword\_philippines\_passport\_number is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_philippines\_passport\_number finds content that matches the pattern.

```xml
     <!-- Philippines Passport Number -->
     <Entity id="6fa57f91-314a-4561-8248-7ab921957448" patternsProximity="300" recommendedConfidence="85" relaxProximity="true" filters="philippines_passport_filter">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Regex_philippines_passport_number" />
          <Match idRef="Keyword_philippines_passport_number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Regex_philippines_passport_number" />
        </Pattern>
     </Entity>
```

## Keywords

### Keyword\_philippines\_passport\_number

- passport
- passport no
- passport number
- passport#
- passportno
- passport no.
- passportno#
- passport book
- passportbook#
- pasaporte
- numero ng pasaporte
- libro ng pasaporte
