---
source: https://learn.microsoft.com/microsoftteams/aa-cq-reference-cmdlets
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1O3ykVbzam1zl8q413K9nN1DKxo="
last_modified: Tue, 08 Dec 2026 20:11:58 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-reference-cmdlets
sha256: bf8b83c4feb5452dbb9dca7a6b7554ec9ee05bb0d5947e85c9969f03208b2b91
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reference - PowerShell cmdlets for voice applications - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

The following cmdlet references are for Microsoft Teams Phone Agent, Auto Attendants, and Call Queues.

## Teams Phone Agent

The following cmdlets are specific to Teams Phone Agent feature configuration. The Auto Attendant cmdlets must also be used to create a working Teams Phone Agent.

- [Get-CsMainlineAttendantFlow](/en-us/powershell/module/microsoftteams/get-csmainlineattendantflow)
- [New-CsMainlineAttendantAppointmentBookingFlow](/en-us/powershell/module/microsoftteams/new-csmainlineattendantappointmentbookingflow)
- [Get-CsMainlineAttendantAppointmentBookingFlow](/en-us/powershell/module/microsoftteams/get-csmainlineattendantappointmentbookingflow)
- [Set-CsMainlineAttendantAppointmentBookingFlow](/en-us/powershell/module/microsoftteams/set-csmainlineattendantappointmentbookingflow)
- [Remove-CsMainlineAttendantAppointmentBookingFlow](/en-us/powershell/module/microsoftteams/remove-csmainlineattendantappointmentbookingflow)
- [New-CsMainlineAttendantQuestionAnswerFlow](/en-us/powershell/module/microsoftteams/new-csmainlineattendantquestionanswerflow)
- [Get-CsMainlineAttendantQuestionAnswerFlow](/en-us/powershell/module/microsoftteams/get-csmainlineattendantquestionanswerflow)
- [Set-CsMainlineAttendantQuestionAnswerFlow](/en-us/powershell/module/microsoftteams/set-csmainlineattendantquestionanswerflow)
- [Remove-CsMainlineAttendantQuestionAnswerFlow](/en-us/powershell/module/microsoftteams/remove-csmainlineattendantquestionanswerflow)
- [Get-CsMainlineAttendantSupportedLanguages](/en-us/powershell/module/microsoftteams/get-csmainlineattendantsupportedlanguages)
- [Get-CsMainlineAttendantSupportedVoices](/en-us/powershell/module/microsoftteams/get-csmainlineattendantsupportedvoices)
- [Get-CsMainlineAttendantTenantInformation](/en-us/powershell/module/microsoftteams/get-csmainlineattendanttenantinformation)

## Auto Attendant

The following cmdlets allow you to create and manage an Auto Attendant:

- [New-CsAutoAttendant](/en-us/powershell/module/microsoftteams/new-csautoattendant)
- [Get-CsAutoAttendant](/en-us/powershell/module/microsoftteams/get-csautoattendant)
- [Set-CsAutoAttendant](/en-us/powershell/module/microsoftteams/set-csautoattendant)
- [Update-CsAutoAttendant](/en-us/powershell/module/microsoftteams/update-csautoattendant)
- [Remove-CsAutoAttendant](/en-us/powershell/module/microsoftteams/remove-csautoattendant)
- [New-CsOnlineTimeRange](/en-us/powershell/module/microsoftteams/new-csonlinetimerange)
- [New-CsOnlineDateTimeRange](/en-us/powershell/module/microsoftteams/new-csonlinedatetimerange)
- [New-CsOnlineSchedule](/en-us/powershell/module/microsoftteams/New-CsOnlineSchedule)
- [Get-CsAutoAttendantHolidays](/en-us/powershell/module/microsoftteams/get-csautoattendantholidays)
- [Import-CsAutoAttendantHolidays](/en-us/powershell/module/microsoftteams/import-csautoattendantholidays)
- [Export-CsAutoAttendantHolidays](/en-us/powershell/module/microsoftteams/export-csautoattendantholidays)
- [New-CsAutoAttendantDialScope](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantDialScope)
- [New-CsAutoAttendantPrompt](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantPrompt)
- [New-CsAutoAttendantCallableEntity](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantCallableEntity)
- [New-CsAutoAttendantMenuOption](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantMenuOption)
- [New-CsAutoAttendantMenu](/en-us/powershell/module/microsoftteams/new-csautoattendantmenu)
- [New-CsAutoAttendantCallFlow](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantCallFlow)
- [New-CsAutoAttendantCallHandlingAssociation](/en-us/powershell/module/microsoftteams/New-CsAutoAttendantCallHandlingAssociation)
- [Get-CsAutoAttendantStatus](/en-us/powershell/module/microsoftteams/Get-CsAutoAttendantStatus)
- [Get-CsAutoAttendantTenantInformation](/en-us/powershell/module/microsoftteams/Get-CsAutoAttendantTenantInformation)

For a step-by-step guide to creating an Auto Attendant with PowerShell, see [Creating Auto attendants with PowerShell cmdlets](aa-cq-setup-auto-attendant-cmdlets)

## Call Queue

The following cmdlets allow you to create and manage a Call Queue:

- [New-CsCallQueue](/en-us/powershell/module/microsoftteams/New-CsCallQueue)
- [Get-CsCallQueue](/en-us/powershell/module/microsoftteams/Get-CsCallQueue)
- [Set-CsCallQueue](/en-us/powershell/module/microsoftteams/Set-CsCallQueue)
- [Remove-CsCallQueue](/en-us/powershell/module/microsoftteams/Remove-CsCallQueue)

For a step-by-step guide to creating a Call Queue with PowerShell, see [Call Queues with PowerShell](aa-cq-setup-call-queue-cmdlets)

### Compliance Recording for Call Queues

The following cmdlets allow you to create and manage Compliance Recording for Call Queue templates:

- [New-CsComplianceRecordingForCallQueueTemplate](/en-us/powershell/module/microsoftteams/New-CsComplianceRecordingForCallQueueTemplate)
- [Get-CsComplianceRecordingForCallQueueTemplate](/en-us/powershell/module/microsoftteams/Get-CsComplianceRecordingForCallQueueTemplate)
- [Set-CsComplianceRecordingForCallQueueTemplate](/en-us/powershell/module/microsoftteams/Set-CsComplianceRecordingForCallQueueTemplate)
- [Remove-CsComplianceRecordingForCallQueueTemplate](/en-us/powershell/module/microsoftteams/Remove-CsComplianceRecordingForCallQueueTemplate)

### Shared call history

- [New-CsSharedCallQueueHistoryTemplate](/en-us/powershell/module/microsoftteams/New-CsSharedCallQueueHistoryTemplate)
- [Get-CsSharedCallQueueHistoryTemplate](/en-us/powershell/module/microsoftteams/Get-CsSharedCallQueueHistoryTemplate)
- [Set-CsSharedCallQueueHistoryTemplate](/en-us/powershell/module/microsoftteams/Set-CsSharedCallQueueHistoryTemplate)
- [Remove-CsSharedCallQueueHistoryTemplate](/en-us/powershell/module/microsoftteams/Remove-CsSharedCallQueueHistoryTemplate)

## Common cmdlets used by Teams Phone Agent, Auto Attendant, and Call Queue

The following cmdlets are also required to manage common components of Teams Phone Agent, Auto Attendant and Call Queue such as:

- Users
- Resource accounts
- Licenses
- Phone numbers
- Audio files (for Auto Attendant and Call Queue only)
- Supported languages (for Auto Attendant and Call Queue only. See Teams Phone Agent for equivalent cmdlets.)

### Automatic Recording for Teams Phone Agent and Call Queue

The following cmdlets allow you to create and manage Automatic Recording templates:

- [New-CsAutoRecordingTemplate](/en-us/powershell/module/microsoftteams/New-CsAutoRecordingTemplate)
- [Get-CsAutoRecordingTemplate](/en-us/powershell/module/microsoftteams/Get-CsAutoRecordingTemplate)
- [Set-CsAutoRecordingTemplate](/en-us/powershell/module/microsoftteams/Set-CsAutoRecordingTemplate)
- [Remove-CsAutoRecordingTemplate](/en-us/powershell/module/microsoftteams/Remove-CsAutoRecordingTemplate)

### Users and Teams

- Users

    - [Get-CsOnlineUser](/en-us/powershell/module/microsoftteams/Get-CsOnlineUser)
- Teams:

    - [Get-Team](/en-us/powershell/module/microsoftteams/Get-Team)
    - [Get-TeamChannel](/en-us/powershell/module/microsoftteams/Get-TeamChannel)

### Resource accounts

- [New-CsOnlineApplicationInstance](/en-us/powershell/module/microsoftteams/New-CsOnlineApplicationInstance)
- [Find-CsOnlineApplicationInstance](/en-us/powershell/module/microsoftteams/Find-CsOnlineApplicationInstance)
- [Get-CsOnlineApplicationInstance](/en-us/powershell/module/microsoftteams/Get-CsOnlineApplicationInstance)
- [Set-CsOnlineApplicationInstance](/en-us/powershell/module/microsoftteams/Set-CsOnlineApplicationInstance)
- [New-CsOnlineApplicationInstanceAssociation](/en-us/powershell/module/microsoftteams/New-CsOnlineApplicationInstanceAssociation)
- [Get-CsOnlineApplicationInstanceAssociation](/en-us/powershell/module/microsoftteams/Get-CsOnlineApplicationInstanceAssociation)
- [Remove-CsOnlineApplicationInstanceAssociation](/en-us/powershell/module/microsoftteams/Remove-CsOnlineApplicationInstanceAssociation)
- [Get-CsOnlineApplicationInstanceAssociationStatus](/en-us/powershell/module/microsoftteams/Get-CsOnlineApplicationInstanceAssociationStatus)

### Teams Phone Resource Account licenses

- [Get-MgSubscribedSku](/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgsubscribedsku)
- [Set-MgUserLicense](/en-us/powershell/module/microsoft.graph.users.actions/set-mguserlicense)

### Phone number assignment

- [Get-CsPhoneNumberAssignment](/en-us/powershell/module/microsoftteams/Get-CsPhoneNumberAssignment)
- [Set-CsPhoneNumberAssignment](/en-us/powershell/module/microsoftteams/Set-CsPhoneNumberAssignment)

### Audio files (for Auto attendants and Call queues only)

- [Get-CsOnlineAudioFile](/en-us/powershell/module/microsoftteams/Get-CsOnlineAudioFile)
- [Import-CsOnlineAudioFile](/en-us/powershell/module/microsoftteams/Import-CsOnlineAudioFile)
- [Export-CsOnlineAudioFile](/en-us/powershell/module/microsoftteams/Export-CsOnlineAudioFile)
- [Remove-CsOnlineAudioFile](/en-us/powershell/module/microsoftteams/Remove-CsOnlineAudioFile)

### Supported languages (for Auto Attendant and Call Queue only)

- [Get-CsAutoAttendantSupportedLanguage](/en-us/powershell/module/microsoftteams/Get-CsAutoAttendantSupportedLanguage)

### Supported time zones (for Teams Phone Agent and Auto Attendant only)

- [Get-CsAutoAttendantSupportedTimeZone](/en-us/powershell/module/microsoftteams/Get-CsAutoAttendantSupportedTimeZone)

### Voice applications policies

- [Get-CsTeamsVoiceApplicationsPolicy](/en-us/powershell/module/microsoftteams/Get-CsTeamsVoiceApplicationsPolicy)
- [Grant-CsTeamsVoiceApplicationsPolicy](/en-us/powershell/module/microsoftteams/Grant-CsTeamsVoiceApplicationsPolicy)
- [New-CsTeamsVoiceApplicationsPolicy](/en-us/powershell/module/microsoftteams/New-CsTeamsVoiceApplicationsPolicy)
- [Remove-CsTeamsVoiceApplicationsPolicy](/en-us/powershell/module/microsoftteams/Remove-CsTeamsVoiceApplicationsPolicy)
- [Set-CsTeamsVoiceApplicationsPolicy](/en-us/powershell/module/microsoftteams/Set-CsTeamsVoiceApplicationsPolicy)
