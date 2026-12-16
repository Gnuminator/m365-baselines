---
source: https://learn.microsoft.com/microsoft-365/education/guide/3-standard/identity/standard-identity-1-entra-id-p1
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4OmRb6Z/CDs15yQZCL97h/NkBhc="
last_modified: Fri, 11 Dec 2026 12:30:45 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/3-standard/identity/standard-identity-1-entra-id-p1
sha256: 74e5ee4bacb9f3e220444495548da96913d4d5bc724c50303989c32e1a539eec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1 - Microsoft Entra ID Plan 1 - M365 Education

![](../../images/sections/standardsm.png)

This article provides an overview of Microsoft Entra ID Plan 1, a comprehensive identity and access management solution designed for educational institutions. It covers the key features, requirements, roles, and responsibilities associated with Microsoft Entra ID P1, and includes detailed comparisons with other Microsoft Entra ID plans.

## Requirements

- Microsoft A3 license
- Microsoft Entra ID Plan 1

## Roles and responsibilities

- IT Admin
- Identity Admin

## Microsoft Entra ID P1

Microsoft Entra ID P1 is a powerful identity and access management solution that offers significant benefits for educational institutions. It provides advanced security features such as conditional access, which helps protect sensitive data by ensuring that only authorized users can access specific resources based on predefined conditions. This is useful in education, where safeguarding student information and academic records is paramount. Additionally, Microsoft Entra ID P1 supports dynamic group management, allowing administrators to automate group memberships based on specific criteria, which simplifies user management and enhances operational efficiency. With features like multifactor authentication and role-based access control, educational institutions can ensure secure and streamlined access to their digital resources, fostering a safe and productive learning environment.

**Key features of Microsoft Entra ID P1 in education:**

- **Conditional Access:** Ensures that only authorized users can access specific resources based on predefined conditions.
- **Multi-factor authentication (MFA):** Adds an extra layer of security by requiring multiple forms of verification.
- **Dynamic group management:** Automates group memberships based on specific criteria, simplifying user management.
- **Role-based access control (RBAC):** Allows administrators to assign permissions based on user roles, enhancing security and efficiency.
- **Self-service password reset:** Enables users to reset their passwords without IT assistance, reducing administrative workload.
- **Application proxy:** Provides secure remote access to on-premises web applications.
- **Identity protection:** Detects and responds to identity-based threats, safeguarding sensitive information.
- **Single sign-on (SSO):** Allows users to access multiple applications with one set of credentials, improving user experience

## Microsoft Entra ID A3 features and products

| Feature | Description | Learn more Links |
| --- | --- | --- |
| **Report suspicious activity** | Configure settings that allow users to report fraudulent verification requests | [Configure Microsoft Entra multifactor authentication settings](/en-us/entra/identity/authentication/howto-mfa-mfasettings#report-suspicious-activity) |
| **MFA Reports** | Review MFA events and sign-ins | [Sign-in event details for Microsoft Entra multifactor authentication](/en-us/entra/identity/authentication/howto-mfa-reporting) |
| **MFA Caller ID and Phone Greetings** | Configure phone call mfa with Caller ID and customer greetings | [Configure Microsoft Entra multifactor authentication](/en-us/entra/identity/authentication/howto-mfa-mfasettings) |
| **Trusted IPs** | Configure CA with trusted locations and IP addresses | [Conditional Access: Network assignment](/en-us/entra/identity/conditional-access/concept-assignment-network) |
| **ADFS Extranet lockout** | Protect against brute force password-guessing attacks, while letting valid AD FS users continue to use their accounts | [Secure your organization's identities with Microsoft Entra ID](/en-us/entra/fundamentals/concept-secure-remote-workers) |
| **MFA for on prem apps** | Enable MFA for hybrid on-premises environments | [Microsoft Entra multifactor authentication versions and consumption plans - Microsoft Entra](/en-us/entra/identity/authentication/concept-mfa-licensing) |
| **Self Service Password Reset** | Empower users to reset and recover their own passwords | [Reset your work or school password using security info](https://support.microsoft.com/account-billing/reset-your-work-or-school-password-using-security-info-23dde81f-08bb-4776-ba72-e6b72b9dda9e) |
| **Banned Passwords for on prem AD** | Extend the banned password list to your on-premises directory | [Microsoft Entra Password Protection](/en-us/entra/identity/authentication/concept-password-ban-bad-on-premises) |
| **CA - MFA for some users** | Enable Multi-factor auth for some users in your organization | [Deployment considerations for Microsoft Entra multifactor authentication](/en-us/entra/identity/authentication/howto-mfa-getstarted) |
| **CA - Block Legacy Authentication** | Block legacy auth like POP, SMTP, IMAP, and MAPI w/o support for MFA | [Block legacy authentication with Conditional Access](/en-us/entra/identity/conditional-access/block-legacy-authentication) |

## Microsoft Entra ID license comparison

| Feature | Microsoft Entra ID Free | Microsoft Entra ID P1 | Microsoft Entra ID P2 |
| --- | --- | --- | --- |
| [**Conditional Access**](/en-us/entra/identity/conditional-access/overview) | No | **-Yes-** | Yes |
| [**Multi-Factor Authentication (MFA)**](/en-us/entra/identity/authentication/concept-mfa-howitworks) | Yes (basic) | **-Yes-** | Yes |
| [**Dynamic Group Management**](/en-us/entra/identity/users/groups-create-rule) | No | **-Yes-** | Yes |
| [**Role-Based Access Control (RBAC)**](/en-us/entra/identity/role-based-access-control/custom-overview) | Yes (basic) | **-Yes-** | Yes |
| [**Self-Service Password Reset**](/en-us/entra/identity/authentication/concept-sspr-howitworks) | Yes (cloud users only) | **-Yes-** | Yes |
| [**Application Proxy**](/en-us/entra/identity/app-proxy/overview-what-is-app-proxy) | No | **-Yes-** | Yes |
| Identity Protection | No | -No- | Yes (includes risk-based Conditional Access) |
| Privileged Identity Management (PIM) | No | -No- | Yes (helps manage and monitor privileged accounts) |
| Access Reviews | No | -No- | Yes |
| Entitlement Management | No | -No- | Yes |
| Identity Governance | No | -No- | Yes |
| [**Single Sign-On (SSO)**](/en-us/entra/identity/enterprise-apps/what-is-single-sign-on) | Yes (limited) | **-Yes-** | Yes |
