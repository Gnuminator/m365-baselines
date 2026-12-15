---
source: https://learn.microsoft.com/microsoftteams/meetings-real-time-media-traffic
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "q43/GakyA8dxS35DgBhSQh5SHgQ="
last_modified: Fri, 04 Dec 2026 08:59:13 GMT
learn_updated_at: 2025-08-11T21:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/meetings-real-time-media-traffic
sha256: c1f66356db3243cd0909981ee1d6bc20a63e078eed0468b9d7995417e66bbac2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure QoS settings in the Teams admin center - Microsoft Teams

This article is for administrators and IT professionals who are configuring Quality of Service for Microsoft Teams. This article describes how to enable QoS in the Teams admin center.

**Before reading this article, be sure to read [Implement Quality of Service in Microsoft Teams](qos-in-teams)**, which describes everything you need to know to successfully use QoS with Microsoft Teams:

- QoS concepts, such as QoS queues, DSCP, DSCP markers and tagging, and so on
- Network readiness considerations
- Choosing a QoS implementation method
- Choosing port ranges
- Validating your implementation

Note: If you enable QoS or change settings in the Microsoft Teams admin center for the Teams service, you'll also need to [apply matching settings to all user devices](qos-in-teams-clients) and all internal network devices to fully implement the changes to QoS in Teams.

## Manage QoS markers in the Microsoft Teams admin center

1. Go to the [Teams admin center](https://admin.teams.microsoft.com).
2. In the left navigation, go to **Meetings** &gt; **Meeting settings**.
3. Under **Network**, do the following:

    ![Screenshot of the network settings for meetings in the admin center.](media/meeting-settings-network.png)

    - To enable QoS, turn on **Quality of Service (QoS) markers for real-time media traffic**. You can specify whether or not to use markers, but you can't set custom markers for each traffic type. For more information about DSCP markers, see [Select a QoS implementation method](qos-in-teams#step-2-select-a-qos-implementation-method).

        Important

        Enabling QoS is performed only on the endpoints for tagging packets leaving the client. We recommend applying matching QoS rules on all internal network devices for incoming traffic.
    - If you've enabled Quality of Service, you must manage your port settings.

        To specify port ranges, next to **Select a port range for each type of real-time media traffic**, select **Specify port ranges**, and then enter the starting and ending ports for audio, video, and screen sharing. The port ranges for calling and meeting signaling are not customizable currently.

        Selecting a port range that is too narrow will lead to dropped calls and poor call quality. For more information about choosing port ranges, see [Choose initial port ranges](qos-in-teams#step-3-choose-initial-port-ranges-for-each-media-type).

        The port ranges you assign can't overlap and should be adjacent to each other.

        Important

        Do not select **Automatically use any available ports** unless you aren't implementing QoS. If you select this option, available ports between 1024 and 65535 are used.

After using QoS for a while, you can use [Call Quality Dashboard](cqd-what-is-call-quality-dashboard) to determine if changes are required to your QoS configuration.
