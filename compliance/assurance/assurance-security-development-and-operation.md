---
source: https://learn.microsoft.com/compliance/assurance/assurance-security-development-and-operation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OMr5D2olmgnMS/Ff8fDJv1UMU+E="
last_modified: Sat, 05 Dec 2026 08:23:10 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-security-development-and-operation
sha256: db6906d19299fef77397c5cf36da003c3048d85c9f2d9ff23ab424a949c10001
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security development and operations overview - Microsoft Service Assurance

## How does Microsoft implement secure development practices?

Microsoft's Security Development Lifecycle (SDL) is a security assurance process focused on developing and operating secure software. The SDL provides detailed, measurable security requirements for developers and engineers at Microsoft to reduce the number and severity of vulnerabilities in our products and services. All Microsoft software development teams must follow SDL requirements, and we continuously update the SDL to reflect the changing threat landscape, industry best practices, and regulatory standards for compliance.

## How does Microsoft's SDL improve application security?

Think of the SDL process at Microsoft in terms of five phases of development: requirements, design, implementation, verification, and release. It starts by defining software requirements with security in mind. We ask security-relevant questions about what the application must accomplish. For example, does the application need to collect sensitive data? Will the application perform sensitive or important tasks? Does the application need to accept input from untrusted sources?

After identifying relevant security requirements, we design our software to incorporate security features that meet these requirements. Our developers implement SDL and design requirements in the code, which we verify through manual code review, automated security tooling, and penetration testing. Finally, before code can be released, new features and material changes undergo final security and privacy review to ensure all requirements are met.

For more information on the SDL, see [Microsoft Security Development Lifecycle](assurance-microsoft-security-development-lifecycle).

## How does Microsoft test source code for common vulnerabilities?

To support our developers in implementing security requirements during code development and after release, Microsoft provides a suite of secure development tools to automatically check source code for security flaws and vulnerabilities. Microsoft defines and publishes a list of approved tools for our developers to use, such as compilers and development environments, along with the built-in security checks that execute automatically within Microsoft build pipelines.

Before code can be checked into a release branch, the SDL requires manual code review by a separate reviewer. Code reviewers check for coding errors and verify that code changes meet SDL and design requirements, pass functional and security tests, and perform reliably. They also review associated documentation, configs, and dependencies to ensure code changes are documented appropriately and don't cause unintended side effects. If a reviewer finds problems during code review, they can ask the submitter to resubmit the code with suggested changes and additional testing. Code reviewers can also block check-in entirely for code that doesn't meet requirements. Once the code is satisfactory, the reviewer provides approval, which is required before code can proceed to the next deployment phase.

In addition to secure development tools and manual code review, Microsoft enforces SDL requirements by using automated security tooling. Many of these tools are built into the commit pipeline and automatically analyze code for security flaws as it's checked in and as new builds are compiled. Examples include static code analysis for common security flaws and credential scanners that analyze code for embedded secrets. Issues uncovered by automated security tools must be fixed before new builds can pass security review and be approved for release.

## How does Microsoft manage open-source software?

Microsoft uses a high-level strategy for managing open-source security. This strategy uses tools and workflows designed to:

- Understand which open-source components are in our products and services.
- Track where and how those components are used.
- Determine whether those components have any vulnerabilities.
- Respond properly when vulnerabilities affect those components.

Microsoft engineering teams are responsible for the security of all open-source software included in a product or service. To achieve this security at scale, Microsoft built essential capabilities into engineering systems through Component Governance (CG). CG automates open-source detection, legal requirement workflows, and alerting for vulnerable components. Automated CG tools scan builds at Microsoft for open-source components and associated security vulnerabilities or legal obligations. Discovered components are registered and submitted to the appropriate teams for business and security reviews. These reviews evaluate any legal obligations or security vulnerabilities associated with open-source components and resolve them before approving components for deployment.

## Related external regulations and certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following table for validation of controls related to security development and operation.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.12.1.2: Change management controls  A.14.2: Security in development and support processes | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.12.1.2: Change management controls  A.14.2: Security in development and support processes | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | SDL-1: Security Development Lifecycle (SDL) methodology  SDL-2: Security control requirements documented in releases  SDL-4: Segregation of test and production environments  SDL-6: Malware scans on source code builds  SDL7: Semi-annual SDL review | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | SA-3: System Development Life Cycle | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.12.1.2: Change management controls  A.14.2: Security in development and support processes | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-03: Risk management  CA-18: Change management  CA-19: Change monitoring  CA-21: Change testing  CA-38: Baseline configurations  CA-46: Security review | January 30, 2026 |

## Resources

- [Microsoft's Security Development Lifecycle](https://www.microsoft.com/securityengineering/sdl)
