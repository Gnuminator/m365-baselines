---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-operations-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BgdokM18n9eXAAKYpc5kUa5g+cs="
last_modified: Sat, 05 Dec 2026 08:16:28 GMT
learn_updated_at: 2026-11-23T18:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-operations-guide
sha256: 442500d881421ee91e920f5e5e3885a14d6276e5bc4860012a50ab31167ccc80
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 operations guide

**Applies to:** Windows 365 Enterprise and Windows 365 Flex

This guide describes the recurring tasks that keep a Windows 365 environment healthy after go-live: what to check, how often to check it, and where to find it in the Microsoft Intune admin center and the Microsoft 365 admin center. It's a reference for running Windows 365, not a step-by-step guide to planning or deploying it.

Routine operations help you find and fix many problems before users notice them or before they become support cases. Common examples include alerts that nobody receives, Message center changes that take effect before anyone acts on them, and disaster recovery plans that aren't tested until a real outage.

## About this guide

**Who it's for:** IT administrators and operations teams who manage Windows 365 Cloud PCs day to day, and service owners who define the operating procedures for them.

**What it assumes:** Windows 365 is already deployed, and decisions about identity, networking, images, security baselines, Conditional Access, update policies, and business continuity and disaster recovery (BCDR) licensing and configuration are in place. For those decisions, see the [Windows 365 planning guide](planning-guide) and [Windows 365 cloud-native and Zero Trust deployment guidance](windows-365-deployment-guidance).

**What it doesn't cover:**

- Planning, design, and deployment decisions.
- Step-by-step procedures for each feature. Each section links to the article that has the full procedure.
- Troubleshooting specific errors. For known issues, see [Windows 365 known issues](/en-us/troubleshoot/windows-365/known-issues-enterprise).

**Windows 365 Flex:** The guidance applies to Windows 365 Enterprise and Windows 365 Flex unless a section says otherwise. Where a task differs for Flex in Dedicated mode or Shared mode, the section includes a note. Windows 365 Flex operations brings the mode-specific tasks together.

**Recommended practices:** The review cadences, checklists, and recommended practices in this guide are suggested starting points, not product requirements. Adapt them to your organization's requirements and processes.

The guide covers the following areas:

| Area | Purpose |
| --- | --- |
| Monitoring and reporting | Maintain visibility into Cloud PC health and performance |
| Alerting | Proactively detect and respond to issues before user impact |
| Business continuity and disaster recovery | Recover Cloud PCs, stay informed during outages, and keep DR ready |
| Patch and update management | Keep Cloud PCs current and secure |
| Security operations | Maintain security posture post-deployment |
| Remote actions and remediation | Resolve issues without user intervention |
| Windows 365 Flex operations | Operate Flex Cloud PCs in Dedicated and Shared mode |
| Capacity and cost optimization | Right-size resources and manage licensing |
| Operational automation | Reduce manual effort through automation |
| Operational runbook template | Respond consistently to common incidents |
| Monitoring cadence summary | Schedule recurring reviews |

## Get started

If you're setting up Windows 365 operations for the first time, start with the tasks that most often prevent missed issues:

1. **Assign owners.** Name at least two people to review Admin Insights, Cloud PC alerts, Service health, and Message center every day.
2. **Make sure alerts reach people.** Turn on email notifications for alert rules, and send them to a distribution list rather than an individual mailbox. See Alerting.
3. **Act on planned changes.** Set Message center email preferences for all Windows 365 administrators, and review posts in the **Plan for change** category. See Service health and outage awareness.
4. **Prove that recovery works.** Confirm backup health in the Cloud PC optional business continuity and disaster recovery status report, document the activation procedure, and schedule a drill. See DR readiness checklist.
5. **Adopt a cadence.** Use the monitoring cadence summary to schedule daily, weekly, monthly, quarterly, and annual reviews.
6. **Prepare runbooks.** Adapt the operational runbook templates to your organization's processes.

## Monitoring and reporting

Continuous monitoring provides the foundation for ongoing operations. Windows 365 provides built-in reporting through the Microsoft Intune admin center and Endpoint Analytics.

### Admin Insights

Admin Insights gives administrators a prioritized list of service-identified items that need attention or present optimization opportunities. Unlike alerts, Admin Insights is service-driven: items are generated by Windows 365 and aren't configured through customer-defined thresholds or rules.

**Access**:

- **Devices** &gt; **Manage Windows 365 Cloud PCs** &gt; **Cloud PC Overview**
- **Devices** &gt; **Manage Windows 365 Cloud PCs** &gt; **Monitor Cloud PCs** &gt; **Connection health** tab (includes outlier cards for elevated latency or connection failure rates)

| Detail | Behavior |
| --- | --- |
| Categories | Cloud PC health and connectivity, provisioning and lifecycle, performance and utilization, Windows 365 Flex concurrency, service health |
| Severity | Error, Warning, Recommendation (ranked list, up to 15 cards) |
| Dismissal | 24 hours, per administrator only |
| Requirements | Windows 365 Enterprise or Flex licensing; Cloud PC Reader, Cloud PC Administrator, or Windows 365 Administrator role |
| Limitations | Tenant-wide aggregate data; doesn't apply Intune scope tags; thresholds aren't configurable |

Tip

Use Admin Insights as the starting point of the daily operations review, and use alert rules for notifications that must reach the team outside the console.

### Windows 365 admin assistant (preview)

[Windows 365 admin assistant](admin-assistant) is an AI-assisted experience in the Microsoft Intune admin center for investigating Cloud PC issues in natural language. In this preview, it focuses on connectivity troubleshooting. Describe the issue, and admin assistant investigates Cloud PC health and connection history for the affected users and Cloud PCs, identifies the likely root cause and whether other Cloud PCs share the problem, and recommends actions.

**Access**: Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com) &gt; **Windows 365** &gt; **Windows 365 Admin Assistant**. Admin assistant is turned on by default for administrators who have Cloud PC permissions, and what it can show depends on your role assignments. It's included with Windows 365 and doesn't require Security Copilot.

Tip

Review the supporting data to validate admin assistant's explanation. A pattern or correlation doesn't necessarily identify the cause of an issue.

### Monitor Cloud PCs

[Monitor Cloud PCs](monitor-cloud-pcs-overview) gives you one place in the Microsoft Intune admin center to monitor Cloud PC connection health, performance, and configuration.

**Access**: Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Manage Windows 365 Cloud PCs** &gt; **Monitor Cloud PCs**. Legacy reports remain available under **Reports** &gt; **Cloud PC overview**.

The monitoring experience is organized into three tabs:

| Tab | Use case |
| --- | --- |
| **Connection health** | Understand the performance and reliability of user connections across your environment |
| **User and devices** | Review the detailed connection and performance history of a specific user or Cloud PC |
| **Configuration monitoring** | Analyze end-to-end connection configurations across your environment or for a specific group of connections |

Key connection health metrics include:

- **Active connection count** – Average number of active connections
- **Connection failure rate** – Percentage of connection attempts that failed
- **Remote sign-in time** – Average time, in seconds, from sign-in until the first frame is presented
- **Cloud PC health** – Percentage of Cloud PCs in a healthy state
- **Round-trip time** – Average network round-trip time, in milliseconds, between the client and the Cloud PC

To find out why a redirection was allowed or blocked for a connection, select **View data**, and review the **Connection configuration** table. It shows the resultant clipboard, drive and storage, printer, and USB redirection values and the sources that affected them (Resultant Set of Policy, preview).

Note

Monitoring pages don't refresh automatically. Data freshness depends on the selected time range. Data for 2-hour and 4-hour ranges can be available within about 3 minutes, and longer time ranges have higher latency.

### Connection quality report

The **Connection quality report** helps identify devices performing below expectations.

**Access**: **Reports** &gt; **Cloud PC overview** &gt; **Connection quality**

Key metrics per Cloud PC:

- Round trip time (most recent and P50 over date range)
- Available bandwidth (most recent and P50)
- Connection gateway
- Remoting sign-in time (P50)
- Protocol and UDP utilization
- Client IP address

Use filters to identify connections that don't meet organizational requirements and evaluate causes such as:

- Network, host, or client configurations limiting protocol choice
- Geographic distance between users and Cloud PCs
- Authentication methods and architecture
- Client or host appropriateness

### Resource performance report

Available through **Reports** &gt; **Endpoint analytics** &gt; **Resource performance**, this report helps optimize vCPU and RAM resources.

Key capabilities:

- **Resource performance score** – Overall rating (0–100) based on CPU and RAM spike time
- **Model performance** – Compare performance across Cloud PC SKUs
- **Device performance** – Per-device CPU and RAM spike percentages
- **Device history** – Trend data for individual Cloud PCs

Tip

If a device score falls below baseline, consider a [resize action](resize-cloud-pc) to add more resources.

### Additional reports

| Report | Purpose |
| --- | --- |
| **Cloud PC utilization** | Hours users are connected; identifies unused Cloud PCs |
| **Cloud PCs that aren't available** | Lists Cloud PCs in an unhealthy state |
| **Connected Windows 365 Flex Cloud PCs** | Concurrent connections and session length for Flex, and concurrency buffer usage for Flex in Dedicated mode |
| **Cloud PC optional business continuity and disaster recovery status** | Current backup health and readiness |
| **Cloud PC recommendations** | Recommends appropriate sizes based on usage patterns |

## Alerting

The Windows 365 alert system notifies administrators when specific events occur in the Cloud PC environment. Proactive alerting is critical for resolving issues before they affect end users.

### Built-in alert rules

[Alerts in Windows 365](alerts) include built-in alert rules for events such as connection, provisioning, and image upload failures, Cloud PCs that aren't available, Cloud PCs entering the grace period or being deprovisioned, reaching or passing the maximum concurrency threshold for Windows 365 Flex, concurrency buffer use for Windows 365 Flex in Dedicated mode, and pooled user storage running low for User Experience Sync. For each rule, you can set conditions and thresholds, define the severity, turn the rule on or off, and choose console or email notifications. For the current list of rules, see **Tenant administration** &gt; **Cloud PC Alerts** &gt; **Alert rules**.

### Configure alert rules

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant administration** &gt; **Cloud PC Alerts** &gt; **Alert rules**.
2. Select a rule from the list.
3. On the **System rule** page, configure:
    - **Conditions**: Set thresholds and criteria for triggering
    - **Settings**: Define alert severity and enable/disable the rule
    - **Notifications**: Configure in-console and/or email delivery
4. Select **Apply** to save changes.

### Alert notification channels

| Channel | Behavior |
| --- | --- |
| Portal pop-up | Pop-up alerts in the Intune admin center (enabled by default) |
| Email notification | Sends one email per trigger event to designated addresses; sends again after resolution if re-triggered |

### Recommended alerting strategy

| Priority | Action |
| --- | --- |
| 1 | Enable email notifications for all Critical-severity alert rules |
| 2 | Assign a distribution list (not individual mailboxes) as the alert recipient |
| 3 | Integrate alerts with your IT service management (ITSM) tool via email or the Microsoft Graph API |
| 4 | Review alert rules quarterly to adjust thresholds based on environment growth |
| 5 | Monitor the **Cloud PCs that aren't available** report weekly for emerging patterns |
| 6 | For longer retention, custom analysis, or alerting in your own tools, [send Windows 365 connection, connection error, and network logs](w365diagnosticsettings) (preview) to Log Analytics, Azure Storage, or Azure Event Hubs |

Note

**Windows 365 Flex:** Also turn on email notifications for the alert rule that notifies you when you reach or pass the maximum concurrency threshold for Windows 365 Flex. When the concurrency limit is reached, more users can't connect. For Flex in Shared mode with User Experience Sync, also turn on the alert rule for pooled user storage running low. See Windows 365 Flex operations.

### View and filter alerts

**Access**: **Tenant administration** &gt; **Cloud PC Alerts**

Filter by:

- **Severity**: Informational, Warning, Critical
- **State**: Active, Resolved

Important

To see alerts, your account must have Windows 365 Enterprise and one of the following roles: Intune Administrator or Windows 365 Administrator.

## Business continuity and disaster recovery

This section covers the recovery tasks that your operations team performs. For BCDR licensing and configuration, see [Enable Business Continuity and Disaster Recovery](business-continuity-disaster-recovery-setup).

### Automated in-zone disaster recovery

Windows 365 provides automatic recovery for compute failures within an availability zone:

- **Triggers**: Host failure, power failure, networking issues
- **Behavior**: Workloads automatically move to healthy compute in the same zone
- **RPO**: ~0 (up-to-date copy of OS disk)
- **User impact**: Brief session interruption; user reconnects

No administrator action is required for in-zone recovery.

### Point-in-time restore

Point-in-time restore lets an administrator restore a Cloud PC to the exact state it was at an earlier point in time. Administrators can also let users restore their own Cloud PCs by using the Windows App setting **Allow users to initiate a Restore**.

#### Restore point types

| Type | Behavior |
| --- | --- |
| Short-term | 10 rolling restore points at the configured frequency (every 4, 6, 12, 16, or 24 hours) |
| Long-term | 4 rolling restore points saved every 7 days (not configurable) |
| Manual (on-demand) | Created by an administrator for a single Cloud PC or in bulk (see below) |

#### Manual (on-demand) restore points

Administrators can create a manual restore point for any Cloud PC at any time. Manual restore points are useful before taking administrative actions such as resize or reprovisioning.

| Detail | Value |
| --- | --- |
| Who can create | Administrators only |
| Limit | 1 per Cloud PC (creating a new one overwrites the existing one) |
| Expiration | Approximately 28 days if not overwritten |

#### Best practices

1. Create manual restore points before taking administrative actions (resize, reprovisioning)
2. Check the restore point list for the unhealthy snapshot indicator (triangle icon) before restoring; unhealthy snapshots have a low probability of a successful restore
3. Store critical user data in OneDrive to avoid data loss between restore points

#### Bulk restore

Use **Devices** &gt; **All devices** &gt; **Bulk device actions**, or the bulk device actions on a provisioning policy's **Devices** tab, to restore multiple Cloud PCs simultaneously. Track progress on the provisioning policy's **Action Status** tab.

#### Recover Cloud PCs deprovisioned due to license expiration

When an Enterprise Cloud PC is deprovisioned because its license expired (not because the license was removed from the user), a retention snapshot is kept for 28 days. To recover, renew the license (same SKU), confirm that the provisioning policy and user group assignments still exist, and then restore the newly provisioned Cloud PC from the retention snapshot. Restores from retention snapshots take longer because the snapshots are stored in archive storage.

### Cross region disaster recovery

Cross region disaster recovery creates geographically distant copies of Cloud PCs that can be recovered during a regional outage. It's available for Windows 365 Enterprise and Windows 365 Flex in Dedicated mode.

| Specification | Value |
| --- | --- |
| **RTO** | &lt; 4 hours (as a general guideline, for up to 50,000 cross region disaster recovery-enabled Cloud PCs per backup region) |
| **RPO** | &lt; 4 hours |
| **Activation** | Manual by administrator |
| **Deactivation** | Manual by administrator, or automatic failback up to 7 days after Microsoft declares the outage over |
| **Capacity** | Best-effort (depends on available capacity in backup region) |

If you use [Disaster Recovery Plus](disaster-recovery-plus), capacity is reserved in the alternate region, RTO is less than 31 minutes, and users can self-activate it if the Windows App setting **Allow users to initiate Disaster Recovery Plus service** is enabled.

Note

Cloud PCs that are active in a temporary backup region don't receive a new Cloud PC configuration until they return to the primary region. Cross region DR is for unplanned outages only. For planned or permanent region changes, use [Move Cloud PC](move-cloud-pc). If cross region DR is activated without a Microsoft-declared outage (for example, a test), Cloud PCs automatically fail back 7 days after activation; this period can't be extended.

Important

Test your cross region DR procedure regularly as part of your business continuity and disaster recovery planning. Activate and deactivate test devices to confirm the process works as expected. Use the **Cloud PC optional business continuity and disaster recovery status** report to verify environment health.

### DR readiness checklist

- [ ] Validate initial backup completion using the Cloud PC optional business continuity and disaster recovery status report (the first backup may take several days)
- [ ] Document the activation and deactivation procedure in your runbook
- [ ] Schedule regular DR drills, activating and deactivating test devices
- [ ] Verify that Azure Network Connection (if used) in the backup region passes health checks

### Service health and outage awareness

Windows 365 depends on multiple Microsoft services (Microsoft Entra ID, Intune, Azure compute, Azure networking). When a service disruption occurs, the first step is always to determine whether Microsoft is aware of the issue and what the expected resolution timeline is. The Microsoft 365 admin center provides two primary surfaces for this.

#### Microsoft 365 Service Health dashboard

The Service Health dashboard shows the health of Microsoft cloud services for your tenant, including active incidents and advisories.

**Access**: Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) &gt; **Health** &gt; **Service health**

Key features:

- **Overview tab** – Shows all services, their current health state, and any active incidents or advisories
- **Issues for your organization to act on** – Issues detected in your environment that require administrator action
- **Active issues Microsoft is working on** – Incidents and advisories Microsoft is investigating or mitigating
- **Issue history** – Incidents and advisories resolved within the last 7 or 30 days
- **Report an issue** – If your users are experiencing a problem not shown in Service Health, use this to notify Microsoft

Common service incident statuses (for the full list, see [How to check Microsoft 365 service health](/en-us/microsoft-365/enterprise/view-service-health)):

| Status | Meaning |
| --- | --- |
| **Investigating** | Microsoft is aware of a potential issue and gathering information |
| **Service degradation** | Issue confirmed; service is slower or intermittently available |
| **Service interruption** | Significant issue affecting user access to the service |
| **Restoring service** | Root cause identified; corrective action in progress |
| **Extended recovery** | Fix in progress but will take time to reach all systems |
| **Service restored** | Corrective action complete; service is healthy |
| **Post-incident report published** | PIR available with root cause and next steps |

Note

Service incident updates are provided on an hourly cadence. If a different cadence is required, it is stated in the Service Health posting. For broad-impact incidents, a preliminary post-incident review (PIR) is delivered in Service Health within 48 hours of resolution, followed by a final PIR within five business days.

#### Microsoft 365 Message Center

The Message Center communicates planned changes, new features, planned maintenance, and deprecations. It is distinct from Service Health (which covers unplanned incidents), but both are essential for ongoing operations.

**Access**: [Microsoft 365 admin center](https://admin.microsoft.com) &gt; **Health** &gt; **Message center**

Use Message Center to:

- Track upcoming Windows 365 feature changes and deprecations
- Review planned maintenance (customers are notified no later than five days in advance)
- Identify changes categorized as **Plan for change** that require administrator preparation
- Subscribe to a weekly digest email or emails for major updates via **Preferences**

Tip

Planned maintenance events are communicated through Message Center, not Service Health. Filter messages by the **Plan for change** category to identify actions required before a change takes effect.

If your organization has a separate test or validation tenant, consider setting it to [Windows 365 Early Release](early-release) (preview). A tenant on Early Release receives eligible Windows 365 service changes before tenants on Standard Release, so you can validate changes before they reach your users. Don't enable Early Release on a tenant that serves production users.

#### Backup communication channels

When the Microsoft 365 admin center is inaccessible during a widespread outage, use these backup channels:

| Channel | URL / Handle | Purpose |
| --- | --- | --- |
| **Service status page** | https://status.cloud.microsoft | Check for known issues that prevent you from signing in to your tenant |
| **@MSFT365Status on X (Twitter)** | [@MSFT365Status](https://x.com/MSFT365Status) | Information on certain service events |
| **Azure status** | https://azure.status.microsoft | Global view of the health of Azure services and regions |
| **Microsoft 365 Admin app** | Mobile app | View service health and maintenance status from mobile devices |

Important

Microsoft notifies administrators of service incidents directly in **Service Health** in the Microsoft 365 admin center. Use the service status page when you can't sign in to the admin center.

#### Recommended service health monitoring practices

| Practice | Detail |
| --- | --- |
| Assign Service Health review responsibility | Designate at least two administrators to review Service Health daily |
| Configure Message Center email preferences | Enable weekly digest or major-update-only emails for all Windows 365 administrators |
| Integrate with ITSM tooling | Use the [Microsoft 365 Service Communications API](/en-us/graph/api/resources/service-communications-api-overview) to pull service health data into your monitoring or ITSM platform |
| Document an incident response plan | Define roles, communication templates, and escalation paths for when a Microsoft-declared outage affects your Cloud PCs |
| Review Post-Incident Reports | After major incidents, read the PIR in Service Health issue history to understand root cause and identify any tenant-side follow-up actions |
| Distinguish Microsoft vs. tenant issues | Before opening a support case, check Service Health to determine whether the issue is already known and a resolution is in progress |

## Patch and update management

Keeping Cloud PCs patched is essential for security and compliance. Windows 365 Cloud PCs are managed through Intune update policies like physical Windows devices. Update policy design, including update rings, deferral periods, and Windows Autopatch registration, is a deployment decision. For guidance, see [Updates: Windows Autopatch for Windows 365 Cloud PCs](windows-365-deployment-guidance-updates). This section covers ongoing update operations.

### Maintenance windows

[Cloud PC maintenance windows](cloud-pc-maintenance-windows) (preview) let you schedule when bulk resize actions run, and notify users in advance.

**Configuration**: **Tenant administration** &gt; **Cloud PC maintenance windows**

Key points:

- Maintenance windows apply to bulk resize actions only
- Users are notified in-session about the upcoming window and can't override or postpone it
- Maintenance windows don't cover service maintenance, Windows updates, Intune payloads, or OS updates
- For urgent actions, bypass the maintenance window by not selecting **Use Cloud PC maintenance windows** when you start the action

### Windows 365 Flex update considerations

For details, see [Windows 365 Flex Cloud PCs and Windows Update](windows-update-windows-365-flex-cloud-pc).

- **Dedicated mode:** Cloud PCs that haven't been powered on in the previous seven days are automatically powered on so that Windows Update can check for and install updates.
- **Dedicated mode:** The service cancels deallocation when a Windows Update is in progress, so the update can finish instead of being interrupted.
- **Shared mode:** When a shared Cloud PC is provisioned or reprovisioned, Windows Update scans for and installs updates before the first user signs in. To keep the whole shared pool current and consistent, schedule a bulk reprovision (see Shared mode).

### Update management best practices

1. Monitor the resource performance report after feature updates to detect performance regressions
2. Review Windows Update compliance reports in Intune to identify Cloud PCs missing patches
3. When new gallery images are released (for example, Windows 11 Enterprise 26H2), update provisioning policies so that newly provisioned and reprovisioned Cloud PCs start at a current baseline
4. Confirm that the update ring policies that target Cloud PCs enforce automatic installation and automatic restart

## Security operations

Security baselines, Conditional Access, Microsoft Defender for Endpoint onboarding, and data protection controls are deployment decisions. For guidance on those decisions, see [Security overview for Windows 365](security-guidelines) and the [Windows 365 cloud-native and Zero Trust deployment guidance](windows-365-deployment-guidance). After go-live, use the following tasks to keep that security posture current.

### Ongoing security tasks

| Frequency | Task |
| --- | --- |
| Daily | Review security alerts from Defender for Endpoint, and investigate Cloud PCs with an elevated threat level |
| Weekly | Check compliance status of the Cloud PC fleet in Intune |
| Monthly | Review Conditional Access sign-in logs for Windows 365 and Azure Virtual Desktop for anomalies |
| Quarterly | Check for new security baseline versions in Intune, test them on a pilot group of Cloud PCs, and then update; review Conditional Access policies |
| Annually | Conduct security posture review; assess new Windows 365 security features |

## Remote actions and remediation

Windows 365 supports a comprehensive set of remote actions for managing Cloud PCs at scale.

### Available remote actions

| Action | Bulk support | Use case |
| --- | --- | --- |
| Restart | Yes | Resolve performance issues, apply pending updates |
| Restore | Yes | Roll back to a known-good state after an incident; changes made after the restore point are lost |
| Resize | Yes | Address performance issues by scaling CPU/RAM. Enterprise only. Flex Cloud PCs in Dedicated mode are resized through the provisioning policy instead (see Dedicated mode). Flex Cloud PCs in Shared mode can't be resized. |
| Reprovision | Yes | Enterprise and Flex in Dedicated mode: last resort only. Deletes the Cloud PC, including all user data, apps, and settings, and builds a new one from the current provisioning policy. Flex in Shared mode: routine maintenance that can be scheduled (see Shared mode). |
| Collect diagnostics | Yes | Gather logs for troubleshooting |
| Place under review | Yes | Preserve Cloud PC state for investigation or compliance |
| Troubleshoot | Yes | Run connectivity health checks |
| Rename | No | Update Cloud PC display name |
| Create manual restore point | Yes | Backup before administrative changes |
| Share restore point to storage | Yes | Export to Azure Storage for archival |
| Power on/off (Flex) | Yes | Manage Windows 365 Flex Cloud PC availability. Powering off signs out any signed-in user, and unsaved data is lost. |
| Sync | Yes | Force Intune policy sync |
| Update Windows Defender | No | Trigger signature update |
| Deprovision (end grace period) | Yes | Remove Cloud PCs in grace period without waiting for the 7-day period to expire |
| Move (preview) | Yes (up to 100) | Relocate selected Enterprise Cloud PCs to another region or Azure Network Connection without changing the provisioning policy. To move all Cloud PCs in a policy, including Flex in Dedicated mode, edit the provisioning policy. See [Move Cloud PC](move-cloud-pc). |

Bulk actions support up to 5,000 Cloud PCs per operation, except where noted. Bulk actions can also be started from a provisioning policy's **Devices** tab, with progress tracked on the **Action Status** tab.

Windows 365 Flex Cloud PCs support remote actions like Enterprise Cloud PCs, with one difference: if a Flex Cloud PC is powered off, remote actions start when it's next powered on. For other differences by mode, see Windows 365 Flex operations.

### Remediation workflow

Work through the following steps in order, and stop when the issue is resolved. Each step is more disruptive than the one before it.

| Step | When | Action | Data impact |
| --- | --- | --- | --- |
| 1 | An alert, Admin Insights item, or user report indicates a problem | Triage severity and identify the affected Cloud PCs | None |
| 2 | Users can't connect, or connections fail | Describe the issue to Windows 365 admin assistant to find the likely cause and whether other Cloud PCs are affected. Run the **Troubleshoot** action, and review the health check results | None |
| 3 | Cloud PCs are slow | Check the **Resource performance** report. If Cloud PCs are resource-constrained, resize them: use the **Resize** action for Enterprise, or change the Cloud PC size in the provisioning policy for Flex in Dedicated mode | None |
| 4 | The issue persists | Create a manual restore point to preserve the current state, and then restore to a known-good restore point | Changes made after the selected restore point are lost |
| 5 | The issue can't be resolved by the previous steps | Reprovision the Cloud PC | Enterprise and Flex in Dedicated mode: all user data, apps, and settings on the Cloud PC are deleted. Flex in Shared mode: routine, because no user data is kept between sessions |

Warning

Reprovision permanently deletes the user's Cloud PC, including all local data, apps, and customizations, and the user receives a new Cloud PC, often with a new device name. Data stored in OneDrive or other cloud services isn't affected. Notify the user, confirm that critical data is backed up, and reserve reprovisioning for issues that can't be resolved by less disruptive actions. See [Reprovision a Cloud PC](reprovision-cloud-pc).

This warning applies to Enterprise Cloud PCs and Flex Cloud PCs in Dedicated mode. Flex Cloud PCs in Shared mode don't keep user data between sessions, and they're reprovisioned rather than reset locally, so reprovisioning is the standard way to return them to a known state.

### Proactive remediation with Intune

Use [Intune Remediations](/en-us/mem/intune/fundamentals/remediations) (formerly Proactive Remediations) to detect and fix common support issues on Cloud PCs before users notice them. Start with the built-in script packages, such as **Update stale Group Policies** and **Restart Office Click-to-run service**, or deploy the PowerShell script samples that Intune provides, such as detecting and remediating expired user certificates.

## Windows 365 Flex operations

This section brings together the Flex-specific tasks that appear throughout this guide. Windows 365 Flex Cloud PCs run in [Dedicated mode or Shared mode](introduction-windows-365-flex), and each mode has its own operational tasks. To tell them apart, use the **Windows 365 Flex Type** property on the **All devices** page, or filter the **All Cloud PCs** page by **PC type**. For more information, see [Manage Windows 365 Flex Cloud PCs](windows-365-flex-manage).

### Dedicated mode

- **Monitor concurrency.** Use the [Connected Windows 365 Flex Cloud PCs report](report-connected-windows-365-flex-cloud-pcs) to see the maximum concurrency limit for each license size, which users are connected and for how long, and who is using the [concurrency buffer](concurrency-buffer). Use it to confirm that you have enough licenses for peak usage.
- **Act on concurrency alerts.** Turn on email notifications for the alert rule that notifies you when you reach or pass the maximum concurrency threshold for Windows 365 Flex. When the limit is reached, users who try to connect can't. Use the report to restart Cloud PCs and bring concurrency below the threshold.
- **Watch concurrency buffer use.** The buffer is for rare, brief overlaps such as shift changes. It can be used up to four times a day for up to an hour each time. Using it for more than an hour four or more times in 24 hours blocks it for 48 hours, and more than two blocks in seven days block it permanently. If you rely on the buffer regularly, review your license count.
- **Manage power state for shifts.** Cloud PCs in Dedicated mode power off when they're inactive, and a powered-on Cloud PC consumes a license. Use bulk **Power on** to make sure Cloud PCs are ready for an incoming shift or to run an update, and bulk **Power off** to free licenses. Powering off signs out any signed-in user, and unsaved data is lost.
- **Resize through the provisioning policy.** The **Resize** remote action isn't available for Flex Cloud PCs. To [resize Cloud PCs in Dedicated mode](resize-windows-365-flex-cloud-pc), edit the provisioning policy assignment and select a new **Cloud PC size**. The change applies to every Cloud PC in that assignment. Track progress on the **All Cloud PCs** page and in the **Cloud PC actions** report.
- **Recover as for Enterprise.** Cross region disaster recovery is available for Cloud PCs in Dedicated mode.

### Shared mode

- **Schedule bulk reprovisioning.** Over time, different policies and updates applied to individual shared Cloud PCs can cause configuration drift. Instead of relying on each Cloud PC to update on its own, [schedule a bulk reprovision](windows-365-flex-shared-bulk-reprovision) of the provisioning policy to repeat weekly or monthly. A scheduled reprovision returns the whole pool to a known configuration and applies any new image. Set **Keep a percentage of devices available** so that some Cloud PCs stay available while the rest are reprovisioned. Cloud PCs aren't reprovisioned while users are signed in.
- **Reset after each session.** With [snapshot-based reset](windows-365-flex-snapshot-based-reset) (preview), a shared Cloud PC returns to a clean state after each user signs out, before it goes back to the pool.
- **Manage user storage.** If you use [User Experience Sync](windows-365-flex-user-experience-sync), turn on email notifications for the alert rule for pooled user storage running low. When storage is low, [review capacity and remove unneeded user storage](windows-365-flex-user-storage-manage#resolve-an-exceeded-storage-limit), individually or in bulk. Deletion permanently removes the user's files, settings, application data, and restore point. If content must be retained, [export a restore point to Azure Storage](windows-365-flex-user-storage-export) before deletion; the deleted restore point can't recover the storage afterward.

## Capacity and cost optimization

Review sizing, utilization, and license consumption regularly so that Cloud PC resources match actual demand.

### Right-sizing Cloud PCs

Use the following data sources to determine optimal Cloud PC sizing:

1. **Resource performance report** – Identify Cloud PCs with consistent CPU/RAM spike times
2. **Cloud PC recommendations report** – Review system-generated size recommendations
3. **Utilization report** – Identify Cloud PCs with extremely low usage (candidates for Windows 365 Flex or license removal)

### Cost optimization strategies

| Strategy | Action |
| --- | --- |
| **Identify unused Cloud PCs** | Review utilization report; reclaim licenses for Cloud PCs never or rarely connected |
| **Reclaim grace-period Cloud PCs** | Bulk deprovision Cloud PCs in grace period once license removal is confirmed |
| **Downsize over-provisioned Cloud PCs** | If resource performance shows consistently low utilization, resize to a smaller SKU |
| **Use Windows 365 Flex licensing** | For shift workers or users not requiring 24/7 dedicated Cloud PCs |
| **Place under review with cold/archive tier** | When Cloud PCs are preserved for compliance, use lower-cost storage tiers |
| **Optimize DR coverage** | Assign Cross Region DR licenses only to users with documented RTO requirements |

### License management

- Review the [License and utilization](license-utilization) page (preview) in Monitor Cloud PCs. It shows assigned and available licenses by SKU, peak concurrent Cloud PC connections, total usage hours, and trends for Enterprise, Flex in Dedicated mode, and Flex in Shared mode.
- Monitor license consumption in the Microsoft 365 admin center
- Use the **Device Type** filter on the All Cloud PCs page to segment Enterprise, Flex, Dev Box, and Power Automate Cloud PCs
- Monitor concurrency buffer usage for Windows 365 Flex in Dedicated mode to handle shift changes without over-licensing (the buffer doesn't apply to Shared mode or GPU-enabled Cloud PCs)

## Operational automation

Automate repetitive operational tasks to reduce manual effort and response times.

### Microsoft Graph API

Use the [Windows 365 Microsoft Graph APIs](permission-scopes) (v1.0 and Beta) to automate:

- Provisioning policy management
- Cloud PC actions, such as reprovision, resize, and ending the grace period
- Azure network connection health checks
- Alert rules and alert records
- Audit events

### Windows 365 Power Platform connector (preview)

The [Windows 365 connector for Power Platform](windows365-power-platform-connector) provides prebuilt actions and triggers for Windows 365, built on Microsoft Graph. IT and operations teams can use it to:

- Build Cloud PC workflows with Power Automate and Azure Logic Apps, such as sending emails to users when Cloud PCs are provisioned. For a step-by-step example, see [Build repeatable Cloud PC workflows with Power Automate or Azure Logic Apps](windows365-power-platform-connector#build-repeatable-cloud-pc-workflows-with-power-automate-or-azure-logic-apps).
- Build Copilot Studio agents that provide guided responses to common questions based on configured knowledge sources.

## Operational runbook template

Important

These runbooks are illustrative templates, not Microsoft-published procedures. They sequence the documented Windows 365 capabilities referenced under each runbook into an example workflow. Adapt them to your organization's change management, approval, and communication processes, and validate them in a test environment before use. Actions that remove data (Restore, Reprovision) should follow your organization's change approval process.

Use these templates as a starting point for documenting procedures for your operations team:

### Incident: Cloud PCs not available

| Step | Action | Tool |
| --- | --- | --- |
| 1 | Verify alert in Intune admin center; check Admin Insights for related items | Tenant administration &gt; Cloud PC Alerts; Cloud PC Overview |
| 2 | Check scope: single user or multiple. Describe the issue to Windows 365 admin assistant to identify the likely cause and other affected Cloud PCs | Cloud PCs that aren't available report; Windows 365 admin assistant |
| 3 | Run **Troubleshoot** action on affected devices | Remote actions (bulk supported) |
| 4 | Review health check results | Cloud PC &gt; Overview &gt; Troubleshoot |
| 5 | If ANC-related: check Azure Network Connection health | Devices &gt; Provision Cloud PCs &gt; Azure network connections |
| 6 | If persistent: create a manual restore point to preserve the current state, then Restore to an earlier point. Changes made after the selected restore point are lost; confirm with the user first. | Remote actions |
| 7 | **Last resort**: Reprovision. This is destructive: all user data, apps, and settings on the Cloud PC are deleted and a new Cloud PC is built. Before proceeding, obtain user and change approval, confirm user data is in OneDrive or other cloud storage, and consider preserving the current state with **Share restore point to storage** or **Place under review**. For Flex in Shared mode, reprovisioning is routine; see Shared mode. | Remote actions |
| 8 | Document root cause and resolution | ITSM tool |

*Based on: [Alerts](alerts), [Admin Insights](admin-insights), [Connectivity health checks](health-checks-connectivity), [Azure Network Connection health checks](/en-us/troubleshoot/windows-365/health-checks), [Point-in-time restore](restore-overview), [Reprovision a Cloud PC](reprovision-cloud-pc).*

### Incident: Regional outage

| Step | Action | Tool |
| --- | --- | --- |
| 1 | Check M365 Service Health for active incidents affecting Windows 365 or Azure dependencies | [Microsoft 365 admin center](https://admin.microsoft.com) &gt; Health &gt; Service health |
| 2 | If admin center is inaccessible, check backup status channels | https://status.cloud.microsoft, https://azure.status.microsoft, [@MSFT365Status](https://x.com/MSFT365Status) |
| 3 | Confirm Microsoft-declared regional outage; note the incident ID and affected services | M365 Service Health incident details |
| 4 | Review Message Center for any related planned maintenance or advisory posts | M365 admin center &gt; Health &gt; Message center |
| 5 | Review DR readiness via status report | Cloud PC optional business continuity and disaster recovery status report (Intune) |
| 6 | Activate cross region DR for affected users | Intune admin center (see [Activate or deactivate cross region DR](cross-region-disaster-recovery-activate)) |
| 7 | Communicate to users: temporary Cloud PCs are targeted within the recovery time objective (less than 4 hours); include incident ID for reference | Organizational communication channel |
| 8 | Monitor DR activation progress and Service Health updates (posted hourly unless the posting states otherwise) | Cloud PC optional business continuity and disaster recovery status report; M365 Service Health |
| 9 | After Microsoft declares the outage over: deactivate DR, or wait for automatic failback (up to 7 days) | Intune admin center |
| 10 | Verify primary Cloud PCs are healthy post-failback | Cloud PC monitoring |
| 11 | Review Post-Incident Report (PIR) when published in Service Health issue history | M365 Service Health &gt; Issue history |
| 12 | Conduct internal post-incident review; document lessons learned and any runbook updates | Operations team / ITSM tool |

*Based on: [Microsoft 365 service health](/en-us/microsoft-365/enterprise/view-service-health), [Service health and continuity](/en-us/office365/servicedescriptions/office-365-platform-service-description/service-health-and-continuity), [Cross region disaster recovery](cross-region-disaster-recovery), [BCDR with Windows 365](business-continuity-disaster-recovery).*

Note

When cross region DR is deactivated, the temporary Cloud PC is deleted, and no applications, settings, data, or other information is preserved from it. Advise users to save work to OneDrive while using the temporary Cloud PC.

### Incident: Performance degradation

| Step | Action | Tool |
| --- | --- | --- |
| 1 | Identify scope using connection health metrics and Admin Insights outlier cards | Monitor Cloud PCs &gt; Connection health |
| 2 | Check round-trip time and bandwidth for affected cohort | Connection quality report |
| 3 | Check UDP utilization. If connections aren't using UDP, review the [DS Shortpath for public networks](rdp-shortpath-public-networks) requirements | Connection quality report |
| 4 | Review CPU/RAM spike times | Resource performance report |
| 5 | If resource-constrained: initiate Resize (Enterprise), or change the Cloud PC size in the provisioning policy assignment (Flex in Dedicated mode) | Remote actions; provisioning policy |
| 6 | If network-related: evaluate client location, gateway, UDP path, and whether DS traffic is being TLS-inspected ([inspection of DS traffic isn't supported](optimization-of-rdp)) | Connection quality report, Network config |
| 7 | If widespread: check for service incidents | [M365 admin center](https://admin.microsoft.com) &gt; Health &gt; Service health |

*Based on: [Monitor Cloud PCs overview](monitor-cloud-pcs-overview), [Connection quality report](report-cloud-pc-connection-quality), [Resource performance report](report-resource-performance), [Supportability guidance](windows-365-deployment-guidance-supportability), [Resize a Cloud PC](resize-cloud-pc).*

## Monitoring cadence summary

| Frequency | Activity |
| --- | --- |
| **Real-time** | Alert notifications (console + email) |
| **Daily** | Review Admin Insights and active alerts; check Cloud PC monitoring dashboard; review M365 Service Health and Message Center |
| **Weekly** | Review Cloud PCs not available report; check connection quality trends; review Cloud PCs in grace period; review Flex concurrency and buffer usage; confirm that scheduled Flex Shared mode reprovisions completed (provisioning policy **Action Status** tab) |
| **Monthly** | Review resource performance scores; assess utilization; review License and utilization; validate DR readiness; review Flex Shared mode user storage; review What's new for Windows 365 |
| **Quarterly** | Test DR activation/deactivation; review security baselines; adjust alert thresholds; review Cloud PC Settings assignments; update runbooks |
| **Annually** | Full operational review; evaluate new Windows 365 features; refresh BCDR documentation |
