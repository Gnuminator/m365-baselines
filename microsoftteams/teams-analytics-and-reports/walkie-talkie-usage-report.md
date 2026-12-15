---
source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/walkie-talkie-usage-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Rr0mlSyKg4s0Sa53ktxArvu05g0="
last_modified: Fri, 04 Dec 2026 08:59:51 GMT
learn_updated_at: 2026-08-03T20:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-analytics-and-reports/walkie-talkie-usage-report
sha256: 90c929b6deeee06f549907b5ae0ab2a74a247b09d278a54eca3baedb3f5e4089
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Walkie Talkie usage and performance report - Microsoft Teams

The Walkie Talkie usage and performance report in the Microsoft Teams admin center gives you an overview of [Walkie Talkie](../walkie-talkie) activity in your organization. The report provides information such as the number of push-to-talk (PTT) transmissions made and received, channel activity, transmission duration, and device and participant details.

You can choose a predefined date range or set your own custom date and time range (coming soon) for the report. Use this report to gain insight into Walkie Talkie usage trends and performance in your organization.

To access the report, you must be a Teams Administrator, Global Reader, Report Reader, or Global Administrator.

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use a less-privileged role.

## Download and view the report

1. In the left navigation of the Microsoft Teams admin center, go to **Analytics & reports** &gt; **Usage reports**. On the **View reports** tab, under **Report**, select **Walkie Talkie usage and performance**.
2. Under **Date range**, select a predefined range or set a custom date and time range (coming soon). You can set a range to show data up to 30 days before the current date.
3. Select **Run report**.
4. On the **Downloads** tab, under **Status**, choose **Download** to download the report in CSV format.

## Interpret the report

The report gives you a breakdown of each transmission made during the date range that you selected. Here's the information included in the report.

| Column name | Description |
| --- | --- |
| TenantId | Tenant ID. |
| UserId | User ID. |
| DeviceId | Device ID. |
| ChannelId | The Walkie Talkie channel in which communication happens. |
| ConversationId | ID of each PTT transmission. |
| TeamId | ID of the team that corresponds to the Walkie Talkie channel in which the user connects to. |
| UnreachableParticipantsCount | Number of participants flagged as unreachable and hidden from the roster because they weren't able to receive any of the last five transmissions. |
| TransmissionDuration | Duration of time (in milliseconds) between when the service receives the notification that one participant is about to start a transmission to when the service delivers the last package of that transmission. |
| TotalParticipantsCount | Total number of participants connected to the Walkie Talkie channel. |
| PacketCount | Number of packets used to send the audio transmission. |
| NotifiedParticipants | The participants to which a push notification is sent when a transmission starts. In scenarios where the connection between the device and service is lost, a notification is sent to the device to re-establish the connection as soon as possible because a transmission is coming. |
| AudioDurationMilliseconds | Duration of the transmission in milliseconds. |
| ConnectionId | ID of each connection to a Walkie Talkie channel established by the device. |
| TransmissionStartTime | Date and time, in Coordinated Universal Time (UTC), when the first audio packet is received by the service. The format is YYYY-MM-DDTHH:MM:SS. For example, 2024-10-08T20:49:03. |
| TransmissionEndTime | Date and time, in Coordinated Universal Time (UTC), when the last audio packet is received by the service. The format is YYYY-MM-DDTHH:MM:SS. For example, 2024-10-08T20:49:05. |
| ParticipantList | A semi-colon delimited list of IDs of the devices connected to the channel at the time the transmission ends. |
| CallTimedOut | Whether the transmission exceeded the duration limit. This is a Boolean value. |
| Platform | Device operating system. |
| ParticipantType | Whether the participant was the transmitter or a receiver of the transmission. |
| WebSocketState | Whether the status of the connection between the device and the service was already established when the transmission started. |
| AppVersion | Version of the Teams app installed on the device. |
| ClientCallStatus | Indicates if the device was able to receive the transmission without any issue. |

### Use the report to identify and investigate issues

#### Missing audio transmissions

1. **Locate the ParticipantList column**. Go to the **ParticipantList** column in the report, which lists the participants for each conversation ID. This list contains the device ID for each participant of the conversation.
2. **Count the participants**. Make sure the number of participants in the participant list matches the number of rows for that conversation ID.
3. **Check for mismatches**. If the numbers don’t match, it indicates missing transmissions.
4. **Identify the missing participants**. To find out which participants missed the transmission, compare the participant IDs in the list with the rows present.
5. **Backtrack to the user ID**. Use the participant ID to backtrack and identify the specific user who missed the transmission.

#### Audio quality issues

1. **Identify client call status**. Go to the **ClientCallStatus** column in the report and check the client call status.
    - A status of FAILURE indicates an issue with the transmission. The issue could be due to network glitches, degraded audio quality, or other technical problems.
    - A status of ABANDONED means that the device received the transmission but didn’t reproduce it. This could be because the device was in Do Not Disturb mode or already engaged in another call.
2. **Analyze failure reasons**. Understand that a FAILURE status means the service was able to ping the device, but the device didn’t respond correctly. This could be due to network issues or device problems.
3. **Review specific failures**. Investigate specific failure cases such as network issues, incoming call in progress errors, or mismatched channel IDs. These can provide insights into the nature of the audio quality issues.
