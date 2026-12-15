---
source: https://learn.microsoft.com/microsoftteams/aa-cq-direct-foundry
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nRKs5sqW44fJz39vAugrNGcw8fY="
last_modified: Fri, 11 Dec 2026 19:24:04 GMT
learn_updated_at: 2026-12-11T18:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-direct-foundry
sha256: 30b1b30d797669c8eced5a43497faa6e06515481ed3ed6ee0c813b8f06053a66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Voice enable Microsoft Foundry agents - Microsoft Teams

## Planning and licensing review

### Planning

- [Manage Teams resource accounts](aa-cq-manage-resource-accounts)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- Azure subscription

## Known issues

None.

## Overview

[Microsoft Foundry](https://go.microsoft.com/fwlink/?LinkId=2387204) is the enterprise AI platform to build, ground, and govern AI apps and agents at scale. It brings together your full agent lifecycle with open development, built-in intelligence, and consistent security, compliance, and policy controls across every agent.

Voice-enabling Microsoft Foundry agents through Microsoft Teams Phone lets you create conversational AI bots and attach them to a [Teams Phone Agent](aa-cq-plan-overview#teams-phone-agent) or enable direct calling by assigning them a phone number. By using these first-party conversational voice agents, you can significantly enhance your current Interactive Voice Response experiences or upgrade your current call flows.

By front-ending your call flow with a Microsoft Foundry voice agent, you unlock deep automation and tailored experiences. You can design custom workflows to handle common inquiries, such as billing, order status, and inventory checks. The agent acts as an intelligent first point of contact, resolving issues independently before seamlessly routing the call to a human representative using traditional Teams Phone routing systems if needed.

## What you will build

[![Screenshot showing the components a Teams call goes through to reach a Foundry agent.](media/aa-cq/direct-foundry.png)](media/aa-cq/direct-foundry.png#lightbox)

## Prerequisites

- Azure access - An Azure subscription where you can create Foundry, ACS, an app registration, Azure Bot, and Event Grid resources.
- Teams administration - Teams and Microsoft 365 permissions to create, license and assign a phone number to a resource account.
- PowerShell - with the latest MicrosoftTeams module. The custom application-endpoint menu option is PowerShell only.

## Values to collect

| Variable | Where to obtain it | Used later for |
| --- | --- | --- |
| `<foundry-project>` | Foundry project creation | Hosting the voice agent and ACS project connection |
| `<voice-agent>` | Foundry agent creation | The agent whose Channels tab receives the Teams binding |
| `<application-client-id>` | App registrations → Overview | Azure Bot Microsoft App ID and Teams resource-account ApplicationId |
| `<azure-tenant-id>` | App registrations → Overview | Azure Bot single-tenant configuration |
| `<acs-endpoint-host>` | ACS Properties / JSON | Foundry connection and ACS server-consent request |
| `<acs-immutable-resource-id>` | ACS Properties / JSON | Teams resource-account AcsResourceId |
| `<teams-tenant-id>` | Get-CsTenant | ACS server-consent scope |
| `<resource-account-object-id>` | Get-CsOnlineApplicationInstance | Foundry phone binding, ACS consent, and MA ApplicationEndpoint target |
| `<teams-service-number>` | Teams admin center | Resource-account assignment and Foundry phone binding |

## Setup procedure

### Step 1: Create and test the Foundry voice agent

1. Open [Microsoft Foundry](https://ai.azure.com/login).
2. Create a Foundry project in the Azure subscription you will use for ACS.
3. Create an agent with **Interaction mode: Voice.** (This choice cannot be changed later.)
4. Configure concise telephone instructions and a session-start greeting.
5. Leave tools and knowledge empty for the first connectivity test.
6. Run a browser voice session and verify greeting, two-way speech, and barge-in.

**Expected:** The agent works in the Foundry playground before any Teams infrastructure is added.

### Step 2: Create Azure Communication Services

[ACS creation guide](/en-us/azure/communication-services/quickstarts/create-communication-resource)

1. Open [Azure portal](https://portal.azure.com/).
2. Create an ACS resource in the same Entra tenant as the Foundry project.
3. Select the data location that matches the Teams tenant's data location.
4. Open the ACS resource's Properties or JSON view.

- hostName -&gt; `<acs-endpoint-host>`
- immutableResourceId -&gt; `<acs-immutable-resource-id>`

**Expected:** ACS is provisioned and you have `<acs-endpoint-host>` and `<acs-immutable-resource-id>`.

### Step 3: Create the application identity and Azure Bot

1. Open [Entra admin center](https://entra.microsoft.com/).
2. Create a **single-tenant** app registration. Record its **client ID** and **tenant ID**.
3. Create a client secret and store it securely. Do not place it in source, tickets, screenshots, or chat.
4. Create an Azure Bot using the existing app registration, Global data residency, and Standard/S1.
5. Set the Bot **Messaging endpoint** to: `https://eventgrid.azure.net`
6. Enable the Microsoft Teams Calling channel and set its calling webhook to the same Event Grid URL.
7. Open [Azure portal](https://portal.azure.com/).
8. On the Azure subscription, register the `Microsoft.EventGrid` resource provider.

**Expected:** The Azure Bot is bound to `<application-client-id>`, and both Teams event paths target Event Grid.

### Step 4: Create and link the Teams resource account

```powershell
Connect-MicrosoftTeams

$appId = [Guid]"<application-client-id>"
$acsId = [Guid]"<acs-immutable-resource-id>"
$resourceAccountUpn = "voice-agent-ra@contoso.onmicrosoft.com"

$ra = New-CsOnlineApplicationInstance `
    -UserPrincipalName $resourceAccountUpn `
    -ApplicationId $appId `
    -DisplayName "Foundry Voice Agent"

# Wait for Teams directory propagation before retrieving the object.
$ra = Get-CsOnlineApplicationInstance -Identity $resourceAccountUpn

Set-CsOnlineApplicationInstance `
    -Identity $ra.ObjectId `
    -ApplicationId $appId `
    -AcsResourceId $acsId `
    -DisplayName "Foundry Voice Agent"

Sync-CsOnlineApplicationInstance `
    -ObjectId $ra.ObjectId `
    -ApplicationId $appId `
    -AcsResourceId $acsId

Get-CsOnlineApplicationInstance -Identity $ra.ObjectId |
    Format-List DisplayName, UserPrincipalName, ObjectId, ApplicationId, AcsResourceId
```

**Expected:** The output contains an ObjectId, the app client ID, and the ACS immutable resource ID. Save the ObjectId as `<resource-account-object-id>`.

### Step 5: License the resource account

1. Open [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. Assign the **Microsoft Teams Phone Resource Account** license in Microsoft 365 admin center.

The Foundry agent is now ready to be part of a [Teams Phone Agent](aa-cq-setup-teams-phone-agent#set-menu-options) call flow.

If you want people from outside your Teams tenant to call the Foundry agent, assign a phone number to the resource account as outlined step 6.

**Expected:** The resource account is Licensed.

### Step 6: Create the Foundry Microsoft Teams phone binding (optional)

#### Teams admin center

1. Open [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851).
2. Expand **Voice**.
3. Select **Phone numbers**.
4. Choose an unassigned Teams service number whose capabilities include `VoiceApplicationAssignment`.
5. Select **Edit**.
6. Search for the resource account created in step 4.
7. Select **Apply**.

If the Teams UI is disabled for the custom resource account, assign the number through PowerShell.

```powershell
$telephoneNumber = "<teams-service-number>"

$number = Get-CsPhoneNumberAssignment -TelephoneNumber $telephoneNumber
$number | Format-List TelephoneNumber, NumberType, PstnAssignmentStatus, Capability, AssignmentBlockedState

Set-CsPhoneNumberAssignment `
    -Identity "voice-agent-ra@contoso.onmicrosoft.com" `
    -TelephoneNumber $telephoneNumber `
    -NumberType $number.NumberType
```

#### Microsoft Foundry

1. Open [Microsoft Foundry](https://ai.azure.com/login).
2. Open the target voice agent, then **Channels → Phone numbers → Add a number → Microsoft Teams**.
3. Select **Automatic configuration** for secure incoming-call delivery.
4. Select the ACS resource.
5. Enter `<teams-service-number>` and `<resource-account-object-id>`.
6. Complete the binding and wait for it to appear on the Channels page.

Important

The binding is associated with whichever Foundry agent's Channels tab you are using. No Foundry agent ID is written onto the Teams resource account.

**Expected:** The Microsoft Teams number is visible on the voice agent's Phone numbers card.

### Step 7: Grant ACS server consent for the Teams resource account

[Teams Phone Extensibility guide](/en-us/azure/communication-services/quickstarts/tpe/teams-phone-extensibility-quickstart)

ACS must authorize the exact pair of `<teams-tenant-id>` and `<resource-account-object-id>`. A call commonly returns **Busy** until this is complete.

**Read the ACS key locally with Read-Host -AsSecureString. Never paste it into chat or save it in the script. Rotate it immediately if exposed.**

```powershell
$acsHost = "<acs-endpoint-host>"
$teamsTenantId = "<teams-tenant-id>"
$resourceAccountId = "<resource-account-object-id>"
$apiVersion = "2025-06-30"

$secureKey = Read-Host "Paste the ACS access key" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
try { $accessKey = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }

$body = '{"principalType":"teamsResourceAccount"}'
$path = "/access/teamsExtension/tenants/$teamsTenantId/assignments/$resourceAccountId?api-version=$apiVersion"
$date = [DateTime]::UtcNow.ToString("r",[Globalization.CultureInfo]::InvariantCulture)
$bodyBytes = [Text.Encoding]::UTF8.GetBytes($body)
$sha = [Security.Cryptography.SHA256]::Create()
try { $hash = [Convert]::ToBase64String($sha.ComputeHash($bodyBytes)) }
finally { $sha.Dispose() }

$toSign = "PUT`n$path`n$date;$acsHost;$hash"
$hmac = [Security.Cryptography.HMACSHA256]::new([Convert]::FromBase64String($accessKey))
try {
    $signature = [Convert]::ToBase64String(
        $hmac.ComputeHash([Text.Encoding]::UTF8.GetBytes($toSign)))
} finally { $hmac.Dispose() }

$headers = @{
    "x-ms-date" = $date
    "x-ms-content-sha256" = $hash
    "Authorization" = "HMAC-SHA256 SignedHeaders=x-ms-date;host;x-ms-content-sha256&Signature=$signature"
}

Invoke-RestMethod -Method Put `
    -Uri "https://$acsHost$path" `
    -Headers $headers `
    -Body $body `
    -ContentType "application/json"
```

**Expected:** The response identifies the resource-account ObjectId, Teams tenant ID, and principal type teamsResourceAccount.

### Step 8: Validate the complete call path

1. Call the resource account or the `<teams-service-number>`. Confirm the Foundry greeting, two-way audio, and barge-in.
2. Open [Microsoft Foundry](https://ai.azure.com/login) agent's Traces tab and confirm the sessions appear.

## Related Teams Phone Agent setup and configuration articles

- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)
