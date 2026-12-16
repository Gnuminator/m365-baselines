---
source: https://learn.microsoft.com/copilot/security/developer/agent-manifest
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "edk1cM7Ha+XiV5Ltx+8dypZRV0k="
last_modified: Sat, 05 Dec 2026 04:01:19 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/agent-manifest
sha256: b3f862c3c408080a19e01e845f08043fe9b3a0dd721384d2a25df1cd842864e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent manifest

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Developing a Security Copilot agent and its tools (also referred to as skills) require a manifest file either in YAML or JSON format (for example, manifest.yaml). This file defines metadata about the tool set (plugin) and specifies how each tool should be invoked.

An agent manifest includes three top level keys that are as follows:

- Descriptor
- AgentDefinitions
- SkillGroups

Each key contains its own set of subkey/value pairs, some of which are required/optional fields depending on the tool format.

This reference guide outlines the manifest fields available for authoring Security Copilot agents.

## Agent YAML

This is an example of a sample `manifest.yaml` file.

```yml

Descriptor:
  Name: Contoso.SecurityOperations.Samples-090925
  Description: DCA URL Geolocation Agent
  DisplayName: DCA URL Geolocation Agent

SkillGroups:
- Format: AGENT
  Skills:
  - Name: URL_Location_DCA_Agent_Entrypoint-090925
    Description: The entrypoint into the URL Location Agent
    Interfaces:
    - Agent
    Inputs:
    - Required: true
      Name: URL
      Description: A URL the agent should investigate
    Settings:
      Model: gpt-4.1
      Instructions: |
            <|im_start|>system
            You are an AI agent that helps a security analyst understand the hosting situation of a URL (the input).
            You'll do this by following a three-step process:
            1) Use ExtractHostname to find the hostname from the URL provided as input
            2) Use GetDnsResolutionsByIndicators to extract IP Addresses that the hostname has been observed resolving to. This may produce a list of IP Addresses.
            3) One-at-a time, use lookupIpAddressGeolocation to look up the geolocation of an IP address.

            Produce a simply formatted response telling the security analyst which locations that URL is being served from.
            If you encounter an error share that.
            Always return something the user knows that something happened.

            <|im_end|>
            <|im_start|>user
            {{URL}}
            <|im_end|>

    ChildSkills:
    - lookupIpAddressGeolocation
    - ExtractHostname_DCA-090925
    - GetDnsResolutionsByIndicators
- Format: GPT
  Skills:
  - Name: ExtractHostname_DCA-090925
    DisplayName: ExtractHostname_DCA-090925
    Description: ExtractHostname_DCA-090925
    Inputs:
    - Name: URL
      Description: A URL string
      Required: true
    Settings:
      ModelName: gpt-4.1
      Template: |-
        <|im_start|>system
        Return the hostname component of the URL provided as input.  For example:
        - If the input is 'https://www.mlb.com/', return 'www.mlb.com'
        - If the input is 'http://dev.mycompany.co.uk/sign-up/blah?a=12&b=12&c=32#23', return 'dev.mycompany.co.uk'
        - If the input is 'ftp:/x.espon.com', return 'x.espon.com'
        <|im_end|>
        <|im_start|>user
        {{URL}}
        <|im_end|>
- Format: KQL
  Skills:
    - Name: RecentUrlClicks_DCA-090925
      Description: Returns 10 recently clicked URLs
      Settings:
        Target: Defender
        Template: UrlClickEvents | sort by TimeGenerated desc | limit 10 | project Url

AgentDefinitions:
  - Name:  URLLocationAgent-090925
    DisplayName: URLLocationAgent
    Description: An agent to help an analyst understand URL hosting
    Publisher: Contoso
    Product: SecurityOperations
    RequiredSkillsets:
      - Contoso.SecurityOperations.Samples-090925
      - ThreatIntelligence.DTI
      - DCA_SampleAPIPlugin
    AgentSingleInstanceConstraint: None
    Settings:
      - Name: LookbackWindowMinutes
        Label: Max Lookback Window in minutes
        Description: The maximum number of minutes to find clicked URLs
        HintText: You should probably enter 5
        SettingType: String
        Required: true
    Triggers:
      - Name: Default
        DefaultPeriodSeconds: 300
        FetchSkill: Contoso.SecurityOperations.Samples-090925.RecentUrlClicks_DCA-090925
        ProcessSkill: Contoso.SecurityOperations.Samples-090925.URL_Location_DCA_Agent_Entrypoint-090925

```

The agent follows a three-step process to invoke the child skills:

- `ExtractHostname`: Uses the GPT tool `ExtractHostname_DCA-090925` to parse the hostname from the URL.
- `GetDnsResolutionsByIndicators`: Uses the **Microsoft Threat Intelligence** skill set to retrieve the IP addresses associated with the hostname. You must enable the plugin under Manage sources &gt; Custom. Ensure that `RequiredSkillsets: ThreatIntelligence.DTI` must be added without which `GetDnsResolutionsByIndicators` tool isn't invoked.
- `lookupIpAddressGeolocation`: Is the `operationId` in the OpenAPI specification, which is referenced in the API plugin `DCA_SampleAPIPlugin` to look up geolocation data for each IP address. For reference, see [Build API sample](/en-us/copilot/security/developer/build-agent-api-sample).

## Samples

See the full list of [Samples collection](build-agent-multiple-tools).

For the Agent sample on interactive agent, see [Interactive agents](build-interactive-agents#step-1-example-of-an-interactive-agent-yaml).

## Manifest YAML syntax

The following are the agent manifest parameters (fields) for the three top level keys and its subkeys:

## Descriptor field summary

| Field | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Name` | string | Internal name of the skill set. Must be a unique name in the workspace. | Doesn't allow `/ , \ ? # @`; cannot contain whitespace. | Yes |
| `DisplayName` | string | Human-readable name of the skill set. |  | No\* |
| `Description` | string | Human-readable description of the skill set. | Cannot be null or empty. | Yes |
| `Authorization` | object | Set the authorization values. For more information, see Authentication for more details. |  | No; Required for API tool and `SupportedAuthTypes` not equal to `None`. |
| `SupportedAuthTypes` | array | List of supported authentication types for the skill set. For more information, see Authentication for more details. |  | No; Required for API tool |

(\* implies recommended but not required)

## AgentDefinitions field summary

| Field | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Name` | string | Name used for installing the agent; | Cannot contain whitespace, period (.) and cannot be null or empty. | Yes |
| `DisplayName` | string | User-friendly name for UI display. |  | Yes |
| `Description` | string | Human-readable summary of the agent's purpose and functionality. |  | Yes |
| `Publisher` | string | Name of the agent's publisher. |  | Yes |
| `Product` | string | Source product associated with the agent. Used for filtering when enumerating agent definitions. |  | Yes |
| `RequiredSkillsets` | string | Skillsets required for the agent to function. |  | Yes |
| `AgentSingleInstanceConstraint` | string | Defines where the agent can be deployed. Can be set to `None`, `Workspace`, or `Tenant`.  - `None`: No restriction.  - `Workspace`: One instance per workspace.  - `Tenant`: One instance per tenant. |  | No |
| `Settings` | object | Applied only to the FetchSkill invocation. |  | No |
| `Triggers` | object | Defines how and when the agent is triggered. At least one trigger is required. - `Name`: A descriptive name for the trigger.<br>- `DefaultPeriodSeconds`: the interval in seconds for scheduled execution. Triggers don't prevent concurrent executions. To disable scheduled execution, set this value to 0.<br>- `FetchSkill`: If set, the trigger first invokes this skill (tool). The trigger expects an array of objects. For each object, it calls the `ProcessSkill` using the values of the object as inputs to the `ProcessSkill`. A common pattern would be to have a ListAlerts FetchSkill, and an InvestigateAlertAgent ProcessSkill. For more information on Trigger, see [Agent components](agent-components#trigger). | `Name`: Cannot contain whitespace | Yes; `Name` and `ProcessSkill`. |
| `PromptSkill` | object | Enable interactivity or chat experience with the agent. |  | Yes; Applicable only for Interactive agents. |

## SkillGroups field summary

Consists of a list of skill groups including `Format`, `Settings`, and `Skills`.

| Field | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Format` | string | See Format section for available options. |  | Yes |
| `Skills` | object | See Skills section for object structure. |  | Yes; for formats: `GPT`, `API`, `KQL`, `AGENT` |
| `Settings` | object | See Settings section for object structure. |  | Yes; for formats: `API`, `GPT`, `KQL`, `AGENT` |

## Format (SkillGroups field)

Options for `Format` field:

>
> `API` `GPT` `AGENT` `KQL` `LogicApp`

## Skills (SkillGroups field)

Object structure for `Skills` field:

| Field | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Name` | string | Internal name for this tool (skill) | Cannot contain whitespace and period(.) | Yes |
| `DisplayName` | string | Human-readable name for this tool. |  | Recommended |
| `Description` | string | Human-readable description for this tool | Cannot be null or empty. | Recommended |
| `Inputs` | object | List of Name, Description, and Required or optional objects for user input to the tool. |  | No |
| `Settings` | object | Custom settings based on the skill Format. |  | Yes |
| `ChildSkills` | array of strings | A list of tool names that the agent depends on or invokes during execution. The tools perform specific tasks and are called by the agent to fulfill its objectives. Enables chaining or composition of multiple tools to build more complex agent behavior. |  | No; However, applicable and required only for `FORMAT: AGENT` skill. |
| `Interfaces` | object | Set to `InteractiveAgent` when building an interactive agent. |  | Yes |
| `SuggestedPrompts` | object | - `Prompt`: Actual prompt to display to the user (if starter prompt) or use as a template for generating suggested prompts.<br>- `Title`: Title of the prompt.<br>- `Personas`: The persona type a prompt is aligned to.<br>- `IsStarterAgent`: Set to true for starter prompt.  Recommendation: Set to two sentences max for Starter and suggested prompts. |  | Yes; Applicable only for Interactive agents. `Title` and `Personas` (required for starter prompts only). |

## Settings (SkillGroups field)

The object structure for the `Settings` field is as follows for the supported Formats. For skill (tool) samples, see [Tool samples](build-agent-api-sample).

### API

| Setting Name | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `OpenApiSpecUrl` | string | URL to the public OpenAPI specification. |  | Yes |
| `EndpointUrl` | string | URL to the public endpoint. |  | No; Specify only if you don't want to use the API server listed in the OpenAPI spec. |
| `EndpointUrlSettingName` | string | Customizable setting to request for URL for public endpoint during plugin setup. |  | No; Specify only if you want the API endpoint to be configurable. |
| `EnableSkillContextApi` | bool | Set this only if the API tools need access to the SkillContext API. |  | No |

### GPT

| Setting Name | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `ModelName` | string | Selects which GPT model to use. | Must be gpt-4.1 | Yes |
| `Template` | string | GPT prompt template. | Supports upto 80,000 chars | Yes |

### AGENT

| Setting Name | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Instructions` | string | Guidance or clear directions that define the agent’s behavior and mission. The guidance is used to steer the agent's responses and ensure it aligns with the intended use case. | Typically written in natural language and includes formatting like markdown or comments. | Yes |

### KQL

| Setting Name | Type | Description | Constraints | Required |
| --- | --- | --- | --- | --- |
| `Target` | string | Select the system or platform where the tool executes. See Target specific settings. |  | Yes |
| `Template` | string | KQL prompt template. | Supports upto 80,000 chars. | Yes if `TemplateUrl` isn't specified. |
| `TemplateUrl` | string | Public URL to download the KQL prompt template (upto 80,000 chars). |  | Yes. Specify either `TemplatUrl` or `Template` but not both. |
| `PackageUrl` | string | Public URL for the zip file with the KQL prompt template in it. Note: Specified at SkillGroup level. |  | Yes if `Template` or `TemplateUrl` are not specified. |
| `TemplateFile` | string | Relative path to the KQL prompt template (upto 80,000 chars) within `PackageUrl` zip file. |  | Yes if `PackageUrl` is specified. |

### LogicApp

| Setting Name | Type | Description | Required |
| --- | --- | --- | --- |
| `SubscriptionId` | string | Microsoft Azure subscription id from Logic Apps. The subscription must be in the same tenant as the Security Copilot user tenant. | Yes |
| `ResourceGroup` | string | Microsoft Azure resource group from Logic App where the resource is created. | Yes |
| `WorkflowName` | string | Name of the Logic App resource. | Yes |
| `TriggerName` | string | Name of the trigger created in Logic Apps. | Yes |

### Target specific settings

- Microsoft Defender

    No additional settings.
- Microsoft Sentinel

    These settings are valid for KQL tool where the Target is Microsoft Sentinel.

```yml
Settings:
  Target: Sentinel
  # The ID of the AAD Organization that the Sentinel workspace is in.
  TenantId: '{{TenantId}}'
  # The id of the Azure Subscription that the Sentinel workspace is in.
  SubscriptionId: '{{SubscriptionId}}'
  # The name of the Resource Group that the Sentinel workspace is in.
  ResourceGroupName: '{{ResourceGroupName}}'
  # The name of the Sentinel workspace.
  WorkspaceName: '{{WorkspaceName}}'
```

- Kusto

    These settings are valid for KQL tool where the Target is Kusto.

```yml
Settings:
  # The Kusto cluster URL.
  Cluster:
  # The Kusto database name.
  Database:
```

## Authentication

Security Copilot supports several schemes for authenticating tools. See Authentication types. For examples on the different authentication types, see [API plugin](../plugin-api#api-plugin-with-basic-authentication).

| Scheme | Description | Copilot Manifest support | OpenAI support + |
| --- | --- | --- | --- |
| `None` | No authentication | Yes | Yes |
| `Basic` | Basic authentication | Yes | No |
| `ApiKey` | ApiKey based authentication. ApiKey is passed in a custom header or query parameter. | Yes | Yes\* |
| `ServiceHttp` | Authentication based on the provided token. | Yes | Yes |
| `OAuthAuthorizationCodeFlow` | OAuth 2.0 Authorization Code Flow is a more secure and complex authentication method used to grant access to third-party applications without sharing user credentials. | Yes | Yes |
| `OAuthClientCredentialsFlow` | Similar to Basic Auth but used for server-to-server communication instead or when accessing public data that doesn't require user-specific permissions. | Yes | No |
| `OAuthPasswordGrantFlow` | A legacy way to exchange a user's credentials for an access token using the OAuth 2.0 password grant type. It isn't recommended anymore. | Yes | No |
| `AAD` | Microsoft Entra Application only access. | Yes | Yes\* |
| `AADDelegated` | User + Microsoft Entra Application only access. | Yes | Yes\* |

- `+` This field is used to indicate the two different types of upload supported in Security Copilot.
- `*` These represent authentication methods that extend beyond what was initially supported by OpenAI.

### Authentication types

The table shows the supported settings for each authentication type.

| Authentication type | Setting | Description |
| --- | --- | --- |
| `AAD` or `AADDelegated` | `EntraScopes` | A comma separated list of Microsoft Entra scopes to request. |
| `Basic` or `OAuthPasswordGrantFlow` | `Username` | The username to use for basic authentication. |
|  | `Password` | The password to use for basic authentication. |
| `ApiKey` | `Key` | The name of the header/query parameter. Default value is Authorization but can be a custom value. For example, X-ApiKey. |
|  | `AuthScheme` | The name of the authentication scheme prepended to the Value when used in a header. Acceptable options are an empty string, Bearer, or Basic. |
|  | `Location` | The location of the API key, either Header or QueryParams. Default is Header. |
|  | `Value` | The key/token to use. |
| `ServiceHttp` | `AccessToken` | The key/token to use. Bearer AuthScheme is prepended to the token in Authorization request Header. |
| `OAuthAuthorizationCodeFlow` or `OAuthClientCredentialsFlow` or `OAuthPasswordGrantFlow` | `TokenEndpoint` | The endpoint to request the token from. |
|  | `Scopes` | An optional comma separated list of scopes to request. |
|  | `ClientId` | The client ID to use when requesting the token. Optional for `OAuthPasswordGrantFlow`. |
|  | `ClientSecret` | The client secret to use when requesting the token. Optional for `OAuthPasswordGrantFlow`. |
|  | `AuthorizationContentType` | The content type used when sending the token request. Default value is application/x-www-form-urlencoded. |
| `OAuthAuthorizationCodeFlow` | `AuthorizationEndpoint` | The endpoint to request the authorization code from. |
