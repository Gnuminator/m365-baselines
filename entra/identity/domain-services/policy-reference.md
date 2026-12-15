---
source: https://learn.microsoft.com/entra/identity/domain-services/policy-reference
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oPkXiPoYZIt1/FDxg5awTux+GVE="
last_modified: Mon, 14 Dec 2026 08:50:03 GMT
learn_updated_at: 2026-02-19T06:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/domain-services/policy-reference
sha256: be0dbf31d2a6144f41e00eca997edf3429985601d1aee056faa802fc5aa7c276
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Built-in policy definitions for Microsoft Entra Domain Services - Microsoft Entra ID

This page is an index of [Azure Policy](/en-us/azure/governance/policy/overview) built-in policy definitions for Microsoft Entra Domain Services. For additional Azure Policy built-ins for other services, see [Azure Policy built-in definitions](/en-us/azure/governance/policy/samples/built-in-policies).

The name of each built-in policy definition links to the policy definition in the Microsoft Entra admin center. Use the link in the **Version** column to view the source on the [Azure Policy GitHub repo](https://github.com/Azure/azure-policy).

## Microsoft Entra Domain Services

| Name (Azure portal) | Description | Effect(s) | Version (GitHub) |
| --- | --- | --- | --- |
| [Microsoft Entra Domain Services managed domains should use TLS 1.2 only mode](https://portal.azure.com/#blade/Microsoft_Azure_Policy/PolicyDetailBlade/definitionId/%2Fproviders%2FMicrosoft.Authorization%2FpolicyDefinitions%2F3aa87b5a-7813-4b57-8a43-42dd9df5aaa7) | Use TLS 1.2 only mode for your managed domains. By default, Microsoft Entra Domain Services enables the use of ciphers such as NTLM v1 and TLS v1. These ciphers may be required for some legacy applications, but are considered weak and can be disabled if you don't need them. When TLS 1.2 only mode is enabled, any client making a request that is not using TLS 1.2 will fail. Learn more at [Harden a Microsoft Entra Domain Services managed domain](secure-your-domain). | Audit, Deny, Disabled | [1.1.0](https://github.com/Azure/azure-policy/blob/master/built-in-policies/policyDefinitions/Azure%20Active%20Directory/AADDomainServices_TLS_Audit.json) |
| [Microsoft Entra ID should use private link to access Azure services](/en-us/training/modules/design-implement-private-access-to-azure-services/). | Azure Private Link lets you connect your virtual networks to Azure services without a public IP address at the source or destination. The Private Link platform handles the connectivity between the consumer and services over the Azure backbone network. By mapping private endpoints to Microsoft Entra ID, you can reduce data leakage risks. Learn more at: https://aka.ms/privateLinkforAzureADDocs. It should be only used from isolated VNETs to Azure services, with no access to the Internet or other services (M365). | AuditIfNotExists, Disabled | [1.0.0](https://github.com/Azure/azure-policy/blob/master/built-in-policies/policyDefinitions/Azure%20Active%20Directory/PrivateLinkForAzureAD_PrivateLink_AINE.json) |
| [Configure Private Link for Microsoft Entra ID with private endpoints](https://ms.portal.azure.com/#view/Microsoft_Azure_Network/PrivateLinkCenterBlade/%7E/overview.Authorization%2FpolicyDefinitions%2Fb923afcf-4c3a-4ed6-8386-1ff64b68de47) | Private endpoints connect your virtual networks to Azure services without a public IP address at the source or destination. By mapping private endpoints to Microsoft Entra ID, you can reduce data leakage risks. Learn more at: https://aka.ms/privateLinkforAzureADDocs. It should be only used from isolated VNETs to Azure services, with no access to the Internet or other services (M365). | DeployIfNotExists, Disabled | [1.0.0](https://github.com/Azure/azure-policy/blob/master/built-in-policies/policyDefinitions/Azure%20Active%20Directory/PrivateLinkForAzureAD_PrivateEndpoint_DINE.json) |
