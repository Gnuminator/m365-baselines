---
source: https://learn.microsoft.com/entra/identity/users/signin-realm-discovery
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "v6NMkpHQffnVoBZ8XoFnR7R8aPM="
last_modified: Sat, 05 Dec 2026 09:59:09 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/signin-realm-discovery
sha256: cdd76dc03352d03745837a62d9f6e3f054f48e11bacb4f8593c5a55374f30d44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Username lookup during sign-in - Microsoft Entra ID

## Overview

The sign-in behavior in Microsoft Entra ID, part of Microsoft Entra, is changing to make room for new authentication methods and improve usability. During sign-in, Microsoft Entra ID determines where a user needs to authenticate. Microsoft Entra ID makes intelligent decisions by reading organization and user settings for the username entered on the sign-in page. This is a step towards a password-free future that enables other credentials like FIDO 2.0.

## Home realm discovery behavior

Traditionally, home realm discovery depended on either the domain provided at sign-in or a Home Realm Discovery policy for legacy applications. For instance, if a Microsoft Entra user entered their username incorrectly but included their organization's domain name, such as "contoso.com," they would still be directed to their organization's credential collection screen. This method didn't allow for customized experiences on an individual user level.

To enhance usability and support a broader range of credentials, Microsoft Entra ID uses a different process. Microsoft Entra ID's username lookup behavior during sign-in intelligently assesses organization-level and user-level settings based on the entered username. If the username is found within the specified domain, the user is directed accordingly; otherwise, the user is redirected to provide their credentials.

Another benefit of this work is improved error messaging. Here are some examples of the improved error messaging when signing in to an application that supports Microsoft Entra users only.

- The username is mistyped or the username hasn't yet been synced to Microsoft Entra ID:

    ![Screenshot of the username is mistyped or not found.](media/signin-realm-discovery/typo-username.png)
- The domain name is mistyped:

    ![Screenshot of the domain name is mistyped or not found.](media/signin-realm-discovery/typo-domain.png)
- User tries to sign in with a known consumer domain:

    ![Screenshot of sign-in with a known consumer domain.](media/signin-realm-discovery/consumer-domain.png)
- The password is mistyped but the username is accurate:

    ![Screenshot of password is mistyped with good username.](media/signin-realm-discovery/incorrect-password.png)

Important

This feature might have an impact on federated domains relying on the old domain-level Home Realm Discovery to force federation. Federated domain support for this new behavior isn't currently available. In the meantime, some organizations have trained their employees to sign in with a username that doesn’t exist in Microsoft Entra ID but contains the proper domain name, because the domain names routes users currently to their organization's domain endpoint. The new sign-in behavior doesn't allow this. The user is notified to correct the user name, and they aren't allowed to sign in with a username that doesn't exist in Microsoft Entra ID. If you or your organization have practices that depend on the old behavior, it's important for organization administrators to update employee sign-in and authentication documentation and to train employees to use their Microsoft Entra username to sign in.

If you have concerns with the new behavior, leave your remarks in the **Feedback** section of this article.
