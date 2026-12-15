---
source: https://learn.microsoft.com/entra/identity/enterprise-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fpMxxjgVgBgi/YfnyUzuV6qvrLk="
last_modified: Mon, 07 Dec 2026 09:53:25 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/
sha256: 28a00a8d015e6e5ca43957dd2581f39208ddcfb207a5ed1c90e4fc6ea17c8075
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application management documentation

Microsoft Entra ID is an Identity and Access Management (IAM) system. It provides a single place to store information about digital identities. You can configure your software applications to use Microsoft Entra ID as the place where user information is stored.

## Fundamentals

### Overview

- [What is application management?](what-is-application-management)

### Concept

- [What type of apps does Microsoft Entra support?](../../identity-platform/v2-app-types)
- [What is single sign-on?](what-is-single-sign-on)

## Develop an app

### Concept

- [Authentication and authorization concepts](../../identity-platform/authentication-vs-authorization)

### How-To Guide

- [Build an app using Microsoft identities or social accounts](../../identity-platform/v2-overview)

## Integrate an app with the tenant

### How-To Guide

- [Get started with app integration](plan-an-application-integration)
- [Add a preintegrated cloud application](add-application-portal)
- [Register your app](../../identity-platform/quickstart-register-app)
- [Migrate AD FS apps to Microsoft Entra ID](migrate-adfs-apps-stages)

## Configure an app

### How-To Guide

- [Configure app properties](add-application-portal-configure)
- [Assign users and groups](assign-user-or-group-access-portal)
- [Provision an app](../../id-governance/what-is-provisioning)
- [Configure My Apps](myapps-overview)

### Reference

- [Manage applications using Microsoft Graph API](/en-us/graph/api/resources/applications-api-overview?view=graph-rest-1.0)

## Secure an app

### How-To Guide

- [Set up Conditional Access](../conditional-access/concept-conditional-access-cloud-apps)
- [Set up multifactor authentication](../authentication/howto-mfa-getstarted)
- [Manage certificates](tutorial-manage-certificates-for-federated-single-sign-on)
- [Set up tenant restrictions](tenant-restrictions)
- [Configure token encryption](howto-saml-token-encryption)
- [Use Defender for Cloud Apps](cloud-app-security)
- [Act on overprivileged and suspicious app](manage-application-permissions)

## Manage app access

### Overview

- [Identity governance](../../id-governance/identity-governance-overview)
- [User and admin consent](user-admin-consent-overview)

### How-To Guide

- [Assign roles](../../identity-platform/howto-add-app-roles-in-apps)
- [Configure user consent](configure-user-consent)
- [Configure admin consent](configure-admin-consent-workflow)
- [Configure permissions classification](configure-permission-classifications)
- [Manage entitlement](../../id-governance/entitlement-management-scenarios)

## Maintain an app

### How-To Guide

- [View, search, sort, filter list of apps in a tenant](view-applications-portal)
- [Troubleshoot sign-in errors](../monitoring-health/howto-troubleshoot-sign-in-errors)
- [Disable user sign-in for an app](disable-user-sign-in-portal)
- [Remove user access to an app](methods-for-removing-user-access)
- [Delete an app](delete-application-portal)

## Monitor an app

### Concept

- [Sign in logs](../monitoring-health/concept-sign-ins)
- [Usage and insights report](../monitoring-health/concept-usage-insights-report)
- [Audit logs](../monitoring-health/concept-audit-logs)
- [Provisioning logs](../monitoring-health/concept-provisioning-logs)

### How-To Guide

- [Access activity logs](../monitoring-health/howto-access-activity-logs)
- [Download logs](../monitoring-health/howto-download-logs)
- [Set up access reviews](../../id-governance/deploy-access-reviews)
- [Assign owners](assign-app-owners)

## Remote access to on-premises apps

### Concept

- [Application proxy](/en-us/entra/identity/app-proxy)

### How-To Guide

- [Plan application proxy deployment](../app-proxy/conceptual-deployment-plan)
- [Set up connectors](../../global-secure-access/concept-connectors)
- [Configure single sign-on](../app-proxy/how-to-configure-sso)
- [Publish native client applications](../app-proxy/application-proxy-configure-native-client-application)
- [Publish claims-aware applications](../app-proxy/application-proxy-configure-for-claims-aware-applications)
