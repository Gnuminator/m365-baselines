---
source: https://learn.microsoft.com/compliance/assurance/assurance-resiliency-and-continuity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KiaGbSiMf0HLTcT1SVEeUI24V5Q="
last_modified: Fri, 04 Dec 2026 05:48:25 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-resiliency-and-continuity
sha256: e273c899d243be2d04f0af10fa8d08b5ba0365a08dd328988898d314fcd8b3dd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resiliency and continuity - Microsoft Service Assurance

## How does Microsoft ensure business continuity if a disaster or other threat to service availability occurs?

Microsoft's Enterprise Resilience and Crisis Management (ERCM) team oversees business continuity management and disaster recovery activities across Microsoft services and cloud offerings. Representatives from Microsoft business units coordinate with the ERCM team to develop business continuity plans and validate compliance with business continuity requirements.

The Business Continuity Management (BCM) lifecycle is at the core of our BCM methodology. This three-phase process is designed to be adaptable so it can be implemented by a wide variety of business models across Microsoft. It begins with an **Assessment** phase to identify critical processes and objectives that you should include in the business continuity program. The Assessment phase also requires a Business Impact Analysis (BIA). The **Planning** phase focuses on developing and implementing resilience and recovery strategies and documenting them in official business continuity plans. Finally, **Capability Validation** tests business continuity plans and their implementations to verify effectiveness and identify potential improvements.

Microsoft online services business continuity strategies use hardware, network, and datacenter redundancy. Data replication between datacenters provides high availability and reliability during a catastrophic incident. It also increases resilience to mundane incidents such as isolated hardware failure or data corruption.

## How does Microsoft test business continuity and disaster recovery plans?

Microsoft's Enterprise Resilience and Crisis Management (ERCM) policy stipulates that all Microsoft business continuity and disaster recovery plans must be tested, updated, and reviewed on an annual basis. Microsoft online services test their business continuity plans at least annually per ERCM policies. After Action reports are created and reviewed to validate, test results and inform plan updates in response to any problems discovered during testing.

To validate resilience and recovery strategies against a wide range of potential incidents, the ERCM Program defines multiple categories of test scenarios affecting people, locations, and technology. The level of validation required for each service is based on the service's criticality, with more critical services receiving more rigorous validation. Each Microsoft online service team tests their business continuity plan according to ERCM guidelines to measure the plan's effectiveness and the service team's readiness to execute the plan.

Per ERCM guidelines, annual reviews of business continuity plans and capability validation must take place within 12 months of the last review. Capability validation must include review of supporting documentation, such as the BIA, to ensure it remains accurate. Microsoft makes capability validation results for select Microsoft online services available to our customers through quarterly reports.

## How do Microsoft online services ensure system capacity meets demand?

Capacity planning helps service teams allocate the resources necessary to support Microsoft online service availability. Regular capacity planning is required as part of Microsoft's ERCM program. Service teams review capacity data during quarterly reviews, and during emergency situations that warrant more capacity review.

The raw data for capacity planning is maintained by each service team and includes metrics like system processing, memory, and hardware capacity. Scheduled reviews use a model of the system's current capacity and test it against projected needs in emergency situations. If the model indicates gaps in capacity, proposed changes to system capacity are submitted to service team leadership for review. Approved changes are incorporated into a new model before implementation by service team engineers.

## How do Microsoft online services maintain service availability during routine system failures?

Microsoft online services achieve service resilience through redundant architecture, data replication, and automated integrity checking. Redundant architecture involves deploying multiple instances of a service on geographically and physically separate hardware, providing increased fault-tolerance for Microsoft online services. Data replication ensures there are always multiple copies of customer data in different fault-zones, allowing critical customer data to be recovered if corrupted, lost, or even accidentally deleted by the customer. Automated integrity checking increases data availability by automatically restoring data impacted by many kinds of physical or logical corruption.

## Related external regulations and certifications

Microsoft regularly audits its online services for compliance with external regulations and certifications. For validation of controls related to resiliency and continuity, see the following table.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.17.1: Information security continuity  A.17.2: Redundancies | June 9, 2026 |
| [ISO 22301](https://servicetrust.microsoft.com/DocumentPage/c27bf3d3-edd1-408f-ab5c-2333a0af5df8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/46a30b69-e4ba-4fb6-b73e-451db3568aa5) | All controls | October 31, 2025 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | BC-1: Business continuity plans  BC-3: Business continuity and disaster recovery procedures  BC-4: BCDR testing  BC-7: Datacenter business continuity plans  BC-8: Datacenter business continuity testing  BC-9: Datacenter resiliency assessment  DS-5: Backup key service components  DS-6: Redundancy of critical components  DS-7: Automatic replication of customer data  DS-8: Backup schedule  DS-9: Backup restoration procedures  DS-11: Offsite backups  DS-14: Automatic restoration of customer services | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | CP-2: Contingency plan  CP-3: Contingency training  CP-4: Contingency plan testing  CP-6: Alternate storage site  CP-7: Alternate processing site  CP-9: Information system backup  CP-10: Information system recovery and reconstitution | June 26, 2026 |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) | A.17.1: Information security continuity  A.17.2: Redundancies | February 17, 2026 |
| [ISO 22301](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Certificate](https://servicetrust.microsoft.com/DocumentPage/b9e48445-142b-454f-a9e8-f99a9859c4eb) | All controls | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-49: Backup policies  CA-50: Business continuity  CA-51: Data replication | January 30, 2026 |
| [SOC 3](https://servicetrust.microsoft.com/DocumentPage/df97b5a6-9aef-4790-93a9-7401de219b3c) | CUEC-09: EXO email restoration | January 30, 2026 |

## Resources

- [Microsoft ERCM External Customer Statement, Enabling Customer Resilience in the Cloud, DR Plan Validation Report, and more.](https://servicetrust.microsoft.com/viewpage/BCPDR)

## Legal disclaimer

- [Enterprise business continuity legal disclaimer](assurance-ebcm-legal-disclaimer)
