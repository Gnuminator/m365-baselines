---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-pta
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "KxSZoDzfqS1eBZtbABVA5UDmAYg="
last_modified: Tue, 08 Dec 2026 09:46:08 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta
sha256: 9bc0c00bedc0f89a5ff0c62ec2718b70985ef088b4d110e3833481c72efe0e4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: Pass-through Authentication - Microsoft Entra ID

## What is Microsoft Entra pass-through authentication?

Microsoft Entra pass-through authentication allows your users to sign in to both on-premises and cloud-based applications using the same passwords. This feature provides your users a better experience - one less password to remember, and reduces IT helpdesk costs because your users are less likely to forget how to sign in. When users sign in using Microsoft Entra ID, this feature validates users' passwords directly against your on-premises Active Directory.

This feature is an alternative to [Microsoft Entra password hash synchronization](how-to-connect-password-hash-synchronization), which provides the same benefit of cloud authentication to organizations. However, certain organizations wanting to enforce their on-premises Active Directory security and password policies, can choose to use Pass-through Authentication instead. Review [this guide](choose-ad-authn) for a comparison of the various Microsoft Entra sign-in methods and how to choose the right sign-in method for your organization.

![Microsoft Entra pass-through authentication](media/how-to-connect-pta/pta1.png)

You can combine Pass-through Authentication with the [Seamless single sign-on](how-to-connect-sso) feature. If you have Windows 10 or later machines, use [Microsoft Entra hybrid join (AADJ)](../../devices/how-to-hybrid-join). This way, when your users are accessing applications on their corporate machines inside your corporate network, they don't need to type in their passwords to sign in.

## Key benefits of using Microsoft Entra pass-through authentication

- *Great user experience*
    - Users use the same passwords to sign into both on-premises and cloud-based applications.
    - Users spend less time talking to the IT helpdesk resolving password-related issues.
    - Users can complete [self-service password management](../../authentication/concept-sspr-howitworks) tasks in the cloud.
- *Easy to deploy & administer*
    - No need for complex on-premises deployments or network configuration.
    - Needs just a lightweight agent to be installed on-premises.
    - No management overhead. The agent automatically receives improvements and bug fixes.
- *Secure*
    - On-premises passwords are never stored in the cloud in any form.
    - Protects your user accounts by working seamlessly with [Microsoft Entra Conditional Access policies](../../conditional-access/overview), including Multi-Factor Authentication (MFA), [blocking legacy authentication](../../conditional-access/concept-conditional-access-conditions) and by [filtering out brute force password attacks](../../authentication/howto-password-smart-lockout).
    - The agent only makes outbound connections from within your network. Therefore, there is no requirement to install the agent in a perimeter network, also known as a DMZ.
    - The communication between an agent and Microsoft Entra ID is secured using certificate-based authentication. These certificates are automatically renewed every few months by Microsoft Entra ID.
- *Highly available*
    - Additional agents can be installed on multiple on-premises servers to provide high availability of sign-in requests.

## Feature highlights

- Supports user sign-in into all web browser-based applications and into Microsoft Office client applications that use [modern authentication](https://aka.ms/modernauthga).
- Sign-in usernames can be either the on-premises default username (`userPrincipalName`) or another attribute configured in Microsoft Entra Connect (known as `Alternate ID`).
- The feature works seamlessly with [Conditional Access](../../conditional-access/overview) features such as Multi-Factor Authentication (MFA) to help secure your users.
- Integrated with cloud-based [self-service password management](../../authentication/concept-sspr-howitworks), including password writeback to on-premises Active Directory and password protection by banning commonly used passwords.
- Multi-forest environments are supported if there are forest trusts between your AD forests and if name suffix routing is correctly configured.
- It is a free feature, and you don't need any paid editions of Microsoft Entra ID to use it.
- It can be enabled via [Microsoft Entra Connect](../whatis-hybrid-identity).
- It uses a lightweight on-premises agent that listens for and responds to password validation requests.
- Installing multiple agents provides high availability of sign-in requests.
- It [protects](../../authentication/howto-password-smart-lockout) your on-premises accounts against brute force password attacks in the cloud.

## Privacy considerations

When a pass-through sign-in attempt from Tenant A (for example, Contoso) to Tenant B (for example, Fabrikam) fails, Microsoft Entra ID publishes the sign-in log to both tenants. For failed attempts, Microsoft Entra ID doesn't expose personally identifiable information (PII) to Tenant B, because the user in Tenant A never consented to share their identity with Tenant B. In these cases, attributes like the user principal name (UPN) are replaced with unresolved GUIDs.

If the sign-in succeeds and the user enters Tenant B as a guest with resource access, they become a B2B guest user. Microsoft Entra ID then surfaces their identity information to Tenant B.
