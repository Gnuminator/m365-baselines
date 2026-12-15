---
source: https://learn.microsoft.com/compliance/assurance/assurance-datacenter-asset-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "N7nhWiiZRpnnu1oCLtyXpWwXKKM="
last_modified: Sat, 05 Dec 2026 08:23:02 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-datacenter-asset-management
sha256: fb8f05fb21391779d02cbbfbc305f96b950f9743e50d2d56b21cea51c5183fe4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Datacenter asset management - Microsoft Service Assurance

Microsoft datacenters consist of various physical and virtual components, each of which is an asset. The Microsoft Cloud Operations and Innovation (CO+I) engineering group follows secure standardized processes for the deployment, tracking, and decommissioning of both physical and virtual assets.

## Supply chain integrity

Securing assets starts with securing the supply chain. Microsoft is committed to supply chain integrity and end-to-end supply chain security. Suppliers follow strict chain-of-custody procedures when transporting our cloud components to reduce the risk of alteration and tampering. All inbound and outbound inventory is carefully inspected and monitored to ensure firmware and component integrity.

Information system component deliveries to Microsoft datacenters are typically scheduled. For unscheduled deliveries, Microsoft thoroughly inspects and approves them for entry to a Microsoft computer room before physical entry. When an information system component enters the building, the Asset Management team compares the received item against the referenced ticket and scans the device into the asset management tool. The workflow ticketing tool and the shipping logs in the asset management tool track all information system components received or shipped. Visitors can't use personal laptops and cell phones (except for emergency calling and taking notes), although they are allowed in the production environment (colocations). Plugging cellphones into a device or taking photos are prohibited per datacenter policy. If the equipment entering the datacenter is used for maintenance purposes, the equipment requires Datacenter Management approval in the Datacenter Access Tool system.

## Asset inventory

Microsoft requires all datacenter assets to be accounted for and to have a designated owner. Owners are responsible for maintaining up-to-date asset information for their physical and virtual assets. When you add new physical assets to a datacenter, you sign for, scan, uniquely tag, and check-in to the inventory control systems. Automated monitoring tools help track both physical and virtual assets.

## Asset maintenance

Microsoft has two teams that provide different types of asset maintenance: the Critical Environment (CE) and Site Services teams. The CE team provides facility management for electrical, mechanical, and physical systems that comprise the operating infrastructure of the facility. They also schedule, perform, document, and review all maintenance activities performed on CE components. Microsoft datacenters rely on a computerized maintenance management system to manage maintenance schedules and work orders. The Site Services team services all the Microsoft online service assets located at the Microsoft datacenters. Additionally, the Site Services team provides on-site technical support and break-fix service for assets belonging to properties provisioning services from the datacenter.

## Asset classification

Microsoft assets - including data - are classified in accordance with Enterprise Data Taxonomy guidelines. These guidelines promote standardization across the enterprise and are reviewed and updated annually. The asset classification and asset protection standards outline the security procedures employees must follow when interacting with each asset. Customers are considered the owner of their data stored in the Microsoft cloud environment. Data assets classified as customer content or customer data are protected by applicable security procedures.

Microsoft considers all documentation to be categorized as a system asset. The Site Services team is responsible for classifying its assets and employing the associated safeguards according to the asset classification and asset protection standards, as well as any additional requirements defined by the service team.

Asset owners must assign their assets an asset classification, without exception. In Microsoft datacenter environments, assets refer to servers and network devices. Other digital media like USB flash drives, external hard drives, or CD/DVDs aren't used for services operation. Non-digital media isn't used in datacenters.

## Media storage

Microsoft digital media assets are physically and securely stored within Microsoft datacenter colocation rooms. Multiple layers of physical access controls and video surveillance protect and monitor these assets. When digital media assets reach the end of their lifecycle, they're cleared, purged, or destroyed using methods consistent with NIST SP 800-88 before disposal. The [data-bearing device destruction](assurance-data-bearing-device-destruction) article covers the process of secure disposal of assets.

## Media transport

Microsoft restricts asset transport activities to authorized personnel through chain of custody protections. The use of locks, tamper-proof seals, and required validation of the asset inventory ensures that only authorized personnel are involved in the asset transport.

All media being transported from Microsoft datacenters requires accurate tracking. Microsoft contracts with several approved vendors to provide secure shipping services. Secure transport begins with an accurate inventory and chain of custody. At the delivery location, the transport company's approved personnel must witness the removal of the tamper-proof seal and unlocking of the container. The receiving personnel inventories the shipment and sends a message confirming the receipt of the assets. Microsoft also contracts with a vendor to provide equipment destruction. Depending on the asset classification, some equipment is required to be destroyed onsite.

The transport of Microsoft digital media outside of the security-controlled space requires the supervision of two Datacenter Operations team members. Authorized personnel continuously accompany and supervise the assets until they are destroyed.

The Datacenter Management team controls the delivery and removal of information system components through tickets tracked in the ticketing tool. System owners authorize the delivery and removal of information system components.

## Asset retention

Microsoft owned assets are retained as appropriate based on retention requirements set by Corporate Records Management, the asset classification, or contractual requirements. For more information about data retention, see [Data retention, deletion, and destruction in Microsoft 365](assurance-data-retention-deletion-and-destruction-overview).
