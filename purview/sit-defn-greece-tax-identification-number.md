---
source: https://learn.microsoft.com/purview/sit-defn-greece-tax-identification-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VcDsDnG/j9Hv6qMMqwxWgYQmvG8="
last_modified: Wed, 09 Dec 2026 10:26:27 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-greece-tax-identification-number
sha256: 39839e6a4b6f82d4b4f06f789c4a581b5acab5d695082ee8837045a46535d2c2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Greek Tax Identification Number entity definition

## Format

Nine digits without spaces and delimiters

## Pattern

Nine digits

## Checksum

Not applicable

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A data loss prevention (DLP) policy has medium confidence that it detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_greece_eu_tax_file_number` finds content that matches the pattern.
- A keyword from `Keywords_greece_eu_tax_file_number` is found.

```xml
      <!-- Greek Tax Identification Number -->
      <Entity id="15a54a5a-53d4-4080-ad43-a2a4fe1d3bf7" patternsProximity="300" recommendedConfidence="75">
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Regex_greece_eu_tax_file_number" />
          <Match idRef="Keywords_greece_eu_tax_file_number" />
        </Pattern>
      </Entity>
```

## Keywords

The following keywords are used for detection. These include the Greek tax file number (AFM) and related terms.

### Keywords\_greece\_eu\_tax\_file\_number

- `afm#`
- `afm`
- `aφμ|aφμ αριθμός`
- `aφμ`
- `tax id`
- `tax identification no`
- `tax identification number`
- `tax no#`
- `tax no`
- `tax number`
- `tax registration number`
- `tax registry no`
- `tax registry number`
- `taxid#`
- `taxidno#`
- `taxidnumber#`
- `taxno#`
- `taxnumber#`
- `taxnumber`
- `taxregistryno#`
- `tin id`
- `tin no`
- `tin#`
- `αριθμός φορολογικού μητρώου`
- `τον αριθμό φορολογικού μητρώου`
- `φορολογικού μητρώου νο`
