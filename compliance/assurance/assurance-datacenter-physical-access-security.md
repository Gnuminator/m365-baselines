---
source: https://learn.microsoft.com/compliance/assurance/assurance-datacenter-physical-access-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nrpqIumeDmpYzIblfeDVPeWqQs4="
last_modified: Fri, 04 Dec 2026 03:24:27 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-datacenter-physical-access-security
sha256: 7acf9710772023ad80694b70ae72e5b9ebc1b57ba6edb4a13047c30174d57d22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Datacenter physical access security - Microsoft Service Assurance

Microsoft understands the importance of protecting customer data and is committed to securing the datacenters that contain it. Microsoft datacenters are designed, built, and operated to strictly limit physical access to the areas where customer data is stored.

Physical security at datacenters aligns with the defense-in-depth principle. Multiple security measures reduce the risk of unauthorized users accessing data and other datacenter resources.

- **Perimeter security**: Microsoft datacenters are nondescript buildings with perimeter fencing and 24-hour exterior lighting. Tall fences made of steel and concrete encompass every inch of the perimeter, and all entry to the datacenter campus goes through a well-defined access point. Camera-monitored entrance gates and security guard patrols ensure entry and exit are restricted to designated areas. Bollards and other measures protect the datacenter exterior from potential threats, including unauthorized access.
- **Entering the datacenter**: The datacenter entrance is staffed with professional security officers who undergo rigorous training and background checks. Security officers routinely patrol the datacenter, and video feeds from cameras inside the datacenter are always monitored.
- **Inside the datacenter**: Upon entering the building, two-factor authentication with biometrics is required to continue moving through the datacenter. Once authenticated, access is granted to the authorized portion of the datacenter and only for the time approved. Within the datacenter, areas designated as highly sensitive require additional two-factor authentication.
- **Datacenter floor**: The datacenter floor can only be accessed with prior approval and after a full body metal detection screening at the time of entry. To reduce the risk of unauthorized data entering or leaving the datacenter, only approved devices can make their way onto the datacenter floor. Additionally, video cameras monitor the front and back of every server rack. When exiting the datacenter floor, all individuals are subject to an additional full body metal detection screening.
- **Leaving the datacenter**: To leave the datacenter facility, each person must go through a final security checkpoint, and all visitors must surrender their temporary badges. After collection, all visitor badges have their access levels removed before they are reused for future visits.

## Access provisioning

The Datacenter Management (DCM) team implements operational procedures to restrict physical access to only authorized employees, contractors, and visitors. Temporary or permanent access requests are tracked using a ticketing system. After verification of identification, personnel requiring access receive issued or activated badges. The security operations center (SOC) secures physical keys and temporary access badges.

Microsoft datacenters follow a least privileged access policy, which means datacenter access is restricted to personnel with an approved business need, with no more access than necessary. Access requests are time-limited and are only renewed if the requestor's business need remains valid.

Datacenter access records are maintained as approved requests. The DCM team approves requests, and visitor access requests to datacenters are recorded and made available for any future investigations.

## Datacenter security personnel

Security personnel throughout the datacenter facilities and campus are responsible for the following activities:

- Operate workstations located at the Security Operations Center within the primary administration building.
- Conduct periodic inspections through facility walkthroughs and patrols of the grounds.
- Respond to fire alarms and safety issues.
- Dispatch security personnel to assist service requests and emergencies.
- Provide Datacenter Management team with periodic updates about security events and entry logs.
- Operate and monitor alarm, access control, and surveillance systems.

## Visitor access

Security verification and check-in is required for personnel needing temporary access to the interior of the datacenter facility, including tour groups and other visitors. Datacenter visitors must sign a non-disclosure agreement, undergo datacenter management review, and get approval from datacenter management before their scheduled visit. When visitors arrive, they get temporary, least privileged access credentials. A Microsoft full-time employee (FTE) or authorized designee approved by datacenter management escorts visitors during the visit.

All visitors with approved access to the datacenter get badges marked as *Escort Only* and must always stay with their escorts. Escorted visitors don't have any access levels and can only travel with their escorts. The escort reviews the actions and access of their visitor during their visit to the datacenter.

The assigned escort and the Control Room Supervisor monitor visitor access through closed circuit television (CCTV) and the alarm monitoring system. When visitors with an approved access request arrive, their identification is verified against a form of government-issued identification or Microsoft-issued badge. Visitors approved for escorted access get a self-expiring sticky badge, and the access record in the tool ends when they return. If a visitor leaves with their badge, the badge automatically expires within 24 hours.

Temporary access badges are stored within the access-controlled SOC and inventoried at the beginning and end of each shift. Security officers are staffed 24x7, and physical keys are stored in an electronic key management system that links to the physical access system and requires a security officer's PIN and access badge to gain access.

## Access review and deprovisioning

The DCM team regularly reviews datacenter access and conducts a quarterly audit to verify individual access is still required.

For terminations or transfers, the system immediately removes the person's access and their access badge. This action removes any datacenter access the person had. DCM teams also perform quarterly access reviews to validate the appropriateness of the datacenter access list in the system.

## Key management

Physical keys are checked out to specific personnel by matching the person's access badge to the physical key. A person must have the appropriate access level in the tool to check out specific keys. Keys aren't allowed offsite.

Microsoft keeps the hard keys and badges under strict control and audits them daily. Microsoft also mitigates risks by implementing strict assignment of access levels, and controlled distribution and management of keys. The primary access methods at datacenters are electronic access badges and biometrics, which allow for immediate revocation of access as required. Microsoft has procedures in place to determine appropriate action commensurate with the risk for all lost keys. These actions could require the rekeying of a single-server rack or door and up to the rekeying of the entire datacenter facility.

## Access logging and monitoring

Access requests and entrance/exit events are logged and retained as part of an electronic audit trail, allowing after the fact data interrogation and reconciliation. Access control system reports and data analysis allow further anomaly detection to identify and prevent unnecessary and unauthorized access.

Datacenter surveillance systems monitor critical datacenter areas like datacenter main entry/exit, datacenter colocations entry/exit, cages, locked cabinets, aisle ways, shipping and receiving areas, critical environments, perimeter doors, and parking areas. Surveillance recordings are retained for a minimum of 90 days unless local law dictates otherwise.

A Control Room Supervisor is always in the SOC to provide monitoring of physical access in the datacenter. Video surveillance monitors physical access to the datacenter and information system. The video surveillance system is linked to the building alarm monitoring system to support physical access monitoring of alarm points. Security officers ensure that only those personnel with proper authorization are allowed access and verify that anyone bringing equipment in and out of critical infrastructure facilities follows proper procedures.

Security events that occur within the datacenter are documented by the security team in a report called a Security Event Notification (SEN). SEN reports capture the details of a security event and are required to be documented after an event occurs to capture details as accurately as possible. SEN reports also contain the investigative analysis conducted in an After Action Report (AAR), which documents the investigation of a security event, attempts to identify the root cause of the event, and records any remediation actions and lessons learned. Remediation actions and lessons learned are utilized to improve security procedures and reduce the likeliness of the event repeating. If an incident impacts Microsoft assets or services, the Security Incident Management (SIM) team has detailed procedures in place to respond.

In addition to the 24x7 onsite security, Microsoft datacenters utilize alarm monitoring systems that provide real-time alarm and video monitoring. Datacenter doors have alarms that report on each opening and when they remain open past a programmed length of time. The security system is programmed to display live video image when a door alarm is triggered. Access card and biometric readers are programmed and monitored through the alarm monitoring system. Alarms are monitored and responded to 24x7 by the Control Room Supervisor who utilizes cameras in the area of the incident being investigated to give the responder real-time information.
