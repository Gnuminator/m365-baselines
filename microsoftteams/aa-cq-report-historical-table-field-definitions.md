---
source: https://learn.microsoft.com/microsoftteams/aa-cq-report-historical-table-field-definitions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MmoZbD0Zh6K+lfGwhppIFLNwyl4="
last_modified: Fri, 04 Dec 2026 08:58:04 GMT
learn_updated_at: 2026-11-25T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-report-historical-table-field-definitions
sha256: ae90f785a166ad794ea5807a023aff436eeed8aa60d86aaece25989e57e6d71e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reporting - Historical Table Field Definitions - Microsoft Teams

Note

Help shape the future of **Teams Voice Applications Historical Reporting**. [Share quick feedback](https://go.microsoft.com/fwlink/?LinkId=2375135) on the reports, setup documentation, translations, or languages you'd like supported. Your input will be reviewed by Microsoft and used to improve the product, documentation, and localization experience for everyone.

This article is for IT pros and Teams administrators who want to report on the calls handled by Teams Phone Agents, Auto Attendants, and Call Queues.

## Planning and licensing review

### Planning

- [Overview of Teams Phone Agent, Auto Attendant, and Call Queue](aa-cq-plan-overview)
- [Authorized users](aa-cq-plan-authorized-users)
- [Nesting call flows](aa-cq-plan-nesting)
- [Reporting considerations](aa-cq-plan-reporting)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Historical reports field definitions

### Cloud Teams Phone Agent Analytics report

**Expand to see the TeamsPhoneAgent table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| AACallerActionCounts | Whole number | Summarized: Sum Count of actions selected by caller in Auto Attendant during the call |
| AACallDurationSeconds |  |  |
| AACallResultLegendCode | Whole number | See `AutoAttendantCallResult` in [Auto Attendant dimensions -&gt; AutoAttendantCallResult](aa-cq-report-historical-custom#auto-attendant-dimensions) - converted to numeric codes |
| AACallResultLegendString | Text | Localized string for AACallResultLegendCode English values are:<br>- **Terminated (No Caller Action)** - Call was disconnected - the caller didn't make any selections<br>- **Terminated (With Caller Action)** - Call was disconnected - the caller made selections<br>- **Terminated (Disconnected)** - Call was disconnected per the auto attendant configuration<br>- **Terminated (No Operator)** - Call was disconnected as there was no operator to transfer the call to<br>- **Terminated (Transfer Failed)** - Call was disconnected as the configured transfer failed<br>- **Transferred (AA)** - Call was transferred to another Auto Attendant<br>- **Transferred (CQ)** - Call was transferred to a Call Queue<br>- **Transferred (Operator)** - Call was transferred to the Operator<br>- **Transferred (Voicemail)** - Call was transferred to Shared Voicemail<br>- **Transferred (External)** - Call was transferred to an External Number<br>- **Transferred (User)** - Call was transferred to a Person in the organization<br>- **Other** - Some other condition occurred |
| AAChainDurationSeconds | Decimal number | Teams Phone Agent + Microsoft Copilot Studio total call duraiton |
| AAConnectivityTypeCode | Whole number | See `PSTNConnectivityType` in [Common dimensions -&gt; PSTNConnectivityType](aa-cq-report-historical-custom#common-dimensions) - converted to numeric codes |
| AAConnectivityTypeString | Text | Localized string for AAConnectivityTypeCode English values are: <br>- **Calling Plan** - Calling Plan<br>- **Direct Routing** - Direct Routing<br>- **Teams Phone Mobile** - Teams Phone Mobile<br>- **ACS Call** - ACS |
| AADirectorySearchMethodLegendCode | Whole number | See `AutoAttendantDirectorySearchMethod` in [Auto Attendant dimensions -&gt; AutoAttendantDirectorySearchMethod](aa-cq-report-historical-custom#auto-attendant-dimensions) - converted to numeric codes |
| AADirectorySearchMethodLegendString | Text | Localized string for AADirectorySearchMethodLegendCode English values are: <br>- **DTMF** - Caller used the telephone dial pad to search for the user's name<br>- **Voice** - Caller used voice input to search for the user's name |
| AAGUID | Text | Teams Phone Agent or Auto Attendant unique identifier |
| AAPSTNMinutes | Whole number | Summarized: Sum Total minute usage |
| AASlicerDate | Date | Teams Phone Agent or Auto Attendant call start date - used for the date slicer |
| AASlicerName | Text | Admins: AAGUID or Resource account username Admins or Auth Users: Auto attendant name |
| AAStartHourLocal | Whole number | Teams Phone Agent or Auto Attendant call start hour - Local (based on selected UTC Offset) |
| AAStartTimeLocal | Date/time | Teams Phone Agent or Auto Attendant call start time - Local (based on selected UTC Offset) |
| AAStartTimeUTC | DateTimeZone | Teams Phone Agent or Auto Attendant call start time - UTC |
| AATotalCallCount | Whole number | Summarized: Sum Always 1 - used to provide sum of all calls |
| AIAgentId | Text | Microsoft Copilot Studio Agent unique identifier |
| AIAgentName | Text | Microsoft Copilot Studio Agent name (not currently populated) |
| AppointmentCancelled | Whole number | 0: Appointment was not cancelled 1: Appointment was cancelled |
| AppointmentModified | Whole number | 0: Appointment was not modified 1: Appointment was modified |
| AppointmentRequestStarted | Whole number | 0: Appointment process was not started 1: Appointment process was started |
| AppointmentReviewed | Whole number | 0: Appointment was not reviewed 1: Appointment was reviewed |
| AppointmentScheduled | Whole number | 0: Appointment was not scheduled 1: Appointment was scheduled |
| CallAuthenticated | Whole number | 0: Caller was not authenticated 1: Caller was authenticated |
| Category | Text | The Teams Phone Agent category for the call. This is the configured Voice Command |
| ConferenceID (Per Call only) | Text | Call ID Used for troubleshooting purposes - provide this information when opening a ticket |
| Contained | Whole number | 0: Call was not contained 1: Call was contained |
| MADurationInSeconds | Whole number | Teams Phone Agent total call duration (does not include Microsoft Copilot Studio Agent time) |
| MaToolUsageDetails | Text | JSON blob of the actions and tools used |
| MCSUsed | Whole number | 0: Microsoft Copilot Studio was not used 1: Microsoft Copilot Studio was used |
| QandAToolUtilized | Whole number | 0: Questions and Answers was not used 1: Questions and Answers was used |

### Cloud Auto Attendant Analytics report

**Expand to see the AutoAttendant table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| AACallDurationSeconds | Whole number | Summarized: Sum Call duration in seconds |
| AACallDurationSecondsAVG (Measure) | Whole number | Average call duration in seconds |
| AACallerActionCounts | Whole number | Summarized: Sum Count of actions selected by caller in Auto Attendant during the call |
| AACallerActionCountsAVG (Measure) | Whole number | Average of AACallerActionCounts - zero instead of blank |
| AACallFlowString | Text | Localized - see `AutoAttendantCallFlow` in [Auto Attendant dimensions -&gt; AutoAttendantCallFlow](aa-cq-report-historical-custom#auto-attendant-dimensions) |
| AACallResultLegendCode | Whole number | See `AutoAttendantCallResult` in [Auto Attendant dimensions -&gt; AutoAttendantCallResult](aa-cq-report-historical-custom#auto-attendant-dimensions) - converted to numeric codes |
| AACallResultLegendString | Text | Localized string for AACallResultLegendCode English values are:<br>- **Terminated (No Caller Action)** - Call was disconnected - the caller didn't make any selections<br>- **Terminated (With Caller Action)** - Call was disconnected - the caller made selections<br>- **Terminated (Disconnected)** - Call was disconnected per the auto attendant configuration<br>- **Terminated (No Operator)** - Call was disconnected as there was no operator to transfer the call to<br>- **Terminated (Transfer Failed)** - Call was disconnected as the configured transfer failed<br>- **Transferred (AA)** - Call was transferred to another Auto Attendant<br>- **Transferred (CQ)** - Call was transferred to a Call Queue<br>- **Transferred (Operator)** - Call was transferred to the Operator<br>- **Transferred (Voicemail)** - Call was transferred to Shared Voicemail<br>- **Transferred (External)** - Call was transferred to an External Number<br>- **Transferred (User)** - Call was transferred to a Person in the organization<br>- **Other** - Some other condition occurred |
| AAChainDuration | Decimal number | Summarized: Sum Duration of call in Auto Attendant |
| AAChainDurationAVG (Measure) | Decimal number | Average of AAChainDuration - zero instead of blank |
| AAConnectivityTypeCode | Whole number | See `PSTNConnectivityType` in [Common dimensions -&gt; PSTNConnectivityType](aa-cq-report-historical-custom#common-dimensions) - converted to numeric codes |
| AAConnectivityTypeString | Text | Localized string for AAConnectivityTypeCode English values are: <br>- **CallingPlan** - Calling Plan<br>- **DirectRouting** - Direct Routing<br>- **TeamsPhoneMobile** - Teams Phone Mobile<br>- **ACS Call** - ACS |
| AADirectorySearchMethodDTMFCOUNT (Measure) | Whole number | Count of calls that used DTMF to search the directory - zero instead of blank |
| AADirectorySearchMethodLegendCode | Whole number | See `AutoAttendantDirectorySearchMethod` in [Auto Attendant dimensions -&gt; AutoAttendantDirectorySearchMethod](aa-cq-report-historical-custom#auto-attendant-dimensions) - converted to numeric codes |
| AADirectorySearchMethodLegendString | Text | Localized string for AADirectorySearchMethodLegendCode English values are: <br>- **DTMF** - Caller used the telephone dial pad to search for the user's name<br>- **Voice** - Caller used voice input to search for the user's name |
| AADirectorySearchMethodVoiceCOUNT (Measure) | Whole number | Count of calls that used Voice to search the directory - zero instead of blank |
| AAGUID | Text | Auto Attendant unique identifier |
| AAPSTNMinutes | Whole number | Summarized: Sum Total minute usage |
| AASlicerDate | Date | Teams Phone Agent or Auto Attendant call start date - used for the date slicer |
| AASlicerName | Text | Admins: AAGUID or Resource account username Admins or Auth Users: Auto attendant name |
| AAStartHourLocal | Whole number | Auto Attendant call start hour - Local (based on selected UTC Offset) |
| AAStartTimeLocal | Date/time | Auto Attendant call start time - Local (based on selected UTC Offset) |
| AAStartTimeUTC | Date/time | Auto Attendant call start time - UTC |
| AATotalCallCount | Whole number | Summarized: Sum Always 1 - used to provide sum of all calls |
| AATotalCallCountSUM (Measure) | Whole number | Sum of TotalCallCount |
| ConferenceID (Per Day only) | Text | Used for troubleshooting purposes - provide this information when opening a ticket |
| MM-DD | Text | Auto Attendant call month-day |

### Cloud Call Queue Analytics report

**Expand to see the CallQueue table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| ConferenceID (Per Call only) | Text | Used for troubleshooting purposes - provide this information when opening a ticket |
| CQAgentCount | Whole number | Summarized: Sum Number of agents configured in the Call queue |
| CQAgentOptInCount | Whole number | Summarized: Sum Number of agents opted-in to the Call queue |
| CQCountAbandoned | Whole number | Summarized: Sum Number of abandoned calls |
| CQCallCountAbandonedSUM (Measure) | Whole number | Call Count Abandoned - zero instead of blank |
| CQCallDurationSeconds | Decimal number | Summarized: Sum Call duration |
| CQCallDurationSecondsAVG (Measure) | Whole number | Average Call Duration Seconds |
| CQCallResultLegendCode | Whole number | See `CallQueueCallResult` in [Call Queue dimensions -&gt; CallQueueCallResult](aa-cq-report-historical-custom#call-queue-dimensions) - converted to numeric codes |
| CQCallResultLegendString | Text | Localized string for CQCallResultLegendCode English values are:<br>- **Abandoned** - the caller hung up before an agent could answer or before timeout occurred<br>- **Agent Answered** - the caller was answered by an agent<br>- **Overflowed** - the call overflow exception occurred<br>- **Timed Out** - the call timeout exception occurred<br>- **No Agents** - the no agents exception occurred<br>- **Other** - some other condition occurred |
| CQCallStartDateLocal | Date | Call start date - Local (based on selected UTC Offset) |
| CQCallStartTimeLocal | Date/time | Call start time - Local (based on selected UTC Offset) |
| CQCallStartTimeUTC | Date/time | Call start time - UTC |
| CQConnectivityTypeCode | Whole number | See `PSTNConnectivityType` in [Common dimensions -&gt; PSTNConnectivityType](aa-cq-report-historical-custom#common-dimensions) - converted to numeric codes |
| CQConnectivityTypeString | Text | Localized string for CQConnectivityTypeCode English values are: <br>- **CallingPlan** - Calling Plan<br>- **DirectRouting** - Direct Routing<br>- **TeamsPhoneMobile** - Teams Phone Mobile<br>- **ACS Call** - ACS |
| CQGUID | Text | Call Queue unique identifier |
| CQHour | Whole number | Summarized: Sum Call queue call start hour |
| CQPSTNTotalMinutes | Decimal number | Summarized: Sum Total minutes usage for PSTN calls |
| CQRAIdentity | Text | Name of resource account attached to Call Queue If the full Resource Account name is **cq\_test@microsoft.com**, then this value is: **cq\_test** |
| CQSlicer | Text | Admins: CQGUID or Resource account username Auth Users: Call queue name |
| CQTargetTypeLegendCode | Whole number | See `CallQueueTargetType` in [Call Queue dimensions -&gt; CallQueueTargetType](aa-cq-report-historical-custom#call-queue-dimensions) - converted to numeric codes |
| CQTargetTypeLegendString | Text | Localized string for CQTargetTypeLegendCode English values are: <br>- **Abandoned** - the caller hung up before an agent could answer or before timeout occurred<br>- **Agent Answered (Call)** - the caller was answered by an agent<br>- **Agent Answered (Callback)** - the callback was answered by an agent<br>- **Overflowed (Application)** - the call overflow exception occurred - call routed to another application<br>- **Overflowed (Disconnect)** - the call overflow exception occurred - call disconnected<br>- **Overflowed (External)** - the call overflow exception occurred - call was transferred externally<br>- **Overflowed (User)** - the call overflow exception occurred - call was transferred to a Person in the organization<br>- **Overflowed (Voicemail)** - the call overflow exception occurred - call was transferred to shared voicemail<br>- **Timed Out (Application)** - the call timeout exception occurred - call routed to another application<br>- **Timed Out (Disconnect)** - the call timeout exception occurred - call was disconnected<br>- **Timed Out (External)** - the call timeout exception occurred - call was transferred externally<br>- **Timed Out (User)** - the call timeout exception occurred - call was transferred to a Person in the organization<br>- **Timed Out (Voicemail)** - the call timeout exception occurred - call was transferred to shared voicemail<br>- **No Agents (Application)** - the no agents exception occurred - call was routed to another application<br>- **No Agents (Disconnect)** - the no agents exception occurred - call was disconnected<br>- **No Agents (External)** - the no agents exception occurred - call was transferred externally<br>- **No Agents (User)** - the no agents exception occurred - call was transferred to a Person in the organization<br>- **No Agents (Voicemail)** - the no agents exception occurred - call was transferred to shared voicemail |
| CQTotalCallCount | Whole number | Summarized: Sum Number of calls |
| CQTotalCallCountSUM (Measure) | Whole number | Call Count Sum - zero instead of blank |
| DateTimeCQName | Text | Unique key for filtering on fCallQueueFinalStateAction |
| DialogID (Per Call only) | Text | Used for troubleshooting purposes - provide this information when opening a ticket |

**Expand to see the CallQueueFinalStateAction table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| CQAvgCallDuration | Decimal number | Summarized: Sum Average waiting time in seconds |
| CQAvgCallDurationSeconds | Whole number | Summarized: Sum Average waiting time in seconds |
| CQCallResultLegendCode | Whole number | See `CallQueueCallResult` in [Call Queue dimensions -&gt; CallQueueCallResult](aa-cq-report-historical-custom#call-queue-dimensions) - converted to numeric codes |
| CQCallResultLegendString | Text | Localized string for CQCallResultLegendCode English values are: <br>- **Abandoned** - the caller hung up before an agent could answer or before timeout occurred<br>- **Agent Answered (Call)** - the caller was answered by an agent<br>- **Agent Answered (Callback)** - the callback was answered by an agent<br>- **Overflowed (Disconnect)** - the call overflow exception occurred - call disconnected<br>- **Overflowed (Xferred)** - the call overflow exception occurred - call was transferred externally<br>- **Overflowed (Voicemail)** - the call overflow exception occurred - call was transferred to shared voicemail<br>- **Timed Out (Callback)** - the callback timed out - callback didn't occur<br>- **Timed Out (Disconnect)** - the call timeout exception occurred - call was disconnected<br>- **Timed Out (Xferred)** - the call timeout exception occurred - call was transferred externally<br>- **Timed Out (Voicemail)** - the call timeout exception occurred - call was transferred to shared voicemail<br>- **No Agents (Disconnect)** - the no agents exception occurred - call was disconnected<br>- **No Agents (Xferred)** - the no agents exception occurred - call was transferred externally<br>- **No Agents (Voicemail)** - the no agents exception occurred - call was transferred to shared voicemail |
| CQCallStartTimeLocal | Date/time | Call start time - Local (based on selected UTC Offset) |
| CQCallStartTimeUTC | Date/time | Call start time - UTC |
| CQSlicer | Text | Admins: CQGUID or Resource account username Auth Users: Call queue name |
| CQTotalCallCount | Whole number | Summarized: Sum Number of calls |
| DateTimeCQName | Text | Unique key for filtering on fCallQueueFinalStateAction |

### Cloud Call Queue Agent Timeline report

**Expand to see the AgentTimeline table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| AgentCallDurationMinutes | Decimal number | Summarized: Sum Total call duration of answered Call queue calls in minutes |
| AgentCallDurationSeconds | Decimal number | Summarized: Sum Total call duration of answered Call queue calls in seconds |
| AgentCallDurationSecondsAVG (Measure) | Decimal number | Average of AgentCallDurationSeconds |
| AgentTimelineAnalyticsSummaryLink | Text | Used to link with fAgentTimelineAnalyticsSummary for the pop-up tooltip |
| AgentTotalCallCountSUM (Measure) | Whole number | Total number of calls answered by agent |
| Call Duration (HH:MM:SS) | Text | Call Duration (Minutes) converted to HH:MM:SS |
| ConferenceID | Text | Used for troubleshooting purposes - provide this information when opening a ticket |
| CQAgentName | Text | User UPNIf the full username is **user@microsoft.com**, then this value is: **user** |
| CQCallStartHour | Whole number | Call start hour |
| CQCallStartTimeLocal | Date/time | Call start time - Local (based on selected UTC Offset) |
| CQCallStartTimeUTC | Date/time | Call start time - UTC |
| CQGUID | Text | Call Queue unique identifier |
| CQSlicer | Text | Admins: CQGUID or Resource account username Auth Users: Call queue name |
| CQTotalCallCount | Whole number | Summarized: Sum Number of calls presented to agent |
| Date | Date | Date of call |
| DateTime | Date/time | Date of call |
| DialogID | Text | Used for troubleshooting purposes - provide this information when opening a ticket |
| MM-DD | Text | Call queue call month-day |

**Expand to see the AgentTimelineSummary table field descriptions**

| Name | Data Type | Description |
| --- | --- | --- |
| AgentAverageCallDurationSeconds | Decimal number | Summarized: Sum The average duration of answered Call queue calls in seconds |
| AgentAverageCallDurationSeconds\_Formatted (Measure) | Decimal number | The average duration of answered Call queue calls in seconds - zero instead of blank |
| AgentAverageCalls (Measure) | Decimal number | The average number of calls answered by the agent |
| AgentTimelineAnalyticsLink | Text | Used to link with fAgentTimelineAnalytics for the pop-up tooltip |
| CQAgentName | Text | User UPNIf the full username is **user@microsoft.com**, then this value is: **user** |
| CQSlicer | Text | Admins: CQRAName Auth Users: CQName |
| Date | Date/time | Date of call |
| Hour | Whole number | Hour of call |
| MM-DD | Text | Month and day of call |
| Total Call Duration (HH:MM:SS) | Text | Call Duration (Minutes) converted to HH:MM:SS |
| TotalCallCountSUM (Measure) | Whole number | Total number of calls answered by the agent |
