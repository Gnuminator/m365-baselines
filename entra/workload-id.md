---
source: https://learn.microsoft.com/entra/workload-id
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dKHc3CtB63uRUqIu4a6n2E9dinE="
last_modified: Sat, 05 Dec 2026 10:05:10 GMT
learn_updated_at: 2026-03-02T23:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/workload-id/
sha256: 7f7687e48572cefb8271d1dd9762e51b4c343541e0cab9e391b935b8e6441bd5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Workload ID documentation

Microsoft Entra Workload ID helps you manage and secure identities for digital workloads, such as apps and services.

## About workload identities

### Overview

- [What are workload identities?](workload-identities-overview)
- [Frequently asked questions about license plans](workload-identities-faqs)

## Check app health status and mitigate risk

### How-To Guide

- [Remove unused applications](../identity/monitoring-health/recommendation-remove-unused-apps?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)
- [Remove unused credentials from apps](../identity/monitoring-health/recommendation-remove-unused-credential-from-apps?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)
- [Renew expiring application credentials](../identity/monitoring-health/recommendation-renew-expiring-application-credential?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Connect workloads without managing secrets

### Overview

- [What is workload identity federation?](workload-identity-federation)

### video

- [Learn why you would use workload identity federation](https://learn-video.azurefd.net/vod/player?id=4b15d772-e6de-4347-b8f6-d943c200667a)

### How-To Guide

- [Configure an app to trust an external identity provider](workload-identity-federation-create-trust)
- [Configure a managed identity to trust an external identity provider](workload-identity-federation-create-trust-user-assigned-managed-identity)

## Enforce best practice for how apps use auth methods

### Overview

- [Application authentication methods API](/en-us/graph/api/resources/applicationauthenticationmethodpolicy?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Secure risky workload identities

### Overview

- [Secure workload identities](../id-protection/concept-workload-identity-risk?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Configuring applications to trust managed identities

### How-To Guide

- [Configure an application to trust a managed identity (preview)](workload-identity-federation-config-app-trust-managed-identity)

## Apply Conditional Access policies to service principals

### How-To Guide

- [Conditional Access for workload identities](../identity/conditional-access/workload-identity?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Enable real-time enforcement of Conditional Access location and risk policies

### How-To Guide

- [Continuous access evaluation for workload identities](../identity/conditional-access/concept-continuous-access-evaluation-workload?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Contain threats and reduce risk to workload identities

### How-To Guide

- [Microsoft Entra ID Protection](../id-protection/concept-workload-identity-risk?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)

## Review service principals and applications privileged directory roles

### How-To Guide

- [Access reviews for service principals](../id-governance/privileged-identity-management/pim-create-roles-and-resource-roles-review?toc=/azure/active-directory/workload-identities/toc.json&amp;bc=/azure/active-directory/workload-identities/breadcrumb/toc.json)
