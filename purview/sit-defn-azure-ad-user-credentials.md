---
source: https://learn.microsoft.com/purview/sit-defn-azure-ad-user-credentials
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "UD9wOBEg3Ckc5wEgBs60w48wZo0="
last_modified: Wed, 09 Dec 2026 10:37:00 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-azure-ad-user-credentials
sha256: f513a74d777bb088ac357c523e6417afd52b21bb85f5aad1de76eb530736257f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra user credentials entity definition

This SIT is also included in the [All credentials](sit-defn-all-creds) bundled SIT.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a credential scanning SIT in an endpoint DLP policy. This requirement is specific to the combination of credential scanning SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

A paired username and password related to \*.onmicrosoft.com domain.

or

Plain-text password used in code snippets.

or

Plain-text password used in XML configuration.

## Pattern

Various username and password formats, for example:

`username=...password=********` `/user:.../pass:********` `SharePointOnlineAuthenticatedContext` `sign_in`

or

Various password formats in code snippets, for example:

`new X509Certificates2( ...` `ConvertTo-SecureString -String ********...` `password = "********"...` `"password" : "********"...` `UserPasswordCredential( ...`

or

Various password formats in XML, for example:

```xml
... <secret>********</secret> ...
... <password>********</password> ...
... <setting name="password" value="********" > ...
... <setting name="password">********</setting> ...
... <setting name="password"><value>********</value></setting> ...
```

## Credential example

`username=user@contoso.onmicrosoft.com;password=********`

## Checksum

No

SITs that have checksums use a unique calculation to check if the information is valid. This means when the **Checksum** value is **Yes**, the service can make a positive detection based on the sensitive data alone. When the **Checksum** value is **No** additional (secondary) elements must also be detected for the service to make a positive detection.

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

This SIT is designed to match the security information that's used as individual user passwords to authenticate against [Microsoft Entra ID](/en-us/azure/active-directory/fundamentals/active-directory-users-reset-password-azure-portal).

It uses several primary resources:

- Patterns of Plain-text username and password for Microsoft Entra tenants.
- Patterns of Password context in code.
- Patterns of Password context in XML.
- Patterns of CredentialName, CredentialFeatures, AccountIdentityName, AccountIdentityValue, ResourceType, ResourceName.
- Patterns of mockup values, redactions, and placeholders.
- A dictionary of vocabulary.

The patterns are designed to match actual credentials with reasonable confidence. The patterns don't match credentials formatted as examples. Mockup values, redacted values, and placeholders, like credential type or usage descriptions, in the position where an actual secret value should present won't be matched.

## Keywords

### Keyword\_AzureActiveDirectoryLoginCredentials:

- password
- pw
- userpass
- credentials
- cmdkey
- Authenti
- sign\_in

### Keyword\_PasswordContextInCode:

- key
- x509c
- credential
- password
- pw
- securestring

### Keyword\_PasswordContextInXml:

- userpass
- password
- pw
- connectionstring
- key
- credential
- token
- sas
- secret
