---
source: https://learn.microsoft.com/purview/sit-defn-india-voter-id-card
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Uf5Bh5qrBF/vi0N7esDr+gmfHk0="
last_modified: Wed, 09 Dec 2026 10:25:04 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-india-voter-id-card
sha256: 0ae9846275dbf4dd932384e009027725d7d8c7d8ff8b70462d0b5b75265dd6c8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# India Voter ID Card entity definition

## Format

10 character alphanumeric pattern

## Pattern

10 letters or digits:

- three letters
- seven digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_india_voter_id_card` finds content that matches the pattern.
- A keyword from `Keyword_india_voter_id_card` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_india_voter_id_card` finds content that matches the pattern.

```xml
      <!-- India Voter Id Card  -->
        <Entity id="646d643f-5228-4408-acc8-f2e81a6df897" patternsProximity="300" recommendedConfidence="75" relaxProximity="true">
           <Pattern confidenceLevel="75">
             <IdMatch idRef="Regex_india_voter_id_card" />
             <Match idRef="Keyword_india_voter_id_card" />
            </Pattern>
           <Pattern confidenceLevel="65">
              <IdMatch idRef="Regex_india_voter_id_card" />
            </Pattern>
        </Entity>
```

## Keywords

### Keyword\_india\_voter\_id\_card

- voter
- voterid
- votercard
- voteridcard
- electoral photo identity card
- EPIC
- ECI
- election commmision
