---
source: https://learn.microsoft.com/purview/sit-defn-azure-bot-framework-secret-key
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hOO1+fC0/jTZMQSQF60dUF5+pwQ="
last_modified: Wed, 09 Dec 2026 12:27:54 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-azure-bot-framework-secret-key
sha256: cb1169691a9ddf83a14ec35fbab223e8d98fb6a8203c96787b2f2c080f82753a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Bot Framework secret key entity definition

This SIT is also included in the [All credentials](sit-defn-all-creds) bundled SIT.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a credential scanning SIT in an endpoint DLP policy. This requirement is specific to the combination of credential scanning SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

A combination of 55 characters consisting of letters, digits, and special characters.

or

A combination of 63 characters consisting of letters, digits, and special characters.

## Pattern

A combination of 55 characters:

- a-z (not case-sensitive)
- 0-9
- underlines (\_)
- or dots (.)

for the 63 characters

A combination of 11 characters:

- a-z (not case-sensitive)
- 0-9
- dashes (-)
- or underlines (\_)
- a dot

A combination of three characters:

- a-z (not case-sensitive)
- 0-9
- dashes (-)
- or underlines (\_)
- a dot

A combination of three characters:

- a-z (not case-sensitive)
- 0-9
- dashes (-)
- or underlines (\_)
- a dot

A combination of 43 characters

- a-z (not case-sensitive)
- 0-9
- dashes (-)
- or underlines (\_)

format example:

`Gg7Hh~8Ii9.-Jj0Kk1Ll2Mm3Nn4Oo5_Pp6Qq7Rr8`

## Credential example

`host: webchat.botframework.com/?s=Gg7Hh~8Ii9.-Jj0Kk1Ll2Mm3Nn4Oo5_Pp6Qq7Rr`

## Checksum

No

SITs that have checksums use a unique calculation to check if the information is valid. This means when the **Checksum** value is **Yes**, the service can make a positive detection based on the sensitive data alone. When the **Checksum** value is **No** additional (secondary) elements must also be detected for the service to make a positive detection.

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

This SIT is designed to match the security information that's used to connect to [WebChat channels from Azure Bot services.](/en-us/azure/bot-service/bot-service-channel-connect-webchat?view=azure-bot-service-4.0)

It uses several primary resources:

- Patterns of Base64 URL encoded 328-bits symmetric key.
- Patterns of Base64 URL encoded 360-bits symmetric key.
- Patterns of CredentialName, CredentialFeatures, AccountIdentityName, AccountIdentityValue, ResourceType, ResourceName.
- Patterns of mockup values, redactions, and placeholders.
- A dictionary of vocabulary.

The patterns are designed to match actual credentials with reasonable confidence. The patterns don't match credentials formatted as examples. Mockup values, redacted values, and placeholders, like credential type or usage descriptions, in the position where an actual secret value should present won't be matched.

## Keywords

### Keyword\_SymmetricKey328Url:

- botframework
- key

### Keyword\_SymmetricKey360Url:

- botframework
- key
