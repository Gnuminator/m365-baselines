---
source: https://learn.microsoft.com/copilot/security/plugin-kql
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QemEMJ/LL4lE1yieEQOn5jY56k4="
last_modified: Sat, 05 Dec 2026 06:30:13 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-kql
sha256: 03b469f723c8729149b9b98919912be2cbd96190644880573e180a98236d63d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Kusto Query Language (KQL) plugins in Microsoft Security Copilot

Create powerful plugins using Kusto Query Language ([KQL](/en-us/azure/data-explorer/kusto/query/)) queries to explore your data and discover patterns.

## KQL skill settings

#### Common Settings

These settings are common to all KQL skills.

```yaml
Settings:
  # What type of KQL endpoint to connect to.
  # One of { Defender, Sentinel, SentinelDataLake, LogAnalytics, Kusto }
  Target: Sentinel
  # A URL to download the KQL query template from.
  # Specify either TemplatUrl or Template but not both.
  TemplateUrl: https://gist.githubusercontent.com/NitinKumarGoel/c862ba63878dd2624acb1b0e260f409a/raw/3a527014757b4ee1f00302a1b34a13e7b83ff77a/gistfile1.txt
  # An inline KQL query template.
  # Specify either TemplatUrl or Template but not both.
  Template: |-
    SigninLogs
    | where UserDisplayName == '{{user}}' or UserPrincipalName == '{{user}}'
    | project TimeGenerated, OperationName, UserDisplayName, UserPrincipalName, Location, ResourceDisplayName, ConditionalAccessStatus, IsInteractive
    | top 100 by TimeGenerated desc
```

The following table shows the `settings` that can be configured for any KQL skill targets:

| Setting Name | Type | Description | Required |
| --- | --- | --- | --- |
| `Template` | string | KQL prompt template. Supports upto 80,000 chars. | Yes, if TemplateUrl isn't specified. |
| `TemplateUrl` | string | Public URL to download the KQL prompt template (upto 80,000 chars) from. | Yes. Specify either TemplatUrl or Template but not both. |
| `PackageUrl` | string | Public URL for the zip file with the KQL prompt template in it. **Note: This is specified at SkillGroup level**. Similar to GPT skill packageurl - [example](plugin-gpt#packageurl). | Yes, if Template or TemplateUrl aren't specified. |
| `TemplateFile` | string | Relative path to the KQL prompt template (upto 80,000 chars) within PackageUrl zip file. | Yes, if PackageUrl is specified. |

### Target specific settings

#### Target: Sentinel

These settings are valid for KQL skills where the `Target` is `Sentinel`.

Descriptor: Name: DisplayName: Description: Settings: - Name: TenantId Required: true - Name: WorkspaceName Required: true - Name: SubscriptionId Required: true - Name: ResourceGroupName Required: true SupportedAuthTypes: - None

SkillGroups:

```
  - Format: KQL
    Skills:
      - Name:
        DisplayName:
        Description:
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

### Target: Kusto

These settings are valid for KQL skills where the `Target` is `Kusto`.

```yaml
Settings:
  # The Kusto cluster URL.
  Cluster:
  # The Kusto database name.
  Database:
```

### Example

```
Descriptor:
  Name: SampleDefenderKQL
  DisplayName: My Sample Defender KQL Plugin
  Description: Skills to query email logs in M365 Advanced Hunting

SkillGroups:
  - Format: KQL
    Skills:
      - Name: GetLatestEmailsByRecipient
        DisplayName: Get Latest Emails By Recipient
        Description: Fetches the latest emails received by the user with the specified email address
        Inputs:
          - Name: email
            Description: The email address of the recipient
            Required: true
        Settings:
          Target: Defender
          Template: |-
            EmailEvents
            | where RecipientEmailAddress =~ '{{email}}'
            | project Timestamp, NetworkMessageId, SenderFromAddress, SenderDisplayName, Subject, DeliveryLocation
            | top 100 by Timestamp desc

```

```yaml
Descriptor:
  Name: Get sample data from Sentinel Data Lake
  DisplayName: Sentinel Data Lake Get sample data from Sentinel Graph
  Description: Query Sentinel Data Lake to get sample security data
SkillGroups:

  - Format: KQL
    Skills:
      - Name: GetInsightsfromMSG
        DisplayName: Get top 10 insights results from Sentinel Graph
        Description: Querying Insights table to gather top 10 insights from Sentinel Graph
        Settings:
          Target: SentinelDataLake
          Template: |-
            InsightsMetrics
            | take 10
```
