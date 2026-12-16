---
source: https://learn.microsoft.com/copilot/security/security-copilot-azure-private-link
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TPW5GUOR3DSLFIjE/+YrFkcLwKY="
last_modified: Fri, 04 Dec 2026 08:24:38 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/security-copilot-azure-private-link
sha256: eb175165c3a94467f1e039f1d43f8fabe208f33aa3488fb18aeb2ff691f6049f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand why Azure Private Link isn't needed for Security Copilot

Security Copilot is a multitenant, cloud-native SaaS solution. Unlike single-tenant services that benefit from Azure Private Link’s network isolation, Copilot is designed to operate securely over public endpoints. It can't be deployed into a customer’s private network or virtual network, and Private Link isn't supported or required.

## Secure by design architecture

- Security Copilot achieves the goals of Private Link secure, isolated data flows through its architecture:
- **Encrypted Communications**: All traffic is secured with TLS 1.2+ encryption, ensuring confidentiality and integrity across public endpoints.
- **Identity-Based Access Control**: Microsoft Entra authentication and role-based permissions enforce strict tenant-level isolation. Every request is authenticated and authorized.
- **Microsoft Backbone Routing**: Service-to-service communication (for example, with Microsoft Sentinel or Defender) occurs over Microsoft’s internal cloud network, not the public internet. This ensures data stays within Microsoft’s trusted infrastructure.
- **No Inbound Exposure**: Customers don't need to expose internal systems. For plugin integrations, outbound calls from Copilot can be restricted to known IP ranges, maintaining Zero Trust principles.

## Compliance and data protection

Security Copilot complies with Microsoft’s enterprise-grade security and privacy standards:

- **Encryption at Rest and in Transit**: All customer data is protected using AES-256 encryption at rest and TLS 1.2+ in transit, ensuring confidentiality and integrity throughout the data lifecycle.
- **Tenant and Region Isolation**: Data is stored within the customer’s home region and logically isolated by tenant. This guarantees that no data is commingled across organizations, supporting regulatory and operational boundaries.
- **No Data Shared with OpenAI**: Although Security Copilot leverages AI models, customer data isn't sent to OpenAI or external providers. All model processing occurs entirely within Microsoft’s compliance boundary, using infrastructure managed and secured by Microsoft.
- **Compliance Frameworks**: Security Copilot aligns with Microsoft’s broader compliance commitments, including SOC 2, ISO 27001, and GDPR. Customers can apply their own governance policies-such as retention, eDiscovery, and access controls through integrations with Microsoft Purview.

This architecture ensures that even without Azure Private Link, Security Copilot meets the security and compliance expectations of regulated and security-conscious organizations.

## Understand why Private Link isn’t needed

Implementing Private Link in a multitenant SaaS would require managing thousands of private endpoints-an operationally unscalable model. Moreover, most users access Copilot from varied locations, making network-level isolation less relevant than application-layer security. Copilot’s design already meets the intent of Private Link through secure defaults and cloud-native protections.

## Summary

Security Copilot achieves the goals of Private Link secure, isolated data flows through its architecture. For technical customers, this means strong security without the need for network tunneling or endpoint management.
