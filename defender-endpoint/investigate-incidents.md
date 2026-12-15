---
source: https://learn.microsoft.com/defender-endpoint/investigate-incidents
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "3KNrVfcCafkvi2Wz5u504i9Oiso="
last_modified: Mon, 14 Dec 2026 13:38:56 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/investigate-incidents
sha256: 6a8fed4419c13e001d2ba495416a75fefbb91c77a3e2093070a833546b03840e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate incidents in Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

Investigate incidents that affect your network, understand what they mean, and collate evidence to resolve them.

When you investigate an incident, you'll see:

- Incident details
- Incident comments and actions
- Tabs (alerts, devices, investigations, evidence, graph)

## Analyze incident details

Click an incident to see the **Incident pane**. Select **Open incident page** to see the incident details and related information (alerts, devices, investigations, evidence, graph).

[![The details of an incident](media/atp-incident-details.png)](media/atp-incident-details.png#lightbox)

### Alerts

You can investigate the alerts and see how they were linked together in an incident. Alerts are grouped into incidents based on the following reasons:

- Automated investigation - The automated investigation triggered the linked alert while investigating the original alert
- File characteristics - The files associated with the alert have similar characteristics
- Manual association - A user manually linked the alerts
- Proximate time - The alerts were triggered on the same device within a certain timeframe
- Same file - The files associated with the alert are exactly the same
- Same URL - The URL that triggered the alert is exactly the same

[![The Alerts tab with incident details page showing the reasons the alerts were linked together in that incident](media/atp-incidents-alerts-reason.png)](media/atp-incidents-alerts-reason.png#lightbox)

You can also manage an alert and see alert metadata along with other information. For more information, see [Investigate alerts](investigate-alerts).

### Devices

You can also investigate the devices that are part of, or related to, a given incident. For more information, see [Investigate devices](investigate-machines).

[![The Devices tab in incident details page](media/atp-incident-device-tab.png)](media/atp-incident-device-tab.png#lightbox)

### Investigations

Select **Investigations** to see all the automatic investigations launched by the system in response to the incident alerts.

[![The investigations tab in the incident details page](media/atp-incident-investigations-tab.png)](media/atp-incident-investigations-tab.png#lightbox)

## Going through the evidence

Microsoft Defender for Endpoint automatically investigates all the incidents' supported events and suspicious entities in the alerts, providing you with autoresponse and information about the important files, processes, services, and more.

Each of the analyzed entities will be marked as infected, remediated, or suspicious.

[![The Evidence tab in incident details page](media/atp-incident-evidence-tab.png)](media/atp-incident-evidence-tab.png#lightbox)

## Visualizing associated cybersecurity threats

Microsoft Defender for Endpoint aggregates the threat information into an incident so you can see the patterns and correlations coming in from various data points. You can view such correlation through the incident graph.

### Incident graph

The **Graph** tells the story of the cybersecurity attack. For example, it shows you what was the entry point, which indicator of compromise or activity was observed on which device. etc.

[![The incident graph](media/atp-incident-graph-tab.png)](media/atp-incident-graph-tab.png#lightbox)

You can click the circles on the incident graph to view the details of the malicious files, associated file detections, how many instances have there been worldwide, whether it's been observed in your organization, if so, how many instances.

[![The incident details page](media/atp-incident-graph-details.png)](media/atp-incident-graph-details.png#lightbox)
