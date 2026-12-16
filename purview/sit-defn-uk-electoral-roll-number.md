---
source: https://learn.microsoft.com/purview/sit-defn-uk-electoral-roll-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "w210UqcKzoEQTO0+MS5BdV+eJHg="
last_modified: Wed, 09 Dec 2026 12:15:15 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-uk-electoral-roll-number
sha256: 120fba94d563306ff442cacbfb3803fa41d1cc0b47a81950ac31892a5a188ea5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# U.K. electoral roll number entity definition

## Format

two letters followed by 1-4 digits

## Pattern

two letters (not case-sensitive) followed by 1-4 numbers

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `Regex_uk_electoral` finds content that matches the pattern.
- A keyword from `Keyword_uk_electoral` is found.

```xml
<!-- U.K. Electoral Number -->
<Entity id="a3eea206-dc0c-4f06-9e22-aa1be3059963" patternsProximity="300" recommendedConfidence="75">
    <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_uk_electoral" />
        <Any minMatches="1">
          <Match idRef="Keyword_uk_electoral" />
        </Any>
    </Pattern>
</Entity>
```

## Keywords

### Keyword\_uk\_electoral

- council nomination
- nomination form
- electoral register
- electoral roll
