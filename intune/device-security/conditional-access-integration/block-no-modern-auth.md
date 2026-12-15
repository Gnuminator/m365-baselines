---
source: https://learn.microsoft.com/intune/device-security/conditional-access-integration/block-no-modern-auth
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "4em/74WTixJOL5a2BgUhFflpP9k="
last_modified: Fri, 04 Dec 2026 21:45:29 GMT
learn_updated_at: 2026-10-07T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/block-no-modern-auth
sha256: 0c5e8ea6d940bd1c7bae91a3fd2e03a184c650dc39d455129ee0ca87177bd833
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Block Apps with No Modern Authentication on Intune - Microsoft Intune

App-based Conditional Access with app protection policies rely on applications using [modern authentication](https://support.office.com/article/Using-Office-365-modern-authentication-with-Office-clients-776c0036-66fd-41cb-8928-5495c0f9168a), which is an implementation of OAuth2. Most current Office mobile and desktop applications use modern authentication. However, there are third-party apps and older Office apps that use other authentication methods, like basic authentication and forms-based authentication.

## Block access to apps

To block access to apps that don't use modern authentication, use Intune app protection policies to implement Conditional Access. For more information, see [App-based Conditional Access with Intune](app-based-policies).

## Additional information

For more information about Microsoft Entra Conditional Access, see the following topics:

- [What is Conditional Access in Microsoft Entra ID?](/en-us/entra/identity/conditional-access/overview)
- [How app-based Conditional Access works](app-based-policies#how-app-based-conditional-access-works)
