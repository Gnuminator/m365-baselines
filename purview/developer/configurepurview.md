---
source: https://learn.microsoft.com/purview/developer/configurepurview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "7atBR2hpD2jPLlUo56Se6jRI4w4="
last_modified: Fri, 04 Dec 2026 10:15:09 GMT
learn_updated_at: 2026-06-15T23:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/developer/configurepurview
sha256: 4885e24368dfef948fefdba557503f7c59d64a6424438356ea4c5eeb54f70b05
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Data Security Posture Management (DSPM) for AI for custom AI apps - purview-sdk

For DSPM for AI to collect your prompts and responses from your generative AI applications and enable all capabilities and risk analytics from other Microsoft Purview solutions, configuration and policies need to be enabled with respect to each Microsoft Purview solution within DSPM for AI. This table shows the list of solutions that need to be enabled.

| Microsoft Purview Solution | Configuration | Validation |
| --- | --- | --- |
| Microsoft Purview Audit | Enable Microsoft Purview Audit in DSPM for AI Overview | Audit status is enabled |
| DSPM for AI | Enable KYD Policy, "Secure interactions from enterprise apps (preview)" | Policy status is "ON" |
| Communication Compliance | Enable Policy, "Control Unethical Behavior in AI Policy" | Policy status is "ON" |
| Insider Risk Management | Enable Policy, "Detect risky AI usage Policy" | Policy status is "ON" |
| Ediscovery | No extra steps or policies needed | N/A |

Important

To set up a new DLP policy in Microsoft Purview to test DLP integration, run the `New-DlpComplianceRule` cmdlet. For more information, see [New-DlpComplianceRule](/en-us/powershell/module/exchangepowershell/new-dlpcompliancerule?#example-4).

## Enable Microsoft Purview Audit

Microsoft Purview auditing is enabled by default for your organization, but you should confirm that it's turned on.

Microsoft Purview auditing solutions provide an integrated solution to help organizations effectively respond to security events, forensic investigations, internal investigations, and compliance obligations. Thousands of user and admin operations performed in dozens of Microsoft services and solutions are captured, recorded, and retained in your organization's unified audit log. Audit records for these events are searchable by security ops, IT admins, insider risk teams, and compliance and legal investigators in your organization. This capability provides visibility into the activities performed across your organization. For more information, see [Learn about auditing solutions in Microsoft Purview](/en-us/purview/audit-solutions-overview).

**Using the DSPM for AI portal**

1. Browse to the **Overview** page in DSPM for AI solution in Microsoft Purview.
2. In the **Get Started** section, select **Activate Microsoft Purview Audit**.
3. Select **Activate**.
4. Verify that the status indicator turns green, as shown in the following image.

![Enable Microsoft Purview Audit](images/enableaudit.png)

## Create DSPM for AI One-Click Policies

You can use the View all recommendations link, or Recommendations from the navigation pane to see all the available recommendations for your tenant. Select one of the following policies and select **Create policy** to activate the policy in your tenant. After the default policies are created, you can view and edit them at any time from their respective solution areas in the portal. For example, you want to scope the policies to specific users during testing, or for business requirements. Or, you want to add or remove classifiers that are used to detect sensitive information. Use the Policies page to quickly navigate to the right place in the portal. Use the Policies page to monitor the status of the default one-click policies created and AI-related policies from other Microsoft Purview solutions. To edit the policies, use the corresponding management solution in the portal. For example, for DSPM for AI - Unethical behavior in AI, you can review and remediate the matches from the Communication Compliance solution.

![Create Policy](images/createpolicy.png)

**Policies for Data discovery**

The following policies are created to allow DSPM for AI to collect, analyze, and display data and analytics in DSPM for AI Reports and Activity Explorer.

### Create DSPM for AI - Secure interactions from enterprise apps (preview) Policy

To build on the Microsoft Purview APIs in Microsoft Graph, you need to create a Microsoft Purview Know Your Data (KYD) policy. To develop and test your app create a policy that applies to all apps, turn on storing prompts and responses in Microsoft Purview, and detecting sensitive data. This enables you to see the results of your app calls to the Microsoft Purview APIs in the Microsoft Purview portal.

**Using the DSPM for AI portal**

1. Browse to the Recommendations or Policies page in DSPM for AI solution in [Microsoft Purview](https://purview.microsoft.com/purviewforai/recommendations).
2. Select "Secure interactions from enterprise apps (preview)".
3. Select **Create policies**.
4. Verify that the status of the policy is turned **ON**.

![KYD Policy](images/kydpolicy.png)

The same KYD Policy can be created using PowerShell. If you have any issues with the portal, follow the instructions in Creating DSPM for AI Know Your Data (KYD) policies using PowerShell.

### Create DSPM for AI - Control Unethical Behavior in AI Policy

This policy detects sensitive information in prompts and responses in AI using Microsoft Purview Communication Compliance. This policy covers all users and groups in your organization.

Microsoft Purview Communication Compliance is an insider risk solution that helps minimize communication risks by helping you detect, capture, and act on potentially inappropriate messages in your organization. Predefined and custom policies allow you to check internal and external communications for policy matches so they can be examined by designated reviewers. You can review and remediate the matches from the Communication Compliance Microsoft Purview solution. For more information, see [Learn about Communication Compliance](/en-us/purview/communication-compliance).

**Using the DSPM for AI portal**

1. Browse to the Recommendations or Policies page in DSPM for AI solution in [Microsoft Purview](https://purview.microsoft.com/purviewforai/recommendations).
2. Select "Control Unethical Behavior in AI".
3. Select **Create policies**.
4. Verify that the status of the policy is turned **ON**.

![Unethical AI Policy](images/unethicalai.png)

### Create DSPM for AI - Detect risky AI usage Policy

This policy helps calculate user risk by detecting risky prompts and responses in Microsoft 365 Copilot and other generative AI apps using Microsoft Purview Insider Risk Management Solution.

Users might inadvertently or purposefully create prompts in Microsoft AI tools that might contain sensitive information or risky intent. Additionally, AI tools might inappropriately use sensitive information to provide responses to user prompts that might expose your organization to increased risks. To help protect against these risks, this policy can help detect and enable risk scoring for these types of prompts and responses across AI tools in your organization. For more information, see [Learn about Insider Risk Management](/en-us/purview/insider-risk-management).

**Using the DSPM for AI portal**

1. Browse to the Recommendations or Policies page in DSPM for AI solution in [Microsoft Purview](https://purview.microsoft.com/purviewforai/recommendations).
2. Select "Detect risky AI usage".
3. Select **Create policies**.
4. Verify that the status of the policy is turned **ON**.

![Risky AI Usage Policy](images/riskyai.png)

## Testing your Microsoft Purview DSPM for AI configuration for your generative AI app integration

Once all the policies are created, you should start seeing your generative AI apps' prompt and response activity, sensitive detections, and analytics in DSPM for AI. Details on AI App integration validation can be found at [Test Microsoft Purview Configuration](testconfiguration).

Use the **Reports** section or the Reports page from the navigation pane to view the results of the default policies created. You need to wait at least a day for the reports to be populated. Select the categories of Microsoft Copilot Experiences and Enterprise AI apps to help you identify the specific generative AI app.

Select **Activity explorer** to see details of the data collected from your policies. This more detailed information includes activity type and user, date and time, AI app category and app, app accessed in, any sensitive information types, files referenced, and sensitive files referenced.

## Creating DSPM for AI Know Your Data (KYD) policies using PowerShell

You can also create the Microsoft Purview Know Your Data policy using PowerShell. This is useful if you want to automate the creation of the policy, or if you aren't able to use the portal for some reason.

Important

The `Entra` enforcement plane is deprecated. Use `Application` when creating or updating DLP and collection policies.

**Existing policies**: DLP and collection policies previously configured with `Entra` will continue to work without changes. These policies now display `Application` in administrative interfaces, and their behavior and scope are unchanged. No action is required for currently active policies.

**Integrations**: Update any custom scripts, automated processes, or API integrations that supply an enforcement plane value for DLP or collection policies. Replace the string `Entra` with `Application`. For an example, see the PowerShell code snippets in this section.

Install PowerShell 7 if you haven't already. See [Install PowerShell](/en-us/powershell/scripting/install/installing-powershell).

**[Connect to Security & Compliance PowerShell](/en-us/powershell/exchange/connect-to-scc-powershell)**

**Collection policy with Ingestion ON**

With ingestion ON, the Microsoft Purview APIs store the prompts and responses in Microsoft Purview AI Interactions.

```powershell
New-FeatureConfiguration -FeatureScenario KnowYourData -Name "DSPM for AI - Collection policy for enterprise AI apps" -Mode Enable -ScenarioConfig '{"Activities": ["UploadText", "DownloadText"], "EnforcementPlanes": ["Application"], "SensitiveTypeIds": ["All"], "IsIngestionEnabled": true}' -Locations '[{"Workload": "Applications","Location": "ee1680d0-702f-4090-b26c-c49091e86531","LocationSource":"Entra","LocationType":"Group","Inclusions": [{"Type": "Tenant","Identity": "All"}]}]'
```

**Collection policy with Ingestion OFF**

With ingestion OFF, the Microsoft Purview APIs won't store the prompts and responses in Microsoft Purview AI Interactions.

```powershell
Set-FeatureConfiguration "DSPM for AI - Collection policy for enterprise AI apps" -ScenarioConfig '{"Activities": ["UploadText", "DownloadText"], "EnforcementPlanes": ["Application"], "SensitiveTypeIds": ["All"], "IsIngestionEnabled": false}'
```

### Troubleshooting

You shouldn't receive any error messages when running these commands. Some common reasons you may receive errors:

#### The policy already exists

To resolve, either remove the policy using

```powershell
 Remove-FeatureConfiguration "DSPM for AI - Collection policy for enterprise AI apps"
```

#### The formatting was incorrect

To resolve, try pasting into Notepad, and turning off word wrap. This command should be one continuous line.

#### The feature hasn't been fully enabled for the tenant, in which case it says the cmdlet doesn't exist.

To resolve, contact your Microsoft Purview administrator.

#### References

- [New-FeatureConfiguration](/en-us/powershell/module/exchange/new-featureconfiguration)
- [Set-FeatureConfiguration](/en-us/powershell/module/exchange/set-featureconfiguration)
- [Remove-FeatureConfiguration](/en-us/powershell/module/exchange/remove-featureconfiguration)
- [Get-FeatureConfiguration](/en-us/powershell/module/exchange/get-featureconfiguration)
