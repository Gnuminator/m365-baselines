---
source: https://learn.microsoft.com/compliance/assurance/assurance-incident-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Hd1t8OLEi9IMW/oyKb+nhfVtV8Y="
last_modified: Fri, 04 Dec 2026 04:48:00 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-incident-management
sha256: 63ca49001002ba2deda8eed76ca314f895c14b54ebab53ad62e782243a07df1d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security incident management overview - Microsoft Service Assurance

## What is a security incident?

Microsoft defines a security incident in its online services as a confirmed breach of security that leads to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to customer data or personal data while Microsoft processes it. For example, unauthorized access to Microsoft online services infrastructure and exfiltration of customer data constitute a security incident. Compliance events that don't affect the confidentiality, integrity, or availability of services or customer data aren't considered security incidents.

## How does Microsoft respond to security incidents?

Whenever there's a security incident, Microsoft strives to respond quickly and effectively to protect Microsoft services and customer data. Microsoft employs an incident response strategy designed to investigate, contain, and remove security threats quickly and efficiently.

Microsoft cloud services are continuously monitored for signs of compromise. In addition to automated security monitoring and alerting, all employees receive annual training to recognize and report signs of potential security incidents. Employees, customers, or security monitoring tools escalate any suspicious activity to service-specific Security Response teams for investigation. All service operations teams, including service-specific Security Response teams, maintain a deep on-call rotation to ensure resources are available for incident response 24x7x365. Our on-call rotations enable Microsoft to mount an effective incident response at any time or scale, including widespread or concurrent events.

When service-specific Security Response teams detect and escalate suspicious activity, they initiate a process of **analysis, containment, eradication, and recovery**. These teams coordinate analysis of the potential incident to determine its scope, including any impact to customers or customer data. Based on this analysis, service-specific Security Response teams work with impacted service teams to develop a plan to contain the threat and minimize the impact of the incident, eradicate the threat from the environment, and fully recover to a known secure state. Relevant service teams implement the plan with support from service-specific Security Response teams to ensure the threat is successfully eliminated and impacted services undergo a complete recovery.

After an incident is resolved, service teams implement any lessons learned from the incident to better prevent, detect, and respond to similar incidents in the future. Select security incidents, especially those incidents that are customer-impacting or result in a data breach, undergo a full incident post-mortem. The post-mortem is designed to identify technical lapses, procedural failures, manual errors, and other process flaws that might have contributed to the incident or that were identified during the incident response process. Improvements identified during the post-mortem are implemented with coordination from service-specific Security Response teams to help prevent future incidents and improve detection and response capabilities.

## How and when are customers notified of security or privacy incidents?

Whenever Microsoft becomes aware of a breach of security involving unauthorized loss, disclosure, or modification of customer data, Microsoft notifies affected customers within 72 hours as outlined in the [Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA?lang=1). The notification timeline commitment begins when the official security incident declaration occurs. Upon declaring a security incident, the notification process occurs as expeditiously as possible, without undue delay.

Notifications include a description of the nature of the breach, approximate user impact, and mitigation steps (if applicable). If Microsoft's investigation isn't complete at the time of initial notification, the notification also indicates next steps and timelines for subsequent communication.

If a customer becomes aware of an incident that could impact Microsoft, including but not limited to a data breach, the customer is responsible for promptly notifying Microsoft of the incident as defined in the DPA.

## Related external regulations & certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following table for validation of controls related to incident management.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.16.1: Management of information security incidents and improvements | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.16.1: Management of information security incidents and improvements | June 9, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/0ab61d82-abd5-42fe-a950-eab7390585dc) | A.9.1: Notification of a data breach involving PII | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e) | IM-1: Incident management framework  IM-2: Detection mechanisms and alerting  IM-3: Incident response execution  IM-4: Incident postmortems  IM-6: Incident response testing  OA-7: On-call engineer access | May 26, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | CCM-9: Forensic procedures  CUEC: Reporting incidents  IM-1: Incident management framework  IM-2: Detection mechanisms and alerting  IM-3: Incident response execution  IM-4: Incident postmortems  IM-6: Incident response testing  OA-7: On-call engineer access  SOC2-6: Customer Support website  SOC2-9: Service dashboards | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | IR-4: Incident handling  IR-6: Incident reporting  IR-8: Incident response plan | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.16.1: Management of information security incidents and improvements | February 17, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/9f497e76-ae2e-47b6-9acc-7042e32ad5b6) | A.10.1: Notification of a data breach involving PII | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657) | CA-26: Security incident reporting  CA-47: Incident response | January 30, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-12: Service level agreements (SLAs)  CA-13: Incident response guides  CA-15: Service health notifications  CA-26: Security incident reporting  CA-29: On-call engineers  CA-47: Incident response | January 30, 2026 |
| [SOC 3](https://servicetrust.microsoft.com/DocumentPage/df97b5a6-9aef-4790-93a9-7401de219b3c) | CUEC-08: Reporting incidents | January 30, 2026 |

## Resources

- [Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms)
- [Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/product-licensing/products)
- [Microsoft 365 - Third-Party Vulnerability Assessment - 2024](https://servicetrust.microsoft.com/DocumentPage/6150892f-feab-49a3-b262-938dae43e827)
