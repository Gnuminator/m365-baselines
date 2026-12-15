---
source: https://learn.microsoft.com/microsoft-copilot-studio/geo-data-residency-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "34CmzxAa0W4YddM6nVb7vxgdoTI="
last_modified: Fri, 04 Dec 2026 05:32:43 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/geo-data-residency-security
sha256: 30986c4f430a2c64d730bb9206cbf8e7c37059b9bafb9f7dbfdc27e73d8092a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Geographic data residency - Security - Microsoft Copilot Studio

Geographic data residency in Microsoft Copilot Studio provides a robust framework for ensuring data security and compliance with local regulations.

Copilot Studio leverages the robust infrastructure of Azure to provide secure and compliant data residency options, in addition to enhanced security features within Copilot Studio itself.

By leveraging the advanced security features in Azure and Copilot Studio, and by adhering to best practices, your organization can confidently deploy agents that meet important data protection requirements.

## Data residency and security in Copilot Studio

Copilot Studio allows organizations to create agents that can operate within [specific geographic locations](data-location). This capability ensures that data generated and processed by these agents adheres to local data residency requirements. The primary benefits include:

- **Compliance with local regulations**: By storing data within the specified geography, organizations can comply with local data protection laws and regulations.
- **Enhanced data security**: Localized data storage reduces the risk of data breaches and unauthorized access, as data is confined within a controlled environment.

### Azure data security measures

Microsoft employs several security measures to ensure the integrity and confidentiality of data within its Azure datacenters:

- **Encryption**: All data at rest and in transit is encrypted using industry-standard protocols. This includes data stored in Azure SQL Database, Azure Storage, and other services used by Copilot Studio.
- **Access controls**: Strict access controls are implemented to ensure that only authorized personnel can access sensitive data. This includes multifactor authentication (MFA) and role-based access control (RBAC).
- **Data replication and durability**: Data is replicated across multiple datacenters within the same geographic region to ensure durability and availability. This replication is done in a manner that complies with data residency requirements.
- **Compliance certifications**: Azure datacenters comply with various international standards and certifications, such as ISO/IEC 27001, SOC 1/2/3, and General Data Protection Regulation (GDPR), ensuring that data handling practices meet stringent security and privacy standards. Learn more about [compliance](admin-certification) and [personal data requests](personal-data-summary) in Copilot Studio.

### Additional data security measures in Copilot Studio

In addition to the general security measures provided by Azure, Copilot Studio incorporates several enhanced security features:

- **Bot authentication and authorization**: Copilot Studio supports various authentication methods, including OAuth 2.0, to ensure that only authorized users can interact with the agents. This prevents unauthorized access and ensures that user interactions are secure.
- **Data masking**: Sensitive information, such as personal identifiers and financial data, can be masked within agent interactions to prevent exposure. This is crucial for maintaining privacy and compliance with data protection regulations.
- **Audit logs and monitoring**: Copilot Studio provides detailed audit logs and monitoring capabilities to track agent activities and user interactions. This helps in identifying and responding to potential security incidents promptly.
- **Secure integration with other services**: Copilot Studio can securely integrate with other Microsoft services, such as Dynamics 365 and Microsoft Teams, using secure APIs and connectors. This ensures that data remains protected during inter-service communication.

## Multi-geographic capabilities

For organizations operating in multiple regions, Copilot Studio supports multi-geographic deployments. This enables organizations to deploy environments and agents to different environments in different geographic locations.

## Best practices for implementing geographic data residency

To maximize the benefits of geographic data residency in Copilot Studio, organizations should follow these best practices:

- **Understand local regulations**: Stay informed about local data protection laws and ensure that your data residency strategy complies with these regulations.
- **Regular audits and assessments**: Conduct regular security audits and assessments to identify and mitigate potential vulnerabilities.
- **Employee training**: Train employees on data protection best practices and the importance of adhering to data residency requirements.
- **Leverage Azure security tools**: Utilize Azure’s built-in security tools, such as Azure Security Center and Azure Policy, to monitor and enforce security policies.

Learn more about [Security](security-and-governance) in Copilot Studio.
