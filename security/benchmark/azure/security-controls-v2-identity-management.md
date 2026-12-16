---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v2-identity-management
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4TdjqzQDGtqNImCX9oGI30yPw5w="
last_modified: Sat, 05 Dec 2026 08:21:39 GMT
learn_updated_at: 2026-03-30T16:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v2-identity-management
sha256: 6874f941aef2853300aa5f5f24eefc4fe4078eba6a8799f72f10ee764b688a27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark V2 - Identity Management

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Identity Management covers controls to establish a secure identity and access controls using Azure Active Directory. This includes the use of single sign-on, strong authentications, managed identities (and service principals) for applications, conditional access, and account anomalies monitoring.

To see the applicable built-in Azure Policy, see [Details of the Azure Security Benchmark Regulatory Compliance built-in initiative: Identity Management](/en-us/azure/governance/policy/samples/azure-security-benchmark#identity-management)

## IM-1: Standardize Azure Active Directory as the central identity and authentication system

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-1 | 16.1, 16.2, 16.4, 16.5 | IA-2, IA-8, AC-2, AC-3 |

Azure Active Directory (Azure AD) is Azure's default identity and access management service. You should standardize on Azure AD to govern your organization's identity and access management in:

- Microsoft cloud resources, such as the Azure portal, Azure Storage, Azure Virtual Machines (Linux and Windows), Azure Key Vault, PaaS, and SaaS applications.
- Your organization's resources, such as applications on Azure or your corporate network resources.

Securing Azure AD should be a high priority in your organization's cloud security practice. Azure AD provides an identity secure score to help you assess your identity security posture relative to Microsoft's best practice recommendations. Use the score to gauge how closely your configuration matches best practice recommendations, and to make improvements in your security posture.

Note: Azure AD supports external identity providers, which allow users without a Microsoft account to sign in to their applications and resources with their external identity.

- [Tenancy in Azure AD](/en-us/azure/active-directory/develop/single-and-multi-tenant-apps)
- [How to create and configure an Azure AD instance](/en-us/azure/active-directory/fundamentals/active-directory-access-create-new-tenant)
- [Define Azure AD tenants](https://azure.microsoft.com/resources/securing-azure-environments-with-azure-active-directory/)
- [Use external identity providers for an application](/en-us/azure/active-directory/external-identities/identity-providers)
- [What is the identity secure score in Azure AD](/en-us/azure/active-directory/fundamentals/identity-secure-score)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)

## IM-2: Manage application identities securely and automatically

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-2 | N/A | AC-2, AC-3, IA-2, IA-4, IA-9 |

For non-human accounts such as services or automation, use Azure managed identities, instead of creating a more powerful human account to access resources or execute code. Azure managed identities can authenticate to Azure services and resources that support Azure AD authentication. Authentication is enabled through pre-defined access grant rules, avoiding hard-coded credentials in source code or configuration files.

For services that do not support managed identities, use Azure AD to create a service principal with restricted permissions at the resource level instead. It is recommended to configure service principals with certificate credentials and fall back to client secrets. In both cases, Azure Key Vault can be used in conjunction with Azure managed identities, so that the runtime environment (such as an Azure function) can retrieve the credential from the key vault.

- [Azure managed identities](/en-us/azure/active-directory/managed-identities-azure-resources/overview)
- [Services that support managed identities for Azure resources](/en-us/azure/active-directory/managed-identities-azure-resources/services-support-managed-identities)
- [Azure service principal](/en-us/powershell/azure/create-azure-service-principal-azureps)
- [Create a service principal with certificates](/en-us/azure/active-directory/develop/howto-authenticate-service-principal-powershell)

Use Azure Key Vault for security principal registration: authentication#authorize-a-security-principal-to-access-key-vault

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## IM-3: Use Azure AD single sign-on (SSO) for application access

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-3 | 4.4 | IA-2, IA-4 |

Azure AD provides identity and access management to Azure resources, cloud applications, and on-premises applications. Identity and access management applies to enterprise identities such as employees, as well as external identities such as partners, vendors, and suppliers.

Use Azure AD single sign-on (SSO) to manage and secure access to your organization's data and resources on-premises and in the cloud. Connect all your users, applications, and devices to Azure AD for seamless, secure access, and greater visibility and control.

- [Understand application SSO with Azure AD](/en-us/azure/active-directory/manage-apps/what-is-single-sign-on)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## IM-4: Use strong authentication controls for all Azure Active Directory based access

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-4 | 4.2, 4.4 4.5, 11.5, 12.11, 16.3 | AC-2, AC-3, IA-2, IA-4 |

Azure AD supports strong authentication controls through multi-factor authentication (MFA) and strong passwordless methods.

- Multi-factor authentication: Enable Azure AD MFA and follow the recommendations in Azure Security Center's "Enable MFA" security control. MFA can be enforced on all users, select users, or at the per-user level based on sign-in conditions and risk factors.
- Passwordless authentication: Three passwordless authentication options are available: Windows Hello for Business, Microsoft Authenticator app, and on-premises authentication methods such as smart cards.

For administrator and privileged users, ensure the highest level of the strong authentication method is used, followed by rolling out the appropriate strong authentication policy to other users.

If legacy password-based authentication is still used for Azure AD authentication, please be aware that cloud-only accounts (user accounts created directly in Azure) have a default baseline password policy. And hybrid accounts (user accounts that come from on-premises Active Directory) follow the on-premises password policies. When using password-based authentication, Azure AD provides a password protection capability that prevents users from setting passwords that are easy to guess. Microsoft provides a global list of banned passwords that is updated based on telemetry, and customers can augment the list based on their needs (such as branding, cultural references, etc.). This password protection can be used for cloud-only and hybrid accounts.

Note: Authentication based on password credentials alone is susceptible to popular attack methods. For higher security, use strong authentication such as MFA and a strong password policy. For third-party applications and marketplace services that may have default passwords, you should change them during initial service setup.

- [How to enable MFA in Azure](/en-us/azure/active-directory/authentication/howto-mfa-getstarted)
- [Introduction to passwordless authentication options for Azure Active Directory](/en-us/azure/active-directory/authentication/concept-authentication-passwordless)
- [Azure AD default password policy](/en-us/azure/active-directory/authentication/concept-sspr-policy#password-policies-that-only-apply-to-cloud-user-accounts)
- [Eliminate bad passwords using Azure AD Password Protection](/en-us/azure/active-directory/authentication/concept-password-ban-bad)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## IM-5: Monitor and alert on account anomalies

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-5 | 4.8, 4.9, 16.12, 16.13 | AC-2, AC-3, AC-7, AU-6 |

Azure AD provides the following data sources:

- Sign-ins – The sign-ins report provides information about the usage of managed applications and user sign-in activities.
- Audit logs - Provides traceability through logs for all changes made through various features in Azure AD. Examples of logged changes audit logs include adding or removing users, apps, groups, roles, and policies.
- Risky sign-ins - A risky sign-in is an indicator for a sign-in attempt that might have been performed by someone who is not the legitimate owner of a user account.
- Users flagged for risk - A risky user is an indicator for a user account that might have been compromised.

These data sources can be integrated with Azure Monitor, Azure Sentinel or third-party SIEM systems.

Azure Security Center can also alert on certain suspicious activities such as an excessive number of failed authentication attempts, and deprecated accounts in the subscription.

Microsoft Defender for Identity is a security solution that can use on-premises Active Directory signals to identify, detect, and investigate advanced threats, compromised identities, and malicious insider actions.

- [Audit activity reports in Azure AD](/en-us/azure/active-directory/reports-monitoring/concept-audit-logs)
- [How to view Azure AD risky sign-ins](/en-us/azure/active-directory/identity-protection/overview-identity-protection)
- [How to identify Azure AD users flagged for risky activity](/en-us/azure/active-directory/identity-protection/overview-identity-protection)
- [How to monitor users' identity and access activity in Azure Security Center](/en-us/azure/security-center/security-center-identity-access)
- [Alerts in Azure Security Center and Azure Defender plans](/en-us/azure/security-center/alerts-reference)
- [How to integrate Azure activity logs into Azure Monitor](/en-us/azure/active-directory/reports-monitoring/howto-integrate-activity-logs-with-log-analytics)
- [Connect data from Azure AD Identity Protection](/en-us/azure/sentinel/connect-azure-ad-identity-protection)
- [Microsoft Defender for Identity](/en-us/azure-advanced-threat-protection/what-is-atp)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)

## IM-6: Restrict Azure resource access based on conditions

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-6 | N/A | AC-2, AC-3 |

Use Azure AD conditional access for more granular access control based on user-defined conditions, such as requiring user logins from certain IP ranges to use MFA. A granular authentication session management can also be used through Azure AD conditional access policy for different use cases.

- [Azure Conditional Access overview](/en-us/azure/active-directory/conditional-access/overview)
- [Common Conditional Access policies](/en-us/azure/active-directory/conditional-access/concept-conditional-access-policy-common)
- [Configure authentication session management with Conditional Access](/en-us/azure/active-directory/conditional-access/howto-conditional-access-session-lifetime)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)

## IM-7: Eliminate unintended credential exposure

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-7 | 18.1, 18.7 | IA-5 |

Implement Azure DevOps Credential Scanner to identify credentials within the code. Credential Scanner also encourages moving discovered credentials to more secure locations such as Azure Key Vault.

For GitHub, you can use the native secret scanning feature to identify credentials or other form of secrets within the code.

- [How to setup Credential Scanner](https://azure.microsoft.com/blog/managing-azure-secrets-on-github-repositories/)
- [GitHub secret scanning](https://docs.github.com/github/administering-a-repository/about-secret-scanning)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)

## IM-8: Secure user access to legacy applications

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| IM-8 | 14.6 | AC-2, AC-3, SC-11 |

Ensure you have modern access controls and session monitoring for legacy applications and the data they store and process. While VPNs are commonly used to access legacy applications, they often have only basic access control and limited session monitoring.

Azure AD Application Proxy enables you to publish legacy on-premises applications to remote users with single sign-on (SSO) while explicitly validating the trustworthiness of both remote users and devices with Azure AD Conditional Access.

Alternatively, Microsoft Defender for Cloud Apps is a cloud access security broker (CASB) service that can provide controls for monitoring a user's application sessions and blocking actions (for both legacy on-premises applications and cloud software as a service (SaaS) applications).

- [Azure AD Application Proxy](/en-us/entra/identity/app-proxy/#what-is-application-proxy)
- [Microsoft Defender for Cloud Apps best practices](/en-us/cloud-app-security/best-practices)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application security and DevSecOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
