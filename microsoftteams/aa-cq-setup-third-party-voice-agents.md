---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-third-party-voice-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PmxMZfI3QVV84QLacEXK6eQCIvI="
last_modified: Fri, 04 Dec 2026 08:58:07 GMT
learn_updated_at: 2026-11-25T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-third-party-voice-agents
sha256: 70c3fcfa6ab5ae66599bd0833f792ac0bfd685cfeba83dfeed4329c6a0f8e146
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Third-party voice agents - Microsoft Teams

This article is for IT pros and Teams administrators who want to integrate certified third-party voice agent solutions and use them with Teams Phone Agent, Auto Attendant, and Call Queue.

## Planning and licensing review

### Planning

- [Third-party voice agents](aa-cq-plan-third-party-voice-agents)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Known issues

- When a call is transferred from Teams to a third-party voice agent, and the voice agent tries to conference or transfer an external phone number, the call fails.

## What's new in Third-Party Voice Agents (last six months)

- June 15
    - Generally available

## Steps to create a third-party voice agent for Teams Phone Agent, Auto Attendant, or Call Queue

The Teams portion of the third-party voice agent configuration is currently available through PowerShell only.

The following Azure resources are also required:

- An Azure account with an active subscription. [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- A Communication Services resource. For more information, see [Create a Communication Services resource](/en-us/azure/communication-services/quickstarts/create-communication-resource).
- A configured Event Grid endpoint. For more information, see [Incoming call concepts](/en-us/azure/communication-services/concepts/call-automation/incoming-call-notification#receiving-an-incoming-call-notification-from-event-grid).
- An application or service endpoint to host your voice agent logic. This must be reachable by Azure Communication Services events.

1. Obtain the Azure application identifier for the voice agent.
2. Create and license a new resource account that links to the Azure application.

```powershell
$raVA = New-CsOnlineApplicationInstance -UserPrincipalName <contoso_user@contoso.com> -DisplayName "<Name of Resource Account>" -ApplicationID "<3rd Party Voice Agent Application ID>"

# Set the Resource Account's Location
Update-MgUser -UserId $raVA.ObjectId -UsageLocation <Location (i.e. US)>

# Assign the Microsoft Teams Phone Resource Account license to the Resource Account
$skuID = (Get-MgSubscribedSKU | Where {$_.SkuPartNumber -eq "PHONESYSTEM_VIRTUALUSER"}).SkuId
Set-MgUserLicense -UserId $raVA.Identity -AddLicenses @{SkuId = $skuID} -RemoveLicenses @()
```

### Example - Via an auto attendant

**Create an auto attendant**

```powershell
$aaDefaultGreetingText = "<Greeting>"

$aaDefaultGreetingPrompt = New-CsAutoAttendantPrompt -TextToSpeechPrompt $aaDefaultGreetingText

$aaDefaultMenuPromptText = "<For the voice agent, press 1>"

$aaDefaultMenuPromptPrompt = New-CsAutoAttendantPrompt -TextToSpeechPrompt $aaDefaultMenuPromptText

$aaDefaultMenuOpt1CE = New-CsAutoAttendantCallableEntity -Type ApplicationEndpoint -Identity $raVA.Identity

$aaDefaultMenuOpt1 = New-CsAutoAttendantMenuOption -Action TransferCallToTarget -CallTarget $aaDefaultMenuOpt1CE -DtmfResponse Tone1 -VoiceResponses "<Voice Agent>"

$aaDefaultMenu = New-CsAutoAttendantMenu -Name "Default Open Menu" -MenuOptions @($aaDefaultMenuOpt1) -Prompt @($aaDefaultMenuPromptPrompt)

$aaDefaultMenuCallFlow = New-CsAutoAttendantCallFlow -Name "Default Open Call Flow" -menu $aaDefaultMenu -Greetings @($aaDefaultGreetingPrompt)

$aaAA = New-CsAutoAttendant -Name "<Name>" -LanguageId <Language ID> -TimeZoneId "<Insert your Time Zone ID>" -DefaultCallFlow $aaDefaultMenuCallFlow
```

Perform the following steps in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Create a resource account.
2. License the resource account.
3. Assign the resource account to the auto attendant.
4. Optionally, assign a phone number to the resource account.

## Related third-party voice agent setup and configuration articles

- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)
- [Auto Attendants](aa-cq-setup-auto-attendant)
- [Call Queues](aa-cq-setup-call-queue)
