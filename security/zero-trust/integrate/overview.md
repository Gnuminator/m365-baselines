---
source: https://learn.microsoft.com/security/zero-trust/integrate/overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "pryoUREYIpxqdQCsNAlMk1nRS5k="
last_modified: Fri, 04 Dec 2026 08:56:20 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/integrate/overview
sha256: 7275106509f79a67e2266c09a4eafb3a10f1f8878948ce5452b7e177a0b3e6aa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate security solutions with Microsoft

This guidance is for independent software vendors (ISVs), software providers, and technology partners that build security solutions with Microsoft products and services.

Choose the integration scenario that matches your solution, and then use the linked product documentation for supported APIs, SDKs, prerequisites, and publishing requirements. Product-owned documentation is the source of record for each integration.

These integration paths can help customers apply Zero Trust principles, but they are organized around supported integration opportunities rather than the Security Adoption Framework technology taxonomy.

## Choose an integration scenario

| Integration scenario | Start here |
| --- | --- |
| **Identity and access** | Publish and provision applications with Microsoft Entra ID, or extend authentication for external users. See [Publish your app to the Microsoft Entra application gallery](/en-us/entra/identity/enterprise-apps/publish-app-gallery), [Develop a SCIM endpoint for user provisioning](/en-us/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups), and [Custom authentication extensions for Microsoft Entra External ID](/en-us/entra/external-id/customers/concept-custom-extensions). |
| **Endpoint security** | Extend endpoint detection, investigation, and response by using [Microsoft Defender for Endpoint partner opportunities and scenarios](/en-us/defender-endpoint/partner-integration) and the [Defender for Endpoint APIs](/en-us/defender-endpoint/api/apis-intro). |
| **Device management and compliance** | Integrate device, application, and compliance management by [working with Intune in Microsoft Graph](/en-us/graph/api/resources/intune-graph-overview) and [configuring Microsoft Graph API access for Intune](/en-us/intune/developer/configure-graph-api-access). |
| **Applications and SaaS security** | Integrate secure web gateways, firewalls, and other solutions with [Cloud Discovery](/en-us/defender-cloud-apps/set-up-cloud-discovery), or use the [Microsoft Defender for Cloud Apps REST API](/en-us/defender-cloud-apps/api-introduction). |
| **Data protection** | Build applications that classify, label, and protect information by using the [Microsoft Information Protection SDK](/en-us/information-protection/develop/overview). |
| **Cloud and infrastructure security** | Exchange security findings and integrate workflows by using [Microsoft Defender for Cloud partner integrations](/en-us/azure/defender-for-cloud/partner-integrations) and [continuous export](/en-us/azure/defender-for-cloud/continuous-export). |
| **Network security** | Use current Azure network extension points and review Microsoft 365 connectivity requirements. See [Azure Firewall Manager security partner providers](/en-us/azure/firewall-manager/trusted-security-partners), [Gateway Load Balancer](/en-us/azure/load-balancer/gateway-overview), and the [Microsoft 365 Network Provider Program](/en-us/microsoft-365/enterprise/microsoft-365-networking-partner-program) for the program's current status. |
| **Security operations** | Decide what to build, create the required integration content, and package and publish a solution by using the [Microsoft Sentinel solution build and publishing guide](/en-us/azure/sentinel/isv/sentinel-integration-guide). For cross-product security data, see [Microsoft Graph security API partner opportunities](/en-us/graph/security-partner-overview). |
| **Operational technology and IoT security** | Connect SIEM, ticketing, and other partner services by using the [Microsoft Defender for IoT integration guidance](/en-us/azure/defender-for-iot/organizations/integrate-overview). |

## Related guidance

- [Deploy Zero Trust technologies](../deploy/overview) if you're implementing security controls in an organization.
- [Use the Security Adoption Framework](../security-adoption-model) if you're planning security adoption, managing security work, or connecting improvements to business priorities and risk.
