---
source: https://learn.microsoft.com/purview/sit-defn-azure-redis-cache-connection-string-password
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "9K6TKtpN1SWiGwK7uULQPA2FPWk="
last_modified: Wed, 09 Dec 2026 12:24:07 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-azure-redis-cache-connection-string-password
sha256: 4383c3d9896efec8b4aaabd13e9fb164d7d2650e08d8f60221d5b801846779d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Redis cache connection string password entity definition

This SIT is also included in the [All credentials](sit-defn-all-creds) bundled SIT.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a credential scanning SIT in an endpoint DLP policy. This requirement is specific to the combination of credential scanning SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

A combination of up to 20,000-characters consisting of letters, digits, and special characters.

or

A combination of 44-characters consisting of letters, digits, and special characters.

## Pattern

Any combination of up to 20,000 characters consisting of:

- a-z (not case-sensitive)
- 0-9
- forward slashes (/)
- or plus signs (+)
- Up to 2 equal signs (=)

format example:

`aB1cD2eF/3gH4iJ5kL6-mN7oP8qR=`

or

Any combination of 43 characters consisting of:

- a-z (not case-sensitive)
- 0-9
- forward slashes (/)
- or plus signs (+)
- ends with an equal sign (=)

format example:

`iJ5kL6mN7oP8qR9sT0+uV1wX2yZ==`

## Credential example

`HostName=account.redis.cache.windows.net;Password=\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

## Checksum

Yes

SITs that have checksums use a unique calculation to check if the information is valid. This means when the **Checksum** value is **Yes**, the service can make a positive detection based on the sensitive data alone. When the **Checksum** value is **No** additional (secondary) elements must also be detected for the service to make a positive detection.

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

This SIT is designed to match the security information that’s used to connect to [Azure Cache for Redis servers](/en-us/azure/azure-cache-for-redis/).

It uses several primary resources:

- Patterns of Base64 encoded string literal.
- Patterns of Base64 encoded 256-bits symmetric key.
- Patterns of CredentialName, CredentialFeatures, AccountIdentityName, AccountIdentityValue, ResourceType, ResourceName, ID.
- Patterns of mockup values, redactions, and placeholders.
- A dictionary of vocabulary.

The patterns are designed to match actual credentials with reasonable confidence. The patterns don't match credentials formatted as examples. Mockup values, redacted values, and placeholders, like credential type or usage descriptions, in the position where an actual secret value should present won't be matched.

## Keywords

### Keyword\_Base64EncodedStringLiteral:

- MII

### Keyword\_SymmetricKey256:

- SharedAccessKey
- AccountKey
