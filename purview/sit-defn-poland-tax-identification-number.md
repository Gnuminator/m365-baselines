---
source: https://learn.microsoft.com/purview/sit-defn-poland-tax-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PVfZ6iLZhU61AMbM/am0xydiUGQ="
last_modified: Wed, 09 Dec 2026 10:44:48 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-poland-tax-identification-number
sha256: bf5e4ee7f12fe11ca993b84d83c4c99d15b922caa76a8a378bf0e462aa4ca315
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Poland tax identification number entity definition

## Format

11 digits with no spaces or delimiters

## Pattern

11 digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_poland_eu_tax_file_number` finds content that matches the pattern.
- A keyword from `Keywords_poland_eu_tax_file_number` is found.

```xml
      <!-- Poland Tax Identification Number -->
      <Entity id="1ff28b4d-40f2-49e9-b677-9606a88e2bca" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_poland_eu_tax_file_number" />
          <Match idRef="Keywords_poland_eu_tax_file_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keywords\_poland\_eu\_tax\_file\_number

- nip#
- nip
- numer identyfikacji podatkowej
- numeridentyfikacjipodatkowej#
- tax id
- tax identification no
- tax identification number
- tax no#
- tax no
- tax number
- tax registration number
- taxid#
- taxidno#
- taxidnumber#
- taxno#
- taxnumber#
- taxnumber
- tin id
- tin no
- tin#
- vat id#
- vat id
- vat no
- vat number
- vatid#
- vatid
- vatno#
