---
source: https://learn.microsoft.com/entra/identity-platform/supported-accounts-validation
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "mBjAzqMm9Bsinb8v3D2ZY0U/R+w="
last_modified: Sat, 05 Dec 2026 08:48:32 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/supported-accounts-validation
sha256: 699d0c9afd5ea2aed2b41350e75af8932aa8acd7f3ba8f47f09b66b24e30625e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Validation differences by supported account types - Microsoft identity platform

When registering an application with the Microsoft identity platform for developers, you're asked to select which account types your application supports. You can refer to the **Help me choose** link under **Supported account types** during the registration process. The value you select for this property has implications on other app object properties.

After the application has been registered, you can check or change the account type that the application supports at any time. Under the **Manage** pane of your application, search for **Manifest** and find the `signInAudience` value. The different account types, and the corresponding `signInAudience` are shown in the following table:

| Supported account types (Register an application) | `signInAudience` (Manifest) |
| --- | --- |
| Accounts in this organizational directory only (Single tenant) | `AzureADMyOrg` |
| Accounts in any organizational directory (Any Microsoft Entra directory - Multitenant) | `AzureADMultipleOrgs` |
| Accounts in any organizational directory (Any Microsoft Entra directory - Multitenant) and personal Microsoft accounts (such as Skype, Xbox) | `AzureADandPersonalMicrosoftAccount` |
| Personal Microsoft accounts only | `PersonalMicrosoftAccount` |

If you change this property you may need to change other properties first.

## Validation differences

See the following table for the validation differences of various properties for different supported account types.

| Property | `AzureADMyOrg` | `AzureADMultipleOrgs` | `AzureADandPersonalMicrosoftAccount` and `PersonalMicrosoftAccount` |
| --- | --- | --- | --- |
| Application ID URI (`identifierURIs`) | Must be unique in the tenant `urn://` schemes are supported  Wildcards aren't supported  Query strings and fragments are supported  Maximum length of 255 characters  No limit\* on number of identifierURIs | Must be globally unique `urn://` schemes are supported  Wildcards aren't supported  Query strings and fragments are supported  Maximum length of 255 characters  No limit\* on number of identifierURIs | Must be globally unique `urn://` schemes aren't supported  Wildcards, fragments, and query strings aren't supported  Maximum length of 120 characters  Maximum of 50 identifierURIs |
| National clouds | Supported | Supported | Not supported |
| Certificates (`keyCredentials`) | Symmetric signing key | Symmetric signing key | Encryption and asymmetric signing key |
| Client secrets (`passwordCredentials`) | No limit\* | No limit\* | Maximum of two client secrets |
| Redirect URIs (`replyURLs`) | See [Redirect URI/reply URL restrictions and limitations](reply-url) for more info. |  |  |
| API permissions (`requiredResourceAccess`) | No more than 50 total APIs (resource apps), with no more than 10 APIs from other tenants. No more than 400 permissions total across all APIs. | No more than 50 total APIs (resource apps), with no more than 10 APIs from other tenants. No more than 400 permissions total across all APIs. | No more than 50 total APIs (resource apps), with no more than 10 APIs from other tenants. No more than 200 permissions total across all APIs. Maximum of 30 permissions per resource (for example, Microsoft Graph). |
| Scopes defined by this API (`oauth2Permissions`) | Maximum scope name length of 120 characters  Default limit of 700 permission definitions, shared with app roles. See [App role limits](howto-add-app-roles-in-apps#app-role-limits). | Maximum scope name length of 120 characters  Default limit of 700 permission definitions, shared with app roles. See [App role limits](howto-add-app-roles-in-apps#app-role-limits). | Maximum scope name length of 40 characters  Maximum of 100 scopes defined, also subject to the shared [app role limit](howto-add-app-roles-in-apps#app-role-limits). |
| Authorized client applications (`preAuthorizedApplications`) | No set limit\* | No set limit\* | Total maximum of 500  Maximum of 100 client apps defined  Maximum of 30 scopes defined per client |
| appRoles | Supported  Default limit of 700 permission definitions, shared with exposed delegated permission scopes. See [App role limits](howto-add-app-roles-in-apps#app-role-limits). | Supported  Default limit of 700 permission definitions, shared with exposed delegated permission scopes. See [App role limits](howto-add-app-roles-in-apps#app-role-limits). | `PersonalMicrosoftAccount`: Not supported `AzureADandPersonalMicrosoftAccount`: Supported, subject to the shared [app role limit](howto-add-app-roles-in-apps#app-role-limits).  App roles are not supported for consumer (MSA) users of the application at runtime |
| Front-channel logout URL | `https://localhost` is allowed `http` scheme isn't allowed  Maximum length of 255 characters | `https://localhost` is allowed `http` scheme isn't allowed  Maximum length of 255 characters | `https://localhost` is allowed, `http://localhost` fails `http` scheme isn't allowed  Maximum length of 255 characters |
| Display name | Maximum length of 120 characters | Maximum length of 120 characters | Maximum length of 90 characters |

\* There's an aggregate limit of 1,200 entries across the collection properties in the application manifest. Individual collection limits also apply. See [Manifest limits](reference-microsoft-graph-app-manifest#manifest-limits).
