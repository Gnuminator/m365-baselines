---
source: https://learn.microsoft.com/purview/sit-defn-new-zealand-bank-account-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tdzjmP+FhypTLI1zQqCodY6poWU="
last_modified: Wed, 09 Dec 2026 03:10:00 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-new-zealand-bank-account-number
sha256: dab64187b85c875ec1879ca558e2a4fac810106370818f95222517b67737ec28
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# New Zealand bank account number entity definition

## Format

14-digit to 16-digit pattern with optional delimiter

## Pattern

14-digit to 16-digit pattern with optional delimiter:

- two digits
- an optional hyphen or space
- three to four digits
- an optional hyphen or space
- seven digits
- an optional hyphen or space
- two to three digits
- an options hyphen or space

## Checksum

Yes

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_new_zealand_bank_account_number` finds content that matches the pattern.
- A keyword from `Keywords_new_zealand_bank_account_number` is found.

A DLP policy has medium confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The function `Func_new_zealand_bank_account_number` finds content that matches the pattern.

```xml
      <!-- New Zealand Bank Account Number -->
      <Entity id="1a97fc2b-dd2f-48f1-bc4e-2ddf25813956" patternsProximity="300" recommendedConfidence="85">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Func_new_zealand_bank_account_number" />
          <Match idRef="Keywords_new_zFealand_bank_account_number" />
        </Pattern>
        <Pattern confidenceLevel="75">
          <IdMatch idRef="Func_new_zealand_bank_account_number" />
        </Pattern>
      </Entity>
```

## Keywords

### Keyword\_new\_zealand\_bank\_account\_number

- account number
- bank account
- bank\_acct\_id
- bank\_acct\_branch
- bank\_acct\_nbr
