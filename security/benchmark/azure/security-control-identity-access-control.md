---
source: https://learn.microsoft.com/security/benchmark/azure/security-control-identity-access-control
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wWhsrYfYDvqalSbxBgQkpvaibdg="
last_modified: Fri, 04 Dec 2026 05:12:24 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-control-identity-access-control
sha256: e80b332eea91c18b0c0707e7eb05f6b683663b022df745044bbf6779b56caba8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Control - Identity and Access Control

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Identity and access management recommendations focus on addressing issues related to identity-based access control, locking down administrative access, alerting on identity-related events, abnormal account behavior, and role-based access control.

## 3.1: Maintain an inventory of administrative accounts

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.1 | 4.1 | Customer |

Azure AD has built-in roles that must be explicitly assigned and are queryable. Use the Azure AD PowerShell module to perform ad hoc queries to discover accounts that are members of administrative groups.

- [How to get a directory role in Azure AD with PowerShell](/en-us/powershell/module/azuread/get-azureaddirectoryrole)
- [How to get members of a directory role in Azure AD with PowerShell](/en-us/powershell/module/azuread/get-azureaddirectoryrolemember)

## 3.2: Change default passwords where applicable

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.2 | 4.2 | Customer |

Azure AD does not have the concept of default passwords. Other Azure resources requiring a password forces a password to be created with complexity requirements and a minimum password length, which differs depending on the service. You are responsible for third-party applications and marketplace services that may use default passwords.

## 3.3: Use dedicated administrative accounts

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.3 | 4.3 | Customer |

Create standard operating procedures around the use of dedicated administrative accounts. Use the recommendations in Azure Security Center's "Manage access and permissions" security control to monitor the number of administrative accounts.

You can also enable a Just-In-Time / Just-Enough-Access by using Azure AD Privileged Identity Management Privileged Roles for Microsoft Services, and Azure Resource Manager.

- [Learn more about Privileged Identity Management](/en-us/azure/active-directory/privileged-identity-management)

## 3.4: Use single sign-on (SSO) with Azure Active Directory

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.4 | 4.4 | Customer |

Wherever possible, use Azure Active Directory SSO instead than configuring individual stand-alone credentials per-service. Use the recommendations in Azure Security Center's "Manage access and permissions" security control.

- [Understand SSO with Azure AD](/en-us/azure/active-directory/manage-apps/what-is-single-sign-on)

## 3.5: Use multi-factor authentication for all Azure Active Directory based access

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.5 | 4.5, 11.5, 12.11, 16.3 | Customer |

Enable Azure AD MFA and follow Azure Security Center Identity and Access Management recommendations.

- [How to enable MFA in Azure](/en-us/azure/active-directory/authentication/howto-mfa-getstarted)
- [How to monitor identity and access within Azure Security Center](/en-us/azure/security-center/security-center-identity-access)

## 3.6: Use dedicated machines (Privileged Access Workstations) for all administrative tasks

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.6 | 4.6, 11.6, 12.12 | Customer |

Use PAWs (privileged access workstations) with MFA configured to log into and configure Azure resources.

- [Learn about Privileged Access Workstations](/en-us/security/privileged-access-workstations/overview)
- [How to enable MFA in Azure](/en-us/azure/active-directory/authentication/howto-mfa-getstarted)

## 3.7: Log and alert on suspicious activities from administrative accounts

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.7 | 4.8, 4.9 | Customer |

Use Azure Active Directory security reports for generation of logs and alerts when suspicious or unsafe activity occurs in the environment. Use Azure Security Center to monitor identity and access activity.

- [How to identify Azure AD users flagged for risky activity](/en-us/azure/active-directory/identity-protection/overview-identity-protection)
- [How to monitor users' identity and access activity in Azure Security Center](/en-us/azure/security-center/security-center-identity-access)

## 3.8: Manage Azure resources from only approved locations

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.8 | 11.7 | Customer |

Use Conditional Access Named Locations to allow access from only specific logical groupings of IP address ranges or countries/regions.

- [How to configure Named Locations in Azure](/en-us/azure/active-directory/reports-monitoring/quickstart-configure-named-locations)

## 3.9: Use Azure Active Directory

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.9 | 16.1, 16.2, 16.4, 16.5, 16.6 | Customer |

Use Azure Active Directory as the central authentication and authorization system. Azure AD protects data by using strong encryption for data at rest and in transit. Azure AD also salts, hashes, and securely stores user credentials.

- [How to create and configure an Azure AD instance](/en-us/azure/active-directory/fundamentals/active-directory-access-create-new-tenant)

## 3.10: Regularly review and reconcile user access

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.10 | 16.9, 16.10 | Customer |

Azure AD provides logs to help discover stale accounts. In addition, use Azure Identity Access Reviews to efficiently manage group memberships, access to enterprise applications, and role assignments. User access can be reviewed on a regular basis to make sure only the right Users have continued access.

- [Understand Azure AD reporting](/en-us/azure/active-directory/reports-monitoring)
- [How to use Azure Identity Access Reviews](/en-us/azure/active-directory/governance/access-reviews-overview)

## 3.11: Monitor attempts to access deactivated credentials

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.11 | 16.12 | Customer |

You have access to Azure AD Sign-in Activity, Audit and Risk Event log sources, which allow you to integrate with any SIEM/Monitoring tool.

You can streamline this process by creating Diagnostic Settings for Azure Active Directory user accounts and sending the audit logs and sign-in logs to a Log Analytics Workspace. You can configure desired Alerts within Log Analytics Workspace.

- [How to integrate Azure Activity Logs into Azure Monitor](/en-us/azure/active-directory/reports-monitoring/howto-integrate-activity-logs-with-log-analytics)

## 3.12: Alert on account login behavior deviation

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.12 | 16.13 | Customer |

Use Azure AD Risk and Identity Protection features to configure automated responses to detected suspicious actions related to user identities. You can also ingest data into Azure Sentinel for further investigation.

- [How to view Azure AD risky sign-ins](/en-us/azure/active-directory/identity-protection/overview-identity-protection)
- [How to configure and enable Identity Protection risk policies](/en-us/azure/active-directory/identity-protection/howto-identity-protection-configure-risk-policies)
- [How to onboard Azure Sentinel](/en-us/azure/sentinel/quickstart-onboard)

## 3.13: Provide Microsoft with access to relevant customer data during support scenarios

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 3.13 | 16 | Customer |

In support scenarios where Microsoft needs to access customer data, Customer Lockbox provides an interface for you to review, and approve or reject customer data access requests.

- [Understand Customer Lockbox](/en-us/azure/security/fundamentals/customer-lockbox-overview)
