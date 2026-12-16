---
source: https://learn.microsoft.com/purview/sit-defn-israel-national-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5g7h5MCEtN14sCgsebQ4NL1+D+4="
last_modified: Wed, 09 Dec 2026 10:34:39 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-israel-national-identification-number
sha256: 638d0c640cd3f828e2bf899a84a735d63b67ff3b5e7aa2932062f2f354103689
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Israel National ID entity definition

## Format

nine digits

## Pattern

nine consecutive digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_israeli_national_id_number` finds content that matches the pattern.
- A keyword from `Keyword_Israel_National_ID` is found.
- The checksum passes.

```xml
<!-- Israel National ID Number -->
<Entity id="e05881f5-1db1-418c-89aa-a3ac5c5277ee" patternsProximity="300" recommendedConfidence="75">
    <Pattern confidenceLevel="75">
        <IdMatch idRef="Func_israeli_national_id_number" />
        <Any minMatches="1">
          <Match idRef="Keyword_Israel_National_ID" />
        </Any>
    </Pattern>
</Entity>
```

## Keywords

### Keyword\_Israel\_National\_ID

- תעודת זהות
- .ת.ז
- מספר זיהוי
- מספר זהות
- זהותישר אלית
- מספר הזהות
- هوية إسرائ يلية
- رقم الهوية
- بطاقة تعريف
- idnumber#
- id number
- identity no
- identitynumber#
- identity number
- israeliidentitynumber
- personal id
- unique id
