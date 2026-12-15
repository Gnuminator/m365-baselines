---
source: https://learn.microsoft.com/compliance/assurance/assurance-microsoft-365-compliance-program
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UArIC3Aw4HBBgZkD7wUaShkEgGo="
last_modified: Sat, 05 Dec 2026 08:23:07 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-365-compliance-program
sha256: dbe6e7bf7bc2fa09e477b2616d4f32fbc08dab0b12251aa161a07ff612026a24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 service compliance program - Microsoft Service Assurance

Microsoft runs on trust, and Microsoft 365 customers require world-class security and privacy functions within their products. The thorough auditing of Microsoft 365 assures customers that the security functions, data handling practices, associated policies, and tooling are effectively implemented and satisfy the corresponding standards. Microsoft 365's internal compliance program is designed to ensure security and privacy are considered at all phases of the development and operation lifecycle.

Each new service and those making significant changes to their functionality must execute three related review efforts: security, privacy, and compliance. Assessments are conducted to understand the scope of the service, which results in a list of requirements that must be met before deployment.

## Security

The Microsoft 365 Security Team owns the security assessment. The assessment identifies all the security solutions that service teams need to install and configure. Microsoft 365 has developed solutions to secure each individual service and connect them to the centralized systems that help protect Microsoft as a whole. These solutions include identity and access management, anti-malware software, central logging, and encryption of data. Service teams also need to create data flow diagrams for threat modeling to help map potential attack vectors. The Microsoft 365 Security Team provides service teams with guidance and performs a final review and approval of the service security functions.

## Privacy

Privacy focuses on customer data the service team transmits, processes, and stores. Tasks include identifying data types collected, retention periods, classification, and any third-party interactions. A dedicated privacy manager and lawyer(s) review the data handling functions. Threat models safeguard against unexpected data leakage. The privacy manager must provide official approval and verification of privacy assessment completion.

## Compliance

Many customers have regional and industry-specific compliance requirements that cloud services such as Microsoft 365 must meet. A compliance assessment ensures that the service and any downstream dependencies meet the compliance requirements for the applicable standards such as [ISO 27001](/en-us/compliance/regulatory/offering-iso-27001), [SOC 2](/en-us/compliance/regulatory/offering-soc-2), [FedRAMP](/en-us/compliance/regulatory/offering-FedRAMP) for government customers, and [others described here](/en-us/compliance/regulatory/offering-home).

The last step of this three assessment process is the final trust review, which involves an all-encompassing check of the service's security, privacy, and compliance posture. It verifies that each service is properly secured, follows best practices, meets all relevant regulatory requirements, and all identifiable risks are considered and addressed as needed. Additionally, the holistic relationship to all other services and environments is considered at this point.

Teams developing a new service are encouraged to participate in a consultative review session in combination with other assessments. The service teams receive advice on their design, including guidance on avoiding potential pitfalls and blockers prior to beginning development.

Once the security, privacy, and compliance efforts are complete and approved, a service can become generally available to customers or need to wait for audit depending on the size, scope, and service.
