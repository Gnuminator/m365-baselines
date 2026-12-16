---
source: https://learn.microsoft.com/purview/sit-defn-azure-sas
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jrRDesUr4SmdsMRT/Bo7xwwlcOM="
last_modified: Wed, 09 Dec 2026 10:32:27 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-azure-sas
sha256: d589d4702c233d79f8a3b9324a510e0eaff12c4720504c7ada80b611cfa55ef1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure SAS entity definition

## Format

The string `sig` followed by the characters and strings outlined in the pattern below.

## Pattern

- the string `sig`
- zero to two whitespace characters
- an equal sign (=)
- zero to two whitespace characters
- any combination of between 43-53 characters that are lower- or uppercase letters, digits, or the percent sign (%)
- the string `%3d`
- any character that isn't a lower- or uppercase letter, digit, or percent sign (%)

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `CEP_Regex_AzureSAS` finds content that matches the pattern.

```xml
<!--Azure SAS-->
<Entity id="4d235014-e564-47f4-a6fb-6ebb4a826834" patternsProximity="300" recommendedConfidence="85">
  <Pattern confidenceLevel="85">
        <IdMatch idRef="CEP_Regex_AzureSAS" />
  </Pattern>
</Entity>
```
