---
source: https://learn.microsoft.com/purview/sit-defn-italy-value-added-tax-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yQvVrUlJOlfebh/amUXQiHCayBk="
last_modified: Wed, 09 Dec 2026 10:37:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-italy-value-added-tax-number
sha256: f6d8e7c05f48650d9361a9bd21ff8455e604a538cb8a51bd06d160504103a8b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Italy value added tax number entity definition

## Format

13 character alphanumeric pattern with optional delimiters

## Pattern

13 character alphanumeric pattern with optional delimiters:

- I or i
- T or t
- optional space, dot, hyphen, or comma
- 11 digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_italy_value_added_tax_number` finds content that matches the pattern.
- A keyword from `Keywords_italy_value_added_tax_number` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_italy_value_added_tax_number` finds content that matches the pattern.

```xml
      <!-- Italy Value Added Tax -->
      <Entity id="26a8cc07-2283-4a2a-ab1d-4ab643c4c67f" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_italy_value_added_tax_number" />
          <Match idRef="Keywords_italy_value_added_tax_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_italy_value_added_tax_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_italy\_value\_added\_tax\_number

- vat number
- vat no
- vat#
- iva
- iva#
