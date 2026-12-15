---
source: https://learn.microsoft.com/compliance/assurance/assurance-governance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xLc39GldyeTA1JwfloEPHhWKAUs="
last_modified: Fri, 04 Dec 2026 06:55:52 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-governance
sha256: b2e1c2ca9f5e317340351af944730808ce8f1a5d300819ab9c77bad4383cf926
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Governance, risk, and compliance overview - Microsoft Service Assurance

## How does Microsoft provide effective security governance across the enterprise?

Microsoft understands that effective security policies must be implemented consistently across the enterprise to protect Microsoft information systems and customers. Security policies must also account for variations in business functions and information systems to be universally applicable. To meet these requirements, Microsoft implements a comprehensive security governance program as a part of the Microsoft Policy Framework. Security governance falls under the Microsoft Security Policy (MSP).

The MSP organizes Microsoft's security policies, standards, and requirements so they can be implemented across all Microsoft engineering groups and business units. Individual business units are responsible for specific implementations of Microsoft security policies. For example, Microsoft 365 documents its security implementations in the Microsoft 365 Information Security Policy and the related Microsoft 365 Control Framework. Azure and Dynamics 365 document their security implementations in the Standard Operating Procedures (SOPs) and the Azure Control Framework. These security implementations align with the goals and objectives of the MSP.

Microsoft's security governance program is informed by and aligns with various regulatory and compliance frameworks. Security requirements constantly evolve to account for new technologies, regulatory and compliance requirements, and security threats. Because of these changes, Microsoft regularly updates its security policies and supporting documents to protect Microsoft systems and customers, meet its commitments, and maintain customer trust.

## How do Microsoft online services implement the Microsoft Security Policy (MSP)?

Microsoft 365 documents security implementations in the Microsoft 365 Information Security Policy. This policy aligns with the Microsoft Security Policy and governs the Microsoft 365 information system, including all Microsoft 365 environments and all resources involved in the collection, processing, maintenance, use, sharing, dissemination, and disposal of data. Similarly, Azure and Dynamics 365 use the Microsoft Security Policy to govern their information system.

The information systems include the following components governed by the Microsoft 365 Information Security Policy (for Microsoft 365) and the Microsoft Security Policy (for Azure and Dynamics 365):

- Infrastructure: The physical and hardware components of Azure, Dynamics 365, and Microsoft 365 systems (facilities, equipment, and networks)
- Software: The programs and operating software of Azure, Dynamics 365, and Microsoft 365 systems (systems, applications, and utilities)
- People: The personnel involved in the operation and use of Azure, Dynamics 365, and Microsoft 365 systems (developers, operators, users, and managers)
- Procedures: The programmed and manual procedures involved in the operation of Azure, Dynamics 365, and Microsoft 365 systems
- Data: The information generated, collected, and processed by Azure, Dynamics 365, and Microsoft 365 systems (transaction streams, files, databases, and tables)

The Microsoft 365 Information Security Policy is supplemented by the Microsoft 365 Control Framework. The Microsoft 365 Control Framework details the minimum-security requirements for all Microsoft 365 services and information system components. It also references the legal and corporate requirements behind each control. The framework includes control activity names, descriptions, and guidance to ensure effective control implementations by service teams. Microsoft 365 uses the control framework to track control implementations for internal and external reporting. Similarly, Azure and Dynamics 365 record control implementations in the Azure Control Framework.

## How do online services limit and track exceptions to established policies and procedures?

All exceptions to the Control Frameworks must have legitimate business justification and be approved by an appropriate governance entity within each online services team. Depending on the scope of the exception and the potential risk it represents, approval for exceptions might need to be obtained from a corporate vice president or higher. Teams manage exceptions in a tracking tool where they review and approve exceptions for continued relevance.

## How does Microsoft assess and manage risk across the enterprise?

Risk management is the process of identifying, assessing, and responding to threats or events that can impact company or customer objectives. Risk management at Microsoft is designed to anticipate new threats and provide ongoing security for our cloud systems and the customers who use them.

Microsoft's risk management aligns to the Enterprise Risk Management (ERM) framework. ERM enables the overall enterprise risk management process and works with management across the enterprise to identify and ensure accountability for Microsoft's most significant risks.

![Risk management structure.](../media/assurance-risk-management-structure.png)

Microsoft ERM enables common risk management principles across the enterprise so business units can independently facilitate consistent and comparative risk assessments. This coordination gives Microsoft the ability to aggregate and report risk information in a consolidated manner for management. ERM provides business units in Microsoft with common methodologies, tools, and goals for the risk management process. Microsoft 365 and other engineering groups and business units use these tools to conduct individual risk assessments as part of their own risk management programs under the guidance of ERM.

## How do Microsoft online services work with ERM?

Each online service follows ERM guidance to manage risks across Microsoft services. The program focuses on aligning the ERM framework with existing Microsoft engineering, service operations, and compliance processes, making the Risk Management program more effective and efficient. Each online service's risk management activities ultimately roll up into and inform the ERM process.

As part of risk assessment activities, each online service analyzes design and operating effectiveness of controls implemented as part of the Microsoft Controls Framework (Framework). The Framework is a rationalized set of controls that, when properly implemented along with supporting compliance activities, allows engineering teams to comply with key regulations and certifications.

## How do online services keep security and compliance requirements updated?

Governance, Risk, and Compliance teams of each online service (GRC) work to maintain the Control Framework on an ongoing basis. Several scenarios may require the GRC team to update the control framework, including changes in relevant regulations or laws, emerging threats, penetration test results, security incidents, audit feedback, and new compliance requirements. When a framework change is required, the Trust team identifies key stakeholders responsible for approving and implementing the change to ensure it is feasible and doesn't cause unintended issues with online services. Once the GRC team and relevant stakeholders agree on what the change requires, the workloads responsible for implementing the change set target completion dates and work to implement the change within their respective services. After implementation targets are met, the Trust team updates the control framework with the new or updated controls.

## Related external regulations and certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following table for validation of controls related to governance, risk, and compliance.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.5: Information security policies  A.18.1: Compliance with legal and contractual requirements  A.18.2: Information security reviews | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3?command=Download&amp;downloadType=Document&amp;downloadId=a3bca0ac-867d-4204-b66b-13665f5f1e8d&amp;tab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb&amp;docTab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb_ISO_Reports) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.5: Information security policies  A.18.1: Compliance with legal and contractual requirements  A.18.2: Information security reviews | June 9, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/0ab61d82-abd5-42fe-a950-eab7390585dc) | A.5: Information security policies | June 9, 2026 |
| [ISO 22301](https://servicetrust.microsoft.com/DocumentPage/c27bf3d3-edd1-408f-ab5c-2333a0af5df8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/89e00637-1937-4dd0-8081-9ed95b1ae242) | 6.1.1: Determining risks and opportunities  6.1.2: Addressing risks and opportunities | October 31, 2025 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e) | IS-1: Microsoft security policy  IS-2: Microsoft security policy review  IS-3: Security roles and responsibilities | May 26, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | C5-1: Standard operating procedures  IS-1: Microsoft security policy  IS-2: Microsoft security policy review  IS-3: Security roles and responsibilities  SOC2-14: Confidentiality and non-disclosure agreements  SOC2-18: Statutory, regulatory, and contractual requirements  SOC2-19: Cross-functional compliance program  SOC2-20: ISMS program  SOC2-26: Annual risk assessment | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | CA-2: Security assessments  CA-5: Plan of action and milestones  PL-2: System security plan  RA-3: Risk assessment | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.5: Information security policies  A.18.1: Compliance with legal and contractual requirements  A.18.2: Information security reviews | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657) | CA-03: Risk management | January 30, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-02: Governance, risk, and compliance team responsibilities  CA-03: Risk management  CA-11: Policy framework updates  CA-17: Microsoft security policy  CA-24: Internal risk assessment  CA-25: Control framework updates | January 30, 2026 |

## Resources

- [Microsoft Security Policy](https://servicetrust.microsoft.com/DocumentPage/3c729a59-3f5e-4f3a-be88-b0e7513ae7e8)
- [Microsoft Security Program Policy](https://servicetrust.microsoft.com/DocumentPage/13cd3970-c47f-4b5b-af1b-658ca6dce970)
