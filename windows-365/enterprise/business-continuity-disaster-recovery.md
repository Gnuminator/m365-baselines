---
source: https://learn.microsoft.com/windows-365/enterprise/business-continuity-disaster-recovery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "n1uu9b8fkNjlyJ2FnBxRKlJNv2c="
last_modified: Sat, 05 Dec 2026 06:58:22 GMT
learn_updated_at: 2026-05-25T04:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/business-continuity-disaster-recovery
sha256: 2717e2764dba2266a20a1e4bc3d430572fe2235c17cac4b4062b8e8466114376
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Business Continuity and Disaster Recovery (BCDR) with Windows 365

### Executive Summary

Business Continuity and Disaster Recovery (BCDR) strategies are critical for maintaining productivity during device failures, localized outages, and regional disruptions. Windows 365 provides built‑in resilience capabilities that help organizations maintain access to user desktops, applications, and data during disruptive events. By leveraging Microsoft cloud infrastructure and integration with Microsoft 365 services, Windows 365 supports continuity through highly available Cloud PCs, resilient storage, and optional disaster recovery capabilities.

### Understanding BCDR in the Windows 365 Context

Windows 365 is a cloud desktop service that delivers a full Windows experience streamed from Microsoft‑managed infrastructure. Its Business Continuity and Disaster Recovery (BCDR) approach focuses on **Cloud PC availability, protection of user data,** and **rapid recovery from infrastructure failures.** Windows 365 is covered by a 99.9% availability SLA and uses Azure‑based resiliency features to help minimize downtime during service disruptions.

### Automated In‑Zone Disaster Recovery

Windows 365 supports automated in zone disaster recovery for compute failures. In scenarios such as host failures, power failures, or networking issues, the service automatically moves workloads to healthy compute resources in the same zone. Users may experience a brief session interruption but can reconnect once recovery is complete.

The recovery process uses an UpToDate copy of the Cloud PC operating system disk, with an approximate Recovery Point Objective (RPO) of zero, meaning data loss is minimized during recovery operations.

### Data Resiliency and User State Protection

**Cloud PC OS Disk Resiliency** Windows 365 OS disks are stored on Azure storage with extremely high durability. Microsoft states that disk storage provides **99.999999999% (11 nines)** resiliency against data loss over a given year. This level of resilience applies even during major infrastructure disruptions, including region‑wide incidents.

**Integration with Microsoft 365 Services** Windows 365 Business Continuity and Disaster Recovery (BCDR) capabilities are strengthened through integration with Microsoft 365 services such as OneDrive. OneDrive helps preserve user files independently of the Cloud PC. If a Cloud PC becomes inaccessible or must be reprovisioned, user data remains available through Microsoft 365, which helps enable faster restoration of the user environment.

### Windows 365 Cross Region Disaster Recovery

We introduced cross region disaster recovery for Windows 365 Enterprise to support continuity during regional outages. This capability temporarily creates Cloud PCs in alternate regions when a primary region is unavailable. The goal is to restore user access during large scale Azure regional incidents.

### Windows 365 Disaster Recovery Plus

Windows 365 Disaster Recovery Plus is an optional add-on available for enterprise customers. It significantly reduces recovery time objectives for organizations requiring faster restoration of Cloud PCs during outages. Recovery times can be as low as ~30 minutes, compared to ~4 hours for standard cross-region recovery.

This option provides pre-allocated capacity in alternate regions to accelerate recovery processes and minimize downtime. Configuration and management are performed through Microsoft Intune.

### Windows 365 Reserve for Device Loss Scenarios

Windows 365 Reserve addresses business continuity scenarios where users temporarily lose access to their physical devices due to theft, damage, or delivery delays. It provides pre‑configured, temporary Cloud PCs that users can securely access from alternate devices, helping restore productivity until the primary device is available again.

### Positioning Windows 365 in a Broader BCDR Strategy

At Microsoft, we position Windows 365 as part of a broader Microsoft 365 resilience strategy. While Microsoft provides infrastructure‑level availability and resiliency, organizations remain responsible for defining data protection, compliance, and operational recovery processes appropriate to their risk profile. Windows 365 integrates with these strategies by helping ensure desktop access remains available during disruptive events

### Integrating monitoring and observability as part your disaster recovery planning

We want to ensure that customers stay informed about events such as service outages so they can take timely action to help minimize the impact on their organization. The recommended location for monitoring service health is the Service Health dashboard in the Microsoft Admin Center, which provides visibility into active issues and service advisories that may affect Windows 365 and other Microsoft services.

[![Screenshot that shows Service Health helps customers track issues with Microsoft services including Windows 365.](media/business-continuity-disaster-recovery/monitoring-disaster-recovery-planning.png)](media/business-continuity-disaster-recovery/monitoring-disaster-recovery-planning.png#lightbox)

*Service Health helps customers track issues with Microsoft services including Windows 365.*

Service health enables customers to track active issues for Microsoft services including Windows 365. It is also possible to enable alerts so that you can be automatically notified about the Microsoft services you want to monitor. Microsoft recommends that customers enable notifications for Windows 365 as part of their disaster recovery planning strategy. In doing so, customers can be given the opportunity to initiate a failover using Cross Region Disaster Recovery, or Disaster Recovery Plus.

[![Screenshot that shows Service Health email notifications.](media/business-continuity-disaster-recovery/service-health-email-alert.png)](media/business-continuity-disaster-recovery/service-health-email-alert.png#lightbox)

*Service Health email notifications.*

### Bringing it all together

Let’s look at some scenarios where Windows 365 Business Continuity and Disaster Recovery (BCDR) capabilities can help organizations maintain access to desktops and applications during unexpected outages. In this example, we examine how Contoso, a large insurance company, used Windows 365 BCDR capabilities to help ensure its own customers were not impacted during an unexpected outage.

In this scenario, the UK South region experienced an unexpected outage, resulting in a loss of connectivity to Cloud PCs for Contoso. As a result, 250 UK‑based call‑center operators were unable to access customer details required to process home insurance claims. Contoso also operates a call center in Ireland, allowing customer calls to be temporarily redirected to operators whose Cloud PCs were hosted in North Europe. While this ensured continued service for customers, the increased call volume could not be sustained for more than a few hours. Restoring access for the UK‑based operators became critical to keeping customer call wait times to a minimum.

In addition, Contoso’s 10 board members were impacted by the outage and required access to their Cloud PCs within approximately 30 minutes to continue business operations.

### Executing the BCDR plan

Following an email notification from Microsoft 365 Service Health, it became clear that Contoso needed to take action to minimize the impact of the unexpected outage affecting its Cloud PCs.

Contoso had purchased the optional Windows 365 Cross‑Region Disaster Recovery licenses for 250 users. All affected staff were added to the Windows 365 Cross‑Region Disaster Recovery group, and a policy was configured to ensure a recovery point objective (RPO) of no more than four hours. Because Contoso uses the Microsoft‑hosted network, failover was simplified. By selecting the option to automatically place Cloud PCs in a European Union region, determined by Microsoft, Contoso ensured the best possible user experience when connecting to the relocated Cloud PCs.

[![Screenshot that shows Cross region disaster recovery settings for call centre staff.](media/business-continuity-disaster-recovery/settings-cross-region-disaster-recovery-call-centre-staff1.png)](media/business-continuity-disaster-recovery/settings-cross-region-disaster-recovery-call-centre-staff1.png#lightbox)

*Windows 365 Cross‑Region Disaster Recovery settings for call‑center staff.*

The recovery time objective (RTO) for Windows 365 Cross‑Region Disaster Recovery is approximately four hours, which meant that Contoso’s UK‑based call‑center staff were able to regain access to their Cloud PCs and resume processing insurance claims later that day. This resolved the temporary increase in load on the Ireland call center, and customers were unaware of any service disruption.

Because Contoso had also purchased the optional Windows 365 Disaster Recovery Plus licenses for 10 VIP users, the downtime for these users was significantly shorter than for the call‑center staff.

The VIP users were added to the Windows 365 Disaster Recovery Plus group, and a policy was configured to ensure a recovery point objective (RPO) of no more than 60 minutes. As Contoso uses the Microsoft‑hosted network, failover was simplified. By selecting the option to automatically place Cloud PCs in a European Union region, Contoso ensured the best possible experience when users connected to their relocated Cloud PCs.

[![Screenshot that shows Windows 365 settings for Disaster Recovery Plus for VIP staff](media/business-continuity-disaster-recovery/settings-disaster-recovery-plus-significant-staff1.png)](media/business-continuity-disaster-recovery/settings-disaster-recovery-plus-significant-staff1.png#lightbox)

*Windows 365 settings for Disaster Recovery Plus for VIP staff.*

After IT administrators were informed through Microsoft 365 Message Center of an unexpected outage in the UK South region, they were able to use a bulk action to fail over Cloud PCs to an alternate region, helping reduce the impact of the disruption.

[![Screenshot that shows bulk action preparation to fail over call‑center users using Cross‑Region Disaster Recovery.](media/business-continuity-disaster-recovery/bulk-failover-call-centre-users-cross-region-disaster-recoverypng1.png)](media/business-continuity-disaster-recovery/bulk-failover-call-centre-users-cross-region-disaster-recoverypng1.png#lightbox)

*Preparing to perform a bulk action to fail over call‑center users using Cross‑Region Disaster Recovery.*

The recovery time objective (RTO) for *Windows 365 Disaster Recovery Plus* is approximately 30 minutes, which meant that the VIP users in the UK were able to access their Cloud PCs within a very short timeframe.

[![Screenshot that shows bulk action preparation to fail over call‑center users using Disaster Recovery Plus.](media/business-continuity-disaster-recovery/bulk-failover-call-centre-users-disaster-recovery-plus.png)](media/business-continuity-disaster-recovery/bulk-failover-call-centre-users-disaster-recovery-plus.png#lightbox)

*Preparing to perform a bulk action to fail over call‑center users using Disaster Recovery Plus.*

As with the call‑center users, administrators could have invoked a bulk action to perform the failover. However, VIP users were also granted the ability to initiate failover themselves, allowing them to fail over their own Cloud PCs without administrator intervention.

[![Screenshot that shows Business Continuity options available to users in the Windows App.](media/business-continuity-disaster-recovery/users-business-continuity-options-windows-application.png)](media/business-continuity-disaster-recovery/users-business-continuity-options-windows-application.png#lightbox)

*Users can access Business Continuity options through the Windows App, allowing them to initiate actions such as failover when business continuity features are enabled for their Cloud PC.*

Once users select Business Continuity in the Windows App, they can turn on the feature, which enables their Cloud PC to be provisioned in an alternate region.

[![Screenshot that shows Business continuity turning on and invoking failover operations.](media/business-continuity-disaster-recovery/invoking-failover-business-continuity.png)](media/business-continuity-disaster-recovery/invoking-failover-business-continuity.png#lightbox)

*Turning on Business Continuity and invoking a failover operation.*

Once the UK South region was fully operational, Contoso was able to fail back its 250 call‑center staff and VIP board members to their preferred region.

### When disaster strikes twice!

Fabrikam is a sister company to Contoso and handles car insurance claims for its customers. Due to localized flooding in the area, the call‑center office was significantly impacted by water damage. As a result, all 100 call‑center staff were unable to access their desktop computers, which meant they could not process insurance claims until the offices reopened.

### Windows 365 Reserve. The ultimate insurance policy.

Thankfully, Fabrikam had purchased 100 Windows 365 Reserve licenses, at a cost of less than $20 per user per year. A provisioning policy had already been set up to provide users with access to a Cloud PC with Microsoft 365 apps hosted in a European region.

The provisioning policy was in place and the call‑center users were assigned licenses in advance. Because a user’s Windows 365 Reserve Cloud PC becomes eligible for provisioning seven days after the license is assigned, this activation period had elapsed before the flooding occurred. As a result, all call‑center staff were able to be allocated a Cloud PC for up to 10 days, enabling them to continue processing insurance claims while the building was inaccessible.

[![Screenshot that shows Windows 365 Reserve provisioning policy or call centre staff.](media/business-continuity-disaster-recovery/call-centre-staff-reserve-provisioning-policy.png)](media/business-continuity-disaster-recovery/call-centre-staff-reserve-provisioning-policy.png#lightbox)

*Windows 365 Reserve provisioning policy for call‑center staff.*

Once the IT admin team was notified that staff were unable to access the office, they contacted the 100 call‑center staff to confirm whether they had a device at home that could be used to access their Cloud PC. Where this was not possible, a number of laptops were sourced from other offices and shipped to the home addresses of affected staff.

In Microsoft Intune, administrators then selected all 100 call‑center users and provisioned a Cloud PC for each user to enable continued access to corporate applications and data.

[![Screenshot that shows Windows 365 Reserve based Cloud PCs could be provisioned.](media/business-continuity-disaster-recovery/reserve-based-cloud-personal-computers-deprovisioned.png)](media/business-continuity-disaster-recovery/reserve-based-cloud-personal-computers-deprovisioned.png#lightbox)

*Windows 365 Reserve–based Cloud PCs could be provisioned to provide users with temporary access to their desktops and applications during the outage.*

The MMR‑enabled telephony software that had been deployed to each Cloud PC enabled call‑center staff to answer inbound calls and handle customer enquiries related to car insurance. Once the offices were fully operational and staff were able to return, the Windows 365 Reserve–based Cloud PCs could be deprovisioned.

[![Screenshot that shows Windows 365 Reserve based Cloud PCs being deprovisioned.](media/business-continuity-disaster-recovery/cloud-personal-computers-reserve-based-deprovisioning.png)](media/business-continuity-disaster-recovery/cloud-personal-computers-reserve-based-deprovisioning.png#lightbox)

*Windows 365 Reserve–based Cloud PCs being deprovisioned.*

### Conclusion

Windows 365 delivers built‑in business continuity and disaster recovery (BCDR) capabilities through highly available Cloud PCs, resilient Azure storage, automated recovery mechanisms, and optional advanced disaster recovery services. When combined with Microsoft 365 data protection services, Windows 365 helps organizations maintain productivity and user access during both localized and large‑scale disruptions.
