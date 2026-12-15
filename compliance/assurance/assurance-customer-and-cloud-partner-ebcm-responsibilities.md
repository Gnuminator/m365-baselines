---
source: https://learn.microsoft.com/compliance/assurance/assurance-customer-and-cloud-partner-ebcm-responsibilities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "faEY1XYU6wMcBRV/WYCj9aJyZtY="
last_modified: Sat, 05 Dec 2026 08:23:01 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-customer-and-cloud-partner-ebcm-responsibilities
sha256: 0ef68404a99645416dfc988106ec355473aad360b00fc77b9f7c73a4311787fa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customer and Cloud Partner Enterprise Business Continuity Responsibilities - Microsoft Service Assurance

Getting Microsoft 365 cloud services to your users is a partnership between your organization and Microsoft. Microsoft provides the services and you're responsible for connecting your client endpoints, managing identity and access, and determining how those services are used. There are shared responsibilities, such as the identity and directory infrastructure. This article covers some of the critical items you need to be mindful of to keep your business functioning during a service incident. It also helps set expectations as to what Microsoft does during a service incident.

## Transparency during service incidents

As a trusted partner, Microsoft builds highly resilient cloud services and follows structured procedures to resolve service incidents when they happen. When a service incident occurs, Microsoft recognizes that **timely**, **targeted**, and **highly available** communications are critical for customers.

## Timely

Microsoft notifies Microsoft 365 administrators by updating the tenant-specific Service Health Dashboard (SHD) in the Microsoft 365 Admin Portal. Service incident updates are normally provided on an hourly cadence. If a different cadence is needed, we inform you of the change in the SHD communication postings.

## Targeted

In most cases, when our monitoring systems detect an issue, we can identify the affected customer base, from a single customer up to region or beyond, and direct the necessary communications to those customers. This approach helps you know what you need to know for your business and not be distracted by noise notifications that don't impact you. For example, if a specific mailbox database is impacted, we're able to identify exactly which customers have users on the affected infrastructure and scope our communications to them. If the scope of impact of the incident is unclear, we expand our communications out to the widest group of customers who are potentially impacted.

## Highly available

Microsoft maintains multiple channels for service status communications that you can use.

- If the Admin center or the Service Health Dashboard within the Admin center are unavailable, you can monitor the service status by using our [backup site](https://status.office365.com/).
- We maintain a Twitter account [@MSFT365Status](https://twitter.com/msft365status?lang=en) where we respond to reports of impact and post updates on SHD impacting events.
- The Admin App for Microsoft 365 tenant administrators gives you the ability to connect with your organization's Microsoft 365 service status on the go. Tenant administrators can view service health information and maintenance status updates from their mobile devices. For more information, visit the [Admin App FAQ](/en-us/office365/admin/admin-overview/admin-mobile-app).
- The [Microsoft 365 Service Communications API](/en-us/office365/servicedescriptions/office-365-platform-service-description/service-health-and-continuity#office-365-service-communications-api) enables you to access service communications so you can more easily monitor your environment. You can connect to the API, receive real-time service health data, and publish the information on an internal dashboard to inform enterprise users of incidents. Distributing the information internally can decrease your helpdesk traffic during an outage.
- For major incidents, Microsoft publishes Post Incident Reviews (PIR) to the SHD within the Admin center. PIRs contain key incident information to help you understand the nature of the outage. They generally contain the following sections:
    - User impact
    - Scope of impact
    - Incident start-end date and time
    - Root cause
    - Actions taken
    - Next steps
- Ancillary communications are available in the Microsoft 365 Message Center, such as notices of upcoming changes, new features, or planned maintenance.
- For more information, see the [Service Health and Continuity guide](/en-us/office365/servicedescriptions/office-365-platform-service-description/service-health-and-continuity) to learn more about the different communication channels and how to monitor service health.

Providing access to Microsoft 365 online services is a partnership between your organization and Microsoft. The following chart summarizes the balance of responsibility for both Microsoft and the customer during a service incident and during regular operations.

![balance of customer and Microsoft responsibilities.](../media/responsibilities.png)

## Your environment - service continuity

When you think about your continuity plan, be mindful of events that might impact your organization and its overall ability to communicate. At a high level, three factors could impact your business.

### People

Consider events that cause impact to your workforce like a natural disaster or a pandemic. This factor is often overlooked because of the unlikely nature of a broad-scale impact if your workforce is widely distributed. But, if a large percentage of the workforce were offline, would your business continue to operate? How do you mitigate that?

### Location

Many organizations require employees to be in specific physical or network locations to connect to enterprise systems and cloud services. Microsoft publishes [network connectivity principles](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) that guide enterprises through best practices for setting up network connectivity to cloud resources. Examples of optimization include implementation of split tunnel VPNs to allow connections directly from a user's network rather than over a VPN tunnel. While these connectivity principles are important for maintaining low-latency connections, service resiliency requires alternative methods of connecting to corporate resources for general collaboration.

### Systems

Many collaboration solutions depend on systems, such as the company-wide area network (WAN). When those systems aren't available, how does your organization respond? This graphic represents issues that might impact more than one area. The accompanying table provides examples to consider.

![Venn diagram of systems.](../media/venn-diagram.png)

Your continuity plans should consider each of these areas. For example: If you require users to be on the corporate network and there's a snowstorm, how do those users gain access to key resources? If the snow prevents travel into the office and service engineers need to connect to the corporate network, is there a policy mandating they have their corporate laptops in their possession at home?
