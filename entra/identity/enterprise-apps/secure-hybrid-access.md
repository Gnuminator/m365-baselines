---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/secure-hybrid-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mcSavx4VNrm0s0miPdo1ggir4j8="
last_modified: Mon, 07 Dec 2026 09:54:58 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/secure-hybrid-access
sha256: eb3fc3dfd4651a9f51bfd93f5cea73a9826fbd484682d2db457cd6553cf514c5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure hybrid access, protect legacy apps with Microsoft Entra ID - Microsoft Entra ID

In this article, learn to protect your on-premises and cloud legacy authentication applications by connecting them to Microsoft Entra ID.

- **Application Proxy**:

    - [Remote access to on-premises applications through Microsoft Entra application proxy](/en-us/entra/identity/app-proxy)
    - Protect users, apps, and data in the cloud and on-premises
    - [Use it to publish on-premises web applications externally](../app-proxy/overview-what-is-app-proxy)
- **Secure hybrid access through Microsoft Entra ID partner integrations**:

    - Pre-built solutions
    - [Apply Conditional Access policies per application](secure-hybrid-access-integrations#apply-conditional-access-policies)

In addition to Application Proxy, you can strengthen your security posture with [Microsoft Entra Conditional Access](../conditional-access/overview) and [Microsoft Entra ID Protection](../../id-protection/overview-identity-protection).

## Single sign-on and multifactor authentication

With Microsoft Entra ID as an identity provider (IdP), you can use modern authentication and authorization methods like [single sign-on (SSO)](what-is-single-sign-on) and [Microsoft Entra multifactor authentication](../authentication/concept-mfa-howitworks) to secure legacy, on-premises applications.

## Secure hybrid access with Application Proxy

Use Application Proxy to protect users, apps, and data in the cloud, and on premises. Use this tool for secure remote access to on-premises web applications. Users don’t need to use a virtual private network (VPN); they connect to applications from devices with SSO.

Learn more:

- [Remote access to on-premises applications through Microsoft Entra application proxy](/en-us/entra/identity/app-proxy)
- [Tutorial: Add an on-premises application for remote access through Application Proxy in Microsoft Entra ID](../app-proxy/application-proxy-add-on-premises-application)
- [How to configure SSO to an Application Proxy application](../app-proxy/how-to-configure-sso)
- [Using Microsoft Entra application proxy to publish on-premises apps for remote users](../app-proxy/overview-what-is-app-proxy)

### Application publishing and access management

Use Application Proxy remote access as a service to publish applications to users outside the corporate network. Help improve your cloud access management without requiring modification to your on-premises applications. Plan a [Microsoft Entra application proxy deployment](../app-proxy/conceptual-deployment-plan).

## Partner integrations for apps: on-premises and legacy authentication

Microsoft partners with various companies that deliver pre-built solutions for on-premises applications, and applications that use legacy authentication. The following diagram illustrates a user flow from sign-in to secure access to apps and data.

![Diagram of secure hybrid access integrations and Application Proxy providing user access.](media/secure-hybrid-access/secure-hybrid-access.png)

### Secure hybrid access through Microsoft Entra ID partner integrations

The following partners offer solutions to support [Conditional Access policies per application](secure-hybrid-access-integrations#apply-conditional-access-policies). Use the tables in the following sections to learn about the partners and Microsoft Entra integration documentation.

| Partner | Integration documentation |
| --- | --- |
| Akamai Technologies | [Tutorial: Microsoft Entra SSO integration with Akamai](../saas-apps/akamai-tutorial) |
| Citrix Systems, Inc. | [Tutorial: Microsoft Entra SSO integration with Citrix ADC SAML Connector for Microsoft Entra ID (Kerberos-based authentication)](../saas-apps/citrix-netscaler-tutorial) |
| Cloudflare, Inc. | [Tutorial: Configure Cloudflare with Microsoft Entra ID for secure hybrid access](cloudflare-integration) |
| Datawiza | [Tutorial: Configure Secure Hybrid Access with Microsoft Entra ID and Datawiza](datawiza-configure-sha) |
| F5, Inc. | [Integrate F5 BIG-IP with Microsoft Entra ID](f5-integration) [Tutorial: Configure F5 BIG-IP SSL-VPN for Microsoft Entra SSO](f5-passwordless-vpn) |
| Progress Software Corporation, Progress Kemp | [Tutorial: Microsoft Entra SSO integration with Kemp LoadMaster Microsoft Entra integration](../saas-apps/kemp-tutorial) |
| Perimeter 81 Ltd. | [Tutorial: Microsoft Entra SSO integration with Perimeter 81](../saas-apps/perimeter-81-tutorial) |
| Silverfort | [Tutorial: Configure Secure Hybrid Access with Microsoft Entra ID and Silverfort](silverfort-integration) |
| Strata Identity, Inc. | [Integrate Microsoft Entra SSO with Maverics Identity Orchestrator SAML Connector](../saas-apps/maverics-identity-orchestrator-saml-connector-tutorial) |

#### Partners with pre-built solutions and integration documentation

| Partner | Integration documentation |
| --- | --- |
| Amazon Web Service, Inc. | [Tutorial: Microsoft Entra SSO integration with AWS ClientVPN](../saas-apps/aws-clientvpn-tutorial) |
| Check Point Software Technologies Ltd. | [Tutorial: Microsoft Entra single SSO integration with Check Point Remote Secure Access VPN](../saas-apps/check-point-remote-access-vpn-tutorial) |
| Cisco Systems, Inc. | [Tutorial: Microsoft Entra SSO integration with Cisco Secure Firewall - Secure Client](../saas-apps/cisco-secure-firewall-secure-client) |
| Fortinet, Inc. | [Tutorial: Microsoft Entra SSO integration with FortiGate SSL VPN](../saas-apps/fortigate-ssl-vpn-tutorial) |
| Palo Alto Networks | [Tutorial: Microsoft Entra SSO integration with Palo Alto Networks Admin UI](../saas-apps/paloaltoadmin-tutorial) |
| Pulse Secure | [Tutorial: Microsoft Entra SSO integration with Pulse Connect Secure (PCS)](../saas-apps/pulse-secure-pcs-tutorial) [Tutorial: Microsoft Entra SSO integration with Pulse Secure Virtual Traffic Manager](../saas-apps/pulse-secure-virtual-traffic-manager-tutorial) |
| Zscaler, Inc. | [Tutorial: Integrate Zscaler Private Access with Microsoft Entra ID](../saas-apps/zscalerprivateaccess-tutorial) |
