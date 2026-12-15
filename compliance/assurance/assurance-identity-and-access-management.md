---
source: https://learn.microsoft.com/compliance/assurance/assurance-identity-and-access-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nOezflxJawxvymniYc2uMOums+E="
last_modified: Sat, 05 Dec 2026 08:23:05 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-identity-and-access-management
sha256: 716eed74c4b15e6fb48cef8da730ef42c4a9608eaec40434f7461082a0fc4661
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity and access management overview - Microsoft Service Assurance

## How do Microsoft online services protect production systems from unauthorized or malicious access?

Microsoft online services are designed to allow Microsoft's engineers to operate services without accessing customer content. By default, Microsoft engineers have zero standing access (ZSA) to customer content and no privileged access to the production environment. Microsoft online services use a just-in-time (JIT), just-enough-access (JEA) model to provide service team engineers with temporary privileged access to production environments when such access is required to support Microsoft online services. The JIT access model replaces traditional, persistent administrative access with a process for engineers to request temporary elevation into privileged roles when required.

Engineers assigned to a service team to support production services request eligibility for a service team account through an identity and access management solution. The request for eligibility triggers a series of personnel checks to ensure the engineer passes all cloud screening requirements, completes necessary training, and receives appropriate management approval before account creation. Only after meeting all eligibility requirements can a service team account be created for the requested environment. To maintain eligibility for a service team account, personnel must go through role-based training annually and rescreening every two years. Failure to complete or pass these checks results in eligibilities automatically being revoked.

Service team accounts don't grant any standing administrator privileges or access to customer content. When an engineer requires additional access to support Microsoft online services, they request temporary elevated access to the resources they require by using an access management tool called Lockbox. Lockbox restricts elevated access to the minimum privileges, resources, and time needed to complete the assigned task. If an authorized reviewer approves the JIT access request, the engineer is granted temporary access with only the privileges necessary to complete their assigned work. This temporary access requires multifactor authentication and is automatically revoked after the approved period expires.

JEA is enforced by eligibilities and Lockbox roles at the time of request for JIT access. Only requests for access to assets within the scope of the engineer's eligibilities are accepted and passed on to the approver. Lockbox automatically rejects JIT requests that are outside the scope of the engineer's eligibilities and Lockbox roles, including requests that exceed allowed thresholds.

## How do Microsoft online services use role-based access control (RBAC) with Lockbox to enforce least privilege?

Service team accounts don't grant any standing administrator privileges or access to customer content. JIT requests for limited administrator privileges are managed through Lockbox. Lockbox uses RBAC to limit the types of JIT elevation requests engineers can make, providing an additional layer of protection to enforce least privilege. RBAC also helps enforce separation of duties by limiting service team accounts to appropriate roles. Engineers supporting a service are granted membership to security groups based on their role. Membership in a security group doesn't grant any privileged access. Instead, security groups allow engineers to use Lockbox to request JIT elevation when required for supporting the system. The specific JIT requests an engineer can make are limited by their security group memberships.

## How do Microsoft online services handle remote access to production systems?

Microsoft online services system components are housed in datacenters geographically separated from the operations teams. Datacenter personnel don't have logical access to Microsoft online services systems. As a result, Microsoft service team personnel manage the environment through remote access. Service team personnel who require remote access to support Microsoft online services are only granted remote access after approval from an authorized manager. All remote access uses FIPS 140-2 compatible TLS for secure remote connections.

Microsoft online services use Secure Admin Workstations (SAW) for service team remote access to help protect Microsoft online service environments from compromise. These workstations are designed to prevent intentional or unintentional loss of production data, including locking down USB ports and limiting the software available on the Secure Admin Workstation to what is required for supporting the environment. Secure Admin Workstations are closely tracked and monitored to detect and prevent malicious or inadvertent compromise of customer data by Microsoft engineers.

Privileged access by Microsoft personnel follows a specific path through Microsoft-controlled TSGs with two-factor authentication. All access and activities through TSGs are closely monitored, and alerts and reports are used to identify any anomalous connections. Service teams also implement trend-based monitoring to ensure service health and detect abnormal usage patterns.

## How does Customer Lockbox add additional protection for customer content?

Customers can add an extra level of access control to their content by enabling Customer Lockbox. When a Lockbox elevation request involves access to customer content, Customer Lockbox requires approval from the customer as a final step in the approval workflow. This process gives organizations the option to approve or deny these requests and provides direct access control to the customer. If the customer rejects a Customer Lockbox request, access to the requested content is denied. If the customer doesn't reject or approve the request within a certain period, the request expires automatically without Microsoft obtaining access to customer content. If the customer approves the request, then Microsoft's temporary access to customer content is logged, auditable, and revoked automatically after the time assigned to complete the troubleshooting operation expires.

## Related external regulations and certifications

Microsoft regularly audits its online services for compliance with external regulations and certifications. For validation of controls related to identity and access control, see the following table.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.9.1: Business requirements of access control  A.9.2: User access management  A.9.3: User responsibilities  A.9.4: System and application access control  A.15.1: Information security in supplier relationships | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.9.1: Business requirements of access control  A.9.2: User access management  A.9.3: User responsibilities  A.9.4: System and application access control  A.15.1: Information security in supplier relationships | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | OA-2: Provisioning access  OA-7: JIT access  OA-21: Secure Admin Workstations and MFA | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | AC-2: Account management  AC-3: Access enforcement  AC-5: Separation of duties  AC-6: Least privilege  AC-17: Remote access | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.9.1: Business requirements of access control  A.9.2: User access management  A.9.3: User responsibilities  A.9.4: System and application access control  A.15.1: Information security in supplier relationships | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657) | CA-33: Account modification  CA-34: User authentication  CA-35: Privileged access  CA-36: Remote access  CA-57: Customer Lockbox Microsoft management approval  CA-58: Customer Lockbox service requests  CA-59: Customer Lockbox notifications  CA-61: JIT review and approval | January 30, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-32: Shared account policy  CA-33: Account modification  CA-34: User authentication  CA-35: Privileged access  CA-36: Remote access  CA-53: Third-party monitoring  CA-56: Customer Lockbox customer approval  CA-57: Customer Lockbox Microsoft management approval  CA-58: Customer Lockbox service requests  CA-59: Customer Lockbox notifications  CA-61: JIT review and approval | January 30, 2026 |
| [SOC 3](https://servicetrust.microsoft.com/DocumentPage/df97b5a6-9aef-4790-93a9-7401de219b3c) | CUEC-15: Customer Lockbox requests | January 30, 2026 |
