---
source: https://learn.microsoft.com/purview/sit-defn-australia-business-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "j5BHtNBWzjBOEoOJFQtp4wow1tc="
last_modified: Wed, 09 Dec 2026 10:28:36 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-australia-business-number
sha256: 46f8bf324d6018183a00c0a481831a71a8bfaaa14851075ac18a25e0d84bb8c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australian Business Number entity definition

## Format

11 digits with optional delimiters

## Pattern

11 digits with optional delimiters:

- two digits
- an optional hyphen or space
- three digits
- an optional hyphen or space
- three digits
- an optional hyphen or space
- three digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_australian\_business\_number finds content that matches the pattern.
- A keyword from Keywords\_australian\_business\_number is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_australian\_business\_number finds content that matches the pattern.

```xml
      <!-- Australia Business Number -->
      <Entity id="76e83b3b-01ee-4530-aced-e667a6609f49" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_australian_business_number" />
          <Match idRef="Keywords_australian_business_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_australian_business_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_australia\_business\_number

- australia business no
- business number
- abn#
- businessid#
- business ID
- abn
- businessno#
