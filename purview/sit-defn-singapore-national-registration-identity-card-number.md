---
source: https://learn.microsoft.com/purview/sit-defn-singapore-national-registration-identity-card-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "11/Z2jIqQUATIrSDjwtQdfRdYxA="
last_modified: Wed, 09 Dec 2026 11:58:22 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-singapore-national-registration-identity-card-number
sha256: f7521b44b02765bb5472d20b8f4a7bbaaff5ae911d669bad4a486648e546c476
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Singapore national registration identity card (NRIC) number entity definition

## Format

Nine letters and digits

## Pattern

- Nine letters and digits:

    - the letter "F," "G," "M," "S," or "T" (not case-sensitive)
    - seven digits
    - an alphabetic check digit

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_singapore_nric` finds content that matches the pattern.
- A keyword from `Keyword_singapore_nric` is found.
- The checksum passes.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_singapore_nric` finds content that matches the pattern.
- The checksum passes.

```xml
      <!-- Singapore National Registration Identity Card (NRIC) Number -->

      <Entity id="cead390a-dd83-4856-9751-fb6dc98c34da" patternsProximity="300" recommendedConfidence="75" relaxProximity="true">
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Regex_singapore_nric" />
        </Pattern>
        <Version minEngineVersion="15.20.0191.000" maxEngineVersion="15.20.8124.999">
          <Pattern confidenceLevel="85">
            <IdMatch idRef="Regex_singapore_nric" />
            <Match idRef="Keyword_singapore_nric" />
          </Pattern>
          <Pattern confidenceLevel="75">
            <IdMatch idRef="Regex_singapore_nric" />
          </Pattern>
        </Version>
        <Version minEngineVersion="15.20.8125.000">
          <Pattern confidenceLevel="85">
            <IdMatch idRef="Func_singapore_nric" />
            <Match idRef="Keyword_singapore_nric" />
          </Pattern>
          <Pattern confidenceLevel="75">
            <IdMatch idRef="Func_singapore_nric" />
          </Pattern>
        </Version>
      </Entity>
```

## Keywords

### Keyword\_singapore\_nric

- National Registration Identity Card
- Identity Card Number
- NRIC
- IC
- Foreign Identification Number
- FIN
- 身份证
- 身份證
