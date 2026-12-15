---
source: https://learn.microsoft.com/microsoftteams/teams-silent-testing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "62w/xjDQZkQZJN7WBV6PESf7n+c="
last_modified: Fri, 04 Dec 2026 03:14:26 GMT
learn_updated_at: 2026-11-24T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-silent-testing
sha256: e7d934fce2482766055aa2e68eab8eb87f40e7af5dd2dab1bef5e500c5a6387b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams Silent Testing - Microsoft Teams

## Overview

The **Teams Silent Testing** feature enables IT admins of Microsoft Teams to schedule and simulate tests between users of a subnet in their organization and Microsoft Calling Servers. Teams Silent Testing consists of two distinct test types:

- **Silent Test Calls**: Simulate standard Teams calls to test call quality and network performance.
- **Silent Test Town halls**: Simulate large-scale events to test broadcast capabilities and network capacity. This feature applies to Teams events [optimized for large audiences](plan-events).

This feature enables proactive monitoring of call quality and network monitoring by having tests run according to the schedule set silently in the background without interrupting users. Once a test is run, IT admins can view a report detailing call quality and potential issues so proactive measures can be taken to help improve the end-user calling, meeting, and event experience.

### Why Silent Test?

Existing monitoring tools (Call Quality Dashboard (CQD), Real-Time Monitoring, Alerts) are reactive; they detect issues after users experience them. Teams Silent Testing offers **proactive monitoring**, allowing IT teams to detect and address network issues before they affect users.

Imagine scenarios such as:

- **Network Changes**: You update your network firewall rules or Wi-Fi configurations. Running Silent Tests helps validate performance proactively before users report issues.
- **New Location Setup**: You launch a new office location. Even with only a few Teams clients available, Silent Tests can provide early indicators of network readiness.
- **Routine Health Checks**: Scheduling daily or weekly Silent Tests allows continuous monitoring to catch degradations early, reducing the risk of outages impacting end users.

By integrating Teams Silent Testing into your operational routines, you can detect and resolve potential issues proactively, ensuring better reliability and user satisfaction.

#### Key points

**General characteristics (both test types):**

- Tests run silently in the background on the Teams client at scheduled times.
- Tests target a specific subnet.
- Tests run only on the desktop client - Windows and macOS.
- Tests only run if the device is idle (user isn't in an active Teams call).
- No user experience disruption: no notifications, sounds, or visible changes.

**Silent Test Calls:**

- Call tests run for 60 seconds on users' machines in the background.

**Silent Test Town halls:**

- Town hall tests can be configured to run up to 180 minutes.

**Endpoint requirements:**

- Device must be located in the targeted subnet.
- Teams client must be installed and running.
- Device must be powered ON.
- User must not be on an active Teams call.

## Licensing requirements

- Silent Test Calls (meetings): Requires Teams Premium.
- Silent Test Town halls: Currently in private preview for eligible customers without Teams Premium. Customers participating in private preview must have at least one Teams Premium license to start testing. Expected to become available to Teams Enterprise customers in early 2027.

## Networking requirements

For Silent Testing to work properly, your network infrastructure must meet specific requirements to ensure successful communication with Microsoft Teams services. The following external connections are required to be accessible:

| Hostname | Ports | Protocol | Description |
| --- | --- | --- | --- |
| \*.ecdn.teams.microsoft.com | 443 | HTTPS/WebSocket over TCP | Silent Test scheduler |
| \*.ecdn.teams.cloud.microsoft | 443 | HTTPS/WebSocket over TCP | Unified domain |

Important

As part of the [Unified Domains](/en-us/microsoft-365/enterprise/cloud-microsoft-domain) initiative, domains are transitioning from `*.teams.microsoft.com` to `*.teams.cloud.microsoft`. Both domains are required during the transition period to ensure uninterrupted service.

## How to schedule a Silent Test

Teams Silent Tests can be scheduled via the **Teams Admin Center**.

To schedule tests, you must have either the Global Admin or Teams Admin role.

1. In the left navigation of the Teams admin center, go to **Analytics & reports** &gt; **Silent Tests**.
2. Select **Schedule Test**.
3. Select **Town hall** or **Meeting** (for Call)
4. Fill out the form:

    - **Test name**
    - **Target subnets** - Multiple subnets can be entered comma separated. Subnet IDs must be in valid CIDR format. For example, 192.168.1.0/24. Only IPv4 is currently supported.
    - **Frequency** - Once only, Daily, Weekly, etc.
    - [Town hall only] **Maximum participants**
    - [Town hall only] **Duration**
    - **Start date and time**
5. Save the schedule.
6. View scheduled tests at the bottom of the page. You can **edit** or **abort** existing schedules if necessary.

## How to view Silent Test reports

The method for reviewing results differs depending on the test type.

### Silent Test Calls

On the Silent Test Calls page, select **Download Report** to download a Power BI report file.

When a test is completed, open the Power BI report, sign in with your admin credentials, and choose the subnet/test name to view a report.

If you don't have Power BI set up, see the following articles to learn how to download and configure it:

- [Set up CQD Power BI Connector](/en-us/microsoftteams/cqd-power-bi-connector)
- [CQD Power BI Query Templates](/en-us/microsoftteams/cqd-power-bi-query-templates)

#### Reports

When you first open the Power BI report, you see an overview of your results from using Silent Test Calls.

[![Screenshot that shows the Silent Test report.](media/doppler/silent-testing-report.png)](media/doppler/silent-testing-report.png#lightbox)

As you select data points such as subnet or building name, the report changes to reflect that scope.

[![Screenshot that shows the filtered Silent Test report.](media/doppler/silent-testing-report-filtered.png)](media/doppler/silent-testing-report-filtered.png#lightbox)

### Silent Test Town halls

Silent Test Town hall performance can be viewed in the Microsoft eCDN Analytics pages.

Performance data can be viewed in the Analytics dashboards shortly after the test begins.

For more information on how to read the analytics, see the following articles:

- [Microsoft eCDN analytics overview](/en-us/ecdn/technical-documentation/analytics)
- [Microsoft eCDN drilldowns analytics overview](/en-us/ecdn/technical-documentation/drilldowns)
