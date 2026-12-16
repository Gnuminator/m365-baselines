---
source: https://learn.microsoft.com/purview/sit-defn-hungary-value-added-tax-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "zlegNytpk3+9jJhBhWlIiDfr8y8="
last_modified: Wed, 09 Dec 2026 12:23:48 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-hungary-value-added-tax-number
sha256: 0d3ad2485b68957101bf580cbe8f165c08fde62a885594a8c720f06715afcb6e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hungarian Value Added Tax Number entity definition

## Format

10 character alphanumeric pattern

## Pattern

10 character alphanumeric pattern:

- two letters - HU or hu
- optional space
- eight digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_hungarian_value_added_tax_number` finds content that matches the pattern.
- A keyword from `Keywords_hungarian_value_added_tax_number` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_hungarian_value_added_tax_number` finds content that matches the pattern.

```xml
      <!-- Hungarian Value Added Tax Number -->
      <Entity id="976349a0-683b-477a-90f8-ff0a220d5592" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_hungarian_value_added_tax_number" />
          <Match idRef="Keywords_hungarian_value_added_tax_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_hungarian_value_added_tax_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_Hungary\_value\_added\_tax\_number

- vat
- value added tax number
- vat#
- vatno#
- hungarianvatno#
- tax no.
- value added tax áfa
- közösségi adószám
- általános forgalmi adó szám
- hozzáadottérték adó
- áfa szám
