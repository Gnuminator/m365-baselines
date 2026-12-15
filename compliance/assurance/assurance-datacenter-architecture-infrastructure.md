---
source: https://learn.microsoft.com/compliance/assurance/assurance-datacenter-architecture-infrastructure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "q0WdYSbUPBb/k0YiHNtjkoxJC3I="
last_modified: Fri, 04 Dec 2026 08:09:48 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-datacenter-architecture-infrastructure
sha256: 14d0ceaf63d794cfd96a98a2e2e6ac7925ec8b4b92ec288a060a4af3939cb11f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Datacenter architecture and infrastructure - Microsoft Service Assurance

Microsoft datacenters implement a defense-in-depth strategy. They use multiple layers of safeguards to reliably protect our cloud architecture and supporting infrastructure. Redundancy is built into all systems at multiple levels to support datacenter availability.

Microsoft has highly secured datacenter facilities spread worldwide. This distributed datacenter infrastructure supports thousands of online services. This globally distributed infrastructure brings applications closer to users, preserves data residency, and offers comprehensive compliance and resiliency options for customers.

Regions are sets of datacenters that interconnect through a massive and resilient network. Geographies organize regions, so customers with specific data-residency and compliance needs can keep their data and applications close. Built-in fault tolerance allows geographies to withstand complete region failure through their connection to the dedicated, high-capacity networking infrastructure.

Physically separate locations within a region are availability zones. Each availability zone consists of one or more datacenters equipped with independent power, cooling, and networking. Availability zones let mission-critical applications run with high availability and low-latency replication.

The following figure shows how the global infrastructure pairs region and availability zones within the same data residency boundary for high availability, disaster recovery, and backup.

![Data residency boundaries.](../media/assurance-data-residency-boundary.png)

Geographically distributed datacenters enable Microsoft to bring services closer to customers, reduce network latency, and allow for geo-redundant backup and failover.

## Availability

Microsoft datacenters provide 99.999% availability to meet customer SLAs and service needs. Microsoft invests significantly in the global operations, management, networks, and sustainability of facilities that deliver services 24x7x365.

## Compliance standards and requirements

Microsoft has invested over $15 billion building our global infrastructure and over $9 billion in research and development to increase efficiency and drive innovation. As a result, Microsoft's datacenters evolve at a more rapid pace than many facilities in the industry. They don't follow prescriptive requirements outlined by traditional datacenter standards. In addition to the wealth of operational insight that comes with running one of the world's largest datacenter portfolios, Microsoft uses IEEE Gold Book data and third-party reliability simulation software to continuously improve our datacenter design standards. Microsoft datacenters undergo extensive audits as part of several regulatory audits outlined in the compliance portfolio. You can evaluate the level of maturity in Microsoft datacenters through the compliance portfolio and, for resiliency specifically, the ISO 22301 certification.

While Microsoft operates programs in alignment with the spirit of the ANSI/TIA-942 Telecommunications Infrastructure of Datacenters Standard, portions of this standard don't apply to Microsoft or conflict with other regulatory and/or country/region specific requirements. Moreover, Microsoft uses a more performance-based approach to match customer needs.

## Data and network redundancy

Critical datacenter facilities use multiple layers of redundant systems to sustain faults and minimize service disruptions. Locally redundant storage at the disk level protects data within a region, with geo-redundant storage providing intra-region redundancy. To ensure reliable network communications, Microsoft owns and utilizes diverse fiber routes and redundant hardware to protect critical components from failure or service disruption.

Geo-replication provides redundancy to alternate geographic locations. Data durability comes from synchronously replicating data across multiple databases in different datacenters. Restoration tests run for all backup data owned by the cloud. Disaster recovery comes from asynchronous replication to a datacenter in a different geographical region.

## Capacity

Cloud Operations is a dedicated capacity team that forecasts future requirements to ensure necessary capacity is structured and available for customer and internal use. Systems are monitored to ensure acceptable service performance, availability, service utilization, storage utilization, network latency, and audit log capacity. Microsoft also protects datacenters against the effects of denial-of-service attacks on bandwidth, transactional capacity, and storage capacity.

All service teams include capacity planning as a key feature of their datacenter models and data replication plans to ensure that there's necessary capacity for information processing, telecommunications, and environmental support.

## Power

Microsoft's datacenters have dedicated 24x7 uninterruptible power supplies (UPSs) and emergency power support, which includes on-site generators that provide backup power. Regular maintenance and testing happen for both the UPS and generators, and operations teams have contractual agreements with local vendors for emergency fuel delivery. Datacenters also have a dedicated Facility Operations Center to monitor power systems, including critical electrical components.

Microsoft datacenters have protective spaces and appropriate labeling for cables. The power infrastructure equipment is placed in environments that protect from environmental risks. All portable online services' assets must be locked or fastened in place to provide protection against theft or movement damage. Power cables run under the floors, overhead in cable trays, and within cabinets for protection from moving parts and accidental damage. All electrical spaces are behind card readers or extra key locks as appropriate. Access hallways, exterior entrances, and equipment yards are all monitored via video surveillance. Power systems also use redundancy as a form of protection, with multiple power/utility feeds into the facility and generators and UPS systems.

A long-term alternate power supply is implemented for the information system that can maintain power in a minimally required operational capability. When power fails or drops to an unacceptable voltage level, UPS systems instantly come online. This power runs the servers until the generators can take over. Emergency generators provide backup power for extended outages, planned maintenance, and can operate the datacenter with on-site fuel reserves if a natural disaster occurs.

Microsoft datacenters (both leased and fully managed) implement emergency lighting in the form of overhead emergency lighting on dedicated circuits backed up by UPS and generator systems. Automatic emergency lighting is implemented in accordance with the National Fire and Protection Association (NFPA) Life Safety Code or the applicable local code/law. If utility power is lost, the emergency lighting automatically switches to power provided by the UPS and generator systems. The emergency lighting systems within the datacenters undergo routine maintenance to ensure that they remain in proper working order.

## Maintenance

System maintenance policy and procedures are in place in accordance with *Microsoft's Online Services Physical and Environmental Security Standard*. All Microsoft equipment and systems are regularly maintained to guarantee operational efficiency. Maintenance of any equipment or system must follow the manufacturer's recommendations, be carried out by authorized personnel, and be recorded in a maintenance ticket.

Two asset teams maintain different types of systems:

- **Critical Environment (CE)** team:

    - The CE team provides facility management for electrical, mechanical, and physical systems that comprise the operating infrastructure of the facility. The CE team schedules, performs, documents, and reviews all maintenance activities performed on CE components. Microsoft datacenters rely on a computerized system to manage maintenance schedules and work orders.
    - Datacenter management (DCM) is responsible for all CE maintenance that is performed either on site or remotely. CE maintenance is prescribed in required step-by-step documents called Methods of Procedure (MOP). MOPs are reviewed and approved by datacenter management before any work begins.
- **Site Services** team:

    - The Site Services team provides the servicing of Microsoft online service assets located at the Microsoft datacenter. The DC Site Services team provides a smart hands and break fix service for assets belonging to properties provisioning services from the datacenter. For example, assets requiring physical maintenance could request smart hands service from the DC Site Services team. All Site Services work on Microsoft assets is scheduled, performed, documented, and reviewed in work tickets within the workflow ticketing tool, and no work can occur without an approved work ticket.
    - The Technical Program Manager (TPM) and DCM team are responsible for all Site Services work that occurs in the datacenter and work that requires the asset to be transferred offsite. Site Services maintenance is performed in areas of the datacenter that are controlled and protected by physical security mechanisms.

If you need to remove CE components from the facility, DCM must approve handling the equipment. In most instances, CE components receive onsite maintenance and aren't removed from the facility. Property assets (for example, network devices or servers) that require transfer offsite must have explicit asset owner approval.

You can't transport digital media within the cloud from the colocation space unless you're moving it to destroy it. When you store these assets for destruction, keep them in locked storage bins that are under CCTV camera coverage. When the assets are ready to be destroyed, a physical security officer and a Microsoft full-time employee from Asset Management must escort the locked bin from the colocation space to where the onsite shredding occurs. As shredding occurs at the datacenter and under Microsoft supervision, Microsoft assets don't leave the controlled areas of the datacenter.

All maintenance work must be approved before work begins, including access to system maintenance tools. Microsoft Infrastructure implements maintenance tools control by creating an access level within the Datacenter Access Tool (DCAT). Each facility contains a restricted physical lock box or access-controlled room for the storage of specialized maintenance tools. The DCAT tool controls access to the lock box or storage room to prohibit unauthorized access to the maintenance tools. This program ensures that only personnel with approved access can access the tools. The Site Services team performs routine inventory checks to verify the status of all tools. On a quarterly basis, the datacenter management team and physical security teams perform audits of the DCAT access list to keep the access list of maintenance personnel current. Personnel terminations or transfers are reflected immediately through a manual update of the access list. Access to the lock box or maintenance storage room is tracked in the access badge reader logs, which are available for any investigations.

The Site Services team maintains an inventory of approved maintenance tools for use within the datacenter. Maintenance personnel must use the provided maintenance tools. Datacenter Management (DCM) approval is required to use tools not provided by the datacenter. Physical hand tools are exempt from this type of control.

Microsoft datacenters maintain resident maintenance personnel to support critical datacenter infrastructure systems (the Critical Environment team) and datacenter operations (the Site Services team). The Critical Environment and Site Services teams maintain spares for onsite critical security and technology system components. Critical information system services come from more than one datacenter to prevent an interruption in service due to an incident at one of the datacenters.
