---
source: https://learn.microsoft.com/office365/servicedescriptions/azure-active-directory
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vcdDhHcH4TO0ptfR75K8ajUGKSs="
last_modified: Fri, 04 Dec 2026 07:59:25 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/azure-active-directory
sha256: 3239e95b31d66cb046e9c37436a6af0339ab4e497032d790cc06d32098ab8a0a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra service description - Service Descriptions

Microsoft Entra is a comprehensive identity and network access solution that helps organizations secure access for workforce, customer, and agentic identities to AI tools, applications, data, and resources across multi-cloud and on‑premises environments. Built on Zero Trust principles, Microsoft Entra enables organizations to establish access controls, reduce identity risk, and provide secure access for employees, customers, partners, agents, and workloads.

The Microsoft Entra product family includes:

- Microsoft Entra ID (formerly Azure Active Directory)
- Microsoft Entra External ID
- Microsoft Entra Workload ID
- Microsoft Entra Suite:
    - Microsoft Entra ID Protection
    - Microsoft Entra ID Governance
    - Microsoft Entra Verified ID
    - Microsoft Entra Internet Access
    - Microsoft Entra Private Access
- Microsoft Entra Domain Services

For more information, see [What is Microsoft Entra?](/en-us/entra/fundamentals/what-is-entra)

## Microsoft Entra ID

Microsoft Entra ID is a cloud-based identity and access management service that your employees can use to access external resources. Example resources include Microsoft 365, the Azure portal, and thousands of other SaaS applications.

Microsoft Entra ID also helps them access internal resources like apps on your corporate intranet, and any cloud apps developed for your own organization. To learn how to create a tenant, see [Quickstart: Create a new tenant in Microsoft Entra ID](/en-us/entra/fundamentals/create-new-tenant).

To learn the differences between Active Directory and Microsoft Entra ID, see [Compare Active Directory to Microsoft Entra ID](/en-us/entra/fundamentals/compare). You can also refer to [Microsoft Cloud for Enterprise Architects Series](/en-us/microsoft-365/solutions/cloud-architecture-models) posters to better understand the core identity services in Azure like Microsoft Entra ID and Microsoft 365.

### Available plans

- **Microsoft Entra ID Free.** Provides user and group management, on-premises directory synchronization, basic reports, self-service password change for cloud users, and single sign-on across Azure, Microsoft 365, and many popular SaaS apps.
- **Microsoft Entra ID P1.** In addition to the Free features, P1 also lets your hybrid users access both on-premises and cloud resources. It also supports advanced administration, such as dynamic groups, self-service group management, Microsoft Identity Manager, and cloud write-back capabilities, which allow self-service password reset for your on-premises users.
- **Microsoft Entra ID P2.** In addition to the Free and P1 features, P2 also offers [Microsoft Entra ID Protection](/en-us/entra/id-protection/overview-identity-protection) to help provide risk-based Conditional Access to your apps and critical company data and [Privileged Identity Management](/en-us/entra/id-governance/privileged-identity-management/pim-getting-started) to help discover, restrict, and monitor administrators and their access to resources and to provide just-in-time access when needed.

### Plan Availability

| Feature | Microsoft 365 E3 | Microsoft 365 E5/Defender Suite Add-on | Office 365 E1/E3/E5, Microsoft Teams Enterprise | Enterprise Mobility & Security E3 | Enterprise Mobility & Security E5 | Microsoft 365 F1/F3 | Microsoft Defender Suite FLW | Microsoft Purview Suite FLW | Microsoft Teams Essentials | Microsoft 365 Business Basic/Standard | Microsoft 365 Business Premium |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Microsoft Entra ID Free | No | No | Yes | No | No | No | No | No | Yes | Yes | No |
| Microsoft Entra ID Plan 1 | Yes | No | No | Yes | No | Yes | No | No | No | No | Yes |
| Microsoft Entra ID Plan 2 | No | Yes | No | No | Yes | No | Yes | Yes | No | No | No |

### Feature Availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### Learn more

For more information, see [What is Microsoft Entra ID?](/en-us/entra/fundamentals/whatis)

## Microsoft Entra External ID

Microsoft Entra External ID is an identity access solution that helps organizations securely manage access to applications and resources for external identities, such as customers, partners, and guests. It supports authentication, authorization, and access controls for external users across cloud applications, enabling secure access while maintaining organizational security and compliance requirements.

### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How do users benefit from this service?

- **Establish strong authentication** — Enforce conditional access policies and multifactor authentication to prevent risky access and safeguard user credentials.
- **Design customized user experiences** — Customize configurations, components, and branding. Enhance application, functionality, and brand recognition.
- **Scale on a reliable platform** — Gain scalability and performance with reliable access and authentication response times regardless of traffic demand.
- **Streamline collaboration** — Securely share apps and services with guest users from other organizations and maintain control over your corporate data.
- **Govern external identities** — Manage identity and access lifecycle and review access rights for collaborators accessing your organization’s resources.

To learn more, visit [Introduction to Microsoft Entra External ID](/en-us/entra/external-id/external-identities-overview).

### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How is the service provisioned/deployed?

Microsoft Entra External ID is provisioned as a cloud-based service within a Microsoft Entra tenant. Organizations enable External ID capabilities in either a workforce tenant or a dedicated external tenant. To use the service, the tenant must be linked to an Azure subscription for billing and feature access. The service is managed through the Microsoft Entra admin center and does not require deployment of customer-managed infrastructure.

## Microsoft Entra Workload ID

A workload identity is an identity you assign to a software workload (such as an application, service, script, or container) to authenticate and access other services and resources. The terminology is inconsistent across the industry, but generally a workload identity is something you need for your software entity to authenticate with some system. For example, in order for GitHub Actions to access Azure subscriptions the action needs a workload identity which has access to those subscriptions. A workload identity could also be an AWS service role attached to an EC2 instance with read-only access to an Amazon S3 bucket.

In Microsoft Entra, workload identities are applications, service principals, and managed identities.

An application is an abstract entity, or template, defined by its application object. The application object is the global representation of your application for use across all tenants. The application object describes how tokens are issued, the resources the application needs to access, and the actions that the application can take.

A service principal is the local representation, or application instance, of a global application object in a specific tenant. An application object is used as a template to create a service principal object in every tenant where the application is used. The service principal object defines what the app can actually do in a specific tenant, who can access the app, and what resources the app can access.

A managed identity is a special type of service principle that eliminates the need for developers to manage credentials.

### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### Learn more

For more information, see [What are workload identities?](/en-us/entra/workload-id/workload-identities-overview)

Review the [Frequently asked questions about Microsoft Entra Workload ID](/en-us/entra/workload-id/workload-identities-faqs)for more information and links to more resources.

## Microsoft Entra Suite

Microsoft Entra Suite is a collection of integrated identity and network access services that enable organizations to apply Zero Trust access controls, protect identities, govern access, and secure workforce connectivity to applications and resources. Microsoft Entra Suite builds on Microsoft Entra ID, which provides the foundational directory, authentication, and access policy capabilities used by all Entra Suite services.

Microsoft Entra Suite includes the following services:

- Microsoft Entra ID Protection
- Microsoft Entra ID Governance
- Microsoft Entra Verified ID
- Microsoft Entra Internet Access
- Microsoft Entra Private Access

### Prerequisites

Microsoft Entra Suite requires a Microsoft Entra ID P1 subscription. The Suite builds on core Microsoft Entra ID capabilities and extends them with additional identity, access, and security services that are licensed and managed as part of the Microsoft Entra platform.

### Microsoft Entra ID Protection

Microsoft Entra ID Protection is a feature of the Microsoft Entra ID P2 plan that helps organizations protect, detect, and remediate compromised identities. Microsoft Entra ID Protection is also included with the Microsoft Entra Suite add‑on, providing the same capabilities through a suite licensing path.

Microsoft Entra ID Protection is powered by trillions of signals to detect potential vulnerabilities affecting an organization’s identities. These risks are assessed via a real‑time machine learning engine that evaluates risky users, sign‑ins, and workload identities. Users can configure automated responses to detected suspicious actions related to their organization’s identities and secure access through policy enforcement.

#### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How do users benefit from the service?

In today's digital landscape, IT admins and SecOps analysts face an ever-increasing volume of sophisticated cyber threats. Entra ID Protection offers a consolidated view of flagged users and risk events, powered by machine learning algorithms, providing security professionals with actionable insights. Users benefit from seamless and automatic protection through risk-based policies, ensuring a robust defense against identity threats.

Key benefits include:

- Reduce time and resources needed to investigate and remediate security incidents.
- Reduce manual intervention from risk-based Conditional Access policies that automatically protect users.
- Reduce account compromise.

### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How is the service provisioned/deployed?

Microsoft Entra ID Protection is a cloud‑based service provisioned at the tenant level within Microsoft Entra. The service is automatically available to tenants with Microsoft Entra ID P2 licenses (or trial licenses) assigned.

ID Protection does not require customer‑managed infrastructure. Administrators access and configure the service through the Microsoft Entra admin center, where risk detections, reports, and policy integrations are managed as part of the Microsoft Entra platform.

Risk signals generated by ID Protection can be evaluated directly in the admin center and integrated with Conditional Access policies to support automated risk‑based access decisions across the tenant.

### Availability

Customers can acquire Microsoft Entra ID Protection by acquiring Microsoft Entra ID P2 or a subscription that includes Microsoft Entra ID P2.

Learn about [Microsoft Entra ID Protection](/en-us/entra/id-protection/overview-identity-protection). For a quick overview video of Microsoft Entra ID Protection, see [this video](https://www.youtube.com/watch?v=SFkrjA48J5E).

## Microsoft Entra ID Governance

Microsoft Entra ID Governance is an identity governance solution that enables organizations to improve productivity, strengthen security, and more easily meet compliance and regulatory requirements. You can use Microsoft Entra ID Governance to automatically ensure that the right people have the right access to the right resources, with identity and access process automation, delegation to business groups, and increased visibility. With the features included in Microsoft Entra ID Governance, along with those in related Microsoft Entra, Microsoft Security, and Microsoft Azure products, you can mitigate identity and access risks by protecting, monitoring, and auditing access to critical assets.

#### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How do users benefit from the service?

Microsoft Entra ID Governance increases users' productivity by making it easier to request access to apps, groups, and Microsoft Teams in one access package. Users can also be configured as approvers, without involving administrators. For access reviews, users can review memberships of groups with smart recommendations to take action at regular intervals.

**Specifically, Microsoft Entra ID Governance helps organizations address these four key questions, for access across services and applications both on-premises and in clouds:**

- Which users should have access to which resources?
- What are those users doing with that access?
- Are there organizational controls in place for managing access?
- Can auditors verify that the controls are working effectively?

**With Microsoft Entra ID Governance, you can implement the following scenarios for employees, business partners, and vendors:**

- Govern the identity lifecycle
- Govern the access lifecycle
- Secure privileged access for administration

### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How is the service provisioned/deployed?

Microsoft Entra ID Governance features are enabled at the tenant level but implemented per user. For information about Microsoft Entra ID Governance, see [What is Microsoft Entra ID Governance?](/en-us/entra/id-governance/identity-governance-overview).

## Microsoft Entra Verified ID

Microsoft Entra Verified ID is a managed verifiable credentials service that enables organizations to issue and verify digital credentials for secure, privacy-respecting interactions between people and organizations. Verified ID is based on open standards and supports user‑owned identity scenarios that allow individuals to control how their identity information is shared. Organizations can use Verified ID to verify identity claims such as employment status, credentials, or attributes without requiring centralized storage of personal data.

For more information, visit [Introduction to Microsoft Entra Verified ID](/en-us/entra/verified-id/decentralized-identifier-overview).

#### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How do users benefit from the service?

Microsoft Entra Verified ID enables organizations and end users to participate in secure and trustworthy identity verification scenarios with reduced friction and improved privacy. Users benefit from streamlined, self-service verification experiences that reduce the need for manual identity checks, repeated data entry, or support-assisted verification. Security and IT teams benefit from improved assurance and auditability when verifying identity claims while minimizing exposure of sensitive personal information.

Key benefits of Microsoft Entra Verified ID include:

- Enable secure and privacy-respecting identity verification using verifiable credentials.
- Reduce reliance on manual identity verification processes and support interactions.
- Improve trust and assurance when validating identity claims for access or onboarding scenarios.

#### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How is the service provisioned/deployed?

Microsoft Entra Verified ID is a cloud-based service provisioned at the tenant level within Microsoft Entra. Organizations configure Verified ID through the Microsoft Entra admin center and associated APIs. The service does not require customer-managed infrastructure and is managed as part of the Microsoft Entra service platform.

### Microsoft Entra Internet Access

Microsoft Entra Internet Access is an identity-centric secure web + AI gateway (SWG) solution that helps organizations protect user access to software-as-a-service (SaaS) applications, AI applications, and the public internet. As part of Microsoft Entra Global Secure Access, Microsoft Entra Internet Access extends Zero Trust principles beyond application authentication to internet traffic by converging identity, conditional access, and network security controls in a single cloud-delivered service. The service enables organizations to enforce consistent, adaptive access policies based on user identity, device context, and risk, while providing visibility and protection for internet and SaaS access across locations and devices.

#### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How do users benefit from the service?

Microsoft Entra Internet Access improves user productivity and security by providing seamless, identity‑aware access to SaaS applications, AI services, and web resources without requiring traditional network security infrastructure. Users benefit from consistent access experiences whether working remotely or on corporate networks, while being protected from malicious or unsafe web content.

Specifically, Microsoft Entra Internet Access enables organizations to:

- Protect users and devices from web‑based threats such as phishing, malware, and malicious destinations using Microsoft global threat intelligence.
- Enforce web and SaaS access policies based on user identity through integration with Microsoft Entra Conditional Access.
- Control access to websites and SaaS applications using web categories and fully qualified domain names (FQDNs).
- Gain visibility into internet, SaaS, and AI application usage for improved security and governance.

By routing internet traffic through Microsoft’s cloud‑based secure service edge, users are protected automatically without requiring manual intervention or changes to their workflows.

#### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How is the service provisioned/deployed?

Microsoft Entra Internet Access is a cloud‑based service provisioned at the tenant level within Microsoft Entra. Administrators configure the service through the Microsoft Entra admin center as part of Microsoft Entra Global Secure Access. Internet traffic is routed through Microsoft’s secure service edge using supported client software on user devices or supported network configurations, allowing policies to be enforced consistently across locations. The service does not require customer‑managed infrastructure and is operated as part of the Microsoft Entra platform.

For more information, see [What is Global Secure Access?](/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

### Microsoft Entra Private Access

Microsoft Entra Private Access provides your users—whether in an office or working remotely—secured access to your private, corporate resources. Microsoft Entra Private Access builds on the capabilities of Microsoft Entra application proxy and extends access to any private resource, port, and protocol.

Remote users connect to private apps across hybrid and multi-cloud environments, private networks, and data centers from any device and network without requiring a VPN. The service offers per-app adaptive access based on Conditional Access policies, for more granular security than a VPN.

#### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How do users benefit from the service?

Microsoft Entra Private Access improves productivity and security by providing seamless, identity-aware access to private resources regardless of user location. Users benefit from consistent, secure access to internal applications without needing to establish VPN connections, while administrators gain centralized visibility and control over private resource access. The service reduces the attack surface associated with broad network-level access by ensuring that only authorized users can access specific private resources.

Key features include:

- Zero Trust-based access to a range of IP addresses and/or Fully Qualified Domain Names (FQDNs) without requiring a legacy VPN. This feature is known as Quick Access.
- Per-app access for Transmission Control Protocol (TCP) and User Datagram Protocol (UDP) applications.
- Modernize legacy app authentication with deep Conditional Access integration.
- Provide a seamless end-user experience by acquiring network traffic from the desktop client and deploying side-by-side with your existing non-Microsoft SSE solutions.

#### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

#### How is the service provisioned/deployed?

Microsoft Entra Private Access is a cloud-based, tenant-level service delivered as part of Microsoft Entra Global Secure Access. Administrators configure the service in the Microsoft Entra admin center by defining private resources (such as IP addresses and FQDNs) and associating them with Global Secure Access applications. Connectivity to private resources is brokered through Microsoft-managed private network connectors, and access policies are enforced at the Microsoft cloud edge using identity-based controls. No customer-managed VPN infrastructure is required.

For more information, see [What is Global Secure Access?](/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

## Microsoft Entra Domain Services

Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, lightweight directory access protocol (LDAP), and Kerberos/NTLM authentication. You use these domain services without the need to deploy, manage, and patch domain controllers (DCs) in the cloud. The service is designed to support applications and workloads that rely on legacy directory protocols while integrating with modern Microsoft Entra ID–based identity management.

Entra Domain Services integrates directly with an organization’s Microsoft Entra tenant and performs a one‑way synchronization of users, groups, and credential hashes from Microsoft Entra ID into a managed domain. This enables users to authenticate to domain‑joined virtual machines and directory‑aware applications in Azure using their existing Microsoft Entra credentials, supporting hybrid and cloud‑only identity scenarios.

The service is commonly used to **lift and shift legacy applications** to Azure when those applications cannot use modern authentication protocols or when organizations want to avoid maintaining on‑premises Active Directory infrastructure while transitioning to cloud environments.

### Feature availability

For feature availability information, see [Microsoft Entra Plans and Pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How do users benefit from the service?

Microsoft Entra Domain Services provides the following user and organizational benefits:

- **Support for legacy authentication protocols** — Enables applications that depend on LDAP, Kerberos, or NTLM authentication to operate in the cloud without modification.
- **Domain join and Group Policy in Azure** — Allows Windows and Linux virtual machines in Azure to join a managed domain and receive Group Policy–based configuration and security settings.
- **Reduced operational overhead** — Eliminates the need for customers to deploy, manage, patch, back up, or monitor domain controller virtual machines, as these functions are managed by Microsoft.
- **Seamless identity integration** — Users authenticate using their existing Microsoft Entra ID credentials, providing a consistent sign‑in experience across modern cloud applications and legacy directory‑aware workloads.
- **Improved availability and resilience** — Managed domain controllers are deployed in replica sets within Azure regions to provide built‑in high availability and service continuity.

### Which licenses provide the rights for a user to benefit from the service?

For more information on licensing, see [Microsoft Entra licensing](/en-us/entra/fundamentals/licensing).

For more information on pricing, see [Microsoft Entra plans and pricing](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing).

### How is the service provisioned/deployed?

Microsoft Entra Domain Services is provisioned by an administrator as a managed domain within an Azure subscription using the Microsoft Entra admin center. During deployment, Microsoft creates and operates a set of Windows Server domain controllers in the selected Azure region, manages replication, patching, monitoring, and backups, and configures one‑way synchronization from Microsoft Entra ID. Once deployed, Azure virtual machines and directory‑aware applications can join the managed domain and use standard Active Directory protocols such as LDAP, Kerberos, NTLM, and Group Policy without the customer managing domain controller infrastructure.

## Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the [Message center](/en-us/microsoft-365/admin/manage/message-center).

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

## Learn more

For more information about Microsoft Entra, check out the following resources:

- [What is Microsoft Entra ID?](/en-us/azure/active-directory/fundamentals/active-directory-whatis)
- [Quickstart: Create a new tenant in Microsoft Entra ID](/en-us/azure/active-directory/fundamentals/active-directory-access-create-new-tenant)
- [What's new in Microsoft Entra ID?](/en-us/azure/active-directory/fundamentals/whats-new)
- [Microsoft Entra service limits and restrictions](/en-us/azure/active-directory/enterprise-users/directory-service-limits-restrictions)
