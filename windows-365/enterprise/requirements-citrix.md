---
source: https://learn.microsoft.com/windows-365/enterprise/requirements-citrix
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uD++fuff+avoC+YkgNowMLHIAbk="
last_modified: Sat, 05 Dec 2026 08:16:18 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/requirements-citrix
sha256: 35180789a97b02f92b2d202d5af4f33cf0d84a61c56b4282a39bb0e8b54e60ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements to set up Citrix HDX Plus for Windows 365 Enterprise

To use Citrix HDX Plus for Windows 365, you must meet the following requirements:

## Citrix requirements

- Citrix Cloud tenant with HDX Plus for Windows 365 entitlement
    - DaaS Standard for Azure
    - DaaS Advanced Plus
    - DaaS Premium
    - DaaS Premium Plus
- Citrix admin account with full admin rights
- Cloud PCs must have access to:
    - https://*.*.nssvc.net on TCP 443 and UDP 443 for HDX sessions over TCP and EDT, respectively. If you can’t allow all subdomains in that manner, you can instead use https://*.c.nssvc.net and https://*.g.nssvc.net. For more information, see the [Citrix Support Knowledge Center article CTX270584](https://support.citrix.com/article/CTX270584/citrix-gateway-service-pointsofpresence-pops).
    - https://\*.xendesktop.net on TCP 443. If you can’t allow all subdomains in that manner, you can use https://&lt;customer\_ID&gt;.xendesktop.net, where customer\_ID is your Citrix Cloud customer ID as shown in the Citrix Cloud administrator portal.
- For Microsoft Entra hybrid joined deployments:
    - The Microsoft Entra domain must be synchronized from the Microsoft Entra domain that the Cloud PCs belong to.
    - Cloud Connectors to allow Citrix Cloud to connect to your Active Directory domain. For more information, see [Citrix Cloud Connector](https://docs.citrix.com/en-us/citrix-cloud/citrix-cloud-resource-locations/citrix-cloud-connector.html).
- Allowlist endpoint required for VDA registration: \*.apps.cloud.com

## Microsoft requirements

- Microsoft Intune entitlement
- Microsoft Entra domain in the same tenant as Microsoft Intune
- Windows 365 Enterprise licenses in the same tenant as Microsoft Intune
- Azure admin account:
    - Intune Administrator for required authorizations in Citrix Cloud.
    - Intune Administrator for enabling Citrix connector in Microsoft Intune.
    - For more information about the Windows 365 requirements, see [Windows 365 requirements](requirements).

Citrix HDX Plus doesn't currently support Windows 365 Flex in Shared mode.

## Supported configurations

Citrix HDX Plus for Windows 365 supports integrating with Windows 365 deployments with for Microsoft Entra joined Cloud PCs and Microsoft Entra hybrid joined Cloud PCs. The following tables detail the configurations for each scenario.

### Supported infrastructures

| Identity | Citrix Cloud | CVAD (on-premises) | Citrix Workspace | Citrix Storefront | Citrix Gateway Service | Citrix Gateway |
| --- | --- | --- | --- | --- | --- | --- |
| Microsoft Entra joined | Yes | No | Yes | No | Yes | No |
| Microsoft Entra hybrid joined | Yes | No | Yes | No | Yes | No |

### Supported identity providers

| Identity | Microsoft Entra ID | Active Directory | Active Directory + Token | Okta | SAML | Citrix Gateway | Adaptive Authentication |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Microsoft Entra joined | Yes | No | No | No | No | No | No |
| Microsoft Entra hybrid joined | Yes | Yes | Yes | Yes | Yes | Yes | Yes |

Note

For Hybrid AD joined deployments, if you're using an IdP other than Active Directory or Active Directory + Token, you'll need Citrix Federated Authentication Service (FAS). If you don't use FAS, you won't be able to use single sign-on (SSO) to the Cloud PC. For more information, see the [FAS documentation](https://docs.citrix.com/en-us/federated-authentication-service).
