---
source: https://learn.microsoft.com/purview/sit-defn-canada-social-insurance-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bAVEmn5VAYc4/BB+lhOBREnjHEk="
last_modified: Wed, 09 Dec 2026 12:19:29 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-canada-social-insurance-number
sha256: 36f89261a9a956d9edadb12623d350b61e62025428c64c05b7b374f48479cd46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Canada social insurance number entity definition

## Format

nine digits with optional hyphens or spaces

## Pattern

Formatted:

- three digits
- a hyphen or space
- three digits
- a hyphen or space
- three digits

Unformatted: nine digits

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_canadian\_sin finds content that matches the pattern.
- At least one of the following patterns:
    - A keyword from Keyword\_sin is found.
    - A keyword from Keyword\_sin\_collaborative is found.
- The checksum passes.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function Func\_unformatted\_canadian\_sin finds content that matches the pattern.
- A keyword from Keyword\_sin is found.
- The checksum passes.

```xml
    <!-- Canada Social Insurance Number -->
    <Entity id="a2f29c85-ecb8-4514-a610-364790c0773e" patternsProximity="300" recommendedConfidence="75">
      <Pattern confidenceLevel="85">
        <IdMatch idRef="Func_canadian_sin" />
        <Any minMatches="1">
          <Match idRef="Keyword_sin" />
          <Match idRef="Keyword_sin_collaborative" />
        </Any>
      </Pattern>
      <Pattern confidenceLevel="75">
        <IdMatch idRef="Func_unformatted_canadian_sin" />
        <Match idRef="Keyword_sin" />
      </Pattern>
    </Entity>
```

## Keywords

### Keyword\_sin

- sin
- social insurance
- numero d'assurance sociale
- sins
- ssn
- ssns
- social security
- numero d'assurance social
- national identification number
- national id
- sin#
- soc ins
- social ins
- NAS (case sensitive)
- numéro d’assurance social
- numéro d’assurance sociale
- assurance social
- carte d’assurance sociale

### Keyword\_sin\_collaborative

- driver's license
- drivers license
- driver's licence
- drivers licence
- DOB
- Birthdate
- Birthday
- Date of Birth
