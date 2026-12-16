---
source: https://learn.microsoft.com/purview/sit-defn-indonesia-identity-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "DCFCVtEwLax8kq4yNXC2McsXXzM="
last_modified: Wed, 09 Dec 2026 10:23:11 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-indonesia-identity-card-number
sha256: 847ecdb3a90c3ab2f3f71cca2dca18d5359252afdae9d30ab3fee589b259dfac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Indonesia identity card (KTP) number entity definition

## Format

Sixteen digits

## Pattern

Sixteen digits:

- Two-digit province code
- Four digits
- Six digits in the format DDMMYY, which are the date of birth
- Four digits

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_indonesia_id_card` finds content that matches the pattern.
- A keyword from `Keyword_indonesia_id_card` is found.

```xml
<!-- Indonesia Identity Card (KTP) Number -->
<Entity id="da68fdb0-f383-4981-8c86-82689d3b7d55" recommendedConfidence="85" patternsProximity="300">
  <Pattern confidenceLevel="85">
     <IdMatch idRef="Regex_indonesia_id_card"/>
     <Match idRef="Keyword_indonesia_id_card"/>
</Entity>
```

## Keywords

### Keyword\_indonesia\_id\_card

- KTP
- Kartu Tanda Penduduk
- Nomor Induk Kependudukan
