---
source: https://learn.microsoft.com/compliance/assurance/assurance-m365-service-resiliency
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DJ3+INfCY13tsxuGJiyPDiVswIs="
last_modified: Sat, 05 Dec 2026 08:23:06 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-m365-service-resiliency
sha256: a8e02b76b22a2601cc0d37826f0e637dad8839f7987a6a60cf2e6313a04c5f8e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Built-in service resiliency in Microsoft 365 - Microsoft Service Assurance

Microsoft recognizes the need to provide solutions that function consistently and remain highly available in a way that customers can rely on. When any given service is unavailable, it's called downtime. The definition of downtime varies for each Microsoft 365 service, but they commonly focus on any period of time when users are unable to use the essential functionality of the service. For example, here's the definition of downtime for SharePoint taken from the Microsoft 365 service level agreement:

**"SharePoint Downtime**: Any period of time when users are unable to read or write any portion of a SharePoint site collection for which they have appropriate permissions."

You can find the downtime definitions for each service in the [Service Level Agreements](https://www.microsoftvolumelicensing.com/DocumentSearch.aspx?Mode=3&amp;DocumentTypeId=37).

To minimize downtime, either planned or unexpected, Microsoft 365 services are designed and operated to be highly available and resilient to failure by focusing on four areas:

## Active/active design

In Microsoft 365, we're driving towards having all services architected and operated in an active/active design that increases resiliency. This design means that there are always multiple instances of a service running that can respond to user requests and that they're hosted in geographically dispersed datacenters. All user traffic comes in through the Microsoft Front Door service and is automatically routed to the optimally located instance of the service and around any service failures to prevent or reduce impact to our customers.

## Reduce incident scope

The scope of a service incident is measured by how severe it is, how long it lasts, and how many customers are impacted. We strive to limit the scope of all incidents by:

- having multiple instances of each service partitioned off from each other
- deploying updates in a controlled, graduated fashion using rings of validation so that any issues that might arise from the update can be detected and mitigated early in the deployment process. This design allows for regression of the update if needed and first occurs in a small group inside Microsoft (inner ring) before it's deployed for larger groups like all 140,000 Microsoft employees (ring 2), then for early adopter rings (ring 3) and ultimately for all customers globally (ring 4).
- driving improvements in monitoring through automation. Microsoft 365 is a large service, and the SLA target uptime is high. At the very beginning of a service incident, if humans had to be involved in detection and response, we couldn't respond fast enough to meet SLAs. Automation is the key to fast and effective service incident detection and response. The sooner we know about something, the faster it can be fixed.

Along with the active/active capabilities built into Microsoft 365 service architecture, these efforts mitigate the severity, duration, and number of impacted customers during a service incident.

## Fault isolation

Just as we design and operate services in an active/active fashion and partition them to prevent a failure in one service from affecting another, we develop the code base of the service using similar partitioning principles called fault isolation. Fault isolation measures provide incremental protections within the code base itself. These measures help prevent an issue in one area from cascading into other areas of operation.

Apply fault isolation measures at multiple stages of the development and delivery of a service, including code development, service deployment, load balancing, and database replication.

The Microsoft Security Development Lifecycle (SDL) further promotes resiliency and consists of a set of practices that support security and compliance requirements. SDL guides our developers in building resilient, secure, compliant services. Key elements of SDL include code reviews, threat modeling, penetration testing, and standardized incident response processes across the Microsoft cloud.

Microsoft 365 services are highly interconnected, but the systems and technology behind them are engineered in a way that limits the impact of one service incident from spilling over to other services. For example, an issue affecting Exchange doesn't impact core functionality in Teams, or an issue with search functionality in SharePoint doesn't affect users' ability to upload or download files.

## Continuous service improvement

When we experience an incident, we take it seriously. After all, our redundant cloud architecture and rigorous internal processes aim to keep our services accessible. During an incident, our monitoring rapidly detects the affected services and, if your tenant is affected, you receive notifications through various channels. Simultaneously, engineers follow well-defined processes to triage the issue and take the necessary steps to restore normal operation as quickly as possible. Once the service is functioning normally again, we hold post incident reviews as part of the cycle of continuous service improvement. During the post incident review, we identify the root causes of the incident and what was required to fix the issues. Then we take what we learned from the situation and apply it to the design and operations of all of our suite of offerings. With this knowledge, we can prevent the same root cause from impacting other services and additional customers.
