---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables-features
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1nR+R0uEro6GA2l30hurc/t73XI="
last_modified: Mon, 14 Dec 2026 18:12:21 GMT
learn_updated_at: 2026-11-23T23:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables-features
sha256: df433388c3ef91b4ff78a9d3aa1150033422b2ebdd6f077ed0619a0930af4c0d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs table feature support reference - Azure Monitor

This article provides a reference of all Azure Monitor Logs tables in a [Log Analytics workspace](../logs/log-analytics-workspace-overview) and their support for key features.

| Feature | Icon | Description |
| --- | --- | --- |
| **Basic** table support | ![Basic table support](media/tables/basic-table.svg) | [Basic table plans](../logs/logs-table-plans) provide cost-effective storage for less frequently accessed data needed for troubleshooting and incident response. |
| **Auxiliary / Lake** table support | ![Auxiliary table support](media/tables/auxiliary-table.svg) | [Auxiliary table plans](../logs/logs-table-plans) provide long-term, inexpensive storage for high-volume, verbose logs, and data required for auditing and compliance. Auxiliary tables are also referred to as [Lake-only ingestion](/en-us/azure/sentinel/datalake/sentinel-lake-log-ingestion-guidance), referring to support for ingesting to Microsoft Sentinel Datalake without being mirrored from an analytics table. |
| **DCR workspace transformation** support | ![DCR transformations support](media/tables/collection-icon.svg) | [Data collection rules (DCRs)](../data-collection/data-collection-rule-overview#transformations) can use a [workspace transformation](../data-collection/data-collection-transformations#workspace-transformation-dcr) to filter or modify incoming data before it's sent to a Log Analytics workspace. This feature is also referred to as ingestion-time DCR support, or the [*filter*](/en-us/azure/sentinel/transformation-filter-split#filter-transformations) feature in Microsoft Sentinel. |
| **Ingestion API** support | ✅ | [Logs Ingestion API](../logs/logs-ingestion-api-overview) and client libraries that implement it can send data to tables that support the API. |

Note

Table feature support is added regularly. Check this article for updates.

The following reference matrix includes all Azure Monitor Logs tables. This same list of tables is available through the anonymous API call, `https://api.loganalytics.io/v1/metadata`. Feature columns are blank when a table doesn't support that feature.

| Table | Basic | Aux | DCR | API |
| --- | --- | --- | --- | --- |
| [AACAudit](tables/aacaudit) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AACHttpRequest](tables/aachttprequest) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADAgentRiskEvents](tables/aadagentriskevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AADB2CRequestLogs](tables/aadb2crequestlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADCustomSecurityAttributeAuditLogs](tables/aadcustomsecurityattributeauditlogs) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesAccountLogon](tables/aaddomainservicesaccountlogon) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesAccountManagement](tables/aaddomainservicesaccountmanagement) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesDirectoryServiceAccess](tables/aaddomainservicesdirectoryserviceaccess) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesDNSAuditsDynamicUpdates](tables/aaddomainservicesdnsauditsdynamicupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesDNSAuditsGeneral](tables/aaddomainservicesdnsauditsgeneral) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesLogonLogoff](tables/aaddomainserviceslogonlogoff) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesPolicyChange](tables/aaddomainservicespolicychange) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesPrivilegeUse](tables/aaddomainservicesprivilegeuse) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADDomainServicesSystemSecurity](tables/aaddomainservicessystemsecurity) |  |  |  |  |
| [AADGraphActivityLogs](tables/aadgraphactivitylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADManagedIdentitySignInLogs](tables/aadmanagedidentitysigninlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADNonInteractiveUserSignInLogs](tables/aadnoninteractiveusersigninlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADProvisioningLogs](tables/aadprovisioninglogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADRiskyAgents](tables/aadriskyagents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AADRiskyServicePrincipals](tables/aadriskyserviceprincipals) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADRiskyUsers](tables/aadriskyusers) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADServicePrincipalRiskEvents](tables/aadserviceprincipalriskevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADServicePrincipalSignInLogs](tables/aadserviceprincipalsigninlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AADUserRiskEvents](tables/aaduserriskevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ABAPAuditLog](tables/abapauditlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ABAPAuthorizationDetails](tables/abapauthorizationdetails) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ABAPChangeDocsLog](tables/abapchangedocslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ABAPTableDataLog](tables/abaptabledatalog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ABAPUserDetails](tables/abapuserdetails) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ABSBotRequests](tables/absbotrequests) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACICollaborationAudit](tables/acicollaborationaudit) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACLTransactionLogs](tables/acltransactionlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [ACLUserDefinedLogs](tables/acluserdefinedlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [ACRConnectedClientList](tables/acrconnectedclientlist) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACREntraAuthenticationAuditLog](tables/acrentraauthenticationauditlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSAdvancedMessagingOperations](tables/acsadvancedmessagingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSAuthIncomingOperations](tables/acsauthincomingoperations) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSBillingUsage](tables/acsbillingusage) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallAutomationIncomingOperations](tables/acscallautomationincomingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallAutomationMediaSummary](tables/acscallautomationmediasummary) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallAutomationStreamingUsage](tables/acscallautomationstreamingusage) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallClientMediaStatsTimeSeries](tables/acscallclientmediastatstimeseries) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallClientOperations](tables/acscallclientoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallClientServiceRequestAndOutcome](tables/acscallclientservicerequestandoutcome) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallClosedCaptionsSummary](tables/acscallclosedcaptionssummary) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallDiagnostics](tables/acscalldiagnostics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallDiagnosticsUpdates](tables/acscalldiagnosticsupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallingMetrics](tables/acscallingmetrics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallRecordingIncomingOperations](tables/acscallrecordingincomingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallRecordingSummary](tables/acscallrecordingsummary) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallSummary](tables/acscallsummary) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallSummaryUpdates](tables/acscallsummaryupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSCallSurvey](tables/acscallsurvey) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSChatIncomingOperations](tables/acschatincomingoperations) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSEmailSendMailOperational](tables/acsemailsendmailoperational) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSEmailStatusUpdateOperational](tables/acsemailstatusupdateoperational) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSEmailUserEngagementOperational](tables/acsemailuserengagementoperational) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSJobRouterIncomingOperations](tables/acsjobrouterincomingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSOptOutManagementOperations](tables/acsoptoutmanagementoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSRoomsIncomingOperations](tables/acsroomsincomingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ACSSMSIncomingOperations](tables/acssmsincomingoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADAssessmentRecommendation](tables/adassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AddonAzureBackupAlerts](tables/addonazurebackupalerts) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AddonAzureBackupJobs](tables/addonazurebackupjobs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AddonAzureBackupPolicy](tables/addonazurebackuppolicy) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AddonAzureBackupProtectedInstance](tables/addonazurebackupprotectedinstance) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AddonAzureBackupStorage](tables/addonazurebackupstorage) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFActivityRun](tables/adfactivityrun) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFAirflowSchedulerLogs](tables/adfairflowschedulerlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFAirflowTaskLogs](tables/adfairflowtasklogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFAirflowWebLogs](tables/adfairflowweblogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFAirflowWorkerLogs](tables/adfairflowworkerlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFPipelineRun](tables/adfpipelinerun) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSandboxActivityRun](tables/adfsandboxactivityrun) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSandboxPipelineRun](tables/adfsandboxpipelinerun) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSignInLogs](tables/adfssigninlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISIntegrationRuntimeLogs](tables/adfssisintegrationruntimelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISPackageEventMessageContext](tables/adfssispackageeventmessagecontext) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISPackageEventMessages](tables/adfssispackageeventmessages) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISPackageExecutableStatistics](tables/adfssispackageexecutablestatistics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISPackageExecutionComponentPhases](tables/adfssispackageexecutioncomponentphases) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFSSISPackageExecutionDataStatistics](tables/adfssispackageexecutiondatastatistics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADFTriggerRun](tables/adftriggerrun) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADReplicationResult](tables/adreplicationresult) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADSecurityAssessmentRecommendation](tables/adsecurityassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ADTDataHistoryOperation](tables/adtdatahistoryoperation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADTDigitalTwinsOperation](tables/adtdigitaltwinsoperation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADTEventRoutesOperation](tables/adteventroutesoperation) |  |  |  |  |
| [ADTModelsOperation](tables/adtmodelsoperation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADTQueryOperation](tables/adtqueryoperation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADXCommand](tables/adxcommand) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADXDataOperation](tables/adxdataoperation) |  |  |  |  |
| [ADXIngestionBatching](tables/adxingestionbatching) |  |  |  |  |
| [ADXJournal](tables/adxjournal) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADXQuery](tables/adxquery) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADXTableDetails](tables/adxtabledetails) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ADXTableUsageStatistics](tables/adxtableusagestatistics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AegDataPlaneRequests](tables/aegdataplanerequests) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AegDeliveryFailureLogs](tables/aegdeliveryfailurelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AegPublishFailureLogs](tables/aegpublishfailurelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWAssignmentBlobLogs](tables/aewassignmentbloblogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWAuditLogs](tables/aewauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWComputePipelinesLogs](tables/aewcomputepipelineslogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWExperimentAssignmentSummary](tables/aewexperimentassignmentsummary) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWExperimentScorecardMetricPairs](tables/aewexperimentscorecardmetricpairs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AEWExperimentScorecards](tables/aewexperimentscorecards) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AFSAuditLogs](tables/afsauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGCAccessLogs](tables/agcaccesslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGCFirewallLogs](tables/agcfirewalllogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AgentFabricFlowLogs](tables/agentfabricflowlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AgentsInfo](tables/agentsinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AggregatedSecurityAlert](tables/aggregatedsecurityalert) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodApplicationAuditLogs](tables/agrifoodapplicationauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodFarmManagementLogs](tables/agrifoodfarmmanagementlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodFarmOperationLogs](tables/agrifoodfarmoperationlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodInsightLogs](tables/agrifoodinsightlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodJobProcessedLogs](tables/agrifoodjobprocessedlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodModelInferenceLogs](tables/agrifoodmodelinferencelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodProviderAuthLogs](tables/agrifoodproviderauthlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodSatelliteLogs](tables/agrifoodsatellitelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodSensorManagementLogs](tables/agrifoodsensormanagementlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AgriFoodWeatherLogs](tables/agrifoodweatherlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGSGrafanaAlertAuthFailure](tables/agsgrafanaalertauthfailure) |  |  |  |  |
| [AGSGrafanaLoginEvents](tables/agsgrafanaloginevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGSGrafanaUsageInsightsEvents](tables/agsgrafanausageinsightsevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGSUpdateEvents](tables/agsupdateevents) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [AGWAccessLogs](tables/agwaccesslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGWFirewallLogs](tables/agwfirewalllogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AGWPerformanceLogs](tables/agwperformancelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AHCIDiagnosticLogs](tables/ahcidiagnosticlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AHDSDeidAuditLogs](tables/ahdsdeidauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AHDSDicomAuditLogs](tables/ahdsdicomauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AHDSDicomDiagnosticLogs](tables/ahdsdicomdiagnosticlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AHDSMedTechDiagnosticLogs](tables/ahdsmedtechdiagnosticlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AirflowDagProcessingLogs](tables/airflowdagprocessinglogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AKSAudit](tables/aksaudit) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AKSAuditAdmin](tables/aksauditadmin) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AKSControlPlane](tables/akscontrolplane) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ALBHealthEvent](tables/albhealthevent) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Alert](tables/alert) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AlertEvidence](tables/alertevidence) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AlertHistory](tables/alerthistory) |  |  |  |  |
| [AlertInfo](tables/alertinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMAHealth](tables/amahealth) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AmlComputeClusterEvent](tables/amlcomputeclusterevent) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlComputeClusterNodeEvent](tables/amlcomputeclusternodeevent) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AmlComputeCpuGpuUtilization](tables/amlcomputecpugpuutilization) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlComputeInstanceEvent](tables/amlcomputeinstanceevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlComputeJobEvent](tables/amlcomputejobevent) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlDataLabelEvent](tables/amldatalabelevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlDataSetEvent](tables/amldatasetevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlDataStoreEvent](tables/amldatastoreevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlDeploymentEvent](tables/amldeploymentevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlEnvironmentEvent](tables/amlenvironmentevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlInferencingEvent](tables/amlinferencingevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMLManagedNetworkEvent](tables/amlmanagednetworkevent) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AmlModelsEvent](tables/amlmodelsevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlOnlineEndpointConsoleLog](tables/amlonlineendpointconsolelog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlOnlineEndpointEventLog](tables/amlonlineendpointeventlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlOnlineEndpointTrafficLog](tables/amlonlineendpointtrafficlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlPipelineEvent](tables/amlpipelineevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlRegistryReadEventsLog](tables/amlregistryreadeventslog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlRegistryWriteEventsLog](tables/amlregistrywriteeventslog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlRunEvent](tables/amlrunevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AmlRunStatusChangedEvent](tables/amlrunstatuschangedevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMSKeyDeliveryRequests](tables/amskeydeliveryrequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMSLiveEventOperations](tables/amsliveeventoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMSMediaAccountHealth](tables/amsmediaaccounthealth) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMSStreamingEndpointRequests](tables/amsstreamingendpointrequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AMWMetricsUsageDetails](tables/amwmetricsusagedetails) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ANFTopClientReadIOPS](tables/anftopclientreadiops) |  |  |  |  |
| [ANFTopClientWriteIOPS](tables/anftopclientwriteiops) |  |  |  |  |
| [ANFTopFileReadIOPS](tables/anftopfilereadiops) |  |  |  |  |
| [ANFTopFileWriteIOPS](tables/anftopfilewriteiops) |  |  |  |  |
| [Anomalies](tables/anomalies) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AOIDatabaseQuery](tables/aoidatabasequery) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AOIDigestion](tables/aoidigestion) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AOIStorage](tables/aoistorage) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ApiManagementGatewayLlmLog](tables/apimanagementgatewayllmlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ApiManagementGatewayLogs](tables/apimanagementgatewaylogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ApiManagementGatewayMCPLog](tables/apimanagementgatewaymcplog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [ApiManagementWebSocketConnectionLogs](tables/apimanagementwebsocketconnectionlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [APIMDevPortalAuditDiagnosticLog](tables/apimdevportalauditdiagnosticlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppAvailabilityResults](tables/appavailabilityresults) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppBrowserTimings](tables/appbrowsertimings) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppCenterError](tables/appcentererror) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppDependencies](tables/appdependencies) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppEnvSessionConsoleLogs](tables/appenvsessionconsolelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppEnvSessionLifecycleLogs](tables/appenvsessionlifecyclelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppEnvSessionPoolEventLogs](tables/appenvsessionpooleventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppEnvSpringAppConsoleLogs](tables/appenvspringappconsolelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppEvents](tables/appevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppExceptions](tables/appexceptions) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppGenAIContent](tables/appgenaicontent) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [ApplicationInsights](tables/applicationinsights) |  |  |  |  |
| [AppMetrics](tables/appmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppPageViews](tables/apppageviews) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppPerformanceCounters](tables/appperformancecounters) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppPlatformBuildLogs](tables/appplatformbuildlogs) |  |  |  |  |
| [AppPlatformContainerEventLogs](tables/appplatformcontainereventlogs) |  |  |  |  |
| [AppPlatformIngressLogs](tables/appplatformingresslogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppPlatformLogsforSpring](tables/appplatformlogsforspring) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppPlatformSystemLogs](tables/appplatformsystemlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppRequests](tables/apprequests) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceAntivirusScanAuditLogs](tables/appserviceantivirusscanauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceAppLogs](tables/appserviceapplogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceAuditLogs](tables/appserviceauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceAuthenticationLogs](tables/appserviceauthenticationlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceConsoleLogs](tables/appserviceconsolelogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceEnvironmentPlatformLogs](tables/appserviceenvironmentplatformlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceFileAuditLogs](tables/appservicefileauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceHTTPLogs](tables/appservicehttplogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceIPSecAuditLogs](tables/appserviceipsecauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServicePlatformLogs](tables/appserviceplatformlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppServiceServerlessSecurityPluginData](tables/appserviceserverlesssecurityplugindata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppSystemEvents](tables/appsystemevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AppTraces](tables/apptraces) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ArcK8sAudit](tables/arck8saudit) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ArcK8sAuditAdmin](tables/arck8sauditadmin) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ArcK8sControlPlane](tables/arck8scontrolplane) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASCAuditLogs](tables/ascauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASCDeviceEvents](tables/ascdeviceevents) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASimAgentEventLogs](tables/asimagenteventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimAlertEventLogs](tables/asimalerteventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimAssetEntityLogs](tables/asimassetentitylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimAuditEventLogs](tables/asimauditeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimAuthenticationEventLogs](tables/asimauthenticationeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimDhcpEventLogs](tables/asimdhcpeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimDnsActivityLogs](tables/asimdnsactivitylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimEmailEventLogs](tables/asimemaileventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimFileEventLogs](tables/asimfileeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimNetworkSessionLogs](tables/asimnetworksessionlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimProcessEventLogs](tables/asimprocesseventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimRegistryEventLogs](tables/asimregistryeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimUserManagementActivityLogs](tables/asimusermanagementactivitylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASimWebSessionLogs](tables/asimwebsessionlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ASRJobs](tables/asrjobs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRReplicatedItems](tables/asrreplicateditems) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2HealthEvents](tables/asrv2healthevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2JobEvents](tables/asrv2jobevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2ProtectedItems](tables/asrv2protecteditems) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2ReplicationExtensions](tables/asrv2replicationextensions) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2ReplicationPolicies](tables/asrv2replicationpolicies) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ASRv2ReplicationVaults](tables/asrv2replicationvaults) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ATCExpressRouteCircuitIpfix](tables/atcexpressroutecircuitipfix) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ATCMicrosoftPeeringMetadata](tables/atcmicrosoftpeeringmetadata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ATCPrivatePeeringMetadata](tables/atcprivatepeeringmetadata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AuditLogs](tables/auditlogs) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AutoscaleEvaluationsLog](tables/autoscaleevaluationslog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AutoscaleScaleActionsLog](tables/autoscalescaleactionslog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVNMConnectivityConfigurationChange](tables/avnmconnectivityconfigurationchange) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVNMIPAMPoolAllocationChange](tables/avnmipampoolallocationchange) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVNMNetworkGroupMembershipChange](tables/avnmnetworkgroupmembershipchange) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVNMRuleCollectionChange](tables/avnmrulecollectionchange) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSEsxiFirewallSyslog](tables/avsesxifirewallsyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSEsxiSyslog](tables/avsesxisyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSNsxEdgeSyslog](tables/avsnsxedgesyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSNsxManagerSyslog](tables/avsnsxmanagersyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSSyslog](tables/avssyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AVSVcSyslog](tables/avsvcsyslog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AWSALBAccessLogs](tables/awsalbaccesslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSCloudTrail](tables/awscloudtrail) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSCloudWatch](tables/awscloudwatch) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSEKSLogs](tables/awsekslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AWSELBFlowLogs](tables/awselbflowlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSGuardDuty](tables/awsguardduty) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSNetworkFirewallAlert](tables/awsnetworkfirewallalert) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSNetworkFirewallFlow](tables/awsnetworkfirewallflow) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSNetworkFirewallTls](tables/awsnetworkfirewalltls) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSNLBAccessLogs](tables/awsnlbaccesslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSRoute53Resolver](tables/awsroute53resolver) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSS3ServerAccess](tables/awss3serveraccess) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSSecurityHubFindings](tables/awssecurityhubfindings) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSVPCFlow](tables/awsvpcflow) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AWSWAF](tables/awswaf) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AZFWApplicationRule](tables/azfwapplicationrule) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWApplicationRuleAggregation](tables/azfwapplicationruleaggregation) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWDnsFlowTrace](tables/azfwdnsflowtrace) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AZFWDnsQuery](tables/azfwdnsquery) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWFatFlow](tables/azfwfatflow) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWFlowTrace](tables/azfwflowtrace) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWIdpsSignature](tables/azfwidpssignature) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWInternalFqdnResolutionFailure](tables/azfwinternalfqdnresolutionfailure) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWNatRule](tables/azfwnatrule) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWNatRuleAggregation](tables/azfwnatruleaggregation) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWNetworkRule](tables/azfwnetworkrule) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWNetworkRuleAggregation](tables/azfwnetworkruleaggregation) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZFWThreatIntel](tables/azfwthreatintel) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZKVAuditLogs](tables/azkvauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZKVPolicyEvaluationDetailsLogs](tables/azkvpolicyevaluationdetailslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSApplicationMetricLogs](tables/azmsapplicationmetriclogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSArchiveLogs](tables/azmsarchivelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSAutoscaleLogs](tables/azmsautoscalelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSCustomerManagedKeyUserLogs](tables/azmscustomermanagedkeyuserlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSDiagnosticErrorLogs](tables/azmsdiagnosticerrorlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSHybridConnectionsEvents](tables/azmshybridconnectionsevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSKafkaCoordinatorLogs](tables/azmskafkacoordinatorlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSKafkaUserErrorLogs](tables/azmskafkausererrorlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSOperationalLogs](tables/azmsoperationallogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSRunTimeAuditLogs](tables/azmsruntimeauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AZMSVnetConnectionEvents](tables/azmsvnetconnectionevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AzureActivity](tables/azureactivity) |  |  |  |  |
| [AzureAssessmentRecommendation](tables/azureassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AzureAttestationDiagnostics](tables/azureattestationdiagnostics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AzureBackupOperations](tables/azurebackupoperations) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AzureDevOpsAuditing](tables/azuredevopsauditing) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AzureDiagnostics](tables/azurediagnostics) |  |  |  |  |
| [AzureLoadTestingOperation](tables/azureloadtestingoperation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [AzureMetrics](tables/azuremetrics) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [AzureMetricsV2](tables/azuremetricsv2) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [AzureMonitorPipelineLogErrors](tables/azuremonitorpipelinelogerrors) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [AzureSQLAutomaticTuning](tables/azuresqlautomatictuning) |  |  |  |  |
| [AzureSQLBlocks](tables/azuresqlblocks) |  |  |  |  |
| [AzureSQLDatabaseWaitStatistics](tables/azuresqldatabasewaitstatistics) |  |  |  |  |
| [AzureSQLDeadlocks](tables/azuresqldeadlocks) |  |  |  |  |
| [AzureSQLErrors](tables/azuresqlerrors) |  |  |  |  |
| [AzureSQLQueryStoreRuntimeStatistics](tables/azuresqlquerystoreruntimestatistics) |  |  |  |  |
| [AzureSQLQueryStoreWaitStatistics](tables/azuresqlquerystorewaitstatistics) |  |  |  |  |
| [AzureSQLResourceUsageStats](tables/azuresqlresourceusagestats) |  |  |  |  |
| [AzureSQLTimeouts](tables/azuresqltimeouts) |  |  |  |  |
| [BehaviorAnalytics](tables/behavioranalytics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [BehaviorEntities](tables/behaviorentities) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [BehaviorInfo](tables/behaviorinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [BlockchainApplicationLog](tables/blockchainapplicationlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [BlockchainProxyLog](tables/blockchainproxylog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CallActivityEvents](tables/callactivityevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CampaignInfo](tables/campaigninfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CassandraAudit](tables/cassandraaudit) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CassandraLogs](tables/cassandralogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CCFApplicationLogs](tables/ccfapplicationlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBCassandraRequests](tables/cdbcassandrarequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBControlPlaneRequests](tables/cdbcontrolplanerequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBDataPlaneRequests](tables/cdbdataplanerequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBDataPlaneRequests15M](tables/cdbdataplanerequests15m) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [CDBDataPlaneRequests5M](tables/cdbdataplanerequests5m) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [CDBGremlinRequests](tables/cdbgremlinrequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBMongoRequests](tables/cdbmongorequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBPartitionKeyRUConsumption](tables/cdbpartitionkeyruconsumption) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBPartitionKeyStatistics](tables/cdbpartitionkeystatistics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBQueryRuntimeStatistics](tables/cdbqueryruntimestatistics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CDBTableApiRequests](tables/cdbtableapirequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ChaosStudioExperimentEventLogs](tables/chaosstudioexperimenteventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CIEventsAudit](tables/cieventsaudit) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CIEventsOperational](tables/cieventsoperational) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudAppEvents](tables/cloudappevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudAuditEvents](tables/cloudauditevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudDnsEvents](tables/clouddnsevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudHsmHardwareOperationAuditLogs](tables/cloudhsmhardwareoperationauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [CloudHsmServiceOperationAuditLogs](tables/cloudhsmserviceoperationauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudProcessEvents](tables/cloudprocessevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CloudStorageAggregatedEvents](tables/cloudstorageaggregatedevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CommonSecurityLog](tables/commonsecuritylog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CommunicationComplianceActivity](tables/communicationcomplianceactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ComputerGroup](tables/computergroup) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ConfidentialWatchlist](tables/confidentialwatchlist) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ConfigurationChange](tables/configurationchange) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ConfigurationData](tables/configurationdata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerAppConsoleLogs](tables/containerappconsolelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerAppHTTPLogs](tables/containerapphttplogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [ContainerAppSystemLogs](tables/containerappsystemlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerEvent](tables/containerevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerImageInventory](tables/containerimageinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerInstanceLog](tables/containerinstancelog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerInventory](tables/containerinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerLog](tables/containerlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerLogV2](tables/containerlogv2) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerNetworkLogs](tables/containernetworklogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerNodeInventory](tables/containernodeinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerRegistryLoginEvents](tables/containerregistryloginevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerRegistryRepositoryEvents](tables/containerregistryrepositoryevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ContainerServiceLog](tables/containerservicelog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CopilotActivity](tables/copilotactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [CoreAzureBackup](tables/coreazurebackup) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [CrowdStrikeAlerts](tables/crowdstrikealerts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeAuditEvents](tables/crowdstrikeauditevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeCases](tables/crowdstrikecases) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeDetections](tables/crowdstrikedetections) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeHosts](tables/crowdstrikehosts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeIncidents](tables/crowdstrikeincidents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [CrowdStrikeVulnerabilities](tables/crowdstrikevulnerabilities) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [DatabricksAccounts](tables/databricksaccounts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksApps](tables/databricksapps) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksBrickStoreHttpGateway](tables/databricksbrickstorehttpgateway) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksBudgetPolicyCentral](tables/databricksbudgetpolicycentral) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksCapsule8Dataplane](tables/databrickscapsule8dataplane) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksClamAVScan](tables/databricksclamavscan) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksCloudStorageMetadata](tables/databrickscloudstoragemetadata) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksClusterLibraries](tables/databricksclusterlibraries) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksClusterPolicies](tables/databricksclusterpolicies) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksClusters](tables/databricksclusters) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksDashboards](tables/databricksdashboards) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksDatabricksSQL](tables/databricksdatabrickssql) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksDataMonitoring](tables/databricksdatamonitoring) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksDataRooms](tables/databricksdatarooms) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksDBFS](tables/databricksdbfs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksDeltaPipelines](tables/databricksdeltapipelines) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksFeatureStore](tables/databricksfeaturestore) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksFiles](tables/databricksfiles) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksFilesystem](tables/databricksfilesystem) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksGenie](tables/databricksgenie) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksGitCredentials](tables/databricksgitcredentials) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksGlobalInitScripts](tables/databricksglobalinitscripts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksGroups](tables/databricksgroups) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksIAMRole](tables/databricksiamrole) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksIngestion](tables/databricksingestion) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksInstancePools](tables/databricksinstancepools) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksJobs](tables/databricksjobs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksLakeviewConfig](tables/databrickslakeviewconfig) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksLineageTracking](tables/databrickslineagetracking) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksMarketplaceConsumer](tables/databricksmarketplaceconsumer) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksMarketplaceProvider](tables/databricksmarketplaceprovider) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksMLflowAcledArtifact](tables/databricksmlflowacledartifact) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksMLflowExperiment](tables/databricksmlflowexperiment) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksModelRegistry](tables/databricksmodelregistry) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksNotebook](tables/databricksnotebook) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksOnlineTables](tables/databricksonlinetables) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksPartnerHub](tables/databrickspartnerhub) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksPredictiveOptimization](tables/databrickspredictiveoptimization) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksRBAC](tables/databricksrbac) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksRemoteHistoryService](tables/databricksremotehistoryservice) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksRepos](tables/databricksrepos) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksRFA](tables/databricksrfa) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksSecrets](tables/databrickssecrets) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksServerlessRealTimeInference](tables/databricksserverlessrealtimeinference) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksSQL](tables/databrickssql) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksSQLPermissions](tables/databrickssqlpermissions) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksSSH](tables/databricksssh) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksTables](tables/databrickstables) |  |  |  |  |
| [DatabricksUnityCatalog](tables/databricksunitycatalog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksVectorSearch](tables/databricksvectorsearch) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksWebhookNotifications](tables/databrickswebhooknotifications) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksWebTerminal](tables/databrickswebterminal) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DatabricksWorkspace](tables/databricksworkspace) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DatabricksWorkspaceFiles](tables/databricksworkspacefiles) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DataSetOutput](tables/datasetoutput) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DataSetRuns](tables/datasetruns) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DataTransferOperations](tables/datatransferoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DataverseActivity](tables/dataverseactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DCRLogErrors](tables/dcrlogerrors) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DCRLogTroubleshooting](tables/dcrlogtroubleshooting) |  |  |  |  |
| [DefenderIoTRawEvent](tables/defenderiotrawevent) |  |  |  |  |
| [DevCenterAgentHealthLogs](tables/devcenteragenthealthlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DevCenterBillingEventLogs](tables/devcenterbillingeventlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DevCenterConnectionLogs](tables/devcenterconnectionlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DevCenterDiagnosticLogs](tables/devcenterdiagnosticlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DevCenterResourceOperationLogs](tables/devcenterresourceoperationlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceAppCrash](tables/deviceappcrash) |  |  |  |  |
| [DeviceAppLaunch](tables/deviceapplaunch) |  |  |  |  |
| [DeviceBehaviorEntities](tables/devicebehaviorentities) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceBehaviorInfo](tables/devicebehaviorinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceCalendar](tables/devicecalendar) |  |  |  |  |
| [DeviceCleanup](tables/devicecleanup) |  |  |  |  |
| [DeviceConnectSession](tables/deviceconnectsession) |  |  |  |  |
| [DeviceCustomFileEvents](tables/devicecustomfileevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceCustomImageLoadEvents](tables/devicecustomimageloadevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DeviceCustomNetworkEvents](tables/devicecustomnetworkevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceCustomProcessEvents](tables/devicecustomprocessevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DeviceCustomRegistryEvents](tables/devicecustomregistryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DeviceCustomScriptEvents](tables/devicecustomscriptevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceEtw](tables/deviceetw) |  |  |  |  |
| [DeviceEvents](tables/deviceevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceFileCertificateInfo](tables/devicefilecertificateinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceFileEvents](tables/devicefileevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceHardwareHealth](tables/devicehardwarehealth) |  |  |  |  |
| [DeviceHealth](tables/devicehealth) |  |  |  |  |
| [DeviceHeartbeat](tables/deviceheartbeat) |  |  |  |  |
| [DeviceImageLoadEvents](tables/deviceimageloadevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceInfo](tables/deviceinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceLogonEvents](tables/devicelogonevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceNetworkEvents](tables/devicenetworkevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceNetworkInfo](tables/devicenetworkinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceProcessEvents](tables/deviceprocessevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceRegistryEvents](tables/deviceregistryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceSkypeHeartbeat](tables/deviceskypeheartbeat) |  |  |  |  |
| [DeviceSkypeSignIn](tables/deviceskypesignin) |  |  |  |  |
| [DeviceTvmSecureConfigurationAssessment](tables/devicetvmsecureconfigurationassessment) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceTvmSecureConfigurationAssessmentKB](tables/devicetvmsecureconfigurationassessmentkb) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [DeviceTvmSoftwareInventory](tables/devicetvmsoftwareinventory) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceTvmSoftwareVulnerabilities](tables/devicetvmsoftwarevulnerabilities) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DeviceTvmSoftwareVulnerabilitiesKB](tables/devicetvmsoftwarevulnerabilitieskb) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [DevOpsOperationsAudit](tables/devopsoperationsaudit) |  |  |  |  |
| [DHAppReliability](tables/dhappreliability) |  |  |  |  |
| [DHDriverReliability](tables/dhdriverreliability) |  |  |  |  |
| [DHLogonFailures](tables/dhlogonfailures) |  |  |  |  |
| [DHLogonMetrics](tables/dhlogonmetrics) |  |  |  |  |
| [DHOSCrashData](tables/dhoscrashdata) |  |  |  |  |
| [DHOSReliability](tables/dhosreliability) |  |  |  |  |
| [DHWipAppLearning](tables/dhwipapplearning) |  |  |  |  |
| [DiscoveryBookshelfAuditLogs](tables/discoverybookshelfauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DiscoverySupercomputerAuditLogs](tables/discoverysupercomputerauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DiscoveryWorkspaceAuditLogs](tables/discoveryworkspaceauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DisruptionAndResponseEvents](tables/disruptionandresponseevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DnsAuditEvents](tables/dnsauditevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [DnsEvents](tables/dnsevents) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DnsInventory](tables/dnsinventory) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DNSQueryLogs](tables/dnsquerylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DragonCopilot](tables/dragoncopilot) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DSMAzureBlobStorageLogs](tables/dsmazureblobstoragelogs) |  |  |  |  |
| [DSMDataClassificationLogs](tables/dsmdataclassificationlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DSMDataLabelingLogs](tables/dsmdatalabelinglogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DurableTaskSchedulerLogs](tables/durabletaskschedulerlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [DynamicEventCollection](tables/dynamiceventcollection) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Dynamics365Activity](tables/dynamics365activity) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [DynamicSummary](tables/dynamicsummary) |  |  |  |  |
| [EdgeActionConsoleLog](tables/edgeactionconsolelog) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [EdgeActionServiceLog](tables/edgeactionservicelog) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [EdgeSecurityEvents](tables/edgesecurityevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNFailedHttpDataPlaneOperations](tables/egnfailedhttpdataplaneoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNFailedMqttConnections](tables/egnfailedmqttconnections) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNFailedMqttPublishedMessages](tables/egnfailedmqttpublishedmessages) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNFailedMqttSubscriptions](tables/egnfailedmqttsubscriptions) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNMqttDisconnections](tables/egnmqttdisconnections) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNSuccessfulHttpDataPlaneOperations](tables/egnsuccessfulhttpdataplaneoperations) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EGNSuccessfulMqttConnections](tables/egnsuccessfulmqttconnections) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EmailAttachmentInfo](tables/emailattachmentinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EmailEvents](tables/emailevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EmailPostDeliveryEvents](tables/emailpostdeliveryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EmailUrlInfo](tables/emailurlinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [EnrichedMicrosoft365AuditLogs](tables/enrichedmicrosoft365auditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ETWEvent](tables/etwevent) |  |  |  |  |
| [Event](tables/event) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ExchangeAssessmentRecommendation](tables/exchangeassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ExchangeOnlineAssessmentRecommendation](tables/exchangeonlineassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [FailedIngestion](tables/failedingestion) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [FileMaliciousContentInfo](tables/filemaliciouscontentinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [FunctionAppLogs](tables/functionapplogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [GCPApigee](tables/gcpapigee) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPAuditLogs](tables/gcpauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPCDN](tables/gcpcdn) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPCloudRun](tables/gcpcloudrun) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPCloudSQL](tables/gcpcloudsql) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPComputeEngine](tables/gcpcomputeengine) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPDNS](tables/gcpdns) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPFirewallLogs](tables/gcpfirewalllogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPIAM](tables/gcpiam) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPIDS](tables/gcpids) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPLoadBalancer](tables/gcploadbalancer) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [GCPMonitoring](tables/gcpmonitoring) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPNAT](tables/gcpnat) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPNATAudit](tables/gcpnataudit) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPResourceManager](tables/gcpresourcemanager) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GCPVPCFlow](tables/gcpvpcflow) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEAPIServer](tables/gkeapiserver) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEApplication](tables/gkeapplication) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEAudit](tables/gkeaudit) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEControllerManager](tables/gkecontrollermanager) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEHPADecision](tables/gkehpadecision) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GKEScheduler](tables/gkescheduler) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GoogleCloudSCC](tables/googlecloudscc) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GoogleWorkspaceReports](tables/googleworkspacereports) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [GraphNotificationsActivityLogs](tables/graphnotificationsactivitylogs) |  |  |  |  |
| [HDInsightAmbariClusterAlerts](tables/hdinsightambariclusteralerts) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightAmbariSystemMetrics](tables/hdinsightambarisystemmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightGatewayAuditLogs](tables/hdinsightgatewayauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHadoopAndYarnLogs](tables/hdinsighthadoopandyarnlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHadoopAndYarnMetrics](tables/hdinsighthadoopandyarnmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHBaseLogs](tables/hdinsighthbaselogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHBaseMetrics](tables/hdinsighthbasemetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHiveAndLLAPLogs](tables/hdinsighthiveandllaplogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHiveAndLLAPMetrics](tables/hdinsighthiveandllapmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightHiveQueryAppStats](tables/hdinsighthivequeryappstats) |  |  |  |  |
| [HDInsightHiveTezAppStats](tables/hdinsighthivetezappstats) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightJupyterNotebookEvents](tables/hdinsightjupyternotebookevents) |  |  |  |  |
| [HDInsightKafkaLogs](tables/hdinsightkafkalogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightKafkaMetrics](tables/hdinsightkafkametrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightKafkaServerLog](tables/hdinsightkafkaserverlog) |  |  |  |  |
| [HDInsightOozieLogs](tables/hdinsightoozielogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightRangerAuditLogs](tables/hdinsightrangerauditlogs) |  |  |  |  |
| [HDInsightSecurityLogs](tables/hdinsightsecuritylogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkApplicationEvents](tables/hdinsightsparkapplicationevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkBlockManagerEvents](tables/hdinsightsparkblockmanagerevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkEnvironmentEvents](tables/hdinsightsparkenvironmentevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkExecutorEvents](tables/hdinsightsparkexecutorevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkExtraEvents](tables/hdinsightsparkextraevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkJobEvents](tables/hdinsightsparkjobevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkLogs](tables/hdinsightsparklogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkSQLExecutionEvents](tables/hdinsightsparksqlexecutionevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkStageEvents](tables/hdinsightsparkstageevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkStageTaskAccumulables](tables/hdinsightsparkstagetaskaccumulables) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightSparkTaskEvents](tables/hdinsightsparktaskevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightStormLogs](tables/hdinsightstormlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightStormMetrics](tables/hdinsightstormmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HDInsightStormTopologyMetrics](tables/hdinsightstormtopologymetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [HealthStateChangeEvent](tables/healthstatechangeevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Heartbeat](tables/heartbeat) |  |  |  |  |
| [HorizonDBAutovacuumStats](tables/horizondbautovacuumstats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBPgStatActivitySessions](tables/horizondbpgstatactivitysessions) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBQueryStoreQueryText](tables/horizondbquerystorequerytext) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBQueryStoreRuntimeStats](tables/horizondbquerystoreruntimestats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBQueryStoreWaitsStats](tables/horizondbquerystorewaitsstats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBServerLogs](tables/horizondbserverlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HorizonDBTransactionsStats](tables/horizondbtransactionsstats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [HuntingBookmark](tables/huntingbookmark) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityAccountInfo](tables/identityaccountinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityDirectoryEvents](tables/identitydirectoryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityEvents](tables/identityevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityInfo](tables/identityinfo) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityLogonEvents](tables/identitylogonevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IdentityQueryEvents](tables/identityqueryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IlumioInsights](tables/ilumioinsights) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [InsightsMetrics](tables/insightsmetrics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IntuneAuditLogs](tables/intuneauditlogs) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IntuneDeviceComplianceOrg](tables/intunedevicecomplianceorg) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [IntuneDevices](tables/intunedevices) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [IntuneOperationalLogs](tables/intuneoperationallogs) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KeyVaults](tables/keyvaults) |  |  |  |  |
| [KubeEvents](tables/kubeevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubeHealth](tables/kubehealth) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubeMonAgentEvents](tables/kubemonagentevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubeNodeInventory](tables/kubenodeinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubePodInventory](tables/kubepodinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubePVInventory](tables/kubepvinventory) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [KubeServices](tables/kubeservices) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LAJobLogs](tables/lajoblogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LAQueryLogs](tables/laquerylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LASummaryLogs](tables/lasummarylogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LedgerTransactionLogs](tables/ledgertransactionlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [LedgerUserDefinedLogs](tables/ledgeruserdefinedlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [LIATrackingEvents](tables/liatrackingevents) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LinuxAuditLog](tables/linuxauditlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [LogicAppWorkflowRuntime](tables/logicappworkflowruntime) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MAApplication](tables/maapplication) |  |  |  |  |
| [MAApplicationHealth](tables/maapplicationhealth) |  |  |  |  |
| [MAApplicationHealthAlternativeVersions](tables/maapplicationhealthalternativeversions) |  |  |  |  |
| [MAApplicationHealthIssues](tables/maapplicationhealthissues) |  |  |  |  |
| [MAApplicationInstance](tables/maapplicationinstance) |  |  |  |  |
| [MAApplicationInstanceReadiness](tables/maapplicationinstancereadiness) |  |  |  |  |
| [MAApplicationReadiness](tables/maapplicationreadiness) |  |  |  |  |
| [MADeploymentPlan](tables/madeploymentplan) |  |  |  |  |
| [MADevice](tables/madevice) |  |  |  |  |
| [MADeviceNotEnrolled](tables/madevicenotenrolled) |  |  |  |  |
| [MADeviceNRT](tables/madevicenrt) |  |  |  |  |
| [MADeviceReadiness](tables/madevicereadiness) |  |  |  |  |
| [MADriverInstanceReadiness](tables/madriverinstancereadiness) |  |  |  |  |
| [MADriverReadiness](tables/madriverreadiness) |  |  |  |  |
| [MAOfficeAddin](tables/maofficeaddin) |  |  |  |  |
| [MAOfficeAddinHealthEventNRT](tables/maofficeaddinhealtheventnrt) |  |  |  |  |
| [MAOfficeAddinInstance](tables/maofficeaddininstance) |  |  |  |  |
| [MAOfficeAddinReadiness](tables/maofficeaddinreadiness) |  |  |  |  |
| [MAOfficeAppInstance](tables/maofficeappinstance) |  |  |  |  |
| [MAOfficeAppReadiness](tables/maofficeappreadiness) |  |  |  |  |
| [MAOfficeBuildInfo](tables/maofficebuildinfo) |  |  |  |  |
| [MAOfficeCurrencyAssessment](tables/maofficecurrencyassessment) |  |  |  |  |
| [MAOfficeSuiteInstance](tables/maofficesuiteinstance) |  |  |  |  |
| [MAProposedPilotDevices](tables/maproposedpilotdevices) |  |  |  |  |
| [MAWindowsBuildInfo](tables/mawindowsbuildinfo) |  |  |  |  |
| [MAWindowsCurrencyAssessment](tables/mawindowscurrencyassessment) |  |  |  |  |
| [MAWindowsCurrencyAssessmentDailyCounts](tables/mawindowscurrencyassessmentdailycounts) |  |  |  |  |
| [MAWindowsDeploymentStatus](tables/mawindowsdeploymentstatus) |  |  |  |  |
| [McasShadowItReporting](tables/mcasshadowitreporting) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MCCEventLogs](tables/mcceventlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MCVPAuditLogs](tables/mcvpauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MCVPOperationLogs](tables/mcvpoperationlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCDetectionDNSEvents](tables/mdcdetectiondnsevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCDetectionFimEvents](tables/mdcdetectionfimevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCDetectionGatingValidationEvents](tables/mdcdetectiongatingvalidationevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCDetectionK8SApiEvents](tables/mdcdetectionk8sapievents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCDetectionProcessV2Events](tables/mdcdetectionprocessv2events) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDCFileIntegrityMonitoringEvents](tables/mdcfileintegritymonitoringevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MDPResourceLog](tables/mdpresourcelog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MeshControlPlane](tables/meshcontrolplane) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [MessageEvents](tables/messageevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MessagePostDeliveryEvents](tables/messagepostdeliveryevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MessageUrlInfo](tables/messageurlinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftAzureBastionAuditLogs](tables/microsoftazurebastionauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftDataShareReceivedSnapshotLog](tables/microsoftdatasharereceivedsnapshotlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftDataShareSentSnapshotLog](tables/microsoftdatasharesentsnapshotlog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftDataShareShareLog](tables/microsoftdatasharesharelog) |  |  |  |  |
| [MicrosoftGraphActivityLogs](tables/microsoftgraphactivitylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftGraphPolicyLogs](tables/microsoftgraphpolicylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [MicrosoftHealthcareApisAuditLogs](tables/microsofthealthcareapisauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftPurviewInformationProtection](tables/microsoftpurviewinformationprotection) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MicrosoftServicePrincipalSignInLogs](tables/microsoftserviceprincipalsigninlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [MNFDeviceUpdates](tables/mnfdeviceupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MNFSystemSessionHistoryUpdates](tables/mnfsystemsessionhistoryupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MNFSystemStateMessageUpdates](tables/mnfsystemstatemessageupdates) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MPCAuditLogs](tables/mpcauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [MPCIngestionLogs](tables/mpcingestionlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MySqlAuditLogs](tables/mysqlauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [MySqlSlowLogs](tables/mysqlslowlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCBMBreakGlassAuditLogs](tables/ncbmbreakglassauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCBMSecurityDefenderLogs](tables/ncbmsecuritydefenderlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCBMSecurityLogs](tables/ncbmsecuritylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCBMSystemLogs](tables/ncbmsystemlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCCIDRACLogs](tables/nccidraclogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [NCCKubernetesAPIAuditLogs](tables/ncckubernetesapiauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [NCCKubernetesLogs](tables/ncckuberneteslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCCPlatformOperationsLogs](tables/nccplatformoperationslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCCVMOrchestrationLogs](tables/nccvmorchestrationlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCMClusterOperationsLogs](tables/ncmclusteroperationslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCSStorageAlerts](tables/ncsstoragealerts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCSStorageAudits](tables/ncsstorageaudits) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NCSStorageLogs](tables/ncsstoragelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NetworkAccessAlerts](tables/networkaccessalerts) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NetworkAccessConnectionEvents](tables/networkaccessconnectionevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NetworkAccessGenerativeAIInsights](tables/networkaccessgenerativeaiinsights) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [NetworkAccessTraffic](tables/networkaccesstraffic) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NetworkMonitoring](tables/networkmonitoring) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NetworkSessions](tables/networksessions) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NginxUpstreamUpdateLogs](tables/nginxupstreamupdatelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NGXOperationLogs](tables/ngxoperationlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NGXSecurityLogs](tables/ngxsecuritylogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NSPAccessLogs](tables/nspaccesslogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTAInsights](tables/ntainsights) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTAIpDetails](tables/ntaipdetails) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTANetAnalytics](tables/ntanetanalytics) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTANspRuleRecommendation](tables/ntansprulerecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTARuleRecommendation](tables/ntarulerecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NTATopologyDetails](tables/ntatopologydetails) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NWConnectionMonitorDestinationListenerResult](tables/nwconnectionmonitordestinationlistenerresult) |  |  |  |  |
| [NWConnectionMonitorDNSResult](tables/nwconnectionmonitordnsresult) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NWConnectionMonitorPathResult](tables/nwconnectionmonitorpathresult) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NWConnectionMonitorTestResult](tables/nwconnectionmonitortestresult) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [NWPacketCaptureDnsQuery](tables/nwpacketcapturednsquery) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [NWPacketCaptureHttpTransaction](tables/nwpacketcapturehttptransaction) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [NWPacketCaptureNetworkSession](tables/nwpacketcapturenetworksession) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [NWPacketCaptureTlsSession](tables/nwpacketcapturetlssession) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [OAuthAppInfo](tables/oauthappinfo) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ODSPFiles](tables/odspfiles) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [OEPAirFlowTask](tables/oepairflowtask) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEPAuditLogs](tables/oepauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEPDataplaneLogs](tables/oepdataplanelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEPElasticOperator](tables/oepelasticoperator) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEPElasticsearch](tables/oepelasticsearch) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEWAuditLogs](tables/oewauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEWExperimentAssignmentSummary](tables/oewexperimentassignmentsummary) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEWExperimentScorecardMetricPairs](tables/oewexperimentscorecardmetricpairs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OEWExperimentScorecards](tables/oewexperimentscorecards) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OfficeActivity](tables/officeactivity) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OktaSystemLogs](tables/oktasystemlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OLPSupplyChainEntityOperations](tables/olpsupplychainentityoperations) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OLPSupplyChainEvents](tables/olpsupplychainevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Operation](tables/operation) |  |  |  |  |
| [OracleCloudDatabase](tables/oracleclouddatabase) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [OTelEvents](tables/otelevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OTelLogs](tables/otellogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [OTelResources](tables/otelresources) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OTelSpans](tables/otelspans) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [OTelTraces](tables/oteltraces) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [OTelTracesAgent](tables/oteltracesagent) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [PartnerRiskEvents](tables/partnerriskevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [PaymentHsmHardwareOperationAuditLogs](tables/paymenthsmhardwareoperationauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [Perf](tables/perf) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PerfInsightsFindings](tables/perfinsightsfindings) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PerfInsightsImpactedResources](tables/perfinsightsimpactedresources) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PerfInsightsRun](tables/perfinsightsrun) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PFTitleAuditLogs](tables/pftitleauditlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLAutovacuumStats](tables/pgsqlautovacuumstats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLDbTransactionsStats](tables/pgsqldbtransactionsstats) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLPgBouncer](tables/pgsqlpgbouncer) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLPgStatActivitySessions](tables/pgsqlpgstatactivitysessions) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLQueryStoreQueryText](tables/pgsqlquerystorequerytext) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLQueryStoreRuntime](tables/pgsqlquerystoreruntime) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLQueryStoreWaits](tables/pgsqlquerystorewaits) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PGSQLServerLogs](tables/pgsqlserverlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerAppsActivity](tables/powerappsactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerAutomateActivity](tables/powerautomateactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerBIActivity](tables/powerbiactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerBIDatasetsTenant](tables/powerbidatasetstenant) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerBIDatasetsWorkspace](tables/powerbidatasetsworkspace) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerPlatformAdminActivity](tables/powerplatformadminactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerPlatformConnectorActivity](tables/powerplatformconnectoractivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PowerPlatformDlpActivity](tables/powerplatformdlpactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PreAuthenticationDiscoveryLogs](tables/preauthenticationdiscoverylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [ProjectActivity](tables/projectactivity) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ProtectionStatus](tables/protectionstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PurviewDataSensitivityLogs](tables/purviewdatasensitivitylogs) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PurviewScanStatusLogs](tables/purviewscanstatuslogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [PurviewSecurityLogs](tables/purviewsecuritylogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [QualysKnowledgeBase](tables/qualysknowledgebase) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [QuantumProviderAccountDeviceOperationLogs](tables/quantumprovideraccountdeviceoperationlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [QuantumProviderAccountJobAuditLogs](tables/quantumprovideraccountjobauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [QuantumProviderAccountMessageAuditLogs](tables/quantumprovideraccountmessageauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [QuantumProviderAccountQueueAuditLogs](tables/quantumprovideraccountqueueauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [QuantumProviderAccountTargetAuditLogs](tables/quantumprovideraccounttargetauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [QuantumWorkspaceJobAuditLogs](tables/quantumworkspacejobauditlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [Rapid7InsightVMCloudAssets](tables/rapid7insightvmcloudassets) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [Rapid7InsightVMCloudVulnerabilities](tables/rapid7insightvmcloudvulnerabilities) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [REDConnectionEvents](tables/redconnectionevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [RemoteNetworkHealthLogs](tables/remotenetworkhealthlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ResourceManagementPublicAccessLogs](tables/resourcemanagementpublicaccesslogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [RetinaNetworkFlowLogs](tables/retinanetworkflowlogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SalesforceAuditTrail](tables/salesforceaudittrail) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SalesforceLoginHistory](tables/salesforceloginhistory) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SCCMAssessmentRecommendation](tables/sccmassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SCGPoolExecutionLog](tables/scgpoolexecutionlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SCGPoolRequestLog](tables/scgpoolrequestlog) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SCOMAssessmentRecommendation](tables/scomassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SecureScoreControls](tables/securescorecontrols) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecureScores](tables/securescores) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityAlert](tables/securityalert) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityAttackPathData](tables/securityattackpathdata) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityBaseline](tables/securitybaseline) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityBaselineSummary](tables/securitybaselinesummary) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityCaseEvent](tables/securitycaseevent) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [SecurityDetection](tables/securitydetection) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityEvent](tables/securityevent) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SecurityIncident](tables/securityincident) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityIoTRawEvent](tables/securityiotrawevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityNestedRecommendation](tables/securitynestedrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityRecommendation](tables/securityrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SecurityRegulatoryCompliance](tables/securityregulatorycompliance) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SentinelAlibabaCloudAPIGatewayLogs](tables/sentinelalibabacloudapigatewaylogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SentinelAlibabaCloudVPCFlowLogs](tables/sentinelalibabacloudvpcflowlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SentinelAlibabaCloudWAFLogs](tables/sentinelalibabacloudwaflogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SentinelAudit](tables/sentinelaudit) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SentinelBehaviorEntities](tables/sentinelbehaviorentities) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [SentinelBehaviorInfo](tables/sentinelbehaviorinfo) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [SentinelHealth](tables/sentinelhealth) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SentinelImpervaWAFCloudV2Logs](tables/sentinelimpervawafcloudv2logs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ServiceFabricOperationalEvent](tables/servicefabricoperationalevent) |  |  |  |  |
| [ServiceFabricReliableActorEvent](tables/servicefabricreliableactorevent) |  |  |  |  |
| [ServiceFabricReliableServiceEvent](tables/servicefabricreliableserviceevent) |  |  |  |  |
| [SfBAssessmentRecommendation](tables/sfbassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SfBOnlineAssessmentRecommendation](tables/sfbonlineassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SharePointOnlineAssessmentRecommendation](tables/sharepointonlineassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SignalRServiceDiagnosticLogs](tables/signalrservicediagnosticlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SigninLogs](tables/signinlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SPAssessmentRecommendation](tables/spassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SQLAssessmentRecommendation](tables/sqlassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [SqlAtpStatus](tables/sqlatpstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SQLSecurityAuditEvents](tables/sqlsecurityauditevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SqlVulnerabilityAssessmentResult](tables/sqlvulnerabilityassessmentresult) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SqlVulnerabilityAssessmentScanStatus](tables/sqlvulnerabilityassessmentscanstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageBlobLogs](tables/storagebloblogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageCacheOperationEvents](tables/storagecacheoperationevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageCacheUpgradeEvents](tables/storagecacheupgradeevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageCacheWarningEvents](tables/storagecachewarningevents) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageFileLogs](tables/storagefilelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageMalwareScanningResults](tables/storagemalwarescanningresults) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageMoverAuditLogs](tables/storagemoverauditlogs) | ![Basic table support](media/tables/basic-table.svg) |  |  |  |
| [StorageMoverCopyLogsFailed](tables/storagemovercopylogsfailed) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageMoverCopyLogsTransferred](tables/storagemovercopylogstransferred) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageMoverJobRunLogs](tables/storagemoverjobrunlogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageQueueLogs](tables/storagequeuelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [StorageTableLogs](tables/storagetablelogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SucceededIngestion](tables/succeededingestion) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SVMPoolExecutionLog](tables/svmpoolexecutionlog) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SVMPoolRequestLog](tables/svmpoolrequestlog) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseBigDataPoolApplicationsEnded](tables/synapsebigdatapoolapplicationsended) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseBuiltinSqlPoolRequestsEnded](tables/synapsebuiltinsqlpoolrequestsended) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseDXCommand](tables/synapsedxcommand) |  |  |  |  |
| [SynapseDXFailedIngestion](tables/synapsedxfailedingestion) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseDXIngestionBatching](tables/synapsedxingestionbatching) |  |  |  |  |
| [SynapseDXQuery](tables/synapsedxquery) |  |  |  |  |
| [SynapseDXSucceededIngestion](tables/synapsedxsucceededingestion) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseDXTableDetails](tables/synapsedxtabledetails) |  |  |  |  |
| [SynapseDXTableUsageStatistics](tables/synapsedxtableusagestatistics) |  |  |  |  |
| [SynapseGatewayApiRequests](tables/synapsegatewayapirequests) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseIntegrationActivityRuns](tables/synapseintegrationactivityruns) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseIntegrationPipelineRuns](tables/synapseintegrationpipelineruns) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseIntegrationTriggerRuns](tables/synapseintegrationtriggerruns) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseLinkEvent](tables/synapselinkevent) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseRbacOperations](tables/synapserbacoperations) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseScopePoolScopeJobsEnded](tables/synapsescopepoolscopejobsended) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseScopePoolScopeJobsStateChange](tables/synapsescopepoolscopejobsstatechange) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseSqlPoolDmsWorkers](tables/synapsesqlpooldmsworkers) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseSqlPoolExecRequests](tables/synapsesqlpoolexecrequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseSqlPoolRequestSteps](tables/synapsesqlpoolrequeststeps) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseSqlPoolSqlRequests](tables/synapsesqlpoolsqlrequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [SynapseSqlPoolWaits](tables/synapsesqlpoolwaits) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Syslog](tables/syslog) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ThreatIntelExportOperation](tables/threatintelexportoperation) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [ThreatIntelIndicators](tables/threatintelindicators) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ThreatIntelligenceIndicator](tables/threatintelligenceindicator) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [ThreatIntelObjects](tables/threatintelobjects) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [TOUserAudits](tables/touseraudits) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [TOUserDiagnostics](tables/touserdiagnostics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [TSIIngress](tables/tsiingress) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [UAApp](tables/uaapp) |  |  |  |  |
| [UAComputer](tables/uacomputer) |  |  |  |  |
| [UAComputerRank](tables/uacomputerrank) |  |  |  |  |
| [UADriver](tables/uadriver) |  |  |  |  |
| [UADriverProblemCodes](tables/uadriverproblemcodes) |  |  |  |  |
| [UAFeedback](tables/uafeedback) |  |  |  |  |
| [UAIESiteDiscovery](tables/uaiesitediscovery) |  |  |  |  |
| [UAOfficeAddIn](tables/uaofficeaddin) |  |  |  |  |
| [UAProposedActionPlan](tables/uaproposedactionplan) |  |  |  |  |
| [UASysReqIssue](tables/uasysreqissue) |  |  |  |  |
| [UAUpgradedComputer](tables/uaupgradedcomputer) |  |  |  |  |
| [UCClient](tables/ucclient) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCClientReadinessStatus](tables/ucclientreadinessstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCClientUpdateStatus](tables/ucclientupdatestatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCDeviceAlert](tables/ucdevicealert) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCDOAggregatedStatus](tables/ucdoaggregatedstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCDOStatus](tables/ucdostatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCServiceUpdateStatus](tables/ucserviceupdatestatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [UCUpdateAlert](tables/ucupdatealert) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [Update](tables/update) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [UpdateRunProgress](tables/updaterunprogress) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [UpdateSummary](tables/updatesummary) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [UrlClickEvents](tables/urlclickevents) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Usage](tables/usage) |  |  |  |  |
| [UserAccessAnalytics](tables/useraccessanalytics) |  |  |  |  |
| [UserPeerAnalytics](tables/userpeeranalytics) |  |  |  |  |
| [VCoreMongoRequests](tables/vcoremongorequests) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [VIAudit](tables/viaudit) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [VIIndexing](tables/viindexing) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [VMBoundPort](tables/vmboundport) |  |  |  |  |
| [VMComputer](tables/vmcomputer) |  |  |  |  |
| [VMConnection](tables/vmconnection) |  |  |  |  |
| [VMProcess](tables/vmprocess) |  |  |  |  |
| [W3CIISLog](tables/w3ciislog) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WaaSDeploymentStatus](tables/waasdeploymentstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WaaSInsiderStatus](tables/waasinsiderstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WaaSUpdateStatus](tables/waasupdatestatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Watchlist](tables/watchlist) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WDAVStatus](tables/wdavstatus) |  |  |  |  |
| [WDAVThreat](tables/wdavthreat) |  |  |  |  |
| [WebPubSubConnectivity](tables/webpubsubconnectivity) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WebPubSubHttpRequest](tables/webpubsubhttprequest) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WebPubSubMessaging](tables/webpubsubmessaging) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Windows365AuditLogs](tables/windows365auditlogs) | ![Basic table support](media/tables/basic-table.svg) |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [Windows365CheckpointLogs](tables/windows365checkpointlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [Windows365ConnectionErrorLogs](tables/windows365connectionerrorlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [Windows365ConnectionLogs](tables/windows365connectionlogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [Windows365NetworkLogs](tables/windows365networklogs) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) |  |  |
| [WindowsClientAssessmentRecommendation](tables/windowsclientassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [WindowsEvent](tables/windowsevent) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [WindowsFirewall](tables/windowsfirewall) |  | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WindowsServerAssessmentRecommendation](tables/windowsserverassessmentrecommendation) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) | ✅ |
| [WireData](tables/wiredata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WorkloadDiagnosticLogs](tables/workloaddiagnosticlogs) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WorkloadMonitoringPerf](tables/workloadmonitoringperf) |  |  |  |  |
| [WOUserAudits](tables/wouseraudits) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WOUserDiagnostics](tables/wouserdiagnostics) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WUDOAggregatedStatus](tables/wudoaggregatedstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WUDOStatus](tables/wudostatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDAgentHealthStatus](tables/wvdagenthealthstatus) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDAutoscaleEvaluationPooled](tables/wvdautoscaleevaluationpooled) |  |  |  |  |
| [WVDCheckpoints](tables/wvdcheckpoints) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDConnectionGraphicsDataPreview](tables/wvdconnectiongraphicsdatapreview) |  |  |  |  |
| [WVDConnectionNetworkData](tables/wvdconnectionnetworkdata) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDConnections](tables/wvdconnections) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDErrors](tables/wvderrors) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDFeeds](tables/wvdfeeds) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDHostRegistrations](tables/wvdhostregistrations) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDManagement](tables/wvdmanagement) |  |  | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [WVDMultiLinkAdd](tables/wvdmultilinkadd) |  |  |  |  |
| [WVDSessionHostManagement](tables/wvdsessionhostmanagement) |  |  |  |  |
| [ZTSGraph](tables/ztsgraph) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ZTSJobStatus](tables/ztsjobstatus) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ZTSMetadata](tables/ztsmetadata) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
| [ZTSRequest](tables/ztsrequest) | ![Basic table support](media/tables/basic-table.svg) | ![Auxiliary table support](media/tables/auxiliary-table.svg) | ![DCR transformations support](media/tables/collection-icon.svg) |  |
