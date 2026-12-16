---
source: https://learn.microsoft.com/purview/sit-defn-http-authorization-header
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5HJ27eVeS550jaAJaPCCUp0rUP4="
last_modified: Wed, 09 Dec 2026 12:20:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-http-authorization-header
sha256: 020ec29162c31cb057ec6fa1424ec0b2a791f1d7a0fe5b49e530c7ec11dbc4c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Http authorization header entity definition

This SIT is also included in the [All credentials](sit-defn-all-creds) bundled SIT.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a credential scanning SIT in an endpoint DLP policy. This requirement is specific to the combination of credential scanning SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

An authorization header used in HTTP request.

## Pattern

Various authentication header formats for example:

`authorization: basic ********` `authorization: bearer ********` `authorization: digest ********` `authorization: negotiate ********`

## Credential example

`Authorization: Basic ABCDEFGHIJKLMNOPQRS0123456789;`

## Checksum

No

SITs that have checksums use a unique calculation to check if the information is valid. This means when the **Checksum** value is **Yes**, the service can make a positive detection based on the sensitive data alone. When the **Checksum** value is **No** additional (secondary) elements must also be detected for the service to make a positive detection.

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

This SIT is designed to match the security information that's used in the header of an [HTTP request for authentication and authorization.](/en-us/dotnet/api/system.net.http.headers.httprequestheaders.authorization?view=netframework-4.8&amp;preserve-view=true)

It uses several primary resources:

- Patterns of Http authorization header.
- Patterns of CredentialName, CredentialFeatures, ResourceType.
- Patterns of mockup values, redactions, and placeholders.

The patterns are designed to match actual credentials with reasonable confidence. The patterns don't match credentials formatted as examples. Mockup values, redacted values, and placeholders, like credential type or usage descriptions, in the position where an actual secret value should present won't be matched.

## Keywords

### Keyword\_HttpAuthorizationHeader:

- authorization
