---
source: https://learn.microsoft.com/purview/sit-defn-poland-regon-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "102+zEt4BOcIKPd+X/AMbvCAOaE="
last_modified: Wed, 09 Dec 2026 10:34:40 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-poland-regon-number
sha256: 36781d63e939c9b2f2667c03460fb8b0d27b326a4fc95e05e97c65669263f4f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Poland REGON number entity definition

## Format

9-digit or 14-digit number

## Pattern

nine digit or 14-digit number:

- nine digits or
- nine digits
- hyphen
- five digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_polish_regon_number` finds content that matches the pattern.
- A keyword from `Keywords_polish_regon_number` is found.

A DLP policy has low confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_polish_regon_number` finds content that matches the pattern.

```xml
      <!-- Polish REGON Number  -->
      <Entity id="fc87b421-f437-4f8b-b739-29a735ead0d9" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_polish_regon_number" />
          <Match idRef="Keywords_polish_regon_number" />
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Func_polish_regon_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keywords\_poland\_regon\_number

- regon id
- statistical number
- statistical id
- statistical no
- regon number
- regonid#
- regonno#
- company id
- companyid#
- companyidno#
- numer statystyczny
- numeru regon
- numerstatystyczny#
- numeruregon#
