---
source: https://learn.microsoft.com/purview/sit-defn-france-national-id-card
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "r+HFvxCsSNExAgJjIzOQEUJ5Cmc="
last_modified: Wed, 09 Dec 2026 10:38:20 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-france-national-id-card
sha256: e266f9c2e1cd8f5036a3fa8a30deb9f2d1243e03658f027410922a23b4ebce86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# France national ID card (CNI) entity definition

## Format

Twelve digits

or

Twelve letters and digits

or

Nine letters and digits

## Pattern

Twelve digits

or

Combination of twelve digits and letters

or

Combination of nine digits and letters

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_france_cni` finds content that matches the pattern.
- A keyword from `Keywords_france_eu_national_id_card` is found.

```xml
    <!-- France CNI -->
    <Entity id="f741ac74-1bc0-4665-b69b-f0c7f927c0c4" patternsProximity="300" recommendedConfidence="65">
      <Pattern confidenceLevel="65">
        <IdMatch idRef="Regex_france_cni" />
        <Match idRef="Keywords_france_eu_national_id_card" />
      </Pattern>
    </Entity>
```

## Keywords

### Keywords\_france\_eu\_national\_id\_card

- card number
- carte nationale d'identité
- carte nationale d'idenite no
- cni#
- cni
- compte bancaire
- national identification number
- national identity
- nationalidno#
- numéro d'assurance maladie
- numéro de carte vitale
