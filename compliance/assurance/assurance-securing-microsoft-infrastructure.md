---
source: https://learn.microsoft.com/compliance/assurance/assurance-securing-microsoft-infrastructure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AzTzfzEKxyCtkxarIrxtPpmmJ/Y="
last_modified: Sat, 05 Dec 2026 08:23:10 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-securing-microsoft-infrastructure
sha256: 16c7dd181864abec8cb703aa58b834a00e44ee093577f0074e2bc8333e9f667c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Securing the Microsoft Online Services infrastructure - Microsoft Service Assurance

Microsoft Online Services are among the largest enterprise and consumer cloud services offered worldwide. They continue to grow rapidly in their customer base, products, and features. Customers turn to Microsoft not only for its world-class cloud offerings, but because they trust us to protect their most sensitive information from the constantly evolving cyber threat landscape. To maintain customer trust, it's Microsoft's top priority to keep customer data and our infrastructure secure.

Securing a system of this scale and complexity isn't possible if security is an afterthought. It's only effective if security is integrated during the initial design process. It requires a robust threat detection system with prompt responses from both automated systems and highly skilled engineers. Continuous assessment and validation of these systems is essential to ensure secure configurations remain intact and previously unknown vulnerabilities are identified.

## Core security principles

The following principles lay the foundation for our framework of *protecting* Microsoft Online Services from threats, *detecting and responding* to any threats, continuously *assessing* the security posture, and improving services based on the results of those assessments.

- **Data privacy**: Customers own their data and Microsoft is the custodian. Microsoft Online Services are designed to operate without engineers accessing customer data, unless explicitly requested by the customer.
- **Assume breach**: Treat personnel and services as though compromise is a real possibility.
- **Least privilege**: Limit access and permissions to resources to only what is necessary to perform needed tasks.
- **Breach boundaries**: Isolate identities and infrastructure in one boundary from resources in other boundaries. Compromise of one boundary shouldn't lead to compromise of another.
- **Service fabric integrated security**: Build security priorities and requirements into the design of new features and capabilities, ensuring that a strong security posture scales with each service.
- **Automated and automatic**: Develop durable products and architectures that can intelligently and automatically enforce service security, while giving Microsoft engineers the ability to safely manage responses to security threats at scale.
- **Adaptive security**: Adapt Microsoft security capabilities to and enhance them by machine learning models, routine penetration testing, and automated assessments.

## Protection

### Access control

By default, personnel responsible for developing and maintaining Microsoft Online Services have Zero Standing Access (ZSA) to the service infrastructure. While Microsoft strives to hire only the best engineers and requires rigorous background checks, Microsoft doesn't assume that they're trusted by default in operating services. Additionally, when engineers are approved for privileged access, Microsoft grants them access for a limited duration to perform only the actions needed for a specific scope of the service infrastructure. Microsoft refers to these policies as Just-in-Time (JIT) and Just-Enough-Access (JEA).

Rogue users and compromised accounts are a real possibility in any organization. Our access control systems are designed to protect against these threats.

For more information about access control, see [Identity and access management overview](assurance-identity-and-access-management).

### Encryption

While access controls play a vital role in defending Microsoft Online Services, encryption protects confidentiality and privacy for Microsoft customers throughout the data lifecycle.

Data in transit between client machines, Microsoft Online Services servers, and non-Microsoft servers is encrypted by using TLS 1.2. We regularly review the ciphers and protocols in use, adding improved protocols when available and removing weaker ones as needed.

Customer content at rest on Microsoft servers is encrypted at the volume level by using BitLocker. You can also apply application-level encryption by using keys managed by either Microsoft or the customer. Access to Microsoft-managed keys is only possible when authorized and approved through the JIT and JEA process.

For more information about encryption, see [Encryption and key management overview](assurance-encryption).

### Network isolation

In line with the principle of least privilege, Microsoft restricts communication between different parts of the service infrastructure to only what is necessary to operate. All network traffic is denied by default, with only explicitly defined communication with a legitimate operation need being allowed. This restriction establishes breach boundaries throughout the infrastructure. Teams that want to add new network paths to accommodate a new feature to their service must have the request evaluated and approved before it can be opened.

For more information about network isolation, see [Microsoft 365 isolation controls](/en-us/microsoft-365/enterprise/microsoft-365-isolation-controls) and [Azure isolation controls](/en-us/azure/security/fundamentals/isolation-choices?toc=%2Fcompliance%2Fassurance%2Ftoc.json&amp;bc=%2Fcompliance%2Fassurance%2Fbreadcrumb%2Ftoc.json).

## Detection & Response

### Security monitoring

Security monitoring at Microsoft's massive scale is only possible by generating highly accurate alerts by using automated cloud-based solutions. Audit logs from each service and telemetry data gathered from throughout the core infrastructure are sent to a proprietary centralized near-real-time processing and alerting solution.

Automatically triggered actions remediate detected threats when possible. When automated solutions are unsuccessful or incapable of resolving the issue, on-call Microsoft engineers immediately take action to mitigate the threat.

For more information about security monitoring, see [Audit logging and monitoring overview](assurance-audit-logging).

## Assessment

### Automated assessments

Regardless of how a system is designed, the security posture can degrade due to intentional and unintentional configuration drift over time. Automated tools constantly assess Microsoft Online Services systems to identify missing patches, misconfigurations, and known application vulnerabilities.

Our architecture is also frequently validated, identifying instances such as unused open ports and accounts with standing administrative access. Any services that drift from a predefined desired state are automatically brought back into alignment.

For more information about vulnerability management, see [Vulnerability management overview](assurance-vulnerability-management).

### Attack simulation and penetration testing

Microsoft's top priority is to prevent attacks from infiltrating our defenses. Microsoft Online Services have dedicated teams of security experts who constantly conduct simulated attacks to identify previously unknown vulnerabilities and to provide a constant stream of rich data to improve security monitoring capabilities. These simulated attacks take the form of frequent automated small-scale attacks and expert-driven deep dives. From these activities, Microsoft evaluates the ability to detect, respond, and evict attackers.

For more information about penetration testing, see [Attack simulation in Microsoft 365](assurance-monitoring-and-testing).

## Resources

[Behind the Scenes: Securing the Infrastructure Powering the Microsoft 365 Service](https://download.microsoft.com/download/c/4/5/c45b197e-f0d9-4f40-bd5f-ed8fc7d0cd8c/M365DCSecurityIntro_Whitepaper.pdf)
