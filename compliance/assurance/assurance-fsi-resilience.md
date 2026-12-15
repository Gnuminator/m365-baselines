---
source: https://learn.microsoft.com/compliance/assurance/assurance-fsi-resilience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gEDsS1saaScGp3F/6NllhWlSdJM="
last_modified: Sat, 05 Dec 2026 01:09:47 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-fsi-resilience
sha256: 8326937610d2c11b72761e6c09848c01ead2eb44281ca8afe3ab2ce7e0b67d10
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Strengthening operational resilience and reducing concentration risk in financial services - Microsoft Service Assurance

This article builds upon our [earlier blog](https://www.microsoft.com/industry/blog/financial-services/2023/07/27/6-steps-to-improve-operational-resilience-in-financial-services-with-the-microsoft-cloud/) which provides practical guidance on how to strengthen operational resilience and manage concentration risk in financial services institutions (FSIs).

To ensure consistency with existing and upcoming regulations, we incorporated into our approach the main regulatory guidance for FSIs, including ongoing consultations on the topic of operational resilience.

These include:

- [Financial Stability Board (FSB) consultation on enhancing third-party risk management and oversight (22 June 2023 FSB Consultation)](https://www.fsb.org/wp-content/uploads/P220623.pdf)
- [The EU Digital Operational Resilience Act (DORA)](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32022R2554)
- [UK SS1/21: Operational Resilience](https://www.bankofengland.co.uk/prudential-regulation/publication/2021/march/operational-resilience-impact-tolerances-for-important-business-services-ss) and [SS2/21 Outsourcing and Third Party Risk Management](https://www.bankofengland.co.uk/prudential-regulation/publication/2021/march/outsourcing-and-third-party-risk-management-ss)
- [UK CTP Regime: Critical third parties to the UK financial sector (PS16/24, SS6/24 & SS7/24)](https://www.bankofengland.co.uk/prudential-regulation/publication/2024/november/joint-foreword-critical-third-parties-to-the-uk-financial-sector)
- [US Interagency Guidance on Third-Party Relationships](https://www.dwt.com/-/media/files/blogs/financial-services-law-advisor/2023/06/202312340.pdf?la=en&amp;rev=85951c6e953245f3ba5788a1520410b3&amp;hash=C2ABB109D9ED7A43191B8DA527BE1909)
- [US Treasury Report on Cloud Computing](https://home.treasury.gov/system/files/136/Treasury-Cloud-Report.pdf)
- [Canada Third Party Risk Guidelines](https://www.osfi-bsif.gc.ca/Eng/fi-if/rg-ro/gdn-ort/gl-ld/Pages/b10_dft_2022.aspx)
- [Monetary Authority of Singapore's establishment of a Cloud Resilience Forum](https://www.mas.gov.sg/news/media-releases/2023/mas-establishes-financial-sector-cloud-resilience-forum)
- [2021 IOSCO Principles on Outsourcing](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD687.pdf)

Our approach aligns with the listed publications and will be updated over time. Our objective is to help customers grow and innovate in a responsible and compliant way, in line with existing and future FSI regulations.

## Overview

When financial services institutions use cloud technology, operational resilience and concentration risk are connected. Various regulations address this connection by strengthening operational resilience. Both concerns involve a wide set of measures, including identifying and monitoring critical third-party relationships, requirements to strengthen risk governance and management, and guidance around business continuity and exit planning.

We help financial services institutions address and strengthen their operational resilience so they can manage concentration risk at the enterprise level in a way that aligns with regulatory guidelines. It's important to address this topic holistically and consider all third-party relationships. The use of cloud services and dependencies on on-premises software products must be maintained and kept secure. Additionally, regulatory guidance commonly addresses subcontracting in relation to critical functions.

In the [22 June 2023 FSB Consultation](https://www.fsb.org/wp-content/uploads/P220623.pdf), a critical service is defined as a service whose failure or disruption could significantly impair a financial institution's viability, critical operations, or its ability to meet key legal and regulatory obligations. These services are the primary focus when managing concentration risk.

**Concentration is different from concentration risk**. Concentration of third-party dependencies is common today across many critical financial services institution services, and it might not be feasible to eliminate it. For example, consider the broad usage of financial information networks like Bloomberg or Thomson Reuters, and software publishers such as IBM and Oracle. Complete substitution would be challenging. You can devise an exit plan for a specific third-party service, but it becomes difficult to discontinue all use of a third-party solution for large financial institutions. Therefore, focus on reducing concentration risk so that it stays within your organization's risk tolerances.

While some of these examples are already systemically important, they're not often perceived as carrying elevated levels of concentration risk because they're distributed across multiple locations that are geographically dispersed. As a result, most failures only have a limited (nonglobal) impact. They also offer the highest levels of resilience through state-of-the-art design such as secure and resilient operations, use of automation, and implementation of Zero Trust. Multiple independent third parties confirm these designs through various certification processes. This collective set of measures brings down the overall risk profile even though, at a firm level, concentration is still in place.

**Financial services institutions must focus on strengthening operational resilience**, and they must do it in a way that aligns with regulations and guidelines. Regulations don't require financial services institutions to deploy hybrid or multicloud solutions. Instead, they take a principled, risk-based, and technology neutral approach to addressing concentration risk. These risks might also exist in an on-premises environment.

Beyond operational aspects, regulations also highlight nonoperational risks in relation to outsourcing, particularly financial insolvency risks and resolution approaches. You can't manage nonoperational risks through technological measures. Instead, address them with legal measures during the contracting phase and by invoking the exit strategy.

## A six-step approach for managing operational risk in financial services

Before making critical choices on how to manage operational risks, consider several elements. Use this six-step approach to address concentration risk and strengthen operational resilience:

![Managing operational resilience in financial services](../media/assurance-fsi-operational-resilience.png)

### Step 1 - Update cloud risk governance

Cloud technology in financial services regulation today is mainly governed by third-party outsourcing guidelines that apply specifically in this context, with different sets of regulation applying to the on-premises ICT environment. More recent consultations, as referenced in the introduction, **take a holistic approach when it comes to strengthening operational resilience**. For instance, draft regulations such as DORA and the DORA ICT RMF don't only apply to on-premises but also consider the use of ICT third-party service providers as an integral part of their framework.

Additionally, as described in the June 22, 2023 FSB Consultation, **the primary focus is on critical services**. We also see this focus in other regulations such as DORA. The focus on critical services is necessary because otherwise the scope of services to assess becomes too broad as technology services become increasingly interconnected.

Therefore, we recommend that firms revisit internal risk governance frameworks and holistically incorporate these new operational resilience measures with a focus on critical services, incorporating various guidelines on third-party or cloud outsourcing to ensure compliance.

Some appropriate questions to ask in this context include:

1. Have clear organizational risk tolerances been defined?
2. Which services are business critical?
3. What plausible to real threat scenarios might impact these services?
4. What is my firm's overall risk appetite?

Risk governance frameworks must also be updated annually to ensure continued compliance in a rapidly evolving regulatory landscape.

The regulations and guidelines from the introduction align to these questions as a starting point when it comes to strengthening operational risk. To account for these requirements across jurisdictions, Microsoft has created an extensive set of [Financial Services Compliance Checklists](https://servicetrust.microsoft.com/Viewpage/FinancialServices2) to help customers self-assess regulations in various countries and regions when it comes to the use of cloud technology. These checklists feature regulatory mappings and point to specific information relevant when assessing the use of Microsoft cloud technology.

In addition, the [Compliance Program for Microsoft Cloud](https://www.microsoft.com/security/business/services/compliance-program-microsoft-cloud) is designed to help risk and compliance functions across all three lines of defense in complying with these regulations and in addressing overall risks related to the use of cloud. The program offers both proactive and reactive features, offering a premium support channel for risk stakeholders.

### Step 2 - Identify concentration

The higher the level of concentration of services with a single third-party provider, the higher the potential adverse impact if something goes wrong. This risk is referred to as concentration risk. Because of this risk, organizations need to have a clear understanding of all dependencies between business processes, ICT platforms, software, and third-party relationships.

Mapping these dependencies is typically performed as part of the business impact analysis (BIA). Once you identify and map all third-party relationships to critical use cases, you can identify the level of concentration of critical services with a single third-party provider. This view enables firms to identify where they must focus when managing concentration risk.

For Microsoft Cloud services, you can identify potential concentrations for critical workloads by [reviewing subscription and tenant IDs in the Azure portal](/en-us/azure/azure-portal/get-subscription-tenant-id). Firms can also [view and filter Azure resource information](/en-us/azure/azure-portal/manage-filter-resource-views) that can help provide a detailed understanding of which services are being used within an organization. This information is exportable and can be correlated against internal BIA information to help identify critical dependencies in real-time. For Microsoft 365, firms can also [generate reports](/en-us/microsoft-365/admin/activity-reports/activity-reports) in the Admin Center both on purchased licenses and on activity.

### Step 3 – Assess alternatives

Once your firm understands its dependencies and how they relate to critical use cases, address the associated concentration risk. Start by identifying a short list of feasible alternatives that you can investigate further. Consider the following questions:

- Which practical alternatives exist across on-premises, hybrid, multi-sourcing, and full cloud?
- What are the drawbacks and benefits of each?
- How do their risk profiles compare with each other? How resilient is each alternative?
- Which ones best fit the organization's risk appetite and cloud strategy?
- When planning an exit, is a full vendor exit possible and desirable? What alternatives can you consider?

**Concentration risk is an aggregate term pointing to the higher impact an adverse event would have on one or more critical services**. When assessing such risks, evaluate each of the underlying threat scenarios. This evaluation leads to a nuanced view that includes both benefits and drawbacks associated with concentration of services. Threat factors to consider include data center disasters, hardware failures, network outages, cyber-attacks, faulty changes and upgrades, and human errors. For each of these threats, carefully consider appropriate mitigating measures. Consider mitigation costs, complexity, and availability of in-house skills when choosing the best solution for addressing concentration risk.

In some cases, it might be possible and even desirable to maintain concentration so your firm can maximally strengthen resilience. **Rather than trying to remove the third-party dependency entirely, focus on strengthening operational resilience** by addressing the underlying threat scenarios associated with concentration risk (for example: a regional data center disaster event). You can often address these scenarios easily and with fewer drawbacks by (i) reducing the probability that the threat event occurs and (ii) limiting its impact by reducing concentration:

1. **Reducing probability** is achieved by strengthening resilience in the solution design. A robust set of risk management procedures can enhance operational resilience despite concentration of critical functions with a single third-party provider. Measures might include running on state-of-the-art infrastructure, running a zero-trust security model, patching systems with the latest updates, ensuring business continuity measures are set up and proven to work, and deploying modular and open-source technologies (for example: containers). Each of these measures contributes towards obtaining a maximally resilient environment.
2. **Limiting impact by reducing concentration at lower levels** is achieved by designing your services to operate across multiple availability zones in an active/active configuration; by ensuring sufficient redundancies and recovery mechanisms are in place (for instance backups), and by leveraging geo-redundant designs. Such configurations not only result in higher resilience and better SLAs, but also help to mitigate against threats such as the loss of a single data center or even an entire region due to their distributed nature. The impact of threats can be reduced, hereby also reducing concentration risk, in some cases even going beyond what is feasible in on-premises or hybrid scenarios.

In conclusion, **if a full cloud topology offers higher resilience compared to alternatives, it also effectively reduces concentration risk even though concentration itself isn't diminished**. This outcome can be both acceptable and even desirable.

Incorporate this operating model into a corporate cloud policy. This policy provides guidance to business and ICT teams on what the preferred topology is for an organization and which elements to consider as part of their solution design. Another reason to consider this policy is because strategic alliances are often made with one or more cloud providers for the delivery of ICT third-party services and approaches for managing associated risks are often managed at a higher level.

### Step 4 – Design for resilience

At this stage, your ICT technology, security, and operations teams dive deep into the solution design by building the conclusions and requirements from previous steps into individual user cases.

ICT teams must ensure that they configure and design applications to be secure and resilient by default. This approach means ensuring that solutions are reliable, secure, free from single points of failure, and potentially leverage availability zones to establish recovery time objectives (RTOs), recovery point objectives (RPOs), and service levels (SLAs) as required by the business. Implementing backups where necessary, updating business continuity, and exit plans are also part of the process.

To maximize the end-to-end SLAs with Microsoft cloud technology, review our [SLAs for Microsoft Online Services](https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services). You'll find that SLAs vary by service and depend on customer design choices, with higher SLAs for deployments across multiple availability zones. By choosing the right design, customers can achieve a 99.999% monthly availability SLA in the cloud.

Ensuring a strong and secure-by-default design is no easy task. There's a risk that ICT teams leave weaknesses or make errors during their implementations. This challenge is why we offer guidance on best practices when deploying on the Microsoft cloud.

SaaS services such as Microsoft 365 and Dynamics 365 are designed from the ground up to maximize resilience and minimize disruption of these cloud services. We built-in redundancies for services such as Exchange, SharePoint, OneDrive, Teams, and Microsoft Entra. We designed the service in a way that it can operate with multiple layers of abstraction between the hardware and data center layers. Details on how this works are in our [service assurance documentation](assurance-resiliency-and-continuity) here on Microsoft Compliance.

We also offer guidance on [how to deploy ransomware protection for your Microsoft 365 tenant](/en-us/microsoft-365/solutions/ransomware-protection-microsoft-365) by leveraging built-in versioning and restore capabilities of Microsoft 365. When configured correctly, this protection might be sufficient for your organizations. However, many large enterprises seek capabilities to recover and restore from any incident – including ransomware attacks – in a more granular way and across extended time spans. This need is where [Microsoft 365 backup](https://adoption.microsoft.com/microsoft-365-backup-storage/) comes in. It helps to recover quickly with frequent recovery points and fast bulk recovery times. It's available both as a Microsoft service and through some partners who might offer additional features to address your needs. You can find [recognized partner solutions](https://adoption.microsoft.com/microsoft-365-backup-storage/#partners) built on the Microsoft 365 Backup Storage platform here. You can also read about how to make a backup solution procurement decision in this [whitepaper](https://adoption.microsoft.com/files/microsoft-365-backup/Microsoft-365-Backup_Best-practices-whitepaper.pdf). Solutions that rely solely on an exported copy of your Microsoft 365 data struggle to provide sufficient recovery time performance to help you regain business operations after a resilience-impacting event. Consider the performance of the solution you procure carefully so that you are best positioned to meet DORA requirements.

Things can become complex when a solution is built on Azure (IaaS). Therefore, Microsoft created the [Microsoft Azure Well-Architected Framework](/en-us/azure/well-architected/) to provide additional guidance on how to design for reliability and security. Microsoft provides resources to aid firms in implementing high resilience scenarios, including an [overview of the Azure reliability](/en-us/azure/well-architected/resiliency/overview), the [overview of Azure security](/en-us/azure/well-architected/security/overview), and review the concepts of [Azure Availability Zones and Regions](/en-us/azure/architecture/high-availability/building-solutions-for-high-availability). Other aspects to consider include establishing [operational excellence](/en-us/azure/well-architected/devops/overview) and, to a lesser extent, optimizing cost and performance.

A lot of attention must go to overall security, especially in financial services. We recommend evaluating our [Security in the Microsoft Cloud Adoption Framework for Azure](/en-us/azure/cloud-adoption-framework/secure/), which provides core principles and practical guidance on how to address today's cybersecurity threats most effectively on our cloud. It also includes links to reference architectures and security baselines for different use cases.

Finally, ICT teams should deploy cloud resources in a way that meets all regulatory and internal policy requirements. [Azure Governance](/en-us/azure/governance/azure-management) helps firms implement these regulatory and internal control requirements by enforcing such policies to Azure cloud resources. In addition, firms can review our [introduction to Azure hybrid and multicloud](/en-us/azure/cloud-adoption-framework/scenarios/hybrid/), which helps support hybrid and multicloud deployments.

### Step 5 – Test business continuity plan

The process of business continuity planning and testing is well established in regulated FSIs. The focus in this step is on evaluating the impacts that might cause disruption of the third-party outsourcing (use of Microsoft cloud) on this process. A good example of testing is addressed in Article 26 *Testing of the ICT business continuity plans* of the [DORA draft RTS on ICT risk management tools methods processes and policies](https://www.eba.europa.eu/sites/default/documents/files/document_library/Publications/Consultations/2023/Consultation%20Papers%20on%20DORA/1056510/CP%20-%20Draft%20RTSs%20ICT%20risk%20management%20tools%20methods%20processes%20and%20policies.pdf).

There's an aspect of shared responsibility to this, and our [Microsoft resiliency and continuity overview](assurance-resiliency-and-continuity) helps customers prepare for disaster scenarios. It offers specific guidance for each Microsoft cloud service, including how Microsoft deals with business continuity for each service and guidance on how customers can leverage Microsoft cloud services to prepare for disaster events.

Business continuity should be tested regularly by financial firms when using Microsoft Cloud as the responsibility follows [the shared responsibility model](assurance-risk-assessment-guide). For SaaS solutions such as Microsoft 365 and for some Azure services, Microsoft is responsible for performing these tests at regular intervals. For more insights, customers may review Microsoft's [quarterly Business Continuity and Disaster Recovery Plan Validation Report](https://servicetrust.microsoft.com/DocumentPage/874c248e-571e-41c3-a2ec-a5ba88490b01) that Microsoft publishes on its [Service Trust Portal](https://servicetrust.microsoft.com/viewpage/BCPDR) under the Business Continuity and Disaster Recovery section for more insights on how specific Microsoft cloud services have performed.

### Step 6 – Prepare exit plans

You can't manage some threat scenarios with business continuity plans or technical resiliency measures. These scenarios include the risk of bankruptcy or resolution of the third-party provider. An exit plan helps you deal with these catastrophic scenarios. It complements having tested business continuity plans.

Every organization should have an overall exit strategy and individual exit plans for its critical use cases. Several regulations and future guidelines ground this approach.

[Section 3.7 of the June 23 FSB Consultation](https://www.fsb.org/wp-content/uploads/P220623.pdf) offers helpful guidance pointing to elements of an exit strategy and exit plans such as: *(i)* contractually agreeing on transition periods to minimize the risk of disruption; *(ii)* ensuring that logical and physical assets including data and applications are returned in a cost-effective and timely manner; and *(iii)* having contractual provisions relating to the ownership, maintenance, preservation, and long-term availability of records as appropriate.

[DORA Article 28 (8)](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32022R2554) also requires that firms develop exit strategies for ICT services supporting critical or important functions. Similarly, the UK PRA's [Supervisory Statement SS2/21 on Outsourcing and third party risk management of March 2021](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2021/ss221-march-21.pdf) has an extensive description of exit planning requirements in section 10 and also introduces the concept of stressed exits. Financial firms in these jurisdictions must evaluate these guidelines and put in place adequate contractual arrangements that can support the execution hereof, for instance by requiring mandatory transition periods during which ICT third-party service providers continue providing relevant services (example: DORA Article 30.3.f references the contractual establishment of a mandatory adequate transition period).

A [technical paper written by the European Banking Federation in June 2020](https://www.ebf.eu/priorities/innovation-cybersecurity/cloudbanking/) describes some of the ways exit plan testing can be achieved for financial institutions in line with EBA Guidelines.
