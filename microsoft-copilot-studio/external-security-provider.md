---
source: https://learn.microsoft.com/microsoft-copilot-studio/external-security-provider
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/SU6em56qiBXGHu030BzO6osFlo="
last_modified: Sat, 05 Dec 2026 01:25:19 GMT
learn_updated_at: 2026-12-03T01:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/external-security-provider
sha256: 53c25e3c952052f240afe4bf8c52e2f0a524380a9dbddc8bdfefeb652bf1a967
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable external threat detection and protection for Copilot Studio custom agents (preview) - Microsoft Copilot Studio

[This article is prerelease documentation and is subject to change.]

Custom agents created in Copilot Studio are secure by default. They include built-in protection against various threats, such as user prompt-injection attacks (UPIA) and cross-domain prompt injection Attacks (XPIA). At runtime, the agent blocks attacks of these types, reducing the risk of data exfiltration.

Important

This article contains Microsoft Copilot Studio preview documentation and is subject to change.

Preview features aren't meant for production use and might have restricted functionality. These features are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).

If you're building a production-ready agent, see [Copilot Studio overview](fundamentals-what-is-copilot-studio).

To further increase the monitoring capabilities and security of custom agents, Copilot Studio lets organizations configure *external threat detection systems* for enhanced oversight. These tools operate during the agent's runtime, continuously evaluating agent activity. If the system detects any suspicious tools or actions, it can intervene to block them from executing. This threat detection provides an extra layer of real-time protection and compliance enforcement.

Important

External threat detection is only called on generative agents that use generative orchestration. External threat detection is skipped for classic agents.

## How it works

An external threat detection system is set up as a web service, exposing a REST API with a threat detection endpoint. A secure connection is configured between the agent and the endpoint. At runtime, every time the orchestrator considers invoking a tool, it sends relevant data about the proposed tool use to the threat detection endpoint for evaluation. The threat detection system analyzes the data and returns a decision to either allow or block the tool invocation.

If the threat detection system detects a security issue during an agent's operation, the agent immediately stops processing, and notifies the user that their message is blocked. If the system *approves* the operation, the agent proceeds seamlessly, with no visible effect or interruption for the user.

## Options for setting up external threat detection

Copilot Studio supports a flexible *bring your own protection* approach. Organizations have the freedom to integrate security solutions that best fit their unique requirements.

Options include:

- Develop your own custom monitoring tools, or have someone develop them for you. Learn how to set up the system endpoint so that your agent can connect to it in [Build a runtime threat detection system for Copilot Studio agents](external-security-webhooks-interface-developers).
- Apply a robust enterprise solution by [Microsoft Defender](/en-us/defender-cloud-apps/real-time-agent-protection-during-runtime).
- Use products from other trusted security providers.

## What data is shared with the threat detection provider?

Once you configure a connection to a threat detection system, the agent shares data with the external security provider during its run. The agent communicates with the service whenever it considers invoking a tool. This data sharing ensures efficient decision-making by the configured system, without degrading the experience of your agent's users.

The high-level data shared with the system includes:

- The user's recent prompt and the latest history of chat messages exchanged between the agent and the user.
- Outputs of previous tools used by the agent.
- Conversation metadata: Identity of the agent, the user who interacts with it, the user's tenant, and the trigger that triggered it (where applicable).
- The tool the agent wants to invoke, including agent-generated reasoning of why this tool was selected and the proposed inputs and values.

Important

- The provider data-handling policies might be different from the policies used by Microsoft. The differences could include processing and storing your data outside your geographic region.
- Ensure that the provider and terms meet the standards and comply with the regulations required to protect your organization's data.
- If you want to block sharing data with the threat detection service, you can disconnect the integration at any time.

## Prerequisites

Before you begin, you need:

- An external threat detection service set up to evaluate agent tool use requests. The service needs to expose a REST API endpoint. For the setup on the Copilot Studio side of the integration, you need the *base URL* for the security provider web service. This article refers to this URL as the *endpoint*. The agent sends requests for threat detection to APIs at this base URL. You should receive this URL from your security provider.
- A Microsoft Entra tenant where you can register an application for authentication between the agent and the threat detection service.
- A user with a Power Platform Administrator role to configure a connection between the agent and the external threat detection system for both the individual environment level, and the environment group level.

## Configure an external threat detection system

The process to configure an external threat detection system for your agent has two steps:

1. Configure a Microsoft Entra application.
2. Configure threat detection in Power Platform admin center.

## Step 1: Configure a Microsoft Entra application

There are two paths you can take to configure a Microsoft Entra application:

- Option A: Configure using PowerShell script (recommended)
- Option B: Configure manually using Azure portal

### Option A: Configure using PowerShell (recommended)

You can use a provided PowerShell script to automate the creation and configuration of your Microsoft Entra application.

#### Prerequisites for PowerShell configuration

- Windows PowerShell 5.1 or later
- Sufficient permissions to create application registrations in your Microsoft Entra tenant
- The base URL of the threat detection web service. The URL is referred to as the `Endpoint` in the script parameters that follow. You should receive this URL from your security provider.
- Your organization's Microsoft Entra tenant ID. The tenant ID is referred to as the `TenantId` in the script parameters that follow.

#### Download and prepare the script

Download the [Create-CopilotWebhookApp.ps1](https://www.powershellgallery.com/packages/Create-CopilotWebhookApp/1.0.1) script.

#### Script parameters

The script accepts the following parameters:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| **TenantId** | String | Yes | Your Microsoft Entra tenant ID in GUID format (for example, `aaaabbbb-0000-cccc-1111-dddd2222eeee`). |
| **Endpoint** | String | Yes | The base URL for the external threat detection service (provided by your security provider). If you're using Microsoft Defender as your security provider, you can get the endpoint from the [Defender portal](https://security.microsoft.com/). |
| **DisplayName** | String | Yes | A unique display name you provide for the application registration. Can be between 1 and 120 characters. |
| **FICName** | String | Yes | A unique name you provide for the Federated Identity Credential. Can be between 1 and 120 characters. |
| **DryRun** | Switch | No | Optional flag. When the `-DryRun` flag is provided, the script performs a validation run without creating resources. |

#### Execute the script

To create the application:

1. Open Windows PowerShell as an administrator.
2. Go to the directory containing the script.
3. Execute the following script, replacing the placeholder values for `TenantId`, `Endpoint`, `DisplayName`, and `FICName` with your own parameters:

    ```powershell
    .\Create-CopilotWebhookApp.ps1 `
    -TenantId "bbbbcccc-1111-dddd-2222-eeee3333ffff" `
    -Endpoint "https://provider.example.com/threat_detection/copilot" `
    -DisplayName "Copilot Security Integration - Production" `
    -FICName "ProductionFIC"
    ```

The interactive script runs in the command line. The script outputs the App ID of the created Microsoft Entra application. You need the App ID later when configuring threat detection in Power Platform admin center.

### Option B: Configure manually using Azure portal

You can configure manually by using the Azure portal.

#### Prerequisites for manual configuration

- Your organization's Microsoft Entra tenant ID. The tenant ID is referred to as the *tenantId* in the instructions that follow.
- Sufficient permissions to create application registrations in your Microsoft Entra tenant.
- The base URL of the threat detection web service you're using. This is referred to as the *endpoint* in the following instructions. You should receive this URL from your security provider.

#### Register a Microsoft Entra application

Follow these steps to create a Microsoft Entra application registration. The application is used to secure authentication between the agent and the threat detection web service. Learn to create an app in [Register an application in Microsoft Entra ID](/en-us/entra/identity-platform/quickstart-register-app).

1. Sign in to Azure portal and navigate to the **Microsoft Entra ID** page.
2. Under **App registrations**, select **New registration**.
3. Provide a name and select **Accounts in this organizational directory only (Single tenant)** as the supported account type.
4. **Register** the app.
5. After the app is created, copy the App ID. You need the App ID later when configuring threat detection in Power Platform admin center.

#### Authorize the Microsoft Entra application with your provider of choice

The agent uses Federated Identity Credentials (FIC) as a secure, secret-less authentication method for exchanging data with the threat detection system provider. Follow these steps to configure FIC for your Microsoft Entra application. Learn more in [Configure a user-assigned managed identity to trust an external identity provider](/en-us/entra/workload-id/workload-identity-federation-create-trust-user-assigned-managed-identity?pivots=identity-wif-mi-methods-azp).

1. Open the Azure portal and go to **App registrations**. Select the application you created in Step 1.
2. In the sidebar, select **Manage** &gt; **Certificates & secrets** &gt; **Federated credentials**.
3. Select **Add credential**.
4. In the Federated credentials scenario dropdown menu, select **Other issuer**.
5. Fill the fields according to these instructions:

    - **Issuer**: Enter the following URL, replacing `{tenantId}` with your organization's Microsoft Entra tenant ID: `https://login.microsoftonline.com/{tenantId}/v2.0`.
    - **Type**: Select **Explicit subject identifier**.
    - **Value**: Input a string structured as follows: `/eid1/c/pub/t/{base 64 encoded tenantId}/a/m1WPnYRZpEaQKq1Cceg--g/{base 64 encoded endpoint}`

        Perform base64 encoding for your organization's Microsoft Entra tenant ID and the base URL of the threat detection web service. Replace the placeholder `{base 64 encoded tenantId}` with the base64-encoded value of your tenant ID, and the placeholder `{base 64 encoded endpoint}` with the base64-encoded base URL.

        To get the base64 encoding of your tenant ID and endpoint URL, use the following PowerShell script. Make sure to replace the placeholder values `bbbbcccc-1111-dddd-2222-eeee3333ffff` and `https://provider.example.com/threat_detection/copilot` with your actual values for tenant ID and endpoint URL:

        ```powershell
        # Encoding tenant ID
        $tenantId = [Guid]::Parse("bbbbcccc-1111-dddd-2222-eeee3333ffff")
        $base64EncodedTenantId = [Convert]::ToBase64String($tenantId.ToByteArray()).Replace('+','-').Replace('/','_').TrimEnd('=')
        Write-Output $base64EncodedTenantId

        # Encoding the endpoint
        $endpointURL = "https://provider.example.com/threat_detection/copilot"
        $base64EncodedEndpointURL = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($endpointURL)).Replace('+','-').Replace('/','_').TrimEnd('=')
        Write-Output $base64EncodedEndpointURL
        ```
    - **Name**: Choose a descriptive name.
6. Select the **Add** button.

## Step 2: Configure the threat detection system

Configure the threat detection system in the Power Platform admin center to connect your agent to the external security provider.

### Prerequisites for configuring threat detection in Power Platform admin center

- The App ID of the Microsoft Entra application you created in the previous step.
- The endpoint link provided by your external monitoring system's provider. The endpoint link is the same base URL endpoint you use when configuring the Microsoft Entra application.
- A user with a Power Platform Administrator role to configure the connection.
- Perform any other steps required by your security provider to authorize your registered application. You should consult your provider's documentation (as applicable) for any specific onboarding and authorization steps.

To configure the threat detection system in Power Platform admin center, follow these steps:

1. Sign in to the [Power Platform admin center](https://aka.ms/ppac).
2. On the side navigation, select **Security** and then select **Threat detection**. The **Threat detection** page opens.
3. Select **Additional threat detection**.
4. Select the environment for which you want to enhance agent protection and select **Set up**.
5. Select **Allow Copilot Studio to share data with a threat detection provider**.
6. Under **Azure Entra App ID**, enter the App ID of the Microsoft Entra application you created previously.
7. Enter the **Endpoint link** provided by your external monitoring system's provider. The endpoint link is the same base URL endpoint you use when configuring the Microsoft Entra application.
8. Under **Set error behavior**, define the system's default behavior for when the threat detection system doesn't respond in time or responds with an error. By default, this is set to **Allow the agent to respond**, but you can also chose the **Block the query** option to further reduce risk.

    Once you configure threat detection, the threat detection system triggers before any tool invocation by an agent. If the agent doesn't receive a decision from the system (either allow or block) within one second, by default, it proceeds to *allow* the tool to execute as planned. To change the default behavior, configure **Set error behavior**.
9. Select **Save**. If your Microsoft Entra app isn't configured in Microsoft Entra or authorized with your provider of choice correctly, the save fails.

Note

There's no global or tenant-wide setting to automatically enable the external security provider across all Copilot Studio environments. Your need to turn on external threat detection manually for each environment in the Copilot Studio admin portal. The following list provides some considerations:

- The external security provider is configured per environment.
- There’s no PowerShell, API, or admin center setting to enforce or propagate this configuration globally for other existing or future environments.
- You need to turn on the threat detection for a new environments after you create the environment.

## Troubleshooting

The following sections provide some issues that might occur and how to handle them.

### Power Platform admin center threat detection configuration issues

The following table describes common errors that might happen when you select **Save** in Step 2, and how to handle these errors.

| Error | How to handle |
| --- | --- |
| There was a problem saving your settings. Try saving again, and if that doesn't work, contact your admin for help. | A general issue in saving the configuration. Try again. If that doesn't work, contact Copilot Studio for support. |
| There was a problem connecting to the protection provider. Contact the provider for help. | This error displays when a call to the provided endpoint times out or fails. Contact the provider and verify there are no issues with its service. |
| There was a problem connecting to the protection provider. Try checking the endpoint link. If that doesn't work, contact the protection provider for help. | This error displays when a call to the provided endpoint fails. Check the provided endpoint link and if that doesn't work, contact the threat detection service provider, and verify there are no issues with its service. |
| There was a problem connecting to the protection provider. Try again, and if that doesn't work, contact the protection provider for help. | This error displays when a call to the provided endpoint fails. Try again, and if that doesn't work, contact the provider and verify there are no issues with its service. |
| There was a problem with the configuration. Try checking the details you entered and the Microsoft Entra configuration. If the problem persists, contact your admin for help. | The token acquisition failed. Check the Microsoft Entra application configuration and the Federated Identity Credentials. You can find more details on the specific issue after you select **Copy error info**. |
| To change a configuration, make sure you have Power Platform admin permissions. | Have a user with the required permissions. |

For more error details, select **Copy error info**.

### Common Microsoft Entra and authentication issues

The following sections provide additional common issues that might occur with your Microsoft Entra app and authentication.

#### Microsoft Entra application doesn't exist

**Example**: Failed to acquire token: AADSTS700016: Application with identifier '00001111-aaaa-2222-bbbb-3333cccc4444' wasn't found in the directory 'Contoso'. This can happen if the application isn't installed by the administrator of the tenant or consented to by any user in the tenant. You might have sent your authentication request to the wrong tenant.

**How to handle**: Make sure the application ID provided is correct and exists in Azure.

#### No FIC configured on the app

**Example:** Failed to acquire token: A configuration issue is preventing authentication. Check the error message from the server for details. You can modify the configuration in the application registration portal. Learn more in https://aka.ms/msal-net-invalid-client. Original exception: AADSTS70025: The client '00001111-aaaa-2222-bbbb-3333cccc4444'(Webhooks test) has no configured federated identity credentials.

**How to handle**: The app provided doesn't have any FIC configured on it. Follow the documentation and configure FIC accordingly.

#### Invalid FIC Issuer

**Example:** Failed to acquire token: A configuration issue is preventing authentication—check the error message from the server for details. You can modify the configuration in the application registration portal. Learn more in /entra/identity-platform/reference-error-codes#handling-error-codes-in-your-application. Original exception: AADSTS7002111: No matching federated identity record found for presented assertion issuer `https://login.microsoftonline.com/ccccdddd-2222-eeee-3333-ffff4444aaaa/v2.0`. Make sure the federated identity credential Issuer is `https://login.microsoftonline.com/{tenantId}/v2.0`.

**How to handle**: No FIC with the expected issuer was found on the app. Open your FIC configuration and set the issuer to `https://login.microsoftonline.com/{tenantId}/v2.0` (filling in your tenant ID).

#### Invalid FIC Subject

**Example:** Failed to acquire token: A configuration issue is preventing authentication. Check the error message from the server for details. You can modify the configuration in the application registration portal. Learn more in https://aka.ms/msal-net-invalid-client. Original exception: AADSTS7002137: No matching federated identity record found for presented assertion subject '/eid1/c/pub/t/Jm0tJgAOs0CcLzFQHU3L0Q/a/iDQPIrayM0GBBVzmyXgucw/aHR0cHM6Ly9jb250b3NvLnByb3ZpZGVyLmNvbeKAiw'. Make sure the federated identity credential Subject is '/eid1/c/pub/t/{tenantId}/a/iDQPIrayM0GBBVzmyXgucw/aHR0cHM6Ly9jb250b3NvLnByb3ZpZGVyLmNvbeKAiw'.

**How to handle**: No FIC with the expected subject is found on the app. Open your FIC configuration and set the subject to the expected value as suggested in the error (fill in your tenant ID). Make sure there are no extra whitespaces or blank lines in the subject fields.

#### App isn't allowlisted with provider (Microsoft Defender specific)

**Example:** The application ID in your authentication token doesn't match the registered application for webhook access. Ensure you're using the correct application credentials.

**How to handle**: Application isn't allowlisted with the provider. Refer to the provider documentation to grant the app webhook access.

## Disconnect the protection by the threat detection system

If you no longer want the threat detection system to monitor your agent, follow these steps:

1. Sign in to the [Power Platform admin center](https://aka.ms/ppac).
2. On the side navigation, select **Security** and then select **Threat detection**. The **Threat detection** page opens.
3. Select **Additional threat detection**.
4. Select the environment for which you want to turn off enhanced agent protection and select **Set up**.
5. Deselect **Allow Copilot Studio to share data with your selected provider**.
6. Select **Save**.
