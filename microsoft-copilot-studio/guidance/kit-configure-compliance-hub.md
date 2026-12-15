---
source: https://learn.microsoft.com/microsoft-copilot-studio/guidance/kit-configure-compliance-hub
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2rYDQcIaY2uXlOxyj9jXvMLKUrc="
last_modified: Fri, 04 Dec 2026 11:27:26 GMT
learn_updated_at: 2026-09-18T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-configure-compliance-hub
sha256: cf55f995972333170adc3f0b040905383faf46b39151a7b570e22f158aa883d5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up and configure Copilot Agent Kit Compliance Hub - Microsoft Copilot Studio

The Compliance Hub helps administrators and makers using Copilot Studio to balance innovation with compliance. Compliance is enforced after creation based on configurable risk thresholds. If compliance isn't achieved within a defined SLA (service level agreement), automated enforcement actions (such as quarantine or delete) are applied.

Learn more in [Define and enforce agent compliance with Copilot Agent Kit Compliance Hub](kit-compliance-hub).

## Prerequisites

- **Copilot Agent Kit prerequisites**: All [prerequisites for the Copilot Agent Kit](kit-prerequisites).
- **Permissions (for admin)**:

    - System Administrator role in the target environment.
    - Ability to create and configure cloud flows.
    - Microsoft Entra ID (Azure AD) permissions to retrieve group IDs.
- **Dependencies**:

    - [Agent Inventory](kit-agent-inventory) must be installed and configured first.
    - Microsoft Teams for notification functionality.
    - Outlook for additional notification channels.
- **Data policy** must allow the following connectors:

    - Microsoft Dataverse
    - Power Platform for Admins V2
    - Microsoft Teams
    - Office 365 Groups
    - Office 365 Users
    - Office 365 Outlook
    - Approvals

    Note

    Agent Inventory is a prerequisite for Compliance Hub, so the connectors it requires (**Power Platform for Admins** and **Microsoft Dataverse**) must also be allowed. See [Connector requirements](kit-prerequisites#connector-requirements) for the full list across the kit.

## Get started

Set up and configure the governance components by using the Copilot Agent Kit Setup Wizard.

**Estimated time to complete**: 20 minutes (excluding prerequisite installations)

1. Install and launch the Copilot Agent Kit. Follow the [installation instructions](kit-install) and [prerequisites](kit-prerequisites) to install the base solution and [Agent Inventory](kit-agent-inventory) before setting up the compliance components.
2. Run the [Setup Wizard](kit-setup-wizard).
3. Update the **Compliance Hub environment variables**:

    The environment variables used in the solution are categorized by priority to help you configure essential settings.

    **Critical variables (required)**:

    Configure these variables before you enable the cloud flows for the Compliance Hub to function properly:

    | Display name | Description | Example |
    | --- | --- | --- |
    | App ID | Unique identifier for the Copilot Agent Kit application | `12345678-1234-1234-1234-123456789abc` |
    | Compliance Admin Group ID | Microsoft Entra ID (Azure AD) security group ID for compliance administrators | `cccccccc-2222-3333-4444-dddddddddddd` |
    | Instance Url | URL of the environment instance | `https://orgname.crm.dynamics.com` |
    | Maker Team ID | Group ID for makers in the organization | `aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb` |

    The Instance Url and App ID can be found in the Copilot Studio player URL.

    [![Screenshot showing a browser URL bar with URL and App ID highlighted.](media/copilot-studio-kit/browser-url-instance-app-id-url.png)](media/copilot-studio-kit/browser-url-instance-app-id-url.png#lightbox)

    **Recommended variables (optional but recommended)**:

    Configure these variables for a better user experience:

    | Display name | Description | Example |
    | --- | --- | --- |
    | Compliance Documentation Link | URL to your organization's compliance documentation | `https://docs.contoso.com/compliance` |
    | Compliance Support Contact Alias | Email alias for compliance support | `compliance-support@contoso.com` |

    **Default configuration variables**:

    The following environment variables don't require additional configuration. The default values are recommended for first-time setup. You can update values at your discretion during solution import or in the Compliance Hub settings page.

    | Display name | Description | Default value |
    | --- | --- | --- |
    | Admin Approval Before Maker Notification | Determines if admin approval is needed before notifying makers | Yes |
    | Case Intake SLA | Service Level Agreement for case intake timing | 3 days |
    | Case Review SLA | SLA for admins to review cases in the compliance process | 5 days |
    | Case Summary Email Frequency | Indicates how often case summary emails are sent | WEEKLY |
    | Require Case For No Risk | Indicates if a case is required even when risk is low | Yes |
    | Send Case Alerts To Maker Via Email | Enables email alerts for makers when cases are triggered | Yes |
    | Send Case Alerts To Maker Via Teams | Enables Teams alerts for makers when cases are triggered | Yes |

    **Important notes:**

    - For **Admin Approval Before Maker Notification**: Keep this value enabled during initial configuration to avoid excessive notifications and prevent unwanted governance action automation on non-compliant cases (quarantine or delete). When enabled, the system doesn't immediately send notifications or start any SLA countdowns unless an admin decides to send the individual notification on the case details screen in Compliance Hub. This approach allows admins to:

        - Configure acceptable compliance thresholds
        - Run the compliance scan to review the resulting caseload
        - Adjust configurations based on team capacity and resources
        - Verify the policies accurately reflect organizational requirements

        Once you configure and validate the thresholds, disable this setting so notices and policy enforcement resume automatically.

        Note

        Bulk approval of cases isn't currently available.
    - For **Require Case For No Risk** (disabled by default): When disabled, cases are only created for agents that violate a compliance threshold. If enabled, a case is created for all agents, even if there's no violation.
4. To enable the agent inventory and compliance cloud flows, navigate to Solutions &gt; Copilot Studio Accelerator &gt; Cloud flows in your Power Platform environment.
5. Enable flows in the following order:

    1. All flows marked as **(Grandchild)**.
    2. All flows marked as **(Child)**.
    3. Parent flows.

    Flows to enable:

    - All flows starting with "Agent Compliance |"
    - All flows starting with "Agent Inventory |"
6. After enabling flows, verify that they're running successfully by checking the run history for each flow.

## Configure governance policies

To configure governance policies in Compliance Hub:

- Define compliance "violations" by associating an agent configuration with a risk severity.
- Specify actions to take when violations occur for each severity: High, Medium, and Low.

You can define and enforce the compliance policies that best fit your organization's requirements.

### Compliance thresholds (Threshold Config table)

The Compliance Hub uses these thresholds to define "violations." Each row in the `Threshold Config` table must link to a specific agent attribute (property/column) and a specific value. You can fully customize these thresholds within the scope of the agent components shown in Copilot Agent Kit's `Agent Details` custom table properties.

[![Screenshot showing default configurations for the Threshold Config table with filter columns, operators, and risk levels.](media/copilot-studio-kit/compliance-hub-thresholds-settings.png)](media/copilot-studio-kit/compliance-hub-thresholds-settings.png#lightbox)

Each row contains the following fields used to construct a filter on the `Agent Detail` table. If the filter returns true for that agent, it's flagged as a violation.

- **Filter Column**: (Text) The logical name of the column that the filter evaluates (for example, `cr6d0_authenticationmode`).
- **Filter Operator**: (Choice) The operator of the filter (Equals, Not Equals, Contains, Greater Than, Less Than).
- **Default Value**: (Text) The value to compare against. Represents the threshold value that triggers a violation (`No Authentication`, `true`, `100`).

Example threshold configuration:

- Filter Column: `cat_enduserauthenticationtype`
- Filter Operator: `Equals`
- Default Value: `OAuth2`
- Risk Level: `Medium`

This configuration creates a Medium risk case for agents that use OAuth2 authentication.

[![Screenshot of a threshold configuration example showing OAuth2 authentication as a medium risk violation.](media/copilot-studio-kit/generic-threshold-config.png)](media/copilot-studio-kit/generic-threshold-config.png#lightbox)

### Enforcement actions (Action Policies table)

Customize actions (Manual, Quarantine, Delete) and SLA timers for each risk level (Low, Medium, High).

| Risk Level | SLA Days | Enforcement Action | Description |
| --- | --- | --- | --- |
| Low | 10 | Manual | Admin reviews/reminders |
| Medium | 5 | Quarantine | Agent disabled if overdue |
| High | 3 | Delete | Agent deleted if overdue |

### Manage compliance cases and configure settings

After setting up thresholds and action policies, use the Compliance Hub to monitor compliance status and manage cases.

- Use the Dashboard to view KPIs (Total Agents, Open Cases, SLA Breaches, and more).
- Access Inventory for a holistic list of agents.
- Adjust settings for thresholds, action policies, email templates, and environment variables as needed on the Settings page.

When you modify compliance thresholds:

- **In-flight cases**: The next daily compliance scan evaluates cases against the updated standards.
- **SLA deadlines remain unchanged**: The original SLA countdown continues from when the case was created.
- **Action required**: Makers must still remediate within the original timeline to avoid enforcement actions.
- **Best practice**: Communicate threshold changes to makers with active cases to avoid confusion.

## Compliance review lifecycle

The compliance case lifecycle is a specialized approval process that helps you identify and manage agents that violate the compliance policies defined in this tool.

The case stages define the current position in the lifecycle and next actions available.

[![Diagram of compliance case lifecycle showing stages from case creation through resolution or enforcement.](media/copilot-studio-kit/compliance-case-lifecycle-diagram.png)](media/copilot-studio-kit/compliance-case-lifecycle-diagram.png#lightbox)

### Compliance enforcement workflow

The high-level process for agents that violate compliance thresholds is as follows:

1. Agent is created or updated.
2. Daily automated detection checks for compliance.
3. If thresholds are breached:

    - Compliance case is opened.
    - Maker is notified and must complete intake form.
    - SLA countdown begins.
4. Admin reviews case and intake.
5. If compliant, case is approved.
6. If not compliant within SLA, enforcement action is applied (delete).

[![Diagram illustrating compliance case lifecycle, including maker intake, admin review, SLA expiration, and notification flow.](media/copilot-studio-kit/compliance-case-workflow-diagram.png)](media/copilot-studio-kit/compliance-case-workflow-diagram.png#lightbox)

### Run compliance scans

The compliance scan is an asynchronous process that finds violations based on data in the `Agent Details` table, using the governance policies defined.

The system automatically runs compliance scans after the Agent Inventory scan finishes (typically daily). To manually trigger the compliance scan from the Compliance Hub dashboard, select **Run Compliance Scan**.

The compliance scan creates new or updates existing `Compliance Case` rows for violations.

The scan evaluates:

- All agent configurations against defined threshold rules
- Risk level assignment based on matched thresholds
- SLA calculation and countdown initiation
- Notification triggers for makers and admins

### Monitor and manage compliance cases

1. Navigate to compliance cases:

    1. Open the Compliance Hub app from your Power Apps environment.
    2. Select **Compliance Cases** in the left navigation.
    3. Filter cases by status (Open, SLA Breach, Approved, Expired) and risk level (High, Medium, Low).
2. Open a compliance case record to view:

    - **Triggered thresholds**: Policies that were violated.
    - **Maker's intake**: Business justification, owner confirmation, data classification.
    - **Automated scan results**: Data policies, connectors used, knowledge sources.
    - **SLA countdown**: Time remaining before enforcement action.
    - **Event timeline**: Historical record of all case activities.

    [![Screenshot of compliance case details showing triggered thresholds, maker intake, and SLA countdown.](media/copilot-studio-kit/compliance-case-details.png)](media/copilot-studio-kit/compliance-case-details.png#lightbox)
3. Approve or reject cases:

    1. Use the **Approve/Reject** buttons in the command bar to make decisions.
    2. Add audit notes for documentation and future reference. If intake is incomplete or violations persist past SLA, enforcement actions are triggered automatically.
4. Audit and evaluate reporting:

    1. Use dashboards and charts for trend analysis, such as distribution of important case statuses and risk level distribution.
    2. Export case data for external reporting and compliance documentation.
    3. Maintain thorough documentation for all compliance cases.
    4. Enable auditing in the Power Platform admin center environment settings to ensure case level auditing is available.
    5. Review timeline activities, posted on cases for historical record.

## Agent maker responsibilities

When you open a compliance case, you receive a Microsoft Teams notification that links to your case.

1. Complete the intake form. Submit it directly from Teams to update your case.

    The Microsoft Teams notification is an Adaptive Card that accepts three input fields:

    - **Business justification**: Explain the purpose and business value of the agent.
    - **Data classification**: Specify what type of data the agent handles (Public, Internal, Confidential, Highly Confidential).
    - **Expected number of users**: Estimate how many people will use the agent.
2. Remediate compliance issues identified as medium or high risk:

    1. Review the specific thresholds that were violated.
    2. Make necessary changes in Copilot Studio (for example, enable authentication, restrict sharing, modify data policies).
    3. Publish your changes.

    Re-evaluation happens daily (typically overnight), and you receive notifications of the results.
3. Monitor the SLA countdown via notifications that are sent daily. Note the following:

    - You receive reminders as the SLA deadline approaches (three days before, one day before, day of).
    - Failure to comply within the SLA might result in agent quarantine or deletion.
    - Contact your compliance admin if you need an extension.

### Example scenarios

The following examples illustrate common compliance violations and their remediation steps.

**Scenario 1: No authentication configured**

- Violation: Agent has no authentication enabled (High risk)
- Remediation: Enable Microsoft Entra ID authentication in Copilot Studio security settings.
- Timeline: Three-day SLA for high-risk violations

**Scenario 2: Published to production without review**

- Violation: Agent published to production environment without admin review (Low risk)
- Remediation: Provide detailed business justification and general intake.
- Timeline: Admin review required within five days

## Key tables

- **Compliance Case**: Tracks workflow, SLA, and enforcement.
- **Threshold Config**: Stores threshold settings.
- **Action Policy**: Defines enforcement actions per risk level.
- **Email Template**: Manages notification templates.

Note

If a threshold is defined for all possibilities in a certain category (for example, for all authentication modes), then a case is created for every agent.

## FAQs

### What happens if I don't complete intake within the SLA?

The system automatically applies the configured enforcement action, such as quarantining or deleting the agent. You receive daily reminder notifications as the SLA deadline approaches.

### How do I know which compliance issues to fix as a maker?

Review the checklist and findings in your compliance case. Automated checks highlight any "Fail" items that need to be addressed. Focus on high and medium risk violations first.

### Who do I contact for help as a maker?

Use the contact information provided in your notification email or reach out to your CoE Admin team. The compliance support contact alias is configured in the environment variables.

### Can I request an SLA extension as a maker?

Contact your compliance administrator to discuss SLA extensions. Document extensions in the case audit notes.

### What happens to a quarantined agent?

A quarantined agent is disabled and end users can't access it. However, you as the owner can still edit the agent to fix compliance issues. Once compliant, request admin review to restore the agent.

## Troubleshooting

The following troubleshooting tips help resolve common issues in the Compliance Hub.

### Problem: Compliance scan isn't detecting my agent

1. Make sure the Agent Inventory scan finishes successfully.
2. Check that your agent is published and visible in Copilot Studio.
3. Confirm the agent is in an environment the solution monitors.
4. Review the cloud flow run history for errors.

### Problem: Case status doesn't update after remediation

Compliance re-evaluation occurs daily (typically runs overnight).

1. Manually trigger a compliance scan from the Compliance Hub dashboard.
2. Verify remediation changes are saved and published in Copilot Agent Kit Inventory.
3. Check the case timeline for evaluation history.

### Problem: Filter operators don't work as expected

1. Set the available Filter operator (such as to Equals).
2. Ensure the "Value" field matches the exact case and formatting of the column being evaluated.
3. Test your threshold configuration on a small sample size agent configuration before rolling it out broadly.

## Best practices

- **Start with Manual review enforcement**: Configure low-risk enforcement initially while testing thresholds.
- **Test with non-production agents first**: Validate your compliance policies don't have unintended consequences.
- **Document your policies**: Maintain clear documentation of why each threshold exists and how to remediate.
- **Regular policy reviews**: Schedule quarterly reviews of compliance thresholds and enforcement actions.
- **Monitor SLA metrics**: Track average time to remediation and adjust SLAs if consistently missed.

## Related information

- [Monitor agents using Agent Inventory in Copilot Agent Kit](kit-agent-inventory)
- [Install Copilot Agent Kit](kit-install)
- [Set up Copilot Agent Kit using the Setup Wizard](kit-setup-wizard)
- [Copilot Agent Kit prerequisites](kit-prerequisites)
- [Troubleshoot errors in Copilot Agent Kit](kit-troubleshoot)
